// Statistics and Probability: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.stat = {
 "id": "stat",
 "name": "Statistics and Probability",
 "short": "Statistics",
 "code": "BS110",
 "by": "Dr. Marwa Yahya, Dr. Maissa Mohamed",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction to Statistics and Graphing Data",
   "notes": [
    {
     "h": "What statistics is",
     "pts": [
      "<b>Statistics</b> is the science of <b>collecting, organizing, presenting, analyzing, interpreting</b> numerical data for the purpose of assisting in <b>making a more effective decision</b>.",
      "The course book says it this way: statistics is <b>the science of data</b>. It involves collecting, classifying, summarizing, organizing, analyzing, and interpreting numerical information.",
      "Statistics is not just about analyzing the data. It is the whole process of using the <b>scientific method</b> to answer questions and make decisions. That process involves: designing studies, collecting good data, describing the data with numbers and graphs, analyzing the data, and then making conclusions.",
      "The slide's picture of data analysis has three steps that lead to decision-making: (1) <b>collecting data</b>, e.g. survey; (2) <b>presenting data</b>, e.g. charts and tables; (3) <b>characterizing data</b>, e.g. average.",
      "The book sums statistics up as <b>two processes</b>: <b>describing</b> sets of data, and <b>drawing conclusions</b> (making estimates, decisions, predictions, etc. about sets of data based on sampling).",
      "The objectives slide prints \"<b>deceptive</b> statistics\" in its list of definitions. This is almost certainly a misprint of <b>descriptive</b> statistics: the lecture then defines statistics, descriptive statistics and inferential statistics, and nothing called deceptive. ‡"
     ]
    },
    {
     "h": "Why we study it, application areas, data and information",
     "table": [
      [
       "Area",
       "Used for"
      ],
      [
       "Economics",
       "Forecasting; Demographics"
      ],
      [
       "Engineering",
       "Construction; Materials"
      ],
      [
       "Sports",
       "Individual and team performance"
      ],
      [
       "Business",
       "Consumer preferences; Financial trends"
      ]
     ],
     "pts": [
      "<b>Why study statistics?</b> (book): (1) Data are everywhere. (2) Statistical techniques are used to make many decisions that affect our life. (3) No matter what your career, you will make professional decisions that involve data, and an understanding of statistical methods will help you make these decisions effectively.",
      "Statistics is a way to get <b>information</b> from <b>data</b>: the slide draws Data → Statistics → Information. Statistics is a <b>tool for creating new understanding</b> from a set of numbers.",
      "<b>Data</b>: facts, especially numerical facts, collected together for reference or information. <b>Information</b>: knowledge communicated concerning some particular fact.",
      "The table gives the four application areas of the slide."
     ]
    },
    {
     "h": "Descriptive statistics and inferential statistics",
     "pts": [
      "<b>Descriptive statistics</b> deals with methods of <b>organizing, summarizing, and presenting</b> data in a convenient and informative way, using <b>graphical techniques</b> that make it easy to extract useful information, or <b>numerical techniques</b> to summarize data.",
      "It <b>involves</b>: collecting data, presenting data, characterizing data. Its <b>purpose</b>: describe data. The slide's example is a bar chart of four quarters (Q1 to Q4, in $) with the summary numbers \\(\\bar{x}=30.5\\) and \\(s^2=113\\).",
      "<b>Inferential statistics</b>: the methods used to determine something about a <b>population based on a sample</b>. The glossary of the book: a collection of methods that help make decisions about a population based on sample results.",
      "It <b>involves</b>: estimation, and testing of hypothesis. Its <b>purpose</b>: make decisions about population characteristics. (Estimation is Lecture 8, testing is Lecture 9.)",
      "<b>Statistical inference</b> is the <b>process</b> of making an estimate, prediction, or decision about a population based on a sample. The question it answers: what can we infer about a population's parameters based on a sample's statistics?",
      "<b>How to tell them apart</b>: \"the average mark of these 40 students is 14\" only describes the data we have, so it is descriptive. \"So the average of the whole faculty is about 14\" goes beyond the data, so it is inferential."
     ]
    },
    {
     "h": "Population and sample, parameter and statistic",
     "pts": [
      "<b>Population</b>: a collection of <b>all</b> possible individuals, objects, or measurements of interest. It is frequently very large; sometimes infinite. Example: all 5 million Florida voters who can vote on election day.",
      "The <b>target population</b> (book glossary): the collection of all elements whose characteristics are being studied. It consists of all items or individuals about which you want to reach conclusions.",
      "<b>Sample</b>: a <b>portion</b> of the population; a set of data drawn from the population. Potentially very large, but less than the population. Example: a sample of 765 voters exit polled on election day.",
      "<b>Parameter</b>: a descriptive measure of a <b>population</b>. <b>Statistic</b>: a descriptive measure of a <b>sample</b>. Populations have Parameters, Samples have Statistics (P with P, S with S).",
      "<b>Element or member</b>: a specific subject or object included in a sample or population. One voter is an element.",
      "Two kinds of sample in the book glossary. <b>Random sample</b>: drawn in such a way that each element of the population has some chance of being included. <b>Representative sample</b>: contains the same characteristics as the corresponding population.",
      "<b>Book exercise</b>: 1000 television viewers in Cairo aged 20 to 40 are asked whether the programs developed that year. Population: all television viewers in Cairo in this age group. Sample: the 1000 viewers asked. Variable: the viewer's answer, developed or not (qualitative). Inference: using the 1000 answers to conclude about all the viewers."
     ],
     "fig": [
      "st-pop-sample"
     ],
     "figAt": {
      "st-pop-sample": 3
     },
     "figH": {
      "st-pop-sample": "One parameter, many statistics: draw a sample"
     }
    },
    {
     "h": "Types of data and variables",
     "pts": [
      "A <b>variable</b> is a characteristic under study that assumes different values for different elements. A <b>data set</b> is a collection of observations or measurements on a variable.",
      "<b>Quantitative data</b> are measured on a <b>numeric scale</b>. Slide examples: number of defective items in a lot, salaries of CEOs of oil companies, ages of employees at a company.",
      "<b>Qualitative data</b> are <b>classified into categories</b>. Slide examples: college major of each student in a class, gender of each employee at a company, method of payment (cash, check, credit card).",
      "<b>Qualitative variable</b> (book): a variable that cannot assume numerical values but is classified into two or more categories. It does not make sense to find an average hair color or blood type. <b>Quantitative variable</b>: a variable that can be measured numerically.",
      "Quantitative variables are discrete or continuous. <b>Discrete</b>: can only assume certain values and there are usually <b>\"gaps\" between values</b>; the values are countable. Examples: number of bedrooms in a house, number of hammers sold (1, 2, 3, ...).",
      "<b>Continuous</b>: can assume <b>any value within a specified range</b>. Examples: the pressure in a tire, the weight of a pork chop, the height of students in a class.",
      "Qualitative data have two subgroups in the book: <b>dichotomic</b>, a word with two options (gender: male or female), and <b>polynomic</b>, a word with more than two options (education: primary school, secondary school and university).",
      "<b>Book exercise</b> (inspection of a bridge). Maximum width in m: quantitative, continuous. Number of corridors (lanes): quantitative, discrete. Average daily traffic density: quantitative. Condition of the floor (good, medium, bad): <b>qualitative</b>. Length of side turns in m: quantitative, continuous."
     ]
    },
    {
     "h": "Levels of measurement (book)",
     "table": [
      [
       "Level",
       "What it means",
       "Example"
      ],
      [
       "Nominal",
       "Classified into categories; cannot be arranged in any particular order",
       "Eye color, gender, religious affiliation"
      ],
      [
       "Ordinal",
       "Arranged in some order, but differences between values cannot be determined or are meaningless",
       "Taste test ranks: Mellow Yellow 1, Sprite 2, Seven-up 3, Orange Crush 4"
      ],
      [
       "Interval",
       "Like ordinal, and the differences between values are meaningful; no natural zero point",
       "Temperature on the Fahrenheit scale"
      ],
      [
       "Ratio",
       "Equal intervals, and the scale has a (true) zero",
       "Salary, weight ‡"
      ]
     ],
     "pts": [
      "Data can be classified by <b>four levels of measurement</b>: nominal, ordinal, interval and ratio. The level dictates which calculations can be done to summarize and present the data, and which statistical tests should be performed.",
      "Each level adds one property to the one before it: names only, then order, then meaningful differences, then a true zero.",
      "Interval or ratio? Ask: does 0 mean \"none\"? 0 °F does not mean no heat, so temperature is interval. 0 pounds of salary means no salary, so salary is ratio. ‡"
     ],
     "fig": [
      "st-levels"
     ],
     "figAt": {
      "st-levels": 1
     },
     "figH": {
      "st-levels": "Three questions find the level of measurement"
     }
    },
    {
     "h": "Stem-and-leaf display: the steps",
     "pts": [
      "In a <b>stem-and-leaf display</b> of quantitative data, each value is divided into two portions, a <b>stem</b> and a <b>leaf</b>. The leaves for each stem are shown separately in a display. It is constructed only for quantitative data.",
      "<b>Steps (lecture)</b>: (1) divide the range of the data into equal units to be used; (2) the first few digits in each number will be the stem; (3) list the stem values in order in a vertical column; (4) draw a vertical line to the right of the stem values, the leaves will be placed to the right of this line; (5) digits to the right of the stem form the leaves: use the digit to the right of the stem and drop the rest of the digits; (6) the leaves are ordered numerically on each branch.",
      "Two-digit numbers: stem = tens, leaf = units. 43 is stem 4, leaf 3. Three-digit numbers: the stem is the first two digits. 218 is stem 21, leaf 8.",
      "<b>Advantage over a frequency distribution</b>: by preparing a stem-and-leaf display we do not lose information on individual observations. We can read every original value back.",
      "<b>In the exam</b>: write the leaves first in the order of the data, then a second plot with the leaves sorted. Repeat a leaf as many times as the value appears, keep a stem even if it has no leaves ‡, and check that the number of leaves equals the number of values."
     ]
    },
    {
     "h": "Stem-and-leaf display: worked examples",
     "table": [
      [
       "Stem",
       "Leaf (in data order)",
       "Sorted leaf"
      ],
      [
       "2",
       "9 4 9",
       "4 9 9"
      ],
      [
       "3",
       "6 8 9 9 2",
       "2 6 8 9 9"
      ],
      [
       "4",
       "3 3 1 4 6 8",
       "1 3 3 4 6 8"
      ],
      [
       "5",
       "5 0 8 5 7 9 0 6",
       "0 0 5 5 6 7 8 9"
      ],
      [
       "6",
       "7 2 3 8 7",
       "2 3 7 7 8"
      ],
      [
       "7",
       "0 7",
       "0 7"
      ],
      [
       "8",
       "0",
       "0"
      ]
     ],
     "pts": [
      "<b>Lecture example (ATM)</b>. The number of times the ATM in City Stars Mall was used on each of the last 30 days:<pre>43 55 36 43 29 67 70 41 38 50\n39 62 58 55 63 44 57 24 80 59\n29 46 39 48 68 77 32 50 67 56</pre>The table shows both steps. Check: 3 + 5 + 6 + 8 + 5 + 2 + 1 = 30 leaves.",
      "<b>Reading it</b>: the row 2 | 4 9 9 means 24, 29, 29. The longest row is stem 5, so most days had 50 to 59 uses.",
      "<b>Book example with 50 values</b> (sorted answer):<pre>1 | 3 6 7 7 7 9 9 9\n2 | 0 3 3 5 7 8 9 9\n3 | 2 3 4 5 7 8 8\n4 | 1 4 5 6 6 7 7 8 8 9\n5 | 0 1 2 2 7 8 9\n6 | 0 1 4 5 6 7 9\n7 | 0 7\n8 | 0</pre>",
      "<b>Book example with three-digit values</b> (212 to 277, 50 values): the stem is two digits. Sorted answer:<pre>21 | 2 2 6 7 8 8 9\n22 | 0 2 6 7 9\n23 | 0 3 4 5 7 8 9 9 9\n24 | 0 3 7 9 9 9\n25 | 0 3 4 5 5 7 7 8 8 9\n26 | 0 1 1 2 3 3 4 5 6 9\n27 | 0 3 7</pre>So 21 | 2 2 means 212 and 212."
     ],
     "fig": [
      "st-stem-leaf"
     ],
     "figAt": {
      "st-stem-leaf": 0
     },
     "figH": {
      "st-stem-leaf": "The ATM numbers, cut into stem and leaf"
     }
    },
    {
     "h": "Frequency distribution: how to build it",
     "pts": [
      "Data collected in original form are called <b>raw data</b>. They must be organized. A <b>frequency distribution</b> records data grouped into <b>classes</b> and the <b>number of observations</b> that fell into each class. The <b>class frequency</b> is the number of observations in a class. A data set in this form is called <b>grouped data</b>.",
      "It can be used for (book): categorical data; numerical data that can be grouped into intervals; numerical data with repeated observations.",
      "<b>Step 1: number of classes</b>. It usually varies from <b>5 to 20</b>, depending mainly on the number of observations. It is preferable to have more classes as the size of the data set increases. The decision is made arbitrarily by the data organizer.",
      "One rule that helps (book): <b>Sturge's formula</b> \\(c=1+3.3\\log n\\), where c is the number of classes and n the number of observations. For n = 30: \\(1+3.3(1.477)=5.87\\), about 6 classes.",
      "<b>Step 2: class width</b>. \\[\\text{width}\\approx\\frac{\\text{largest}-\\text{smallest}}{\\text{number of classes}}\\] Then round it to a convenient number (round <b>up</b>, so that the classes cover all the data ‡).",
      "<b>Step 3: starting point</b>. Any convenient number that is <b>equal to or less than the smallest value</b> can be used as the lower limit of the first class.",
      "<b>Step 4</b>: tally the number of values that occur in each class (tallies in blocks of five). <b>Step 5</b>: prepare a table of the distribution using actual counts and/or percentages (relative frequencies).",
      "<b>Reading classes</b>: \"5-\" followed by \"10-\" means from 5 up to <b>less than 10</b>. So the value 10 belongs to the class 10-, not to 5-."
     ]
    },
    {
     "h": "Frequency distribution: worked examples",
     "table": [
      [
       "Class",
       "Tally",
       "Frequency"
      ],
      [
       "5-",
       "|||",
       "3"
      ],
      [
       "10-",
       "||||| |",
       "6"
      ],
      [
       "15-",
       "||||| |||",
       "8"
      ],
      [
       "20-",
       "||||| |||",
       "8"
      ],
      [
       "25-30",
       "|||||",
       "5"
      ],
      [
       "Total",
       "",
       "30"
      ]
     ],
     "pts": [
      "<b>Lecture example (iPods)</b>. The number of iPods sold on each of 30 days:<pre> 8 25 11 15 29 22 10  5 17 21\n22 13 26 16 18 12  9 26 20 16\n23 14 19 23 20 16 27 16 21 14</pre>Construct a frequency distribution table, with 5 classes.",
      "Width: \\(\\frac{29-5}{5}=4.8\\), rounded to <b>5</b>. The lower limit of the first class can be 5 or any number less than 5; we take 5. The result is in the table.",
      "The book writes the same classes as 5-9, 10-14, 15-19, 20-24, 25-29; the slide writes 5-, 10-, 15-, 20-, 25-30. Same counts. The sum of the frequencies is \\(\\sum f=n\\) for a sample and N for a population.",
      "<b>Book example</b>: 50 values from 6 to 24, 5 classes starting at 6. Width \\(\\frac{24-6}{5}=3.6\\approx4\\).<pre>Class  6- 10- 14- 18- 22-26 Total\nFreq  11  25   7   5     2    50</pre>",
      "<b>Book example</b>: 50 values from 20 to 88, 7 classes starting at 20. Width \\(\\frac{88-20}{7}=9.7\\approx10\\).<pre>Class 20- 30- 40- 50- 60- 70- 80-90\nFreq    4   6  12  14   9   3     2</pre>The total is 50. (The book's summary row starts at 10- by mistake; its own tally table starts at 20-. ‡)"
     ],
     "fig": [
      "st-raw-table"
     ],
     "figAt": {
      "st-raw-table": 1
     },
     "figH": {
      "st-raw-table": "30 raw numbers fall into five classes"
     }
    },
    {
     "h": "Midpoint, relative frequency and percentage (book)",
     "table": [
      [
       "Class",
       "f",
       "Relative",
       "%"
      ],
      [
       "12-",
       "8",
       "0.27",
       "27%"
      ],
      [
       "15-",
       "6",
       "0.20",
       "20%"
      ],
      [
       "18-",
       "5",
       "0.17",
       "17%"
      ],
      [
       "21-",
       "6",
       "0.20",
       "20%"
      ],
      [
       "24-",
       "2",
       "0.07",
       "7%"
      ],
      [
       "27-",
       "3",
       "0.10",
       "10%"
      ],
      [
       "Total",
       "30",
       "1",
       "100%"
      ]
     ],
     "pts": [
      "<b>Class midpoint</b> (or mark): a point that divides a class into <b>two equal parts</b>. \\[x=\\frac{\\text{lower limit}+\\text{upper limit}}{2}\\] For the class 10- (then 20-) it is \\(\\frac{10+20}{2}=15\\).",
      "<b>Class width or size</b>: the difference between the two boundaries of a class. <b>Class boundary</b>: the midpoint of the upper limit of one class and the lower limit of the next class. For 5-9 and 10-14 the boundary between them is 9.5.",
      "<b>Relative frequency</b> of a class: \\[\\frac{f}{\\sum f}\\] <b>Percentage</b> = relative frequency × 100. The relative frequencies add to 1 and the percentages add to 100%.",
      "<b>Book example</b>: 30 values from 12 to 27, 6 classes starting at 12, width \\(\\frac{27-12}{6}=2.5\\approx3\\). The table is counted from the printed data:<pre>13 27 12 14 17 12\n20 22 18 27 23 15\n21 20 17 16 14 12\n13 21 20 23 22 27\n26 24 14 16 17 19</pre>",
      "The book prints 4 and 7 for the classes 15- and 18- (0.13 and 0.23), but the printed data give 6 and 5. The method is the same. ‡ In its next example (50 values, classes 0-, 4-, 8-, 12-, 16-20) the book prints 4, 8, 14, 16, 8; the printed data give 4, 8, 15, 15, 8. ‡",
      "The sum of rounded values may be a little more or less than 100% (27 + 20 + 17 + 20 + 7 + 10 = 101). That comes from rounding only. ‡"
     ]
    },
    {
     "h": "Histogram and polygon",
     "pts": [
      "A <b>histogram</b> is a graph in which <b>classes</b> are marked on the <b>horizontal</b> axis and frequencies, relative frequencies, or percentages are marked on the <b>vertical</b> axis. We draw a bar for each class; its height represents the frequency of that class.",
      "The bars of a histogram are drawn <b>adjacent to each other with no gap</b> between them.",
      "<b>iPods histogram</b> (lecture figure): bars of height 3, 6, 8, 8, 5 on the classes 5-, 10-, 15-, 20-, 25-.",
      "A <b>polygon</b> is a line graph. Steps: (1) mark a dot above the <b>midpoint</b> of each class at a height equal to its frequency (the middle of the top of each histogram bar); (2) mark <b>two more classes, one at each end, with zero frequency</b>, and mark their midpoints; (3) join the adjacent dots with straight lines.",
      "<b>Lecture example</b>: draw the histogram and polygon.<pre>Class 8- 12- 16- 20- 24- 28-32 Sum\nFreq   5  13   2  15   7     8  50</pre>Bars of height 5, 13, 2, 15, 7, 8. Midpoints 10, 14, 18, 22, 26, 30. Polygon points: (6, 0), (10, 5), (14, 13), (18, 2), (22, 15), (26, 7), (30, 8), (34, 0).",
      "With relative frequencies on the vertical axis it is a <b>relative frequency</b> histogram or polygon; with percentages, a <b>percentage</b> histogram or polygon.",
      "Book example with an error: classes 10- to 50-60 with frequencies 1, 2, 4, 8, 4 and \"Sum 20\". They add to 19, and the figure under it shows other heights (10, 20, 30, 25, 15). Practise on the lecture's examples instead. ‡"
     ],
     "fig": [
      "st-hist-poly"
     ],
     "figAt": {
      "st-hist-poly": 4
     },
     "figH": {
      "st-hist-poly": "First the histogram, then the polygon on top"
     }
    },
    {
     "h": "Dot diagram, cumulative frequency and ogive (book)",
     "table": [
      [
       "Upper limit",
       "C.f (ascending)",
       "Lower limit",
       "C.f (descending)"
      ],
      [
       "Less than 10",
       "0",
       "10 or more",
       "50"
      ],
      [
       "Less than 20",
       "6",
       "20 or more",
       "44"
      ],
      [
       "Less than 30",
       "18",
       "30 or more",
       "32"
      ],
      [
       "Less than 40",
       "31",
       "40 or more",
       "19"
      ],
      [
       "Less than 50",
       "40",
       "50 or more",
       "10"
      ],
      [
       "Less than 60",
       "50",
       "60 or more",
       "0"
      ]
     ],
     "pts": [
      "A <b>dot diagram</b> represents a frequency distribution, especially for <b>discrete</b> data: (a) the horizontal axis represents the data values; (b) above each distinct value we place a number of dots equal to its frequency.",
      "Book example: x = 1, 3, 5, 6, 7, 11 with f = 2, 1, 3, 5, 3, 2. Put 2 dots above 1, 1 dot above 3, 3 above 5, 5 above 6, 3 above 7, 2 above 11 (16 dots in all). The book's figure plots only one point at the height f for each value.",
      "<b>Cumulative frequency</b>: the number of values that fall <b>below the upper boundary</b> of a class. <b>Cumulative relative frequency</b> = cumulative frequency ÷ total number of observations; × 100 gives the <b>cumulative percentage</b>.",
      "An <b>ogive</b> is the graph (curve) of a <b>cumulative</b> distribution: data values on the horizontal axis, cumulative frequencies on the vertical axis.",
      "<b>Book example</b>: salaries of 50 workers.<pre>Class 10- 20- 30- 40- 50-60 Sum\nFreq    6  12  13   9    10  50</pre><b>Ascending</b> (\"less than\"): start from 0 and add: 0, 6, 18, 31, 40, 50. <b>Descending</b> (\"or more\"): start from 50 and subtract: 50, 44, 32, 19, 10, 0.",
      "The ascending ogive rises from 0 to n and the descending one falls from n to 0. They cross at height \\(\\frac{n}{2}=25\\), above the median. ‡"
     ],
     "fig": [
      "st-ogive"
     ],
     "figAt": {
      "st-ogive": 5
     },
     "figH": {
      "st-ogive": "The ogive: add up, then count down"
     }
    },
    {
     "h": "Bar chart and pie chart for qualitative data (book)",
     "table": [
      [
       "Stress on job",
       "f",
       "Relative",
       "%",
       "Angle"
      ],
      [
       "Very",
       "10",
       "0.333",
       "33.3",
       "119.88° (exact 120°)"
      ],
      [
       "Somewhat",
       "14",
       "0.467",
       "46.7",
       "168.12° (exact 168°)"
      ],
      [
       "None",
       "6",
       "0.200",
       "20",
       "72°"
      ],
      [
       "Sum",
       "30",
       "1",
       "100",
       "360°"
      ]
     ],
     "pts": [
      "The bar graph and the pie chart are the two graphs commonly used to display <b>qualitative</b> data.",
      "<b>Bar graph (bar chart)</b>: categories on the horizontal axis (intervals of the same width), frequencies on the vertical axis, one bar for each category whose height is its frequency. We leave a <b>small gap</b> between adjacent bars. Sometimes the categories are put on the vertical axis instead.",
      "<b>Pie chart</b>: the whole circle represents the total sample or population and is divided into portions for the categories. It is more commonly used for <b>percentages</b>. \\[\\text{angle}=360^\\circ\\times\\text{relative frequency}\\]",
      "<b>Book example</b>: 30 employees say how stressful the job is (table). The bar chart has heights 10, 14, 6. The angles are for the pie chart; they add to 360°.",
      "The book rounds first (0.333) and gets 119.88° instead of the exact 120°. Its pie figure writes the angles with a % sign; they are degrees. ‡",
      "<b>Double bar chart</b>: two bars side by side for each category. The book's example compares production (70, 50, 60, 80) and export (60, 40, 20, 30) in millions of units for 2012 to 2015.",
      "<b>Outliers</b> or extreme values (glossary): values that are very small or very large relative to the majority of the values in a data set. They matter in Lecture 6."
     ],
     "fig": [
      "st-bar-pie"
     ],
     "figAt": {
      "st-bar-pie": 3
     },
     "figH": {
      "st-bar-pie": "One table, two graphs: change a frequency"
     }
    }
   ],
   "cards": [
    [
     "Statistics (definition)",
     "The science of collecting, organizing, presenting, analyzing, and interpreting numerical data for the purpose of assisting in making a more effective decision."
    ],
    [
     "Data and information",
     "Data: facts, especially numerical facts, collected together for reference or information. Information: knowledge communicated concerning some particular fact."
    ],
    [
     "Descriptive statistics",
     "Methods of organizing, summarizing, and presenting data in an informative way, using graphs or numbers. Purpose: describe data."
    ],
    [
     "Inferential statistics",
     "The methods used to determine something about a population based on a sample. It involves estimation and testing of hypothesis."
    ],
    [
     "Statistical inference",
     "The process of making an estimate, prediction, or decision about a population based on a sample."
    ],
    [
     "Population and sample",
     "Population: a collection of all possible individuals, objects, or measurements of interest. Sample: a portion of a population."
    ],
    [
     "Parameter and statistic",
     "Parameter: a descriptive measure of a population. Statistic: a descriptive measure of a sample."
    ],
    [
     "Element or member",
     "A specific subject or object included in a sample or population."
    ],
    [
     "Quantitative and qualitative variables",
     "Quantitative: can be measured numerically (age, salary). Qualitative: cannot assume numerical values but is classified into two or more categories (gender, college major)."
    ],
    [
     "Discrete and continuous variables",
     "Discrete: can only assume certain values, with gaps between values (number of bedrooms). Continuous: can assume any value within a specified range (weight, height)."
    ],
    [
     "Four levels of measurement",
     "Nominal (categories, no order), ordinal (order, differences meaningless), interval (meaningful differences, no natural zero), ratio (true zero)."
    ],
    [
     "Stem-and-leaf display",
     "Each value of quantitative data is divided into two portions, a stem and a leaf; the leaves for each stem are shown separately. No individual observation is lost."
    ],
    [
     "Frequency distribution",
     "It records data grouped into classes and the number of observations that fell into each class."
    ],
    [
     "How many classes?",
     "Usually from 5 to 20; more classes for a larger data set. Sturge's formula helps: \\(c=1+3.3\\log n\\)."
    ],
    [
     "Approximate class width",
     "\\(\\frac{\\text{largest value}-\\text{smallest value}}{\\text{number of classes}}\\), then round to a convenient number. iPods: \\(\\frac{29-5}{5}=4.8\\), take 5."
    ],
    [
     "Class midpoint",
     "A point that divides a class into two equal parts: \\(\\frac{\\text{lower limit}+\\text{upper limit}}{2}\\)."
    ],
    [
     "Relative frequency and percentage",
     "Relative frequency = \\(\\frac{f}{\\sum f}\\). Percentage = relative frequency × 100."
    ],
    [
     "Histogram",
     "Classes on the horizontal axis, frequencies (or relative frequencies, or percentages) on the vertical axis, adjacent bars with no gap."
    ],
    [
     "Frequency polygon",
     "Dots above the class midpoints at the height of the frequency, plus a class of zero frequency at each end, joined with straight lines."
    ],
    [
     "Ogive",
     "A curve drawn for a cumulative frequency distribution: values on the horizontal axis, cumulative frequencies on the vertical axis."
    ],
    [
     "Bar chart or pie chart",
     "Both display qualitative data. Bar chart: one bar per category with gaps. Pie chart: angle = 360° × relative frequency."
    ]
   ],
   "qa": [
    [
     "Construct a stem and leaf plot for the ATM data: 43, 55, 36, 43, 29, 67, 70, 41, 38, 50, 39, 62, 58, 55, 63, 44, 57, 24, 80, 59, 29, 46, 39, 48, 68, 77, 32, 50, 67, 56.",
     "Stem = tens, leaf = units. Sorted plot, row by row: stem 2, leaves 4 9 9; stem 3, leaves 2 6 8 9 9; stem 4, leaves 1 3 3 4 6 8; stem 5, leaves 0 0 5 5 6 7 8 9; stem 6, leaves 2 3 7 7 8; stem 7, leaves 0 7; stem 8, leaf 0. Check: 3 + 5 + 6 + 8 + 5 + 2 + 1 = 30 values.",
     "Lecture example"
    ],
    [
     "Construct a frequency distribution table for the iPods data (30 days, smallest value 5, largest value 29) using 5 classes. Write every step.",
     "(1) Number of classes: 5. (2) Width: \\(\\frac{29-5}{5}=4.8\\), rounded to 5. (3) Starting point: 5, the smallest value. The classes are 5-, 10-, 15-, 20-, 25-30. (4) Tally each value in its class. (5) Frequencies: 3, 6, 8, 8, 5. Total: 30, the number of days.",
     "Lecture example"
    ],
    [
     "What is statistics? What are its two types?",
     "Statistics is the science of collecting, organizing, presenting, analyzing, and interpreting numerical data for the purpose of assisting in making a more effective decision. Types: descriptive statistics (methods of organizing, summarizing, and presenting data in an informative way) and inferential statistics (methods used to determine something about a population based on a sample: estimation and testing of hypothesis).",
     "Book exercise"
    ],
    [
     "Explain the difference between a sample and a population, and between a parameter and a statistic. Give an example.",
     "A population is the collection of all individuals, objects, or measurements of interest; a sample is a portion of it. A parameter is a descriptive measure of a population; a statistic is a descriptive measure of a sample. Example: all 5 million Florida voters are the population, and the 765 voters asked on election day are a sample. The average age of all the voters is a parameter; the average age of the 765 is a statistic.",
     "Book exercise"
    ],
    [
     "Explain the difference between a discrete and a continuous variable, with an example of each.",
     "Both are quantitative. A discrete variable can only assume certain values, usually with gaps between them, and its values are countable: the number of students in a section. A continuous variable can assume any value within a specified range: the time a student needs to finish an exam.",
     "Book exercise"
    ],
    [
     "List the four levels of measurement and give an example of each level.",
     "(1) Nominal: categories that cannot be arranged in any particular order, such as eye color. (2) Ordinal: arranged in some order but the differences are meaningless, such as the ranks in a taste test. (3) Interval: the differences are meaningful but there is no natural zero, such as temperature in Fahrenheit. (4) Ratio: like interval with a true zero, such as salary.",
     "Book exercise"
    ],
    [
     "The marks of 50 students run from 30 to 98. Using 7 classes and 30 as the lower limit of the first class, the counts are 3, 5, 10, 14, 10, 5, 3. Show the class width, the relative frequencies, and the points of the polygon.",
     "Width: \\(\\frac{98-30}{7}=9.71\\), rounded to 10. Classes: 30-, 40-, 50-, 60-, 70-, 80-, 90-100. Relative frequencies (f ÷ 50): 0.06, 0.10, 0.20, 0.28, 0.20, 0.10, 0.06; their sum is 1. Polygon: (25, 0), (35, 3), (45, 5), (55, 10), (65, 14), (75, 10), (85, 5), (95, 3), (105, 0).",
     "Book exercise"
    ],
    [
     "A sample of 30 answers gives A: 8, B: 8, C: 14. Find the relative frequency and percentage of each category. What percentage belongs to A or C?",
     "A: \\(\\frac{8}{30}=0.267\\) (26.7%). B: \\(\\frac{8}{30}=0.267\\) (26.7%). C: \\(\\frac{14}{30}=0.467\\) (46.7%). A or C: \\(\\frac{8+14}{30}=\\frac{22}{30}=0.733\\), that is 73.3%.",
     "Book exercise"
    ],
    [
     "Sixteen customers pay by check (5), cash (4), credit card (4), debit card (2) and other (1). Find the angles of the pie chart.",
     "Angle = 360° × f/16. Check: 360 × 0.3125 = 112.5°. Cash: 360 × 0.25 = 90°. Credit card: 90°. Debit card: 360 × 0.125 = 45°. Other: 360 × 0.0625 = 22.5°. Sum: 360°.",
     "Book exercise"
    ],
    [
     "An ATM was used these numbers of times in 30 days: 50, 38, 41, 70, 67, 29, 43, 36, 55, 43, 95, 80, 24, 57, 44, 63, 55, 58, 62, 39, 56, 67, 50, 32, 77, 68, 48, 39, 46, 29. Construct a frequency distribution with six classes starting at 20, then the relative and cumulative frequencies and the points of the polygon. Why does the width 12 not work?",
     "Width: \\(\\frac{95-24}{6}=11.83\\), about 12. But starting at 20, six classes of width 12 end at 20 + 6(12) = 92, so the value 95 falls in no class (only 29 values are counted). Take width 13 ‡: the classes run from 20 to 98. Classes: 20-, 33-, 46-, 59-, 72-, 85-98. Frequencies: 4, 8, 9, 6, 2, 1 (total 30). Relative frequencies: 0.13, 0.27, 0.30, 0.20, 0.07, 0.03. Ascending cumulative: less than 20: 0, less than 33: 4, less than 46: 12, less than 59: 21, less than 72: 27, less than 85: 29, less than 98: 30. Polygon: (13.5, 0), (26.5, 4), (39.5, 8), (52.5, 9), (65.5, 6), (78.5, 2), (91.5, 1), (104.5, 0). Always check that the last class contains the largest value.",
     "Book exercise"
    ],
    [
     "A professor is interested in the average mark of the third-grade students of the Faculty of Commerce, Cairo University, who took the exam of the principles of economics in 2018-2019. Describe the population and the variable. If the mark of every student is recorded, is this a population survey or a sample survey?",
     "Population: all the third-grade students of the faculty who took this exam in 2018-2019. Variable: the mark of the student in the exam (quantitative). Because the mark of every student is recorded and nobody is left out, it is a population survey (a census ‡), so the average found is a parameter. It would be a sample survey if only some of the students were taken.",
     "Book exercise"
    ],
    [
     "The number of vehicles owned by 40 households: 5, 1, 1, 2, 0, 1, 1, 2, 1, 1, 1, 3, 3, 0, 2, 5, 1, 2, 3, 4, 2, 1, 2, 2, 1, 2, 2, 1, 1, 1, 4, 2, 1, 1, 2, 1, 1, 4, 1, 3. Construct a frequency distribution table using single-valued classes.",
     "A single-valued class holds one value only, which suits discrete data with few different values. Vehicles 0: 2 households; 1: 18; 2: 11; 3: 4; 4: 3; 5: 2. Check: 2 + 18 + 11 + 4 + 3 + 2 = 40.",
     "Book exercise"
    ]
   ],
   "quiz": [
    {
     "q": "A point that divides a class into two equal parts",
     "o": [
      [
       "Class mid-point",
       "Correct. The class midpoint is the average of the lower and the upper limit, exactly in the middle of the class."
      ],
      [
       "Point",
       "Too general: any point can lie in a class. Only the midpoint divides it into two equal halves."
      ],
      [
       "Mode",
       "The mode is the most frequent value of a data set (Lecture 6); it need not be in the middle of any class."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "………… can only assume certain values and there are usually \"gaps\" between values.",
     "o": [
      [
       "Data",
       "Data are the collected facts of any type; the sentence is the definition of one kind of variable."
      ],
      [
       "Discrete variable",
       "Correct. A discrete variable takes separate, countable values, such as the number of bedrooms."
      ],
      [
       "Continuous variable",
       "A continuous variable is the opposite: it can assume any value within a specified range, with no gaps."
      ],
      [
       "Value",
       "A value is one reading of a variable (for example 3), not a type of variable with gaps."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "Target population is the collection of all elements whose characteristics are being studied. It consists of all the items or individuals about which you want to reach conclusions.",
     "o": [
      [
       "True",
       "Correct. This is the book's definition: all the elements we want to draw conclusions about, not only the ones we asked."
      ],
      [
       "False",
       "The statement matches the glossary. It would be false only if it described a portion of the elements, which is a sample."
      ]
     ],
     "a": 0,
     "src": "Revision 2023"
    },
    {
     "q": "Qualitative variable is a variable that cannot assume numerical value but is classified into two or more categories.",
     "o": [
      [
       "True",
       "Correct. Gender, eye color and method of payment are answered with a category, not with a number."
      ],
      [
       "False",
       "The definition is right. The variable measured with numbers is the quantitative one."
      ]
     ],
     "a": 0,
     "src": "Revision 2023"
    },
    {
     "q": "Quantitative variable is a variable that can be measured numerically.",
     "o": [
      [
       "True",
       "Correct. Age, salary and number of defective items are all reported as numbers."
      ],
      [
       "False",
       "Only a qualitative variable cannot be measured with numbers; a quantitative one is numeric by definition."
      ]
     ],
     "a": 0,
     "src": "Revision 2023"
    },
    {
     "q": "Inferential statistics is a collection of methods that help make decisions about a population based on sample results.",
     "o": [
      [
       "True",
       "Correct. Going from the results of a sample to a decision about the population is inference."
      ],
      [
       "False",
       "The statement is the glossary definition. Descriptive statistics is the type that stops at describing the data."
      ]
     ],
     "a": 0,
     "src": "Revision 2023"
    },
    {
     "q": "The iPods data have smallest value 5 and largest value 29. With 5 classes, the approximate class width before rounding is",
     "o": [
      [
       "5.8",
       "This is 29 ÷ 5: the smallest value was not subtracted from the largest one."
      ],
      [
       "6.8",
       "This is (29 + 5) ÷ 5: the values were added instead of subtracted."
      ],
      [
       "4.8",
       "Correct. \\(\\frac{29-5}{5}=\\frac{24}{5}=4.8\\), which the lecture rounds to 5."
      ],
      [
       "24",
       "This is the range 29 − 5; it still has to be divided by the number of classes."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In the stem and leaf plot of the ATM data the first row is 2 | 4 9 9. What does this row say?",
     "o": [
      [
       "The machine was used 2, 4, 9 and 9 times on four days",
       "The number before the line is not a value; it is the stem (tens) shared by the three leaves."
      ],
      [
       "The machine was used 24, 29 and 29 times on three days",
       "Correct. Stem 2 is the tens and each leaf is the units of one value: 24, 29, 29."
      ],
      [
       "The machine was used 42, 92 and 92 times on three days",
       "The digits are reversed: the stem is the first digit, and the leaf follows it."
      ],
      [
       "The class 20 to 29 has a frequency of 22",
       "4 + 9 + 9 = 22 adds the leaves; the frequency is the number of leaves, which is 3."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "A factory has 1200 workers. The manager records the age of 90 of them and finds an average of 34 years. The number 34 is a",
     "o": [
      [
       "statistic",
       "Correct. It is a descriptive measure of the 90 workers, and they are a sample."
      ],
      [
       "parameter",
       "A parameter would be the average age of all 1200 workers, the whole population."
      ],
      [
       "population",
       "The population is the group of all 1200 workers, not a number computed from some of them."
      ],
      [
       "class midpoint",
       "A midpoint is the middle of a class in a frequency table; there are no classes here."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of these uses descriptive statistics only?",
     "o": [
      [
       "Using 200 voters to predict who will win the election",
       "A prediction about all voters from some of them is statistical inference."
      ],
      [
       "Testing a claim about all light bulbs using 50 bulbs",
       "Testing of hypothesis belongs to inferential statistics."
      ],
      [
       "Estimating the average income of a city from 300 families",
       "Estimation of a population value from a sample is inferential."
      ],
      [
       "Drawing a chart of the sales of a shop in four quarters",
       "Correct. The chart presents the data we have and claims nothing about anything larger."
      ]
     ],
     "a": 3
    },
    {
     "q": "The temperature in Fahrenheit is an example of which level of measurement?",
     "o": [
      [
       "Nominal",
       "Nominal data are categories without order, such as eye color. Temperatures have order and distance."
      ],
      [
       "Ordinal",
       "Ordinal data have order but meaningless differences; a difference of 10 degrees does have a meaning."
      ],
      [
       "Interval",
       "Correct. Differences are meaningful but there is no natural zero: 0 °F does not mean no heat."
      ],
      [
       "Ratio",
       "Ratio needs a true zero that means none; 0 °F is only a point on the scale."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which variable is continuous?",
     "o": [
      [
       "The number of files in a folder",
       "Files are counted 0, 1, 2, ... with gaps between the values, so this is discrete."
      ],
      [
       "The time a program takes to finish",
       "Correct. Time is measured and can be any value within a range, such as 2.37 seconds."
      ],
      [
       "The number of errors in a page of code",
       "Errors are counted as whole numbers, so the variable is discrete."
      ],
      [
       "The operating system of a laptop",
       "This is a category, so it is qualitative; it is neither discrete nor continuous."
      ]
     ],
     "a": 1
    },
    {
     "q": "A data set runs from 14 to 62. We want 6 classes. The approximate class width is",
     "o": [
      [
       "10.3",
       "This is 62 ÷ 6: the smallest value 14 was forgotten."
      ],
      [
       "48",
       "This is the difference 62 − 14; it must still be divided by the 6 classes."
      ],
      [
       "12.7",
       "This is (62 + 14) ÷ 6: the two values were added."
      ],
      [
       "8",
       "Correct. Largest minus smallest, divided by the number of classes: \\(\\frac{62-14}{6}=\\frac{48}{6}=8\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The classes of a table are 10-, 15-, 20-, 25-30. In which class do we count the value 20?",
     "o": [
      [
       "In the class 20-",
       "Correct. 20- means from 20 up to less than 25, so 20 is its first value."
      ],
      [
       "In the class 15-",
       "15- means from 15 up to less than 20, so 20 itself is not in it."
      ],
      [
       "In both 15- and 20-",
       "A value is counted once only; otherwise the frequencies would add to more than n."
      ],
      [
       "In neither class",
       "Every value of the data must belong to one class; 20 starts the class 20-."
      ]
     ],
     "a": 0
    },
    {
     "q": "A class has frequency 9 in a sample of 36 values. Its relative frequency is",
     "o": [
      [
       "4",
       "The division is upside down: 36 ÷ 9. A relative frequency can never be more than 1."
      ],
      [
       "0.33",
       "This is 9 ÷ 27: the class was divided by the other values and not by the total."
      ],
      [
       "0.25",
       "Correct. Class frequency divided by the sum of all frequencies: \\(\\frac{f}{\\sum f}=\\frac{9}{36}=0.25\\), that is 25%."
      ],
      [
       "0.09",
       "9 was divided by 100; the divisor must be the sum of the frequencies, 36."
      ]
     ],
     "a": 2
    },
    {
     "q": "The classes are 8-, 12-, 16-, 20-24. The dot of the frequency polygon for the class 12- is placed above",
     "o": [
      [
       "12",
       "This is the lower limit of the class; the polygon uses the middle of the class."
      ],
      [
       "14",
       "Correct. The midpoint is \\(\\frac{12+16}{2}=14\\), and the dot is above the midpoint."
      ],
      [
       "16",
       "This is where the class ends; upper limits are used for the ascending ogive, not for the polygon."
      ],
      [
       "4",
       "This is the class width 16 − 12, not a position on the axis."
      ]
     ],
     "a": 1
    },
    {
     "q": "A population is always finite, so it can always be listed completely.",
     "o": [
      [
       "True",
       "The lecture says a population is frequently very large and sometimes infinite, so it cannot always be listed."
      ],
      [
       "False",
       "Correct. A population is frequently very large; sometimes it is infinite."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the advantage of a stem-and-leaf display over a frequency distribution?",
     "o": [
      [
       "It can be used for qualitative data",
       "It is constructed only for quantitative data, because each number is split into digits."
      ],
      [
       "It always uses exactly five classes",
       "The number of stems depends on the range of the data; nothing fixes it at five."
      ],
      [
       "It needs no ordering of the numbers",
       "The leaves are ordered numerically on each branch, so ordering is one of its steps."
      ],
      [
       "It keeps every individual observation",
       "Correct. Each original value can be read back; a frequency table shows only the count in a class."
      ]
     ],
     "a": 3
    },
    {
     "q": "Element or member is a specific subject or object in a sample or population.",
     "o": [
      [
       "True",
       "Correct. This is the definition in the course book glossary: a specific subject or object included in a sample or population. (L1; course book chapter I)"
      ],
      [
       "False",
       "The sentence repeats the glossary definition of an element, so there is nothing wrong in it."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "A frequency distribution records data grouped into classes and the number of observations that fell into each group.",
     "o": [
      [
       "True",
       "Correct. A frequency distribution shows the classes with the count of values in each one. (L1, Frequency distribution)"
      ],
      [
       "False",
       "The two parts of the definition are both there: the classes and the number of observations in each class."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A, Midterm 2021/22 Model B"
    },
    {
     "q": "The sample is a portion of the population.",
     "o": [
      [
       "True",
       "Correct. A sample is a part of the population selected for study. (L1, Population and sample)"
      ],
      [
       "False",
       "The population is all the elements of interest, and the sample is the part of it that we actually study."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    }
   ]
  },
  {
   "n": 2,
   "title": "Probability: Events and Rules",
   "notes": [
    {
     "h": "Experiment, outcome and sample space",
     "pts": [
      "<b>Experiment</b>: any process of observation that has an uncertain outcome. (Revision 2: any process that yields a measurement or observation. Course book: a chance process that leads to the occurrence of one and only one of several possible outcomes.)",
      "<b>Outcome</b>: any particular result of an experiment (the result of a single trial).",
      "<b>Sample space</b>: the collection of the all outcomes for an experiment. It is denoted by <b>S</b> (the course book also writes \\(\\Omega\\)). The elements of a sample space are called <b>sample points</b>.",
      "Inspecting a tennis ball: \\[S=\\{good,\\ defective\\}\\]",
      "<b>Example 1</b>: two employees are selected at random and we observe whether each one is a man (M) or a woman (W). There are four final outcomes: \\[S=\\{(M,M),(M,W),\\]\\[(W,M),(W,W)\\}\\]",
      "<b>How many outcomes?</b> (course book) If one trial has N results and we repeat it m times, the number of outcomes is \\[N^m\\] Three tosses of a coin: \\(2^3=8\\).",
      "Three tosses: S = {HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}. A <b>tree diagram</b> gives the same list: from every branch draw one branch for H and one for T."
     ],
     "table": [
      [
       "Experiment",
       "Sample space",
       "Number"
      ],
      [
       "One toss of a coin",
       "{H, T}",
       "2"
      ],
      [
       "Two tosses",
       "{HH, HT, TH, TT}",
       "4"
      ],
      [
       "Three tosses",
       "{HHH, HHT, ..., TTT}",
       "8"
      ],
      [
       "One roll of a die",
       "{1, 2, 3, 4, 5, 6}",
       "6"
      ],
      [
       "Two dice",
       "{(1,1), (1,2), ..., (6,6)}",
       "36"
      ]
     ],
     "fig": [
      "st-slots"
     ],
     "figAt": {
      "st-slots": 5
     },
     "figH": {
      "st-slots": "One slot for every trial: count the outcomes"
     }
    },
    {
     "h": "Events: simple, compound, impossible, sure",
     "pts": [
      "<b>Event</b>: a collection of one or more of the outcomes for an experiment. We denote an event by a capital letter. If E denotes a particular event, then \\(P(E)\\) denotes the probability that the event E will occur.",
      "<b>Simple event</b>: an event that includes <b>one and only one</b> of the (final) outcomes for an experiment. It is usually denoted by \\(E_i\\). Example: getting {1} with a die.",
      "<b>Compound event</b>: a collection of <b>more than one</b> outcome for an experiment. Example: an even number with a die, {2, 4, 6}.",
      "<b>Impossible event</b>: an event that cannot occur (it contains no element), such as the number 7 with one die. <b>Certain (sure) event</b>: it includes all the elements of the space, such as a number less than 7 with one die.",
      "The book's list also has <b>mutually exclusive events</b> and <b>independent events</b> (the occurrence of one event does not affect the occurrence of another). The first is explained below and the second in Lecture 3.",
      "<b>Random experiment, sample space, event together</b> (book): pick a person in this class at random. The experiment is the picking, the sample space is all people in the class, and the event A = all males in the class. A <b>occurs</b> if the outcome is a member of the set A, that is, if the person we pick is male.",
      "<b>Exam trap</b>: \"one or more outcomes\" is the definition of an <b>event</b>. The printed key of the 2021/2022 midterm accepted \"one or more\" for a compound event, but the lecture says \"more than one\"."
     ]
    },
    {
     "h": "Probability and its properties",
     "pts": [
      "<b>The probability of an event</b> is a number that measures the chance, or likelihood, that the event will occur when the experiment is carried out.",
      "<b>Property 1</b>: the probability of an event is greater than or equal to zero and less than or equal to one: \\[0\\le P(E)\\le 1\\] So −1.5 or 1.2 can never be a probability.",
      "Impossible event M (the event M never occurs): \\(P(M)=0\\). Sure event C (the event C is certain to occur): \\(P(C)=1\\).",
      "The closer \\(P(E)\\) is to one, the higher the likelihood that E will occur; the closer it is to zero, the smaller the likelihood. (The slide writes \"the event A\" once in this sentence; it means E ‡.)",
      "<b>Property 2</b>: the sum of the probabilities of all simple events (final outcomes) for an experiment is always 1: \\[\\sum P(E_i)=P(E_1)+P(E_2)\\]\\[+P(E_3)+\\cdots=1\\]",
      "One toss: \\(P(H)+P(T)=1\\). Two tosses: \\[P(HH)+P(HT)\\]\\[+P(TH)+P(TT)=1\\]",
      "<b>Biased coin</b> (Revision ONLINE 2023): if \\(P(H)=\\frac{2}{3}\\), then \\(P(T)=1-\\frac{2}{3}=\\frac{1}{3}\\). The two sides are not equally likely, but the sum is still 1."
     ]
    },
    {
     "h": "The classical probability rule",
     "pts": [
      "When all outcomes are <b>equally likely</b>: \\[P(E)=\\frac{n(E)}{n(S)}\\] that is, the number of favorable outcomes over the total number of outcomes for the experiment.",
      "<b>Example 2</b>: one toss of a coin, S = {H, T}: \\[P(head)=\\frac{1}{2},\\quad P(tail)=\\frac{1}{2}\\]",
      "<b>Example 3</b>: an even number in one roll of a die. S = {1, 2, 3, 4, 5, 6} and A = {2, 4, 6}: \\[P(A)=\\frac{3}{6}=\\frac{1}{2}\\] The odd number (book) is {1, 3, 5}, also \\(\\frac{3}{6}\\).",
      "<b>Count the favorable ones carefully</b> (Revision 1 and Sheet 2): x is chosen from −2, −1, 0, 1, 2. For \\(x^2>0\\) every number works except 0, so \\(P=\\frac{4}{5}\\).",
      "<b>From a probability to a number of items</b>: number = probability × total. Bad eggs with probability 0.05 in a lot of 680: \\(0.05\\times 680=34\\). Lottery probability \\(\\frac{8}{100}\\) with 6000 tickets sold: \\(0.08\\times 6000=480\\) tickets (not 750).",
      "<b>Pens</b> (Sheet 2): 144 pens, 20 defective. Good pens = 144 − 20 = 124, so \\(P(good)=\\frac{124}{144}=\\frac{31}{36}\\).",
      "<b>Book exercises 1 and 2</b>: 28 of 44 cars have GPS: \\(\\frac{28}{44}=0.636\\); without GPS \\(\\frac{16}{44}=0.364\\). A class of 35 (13 seniors, 9 juniors, 8 sophomores, 5 freshmen): junior \\(\\frac{9}{35}=0.257\\), freshman \\(\\frac{5}{35}=0.143\\)."
     ]
    },
    {
     "h": "Three approaches to probability (course book)",
     "pts": [
      "The three conceptual approaches are (1) <b>classical</b> probability, (2) the <b>relative frequency</b> concept, also called empirical probability, (3) <b>subjective</b> probability. Classical and empirical are <b>objective</b>.",
      "<b>Classical</b>: uses sample spaces to determine the numerical probability that an event will happen. It assumes that all outcomes in the sample space are equally likely to occur.",
      "<b>Empirical</b>: the probability of an event happening is the fraction of the time similar events happened in the past. It relies on actual experience.",
      "It is based on the <b>law of large numbers</b>: if an experiment is repeated again and again, the probability from the relative frequency approaches the actual or theoretical probability. More observations give a more accurate estimate.",
      "<b>Book example</b>: 3 of 113 space missions ended in disaster, so 110 were successful. The probability that a future mission is successful: \\[\\frac{110}{113}=0.973\\]",
      "<b>Subjective</b>: the probability assigned to an event based on subjective judgment, experience, information and belief. It is used when the outcomes are not equally likely and the experiment cannot be repeated to generate data."
     ],
     "table": [
      [
       "Approach",
       "Kind",
       "Based on"
      ],
      [
       "Classical",
       "Objective",
       "Equally likely outcomes"
      ],
      [
       "Empirical",
       "Objective",
       "Relative frequencies"
      ],
      [
       "Subjective",
       "Subjective",
       "Available information"
      ]
     ],
     "fig": [
      "st-longrun"
     ],
     "figAt": {
      "st-longrun": 3
     },
     "figH": {
      "st-longrun": "Repeat 1000 times: the frequency settles (our simulation)"
     }
    },
    {
     "h": "Mutually exclusive events",
     "pts": [
      "Two events A and B are <b>mutually exclusive</b> if they have no sample space outcomes in common. Events A and B cannot occur together, and thus \\[P(A\\cap B)=0\\] In sets: \\(A\\cap B=\\varnothing\\).",
      "The figure: two <b>separate</b> circles inside the rectangle S. If the events can occur together, the circles overlap. Book example: male and female in the same person.",
      "<b>Example 4</b>: in a sample of 460 persons, 120 own stocks (A), 155 own bonds (B), 225 own neither (C), and 40 own both stocks and bonds. One person is selected at random.",
      "<b>A and B are not</b> mutually exclusive: if the selected person is one of the 40 who own both, A and B both happen.",
      "<b>A and C are</b> mutually exclusive, and <b>B and C are</b> mutually exclusive: they have no common outcomes. Check of the numbers: \\(120+155-40=235\\) and \\(235+225=460\\).",
      "<b>Lawyers and commodities</b> (Revision 2): in the investment table the cell lawyer and commodities is 0, so \\(P(A\\cap B)=0\\) and the two events are mutually exclusive. In a table, look for a <b>zero cell</b>. Two different rows (or two different columns) are always mutually exclusive."
     ]
    },
    {
     "h": "Intersection, union and the rules of addition",
     "pts": [
      "<b>Intersection</b> \\(A\\cap B\\): the event consisting of the outcomes belonging to <b>both</b> A and B. \\(P(A\\cap B)\\) is the probability that both will simultaneously occur. The word is <b>and</b>.",
      "<b>Union</b> \\(A\\cup B\\): the event consisting of the outcomes belonging to <b>either</b> A or B. \\(P(A\\cup B)\\) is the probability that either A or B will occur. The word is <b>or</b>; the outcomes in both are included.",
      "<b>General rule of addition</b> (always true): \\[P(A\\ or\\ B)=P(A)+P(B)\\]\\[\\quad-P(A\\ and\\ B)\\] The common part is counted twice in \\(P(A)+P(B)\\), so we subtract it once.",
      "<b>Special rule of addition</b> (only for mutually exclusive events): \\[P(A\\ or\\ B)=P(A)+P(B)\\]",
      "<b>Book example</b>: 16% of first-year students fail chemistry, 11% fail math and 5% fail both. At least one of the courses means the union: \\[0.16+0.11-0.05=0.22\\]",
      "<b>Book exercise 3</b>: (a) \\(0.58+0.66-0.57=0.67\\). (b) \\(0.72+0.42-0.39=0.75\\). <b>Exercise 4</b> (mutually exclusive): (a) \\(0.47+0.32=0.79\\). (b) \\(0.16+0.59=0.75\\).",
      "<b>Three events</b> (book reference list): \\[P(A\\cup B\\cup C)=P(A)+P(B)+P(C)\\]\\[-P(A\\cap B)-P(A\\cap C)\\]\\[-P(B\\cap C)+P(A\\cap B\\cap C)\\]"
     ],
     "formula": [
      "and  ->  intersection  ->  the common part",
      "or   ->  union  ->  add, minus the common part",
      "not  ->  complement  ->  1 - P"
     ],
     "fig": [
      "st-sets"
     ],
     "figAt": {
      "st-sets": 1
     },
     "figH": {
      "st-sets": "And, or, not: events of one die as sets"
     }
    },
    {
     "h": "Playing cards",
     "pts": [
      "A deck has <b>52 cards</b>: 4 suits of 13 cards. Spades and clubs are black (26), hearts and diamonds are red (26). There are 4 of each rank. <b>Face cards</b>: jack, queen, king: 3 in every suit, 12 in all.",
      "<b>Example 6</b>, a jack: \\(\\frac{4}{52}\\). A spade: \\(\\frac{13}{52}\\).",
      "A jack <b>or an ace</b>: no card is both, so \\[\\frac{4}{52}+\\frac{4}{52}-\\frac{0}{52}=\\frac{8}{52}\\]",
      "A jack <b>or a spade</b>: the jack of spades is both, so subtract it once: \\[\\frac{4}{52}+\\frac{13}{52}-\\frac{1}{52}=\\frac{16}{52}\\]",
      "<b>Heart or face card</b> (Midterm 2021/2022 and Final 2022/2023): \\[\\frac{13}{52}+\\frac{12}{52}-\\frac{3}{52}=\\frac{22}{52}=\\frac{11}{26}\\] which is 0.423. The wrong value 0.4807 is \\(\\frac{25}{52}\\): the 3 face cards of hearts counted twice.",
      "<b>And</b> with cards: a jack and red = 2 cards, \\(\\frac{2}{52}=\\frac{1}{26}\\). A king of a black suit = 2 cards, \\(\\frac{1}{26}\\).",
      "<b>Or</b> with different ranks: king or queen \\(\\frac{8}{52}=\\frac{2}{13}\\). Ace, king or ten \\(\\frac{12}{52}=0.2308\\) (the paper cuts it to 0.2307). Face card \\(\\frac{12}{52}=\\frac{3}{13}\\). An ace or a queen alone \\(\\frac{4}{52}=\\frac{1}{13}\\)."
     ],
     "fig": [
      "st-cards"
     ],
     "figAt": {
      "st-cards": 4
     },
     "figH": {
      "st-cards": "A or B in the deck: who was counted twice?"
     }
    },
    {
     "h": "Two dice: the 36 outcomes",
     "pts": [
      "<b>Example 8</b>: roll two dice (or one die twice). The table has 6 × 6 = <b>36</b> equally likely pairs: the row is the first die and the column is the second die. (3,4) and (4,3) are two different outcomes; (4,4) is one.",
      "<b>Sum = 9</b>: (3,6), (4,5), (5,4), (6,3): \\(\\frac{4}{36}\\).",
      "<b>Sum = 5 or 11</b>: the two sums cannot happen together: \\[\\frac{4}{36}+\\frac{2}{36}=\\frac{6}{36}\\]",
      "E = the first die is even, O = the second die is odd. <b>E and O</b>: 3 × 3 = 9 pairs, \\[P(E\\cap O)=\\frac{9}{36}\\]",
      "<b>E or O</b>: \\[\\frac{18}{36}+\\frac{18}{36}-\\frac{9}{36}=\\frac{27}{36}\\]",
      "<b>Both dice are the same number</b>: (1,1) to (6,6): \\(\\frac{6}{36}\\). One named double such as (6,6) or (3,3) is only \\(\\frac{1}{36}\\).",
      "The last question of the example (sum 8 <b>given</b> that the first die is even) is conditional probability: see Lecture 3.",
      "<b>Shortcut</b>: the number of pairs rises from 1 (sum 2) to 6 (sum 7), then falls back to 1 (sum 12). The table above has all of them. <b>Prime sum</b> (Revision 1): sums 2, 3, 5, 7, 11: \\[\\frac{1+2+4+6+2}{36}=\\frac{15}{36}=\\frac{5}{12}\\]"
     ],
     "table": [
      [
       "Sum",
       "Pairs",
       "P"
      ],
      [
       "2 or 12",
       "1 each",
       "1/36 each"
      ],
      [
       "3 or 11",
       "2 each",
       "2/36 each"
      ],
      [
       "4 or 10",
       "3 each",
       "3/36 each"
      ],
      [
       "5 or 9",
       "4 each",
       "4/36 each"
      ],
      [
       "6 or 8",
       "5 each",
       "5/36 each"
      ],
      [
       "7",
       "6",
       "6/36"
      ]
     ],
     "fig": [
      "st-dice-grid"
     ],
     "figAt": {
      "st-dice-grid": 0
     },
     "figH": {
      "st-dice-grid": "The 36 pairs: pick an event or tap your own"
     }
    },
    {
     "h": "The complement rule and coins",
     "pts": [
      "<b>Complement of A</b>: the event that A does not occur, written \\(\\overline{A}\\). It contains all the outcomes in S that do not belong to A. In the figure it is everything in the rectangle outside the circle A.",
      "<b>Complement rule</b>: \\[P(A)+P(\\overline{A})=1\\]\\[P(A)=1-P(\\overline{A})\\]",
      "<b>Examples</b>: \\(P(E)=0.07\\) gives \\(P(not\\ E)=0.93\\). A working computer has probability 0.7, so a defective one has \\(1-0.7=0.3\\) (not 0.2).",
      "<b>Neither ... nor</b> is the complement of <b>or</b>. Box with 8 orange, 7 white, 6 blue: neither orange nor blue means white: \\[1-\\frac{8+6}{21}=\\frac{7}{21}=\\frac{1}{3}\\]",
      "<b>At least one</b> = 1 − P(none). Three coins, at least one head: only TTT has no head: \\[1-\\frac{1}{8}=\\frac{7}{8}\\]",
      "<b>Two tosses</b> (board example), S = {HH, HT, TH, TT}. At least one head: HH, HT, TH, \\(\\frac{3}{4}\\). At most one head: HT, TH, TT, \\(\\frac{3}{4}\\). Two tails: \\(\\frac{1}{4}\\).",
      "Complementary events are two events that together include all the outcomes and have no common outcome. So they are always mutually exclusive, but two mutually exclusive events are not always complementary (a 1 and a 2 on a die leave out 3, 4, 5, 6)."
     ]
    },
    {
     "h": "Contingency tables: marginal, joint, either-or",
     "pts": [
      "A <b>contingency table</b> classifies the same people (or items) by <b>two</b> characteristics, one in the rows and one in the columns, with totals at the edges.",
      "<b>Marginal probability</b>: the probability that any one single event used to define the table will occur. Use an <b>edge total</b>: \\[\\frac{\\text{row or column total}}{\\text{grand total}}\\]",
      "<b>Joint probability</b> \\(P(A\\cap B)\\): both A and B occur. Use the <b>inside cell</b> where the row meets the column, over the grand total.",
      "<b>Either-or</b>: row total + column total − the common cell, over the grand total. For two different rows (or two columns) the common part is 0.",
      "<b>Revision 2, Question 1</b> (the table above, 160 defective motors). (a) Measurement outside the limits: \\(\\frac{40}{160}=0.25\\).",
      "(b) Shift 3 and not misaligned: \\[\\frac{28}{160}-\\frac{5}{160}=\\frac{23}{160}=0.1437\\] This is a joint probability. The words \"produced by shift 3\" could also be read as \"given shift 3\"; then it is \\(\\frac{23}{28}=0.8214\\) ‡. The solved sheet uses 0.1437.",
      "(c) Misaligned <b>or</b> shift 1: \\[\\frac{53}{160}+\\frac{62}{160}-\\frac{23}{160}\\]\\[=\\frac{92}{160}=0.575\\] The solved sheet prints \\(\\frac{102}{160}=0.6375\\), a slip in the addition: 53 + 62 − 23 = 92 ‡."
     ],
     "table": [
      [
       "Shift",
       "Misaligned",
       "Missing",
       "Measurement",
       "Other",
       "Total"
      ],
      [
       "1",
       "23",
       "13",
       "12",
       "14",
       "62"
      ],
      [
       "2",
       "25",
       "15",
       "18",
       "12",
       "70"
      ],
      [
       "3",
       "5",
       "11",
       "10",
       "2",
       "28"
      ],
      [
       "Total",
       "53",
       "39",
       "40",
       "28",
       "160"
      ]
     ],
     "fig": [
      "st-ctable"
     ],
     "figAt": {
      "st-ctable": 3
     },
     "figH": {
      "st-ctable": "160 motors: row, column, and, or"
     }
    },
    {
     "h": "More solved tables",
     "pts": [
      "<b>Revision 2, Question 2</b> (table above: 331 clients, their business and main investment). (a) Neither a doctor nor a lawyer means a banker or other: \\[\\frac{129}{331}+\\frac{50}{331}=\\frac{179}{331}=0.5408\\] or \\(1-\\frac{72+80}{331}\\). (The sheet cuts it to 0.5407.)",
      "(b) Banker <b>and</b> commodities: the inside cell, \\(\\frac{5}{331}=0.015\\).",
      "(d) <b>Not</b> in stock options: the total of that column is 17, so \\[1-\\frac{17}{331}=\\frac{314}{331}=0.9486\\] The solved sheet used the wrong column, Stocks (130), and printed 0.3927; even with 130 the result would be 0.6073 ‡.",
      "(e) Lawyer and commodities: the cell is 0, so the two events are mutually exclusive. (Part c is conditional: Lecture 3.)",
      "<b>Revision ONLINE 2023, table of 900</b>: B1 row 100, 150, 50 (300); B2 row 220, 230, 150 (600); totals A1 = 320, A2 = 380, A3 = 200. Marginals: \\(\\frac{320}{900}\\), \\(\\frac{380}{900}\\), \\(\\frac{200}{900}\\), \\(\\frac{300}{900}\\), \\(\\frac{600}{900}\\).",
      "From the same table: \\[P(A_1\\cup A_3)=\\frac{320+200}{900}=0.58\\]\\[P(B_1\\cap A_3)=\\frac{50}{900}=0.056\\]\\[P(A_2\\cup B_2)=\\frac{380+600-230}{900}\\]\\[=\\frac{750}{900}=\\frac{5}{6}=0.83\\] (The sheet cuts the first two to 0.57 and 0.05.)",
      "<b>Table of 1100</b> (same revision): B1 row 223, 117, 160 (500); B2 row 212, 203, 185 (600); totals 435, 320, 345. \\[P(A_1\\cup A_2)=\\frac{435+320}{1100}=\\frac{755}{1100}\\]\\[P(A_3\\cup B_1)=\\frac{345+500-160}{1100}\\]\\[=\\frac{685}{1100}\\]\\[P(B_2\\cap A_3)=\\frac{185}{1100}\\]",
      "<b>Book exercise 5</b> (workers): 835 skilled and 165 unskilled in sections of 400, 500 and 100. First section \\(\\frac{400}{1000}=0.4\\), second \\(0.5\\), third \\(0.1\\). <b>Exercise 6</b>: 70 students: Business 30, Arts 35, others 5. \\(\\frac{30}{70}=0.429\\), \\(\\frac{35}{70}=0.5\\), Business or Arts \\(\\frac{65}{70}=0.929\\), others \\(\\frac{5}{70}=0.071\\)."
     ],
     "table": [
      [
       "Business",
       "Stocks",
       "Bonds",
       "Comm. paper",
       "Commod.",
       "Stock options",
       "Total"
      ],
      [
       "Doctors",
       "30",
       "25",
       "15",
       "2",
       "0",
       "72"
      ],
      [
       "Lawyers",
       "29",
       "34",
       "12",
       "0",
       "5",
       "80"
      ],
      [
       "Bankers",
       "50",
       "35",
       "29",
       "5",
       "10",
       "129"
      ],
      [
       "Others",
       "21",
       "14",
       "10",
       "3",
       "2",
       "50"
      ],
      [
       "Total",
       "130",
       "108",
       "66",
       "10",
       "17",
       "331"
      ]
     ]
    },
    {
     "h": "Finding an unknown: \"the sum is 1\"",
     "pts": [
      "A written question worth 10 marks in three finals. The method is always the same: (1) give the unknown a letter, (2) write the condition as an equation, (3) solve, (4) check that all the probabilities add to 1.",
      "<b>Type 1, a missing number of balls.</b> A bag has 8 red balls and w white ones, and P(white) is half of P(red): \\[\\frac{w}{8+w}=\\frac{1}{2}\\cdot\\frac{8}{8+w}\\]\\[w=4\\] Check: \\(\\frac{4}{12}+\\frac{8}{12}=1\\).",
      "<b>Type 2, balls are added.</b> 18 red, 13 blue, 9 yellow (40 balls); x red balls are added until P(red) = ½: \\[\\frac{18+x}{40+x}=\\frac{1}{2}\\]\\[36+2x=40+x,\\quad x=4\\] The total is now 44, so \\(P(yellow)=\\frac{9}{44}=0.2045\\). The number of yellow balls did not change, but the total did.",
      "<b>Type 3, outcomes that are not equally likely.</b> E1 is four times as likely as each of E2, E3, E4. Let each of the three be x: \\[4x+x+x+x=1\\]\\[x=\\frac{1}{7},\\quad P(E_1)=\\frac{4}{7}=0.571\\]",
      "<b>Common mistake</b>: writing \\(P(E_1)=4\\cdot\\frac{1}{4}\\). The four outcomes are not equally likely here, so the classical rule does not apply; use \"the sum is 1\"."
     ],
     "fig": [
      "st-add-balls"
     ],
     "figAt": {
      "st-add-balls": 2
     },
     "figH": {
      "st-add-balls": "Add red balls until P(red) is one half"
     }
    },
    {
     "h": "Choosing several people without replacement",
     "pts": [
      "<b>Revision 1</b>: the board of directors of Misr insurance company consists of eight men and four women. A four-member search committee is chosen at random. The same person cannot be chosen twice, so after every choice both the count and the total drop by 1.",
      "(1) All four are women: \\[\\frac{4}{12}\\times\\frac{3}{11}\\times\\frac{2}{10}\\times\\frac{1}{9}\\]\\[=\\frac{24}{11880}=0.002\\]",
      "(2) All four are men: \\[\\frac{8}{12}\\times\\frac{7}{11}\\times\\frac{6}{10}\\times\\frac{5}{9}\\]\\[=\\frac{1680}{11880}=0.1414\\]",
      "(3) Does the sum equal 1? <b>No</b>: \\(0.002+0.1414=0.1434\\). The two events do not cover the sample space: the committee can also be mixed (1, 2 or 3 women). \"All women\" and \"all men\" are mutually exclusive but not complementary. (The slides ask part 3 without printing its answer.)",
      "Multiplying along the choices is the <b>multiplication rule</b>; the full rule is in Lecture 3."
     ]
    }
   ],
   "cards": [
    [
     "Experiment",
     "Any process of observation that has an uncertain outcome."
    ],
    [
     "Sample space",
     "The collection of the all outcomes for an experiment, denoted by S. Its elements are called sample points."
    ],
    [
     "Event",
     "A collection of one or more of the outcomes for an experiment, denoted by a capital letter."
    ],
    [
     "Simple event and compound event",
     "Simple: includes one and only one of the final outcomes. Compound: a collection of more than one outcome."
    ],
    [
     "Probability of an event",
     "A number that measures the chance, or likelihood, that the event will occur when the experiment is carried out."
    ],
    [
     "The two properties of probability",
     "(1) \\(0\\le P(E)\\le 1\\). (2) The sum of the probabilities of all simple events is always 1."
    ],
    [
     "Impossible event and sure event",
     "Impossible event M never occurs: \\(P(M)=0\\). Sure event C is certain to occur: \\(P(C)=1\\)."
    ],
    [
     "Classical probability rule",
     "\\(P(E)=\\frac{n(E)}{n(S)}\\): favorable outcomes over the total number of outcomes, when the outcomes are equally likely."
    ],
    [
     "Empirical (relative frequency) probability",
     "The fraction of the time similar events happened in the past. It relies on actual experience and on the law of large numbers."
    ],
    [
     "Subjective probability",
     "The probability assigned to an event based on subjective judgment, experience, information and belief."
    ],
    [
     "Mutually exclusive events",
     "Two events that have no sample space outcomes in common; they cannot occur together, so \\(P(A\\cap B)=0\\)."
    ],
    [
     "Intersection and union",
     "\\(A\\cap B\\) (and): outcomes belonging to both A and B. \\(A\\cup B\\) (or): outcomes belonging to either A or B."
    ],
    [
     "General rule of addition",
     "\\(P(A\\ or\\ B)=P(A)+P(B)-P(A\\ and\\ B)\\). It is always true."
    ],
    [
     "Special rule of addition",
     "\\(P(A\\ or\\ B)=P(A)+P(B)\\), only when A and B are mutually exclusive."
    ],
    [
     "Complement rule",
     "\\(P(A)=1-P(\\overline{A})\\), where \\(\\overline{A}\\) is the event that A does not occur."
    ],
    [
     "At least one",
     "\\(P(\\text{at least one})=1-P(\\text{none})\\). Three coins, at least one head: \\(1-\\frac{1}{8}=\\frac{7}{8}\\)."
    ],
    [
     "Marginal and joint probability in a table",
     "Marginal: a row or column total over the grand total. Joint: the inside cell (row meets column) over the grand total."
    ],
    [
     "Number of outcomes when a trial is repeated",
     "\\(N^m\\): N results in one trial, m trials. Three coins: \\(2^3=8\\). Two dice: \\(6^2=36\\)."
    ],
    [
     "A deck of cards in numbers",
     "52 cards, 4 suits of 13, 26 red and 26 black, 4 of each rank, 12 face cards (jack, queen, king)."
    ],
    [
     "Two dice: number of pairs for each sum",
     "Sum 2 to 12: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 pairs out of 36."
    ]
   ],
   "qa": [
    [
     "A quality-control engineer summarized the type of defect of 160 defective motors by shift. Shift 1: 23 misaligned, 13 missing component, 12 measurement outside limits, 14 other (62). Shift 2: 25, 15, 18, 12 (70). Shift 3: 5, 11, 10, 2 (28). Totals: 53, 39, 40, 28. Find the probability that a defective motor (a) has a measurement outside its specification limits, (b) produced by shift 3 does not have a misaligned component, (c) has a misaligned component or was produced by shift 1.",
     "(a) \\(\\frac{40}{160}=0.25\\). (b) As the solved sheet reads it, shift 3 and not misaligned: \\[\\frac{28}{160}-\\frac{5}{160}=\\frac{23}{160}=0.1437\\] (c) General rule of addition: \\[\\frac{53}{160}+\\frac{62}{160}-\\frac{23}{160}\\]\\[=\\frac{92}{160}=0.575\\] The solved sheet prints 102/160 = 0.6375 for (c); 53 + 62 − 23 is 92, so 0.575 is the right value ‡.",
     "Revision 2"
    ],
    [
     "A questionnaire was sent to 331 clients (doctors 72, lawyers 80, bankers 129, others 50). Main investment: stocks 130, bonds 108, commercial paper 66, commodities 10, stock options 17. Bankers with commodities: 5. Lawyers with commodities: 0. Find (a) P(neither a doctor nor a lawyer), (b) P(banker and commodities), (c) P(main interest is not in stock options). (d) Are \"lawyer\" and \"commodities\" mutually exclusive?",
     "(a) \\(\\frac{129}{331}+\\frac{50}{331}=\\frac{179}{331}=0.5408\\), or \\(1-\\frac{152}{331}\\). (b) \\(\\frac{5}{331}=0.015\\). (c) \\(1-\\frac{17}{331}=\\frac{314}{331}=0.9486\\). (The solved sheet used the Stocks column by mistake and printed 0.3927 ‡.) (d) Yes: no client is in both, so \\(P(A\\cap B)=0\\).",
     "Revision 2"
    ],
    [
     "The board of directors of Misr insurance company consists of eight men and four women. A four-member search committee is to be chosen at random. 1) What is the probability that all four members will be women? 2) What is the probability that all four members will be men? 3) Does the sum of the probabilities for 1 and 2 equal 1? Explain.",
     "1) \\[\\frac{4}{12}\\times\\frac{3}{11}\\times\\frac{2}{10}\\times\\frac{1}{9}=\\frac{24}{11880}\\]\\[=0.002\\] 2) \\[\\frac{8}{12}\\times\\frac{7}{11}\\times\\frac{6}{10}\\times\\frac{5}{9}=\\frac{1680}{11880}\\]\\[=0.1414\\] 3) No. The sum is 0.1434, because the committee can also contain both men and women; the two events do not cover the whole sample space.",
     "Revision 1"
    ],
    [
     "Given a table with row B1 = 100, 150, 50 (total 300) and row B2 = 220, 230, 150 (total 600), with column totals A1 = 320, A2 = 380, A3 = 200 and grand total 900, find P(A1), P(B2), P(A1 or A3), P(B1 and A3) and P(A2 or B2).",
     "\\(P(A_1)=\\frac{320}{900}=0.356\\). \\(P(B_2)=\\frac{600}{900}=0.667\\). A1 and A3 are two different columns, so \\(P(A_1\\cup A_3)=\\frac{320+200}{900}=\\frac{26}{45}=0.578\\). \\(P(B_1\\cap A_3)=\\frac{50}{900}=\\frac{1}{18}=0.056\\). \\[P(A_2\\cup B_2)=\\frac{380+600-230}{900}\\]\\[=\\frac{750}{900}=\\frac{5}{6}=0.833\\]",
     "Revision ONLINE 2023"
    ],
    [
     "You roll two dice. Find the probability that: the sum = 9; the sum = 5 or 11; the first die is even and the second is odd; the first die is even or the second is odd; both dice show the same number.",
     "There are 36 equally likely pairs. Sum 9: \\(\\frac{4}{36}\\). Sum 5 or 11: \\(\\frac{4}{36}+\\frac{2}{36}=\\frac{6}{36}\\). Even and odd: \\(\\frac{9}{36}\\). Even or odd: \\(\\frac{18}{36}+\\frac{18}{36}-\\frac{9}{36}=\\frac{27}{36}\\). Same number: \\(\\frac{6}{36}\\).",
     "Lecture example"
    ],
    [
     "A card is drawn at random from a deck of cards. What is the probability that it is a jack, a spade, a jack or an ace, a jack or a spade?",
     "Jack \\(\\frac{4}{52}\\). Spade \\(\\frac{13}{52}\\). Jack or ace (mutually exclusive): \\(\\frac{4}{52}+\\frac{4}{52}=\\frac{8}{52}\\). Jack or spade: \\(\\frac{4}{52}+\\frac{13}{52}-\\frac{1}{52}=\\frac{16}{52}\\), because the jack of spades was counted twice.",
     "Lecture example"
    ],
    [
     "In a sample of 460 persons, 120 own stocks, 155 own bonds, 225 own neither, and 40 own both. A = owns stocks, B = owns bonds, C = owns neither. Which pairs of events are mutually exclusive? Find P(A or B).",
     "A and B are not mutually exclusive: 40 persons are in both. A and C are mutually exclusive, and B and C are mutually exclusive, because they have no common outcomes. \\(P(A\\cup B)=\\frac{120+155-40}{460}=\\frac{235}{460}=0.511\\). Check: \\(1-\\frac{225}{460}\\) gives the same value.",
     "Lecture example"
    ],
    [
     "There are 70 students in a sports club: 30 from the Faculty of Business Administration, 35 from the Faculty of Arts and the rest from other colleges. Find the probability that a randomly selected student is from Business, from Arts, from Business or Arts, and from another college.",
     "Business \\(\\frac{30}{70}=0.429\\). Arts \\(\\frac{35}{70}=0.5\\). The two are mutually exclusive, so Business or Arts is \\(\\frac{65}{70}=0.929\\). Another college: \\(1-\\frac{65}{70}=\\frac{5}{70}=0.071\\).",
     "Book exercise 6"
    ],
    [
     "Explain the three approaches to assigning probabilities, with one example of each.",
     "(1) Classical: all outcomes are equally likely, so count them; an odd number on a die is 3/6. (2) Empirical (relative frequency): the fraction of the time similar events happened in the past; 110 successful missions out of 113 give 0.973. (3) Subjective: based on judgment, experience, information and belief, such as a manager's own estimate that a new product will succeed. The first two are objective."
    ]
   ],
   "quiz": [
    {
     "q": "What will be the value of P(not E) if P(E) = 0.07?",
     "o": [
      [
       "0.90",
       "This rounds 0.07 up to 0.10 before subtracting; the exact value is needed."
      ],
      [
       "0.007",
       "This divides 0.07 by 10; the complement is found by subtracting from 1."
      ],
      [
       "0.93",
       "Correct. By the complement rule, subtract from 1: \\(1-0.07=0.93\\)."
      ],
      [
       "0.72",
       "\\(0.07+0.72=0.79\\), not 1, so it cannot be the complement of 0.07."
      ]
     ],
     "a": 2,
     "src": "Revision 1"
    },
    {
     "q": "What will be the probability of getting odd numbers if a die is thrown?",
     "o": [
      [
       "1/2",
       "Correct. The odd numbers are 1, 3, 5: \\(\\frac{3}{6}=\\frac{1}{2}\\)."
      ],
      [
       "2",
       "This is the fraction upside down (6 over 3); a probability is never more than 1."
      ],
      [
       "4/2",
       "It equals 2, which is greater than 1, so it cannot be a probability at all."
      ],
      [
       "5/2",
       "It equals 2.5; any value above 1 breaks the first property of probability."
      ]
     ],
     "a": 0,
     "src": "Revision 1"
    },
    {
     "q": "If you roll two dice, the probability of getting a sum as 3 is",
     "o": [
      [
       "2/18",
       "This is \\(\\frac{4}{36}\\), the probability of the sum 5 or of the sum 9."
      ],
      [
       "1/18",
       "Correct. Only (1,2) and (2,1) add to 3: \\(\\frac{2}{36}=\\frac{1}{18}\\)."
      ],
      [
       "4",
       "A probability lies between 0 and 1, so 4 is impossible."
      ],
      [
       "1/36",
       "This counts only one of the two pairs; (1,2) and (2,1) are different outcomes."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "What is the probability of getting the sum as a prime number if two dice are thrown?",
     "o": [
      [
       "5/24",
       "This halves the right value, as if there were 72 outcomes; two dice have 36."
      ],
      [
       "5/12",
       "Correct. Sums 2, 3, 5, 7, 11 have 1 + 2 + 4 + 6 + 2 = 15 pairs: \\(\\frac{15}{36}=\\frac{5}{12}\\)."
      ],
      [
       "5/30",
       "The 5 counts the prime sums, not the pairs, and the total is 36, not 30."
      ],
      [
       "1/4",
       "This is 9 pairs of 36; the prime sums have 15 pairs."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "The probability of getting two tails when two coins are tossed is",
     "o": [
      [
       "1/6",
       "Six is the number of faces of a die; two coins have 4 outcomes."
      ],
      [
       "1/2",
       "This is the probability of one tail in one toss, or of exactly one tail in two tosses."
      ],
      [
       "1/3",
       "This treats \"0, 1 or 2 tails\" as equally likely; one tail has two outcomes, HT and TH."
      ],
      [
       "1/4",
       "Correct. S = {HH, HT, TH, TT} and only TT fits: \\(\\frac{1}{4}\\)."
      ]
     ],
     "a": 3,
     "src": "Revision 1"
    },
    {
     "q": "What is the probability of getting at least one head if three unbiased coins are tossed?",
     "o": [
      [
       "7/8",
       "Correct. Of the 8 outcomes only TTT has no head, so \\(1-\\frac{1}{8}=\\frac{7}{8}\\)."
      ],
      [
       "1/2",
       "This is the probability of a head in one toss, or of two or more heads in three tosses."
      ],
      [
       "5/8",
       "Seven of the 8 outcomes contain a head, not five; list them all to check."
      ],
      [
       "8/9",
       "Three coins have 8 outcomes, so no probability here has 9 in the denominator."
      ]
     ],
     "a": 0,
     "src": "Revision 1"
    },
    {
     "q": "In a box, there are 8 orange, 7 white, and 6 blue balls. If a ball is picked up randomly, what is the probability that it is neither orange nor blue?",
     "o": [
      [
       "1/3",
       "Correct. Neither orange nor blue means white, 7 of the 21 balls: \\(\\frac{7}{21}=\\frac{1}{3}\\)."
      ],
      [
       "1/21",
       "This counts one white ball only, but there are 7 white balls among the 21."
      ],
      [
       "2/21",
       "The 2 is the number of excluded colours, not the number of favorable balls."
      ],
      [
       "5/21",
       "Five balls is no group in this box; the white balls are 7."
      ]
     ],
     "a": 0,
     "src": "Revision 1"
    },
    {
     "q": "Suppose a number x is chosen from the numbers −2, −1, 0, 1, 2. What will be the probability of \\(x^2>0\\)?",
     "o": [
      [
       "1/5",
       "This is the probability of \\(x^2=0\\), the only number that fails."
      ],
      [
       "2/3",
       "There are five numbers, so the denominator cannot be 3."
      ],
      [
       "3/5",
       "One number is missing from the count: −2, −1, 1 and 2 all have a positive square."
      ],
      [
       "4/5",
       "Correct. Every number except 0 has a positive square: 4 of 5."
      ]
     ],
     "a": 3,
     "src": "Revision 1"
    },
    {
     "q": "What is the probability of drawing an ace from a pack of 52 cards?",
     "o": [
      [
       "4/13",
       "This is \\(\\frac{16}{52}\\); there are only 4 aces in the 52 cards."
      ],
      [
       "1/13",
       "Correct. There are 4 aces, one in every suit: \\(\\frac{4}{52}=\\frac{1}{13}\\)."
      ],
      [
       "1/52",
       "This is one exact card, such as the ace of spades; the ace has four suits."
      ],
      [
       "None of these",
       "The right value, \\(\\frac{4}{52}=\\frac{1}{13}\\), is one of the listed choices."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "Which of the following probability cannot exist?",
     "o": [
      [
       "2/5",
       "It equals 0.4, between 0 and 1, so it is a possible probability."
      ],
      [
       "−1.5",
       "Correct. A probability is never negative: \\(0\\le P(E)\\le 1\\)."
      ],
      [
       "0.7",
       "It is between 0 and 1, so an event can have this probability."
      ],
      [
       "None of these",
       "One of the listed values is negative, so there is a value that cannot exist."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "A card is drawn from a pack of 52 cards. The probability that it is a face card (King, Queen, and Jack only)",
     "o": [
      [
       "1/26",
       "This is 2 cards of 52, such as the two red jacks; the face cards are 12."
      ],
      [
       "3/13",
       "Correct. Three ranks in four suits = 12 cards: \\(\\frac{12}{52}=\\frac{3}{13}\\)."
      ],
      [
       "1/13",
       "This is one rank only (\\(\\frac{4}{52}\\)); face cards have three ranks."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "A stock of pens consists of 144 ball pens in which 20 pens are defective, and others are good. A girl went to the shop to purchase a pen. The shopkeeper randomly draws one pen and gives it to her. The probability that a girl will buy the good pen",
     "o": [
      [
       "5/36",
       "This is \\(\\frac{20}{144}\\), the probability of a <b>defective</b> pen."
      ],
      [
       "31/36",
       "Correct. Good pens: 144 − 20 = 124, and \\(\\frac{124}{144}=\\frac{31}{36}\\)."
      ],
      [
       "5/26",
       "The denominator must divide the total 144 after reducing; 26 does not."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The set of one or more than one outcome from an experiment is called as",
     "o": [
      [
       "Z-value",
       "A z-value is a standardised number of the normal distribution, not a set of outcomes."
      ],
      [
       "Arithmetic mean",
       "The mean is the average of data values, not a set of outcomes."
      ],
      [
       "Event",
       "Correct. An event is a collection of one or more of the outcomes for an experiment."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Which of the following statement is not true about probability?",
     "o": [
      [
       "The probability of an impossible event is 0.",
       "This is a true property: \\(P(M)=0\\) for an impossible event M."
      ],
      [
       "Probability can be greater than 1 or less than 0.",
       "Correct. This is the false statement: \\(0\\le P(E)\\le 1\\) always."
      ],
      [
       "Probability cannot be greater than 1.",
       "This is true: the largest value is 1, for a sure event."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "If one event occurs, another event cannot happen, i.e., the events that cannot occur together are called as",
     "o": [
      [
       "Exhaustive Events",
       "Exhaustive events together cover the whole sample space ‡; they may still occur together."
      ],
      [
       "Mutually exclusive events",
       "Correct. They have no common outcome, so \\(P(A\\cap B)=0\\)."
      ],
      [
       "Equally likely events",
       "Equally likely means the same probability; it says nothing about occurring together."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The probability of selecting a bad egg is 0.05 from the lot of 680 eggs. So, the number of bad eggs in the lot is 34.",
     "o": [
      [
       "True",
       "Correct. Number = probability × total: \\(0.05\\times 680=34\\)."
      ],
      [
       "False",
       "Multiply to check: 5% of 680 eggs is exactly 34, so the statement holds."
      ]
     ],
     "a": 0,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "Given the table below<pre>        A1    A2    A3  Total\nB1     223   117   160    500\nB2     212   203   185    600\nTotal  435   320   345   1100</pre>\\(P(A_3\\cup B_1)=169/220\\)",
     "o": [
      [
       "True",
       "\\(\\frac{169}{220}\\) is \\(\\frac{345+500}{1100}\\): the common cell 160 was counted twice."
      ],
      [
       "False",
       "Correct. The common cell must be subtracted: \\(\\frac{345+500-160}{1100}=\\frac{685}{1100}=\\frac{137}{220}\\)."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "\\(P(A)=0.45\\), \\(P(B)=0.35\\) and \\(P(A\\cup B)=0.65\\). Find \\(P(A\\cap B)\\).",
     "o": [
      [
       "0",
       "That needs mutually exclusive events, where the union would be 0.45 + 0.35 = 0.80, not 0.65."
      ],
      [
       "0.1575",
       "This multiplies 0.45 by 0.35, a rule for independent events, which is not given."
      ],
      [
       "0.15",
       "Correct. Solve the general rule of addition for the common part: \\(0.45+0.35-0.65=0.15\\)."
      ],
      [
       "0.80",
       "This is only \\(P(A)+P(B)\\); the union still has to be subtracted."
      ]
     ],
     "a": 2
    },
    {
     "q": "A coin is tossed four times. How many outcomes are in the sample space?",
     "o": [
      [
       "4",
       "This is only the number of tosses; every toss doubles the number of outcomes."
      ],
      [
       "8",
       "This is \\(2\\times 4\\) or the sample space of three tosses, not four."
      ],
      [
       "24",
       "This is \\(4\\times 3\\times 2\\times 1\\), the ways to order four different things."
      ],
      [
       "16",
       "Correct. Two results in every toss and four tosses: \\(N^m=2^4=16\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Of 300 people, 140 drink tea, 110 drink coffee and 50 drink both. The probability that a random person drinks neither is",
     "o": [
      [
       "1/3",
       "Correct. Tea or coffee: 140 + 110 − 50 = 200, so neither is \\(1-\\frac{200}{300}=\\frac{1}{3}\\)."
      ],
      [
       "1/6",
       "This is \\(\\frac{300-250}{300}\\): the 50 who drink both were counted twice."
      ],
      [
       "2/3",
       "This is the probability of drinking tea or coffee, the opposite of the question."
      ],
      [
       "1/2",
       "This is \\(\\frac{150}{300}\\); it does not match 140 + 110 − 50 = 200 drinkers."
      ]
     ],
     "a": 0
    },
    {
     "q": "The probability of an event is always less than zero and greater than 1.",
     "o": [
      [
       "True",
       "No number can be less than 0 and greater than 1 at once. The lecture property is \\(0\\le P(E)\\le 1\\)."
      ],
      [
       "False",
       "Correct. It is the other way round: \\(0\\le P(E)\\le 1\\). A probability is never below 0 and never above 1. (L2, Calculating probability)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The following table relates the weights and heights of a group of individuals participating in an observational study.<pre>          Tall  Med. Short Total\nObese       18    28    14    60\nNormal      20    51    28    99\nUnderw.     12    25     9    46\nTotal       50   104    51   205</pre><br>The probability that a randomly chosen individual from this group is Tall is equal to 0.244",
     "o": [
      [
       "True",
       "Correct. \\(P(\\text{Tall})=\\frac{50}{205}=0.2439\\approx 0.244\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Use the column total of Tall over the grand total: \\(50\\div 205=0.2439\\), which rounds to 0.244."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The following table relates the weights and heights of a group of individuals participating in an observational study.<pre>          Tall  Med. Short Total\nObese       18    28    14    60\nNormal      20    51    28    99\nUnderw.     12    25     9    46\nTotal       50   104    51   205</pre><br>the probability that a randomly chosen individual from this group is Obese and Tall is equal to 0.088",
     "o": [
      [
       "True",
       "Correct. \"And\" is the cell where the row Obese meets the column Tall: \\(\\frac{18}{205}=0.0878\\approx 0.088\\). (L2, Intersection of events)"
      ],
      [
       "False",
       "\"And\" uses the inside cell 18 over the grand total 205, which is 0.0878, so the stated value is right after rounding."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "An operation which results in some well-defined outcomes is called",
     "o": [
      [
       "Probability",
       "Probability is a number from 0 to 1 that measures the chance of an event, not an operation."
      ],
      [
       "event",
       "An event is a collection of one or more of the outcomes, so it comes after the experiment."
      ],
      [
       "random variable",
       "A random variable gives a number to each outcome; it is not the operation itself."
      ],
      [
       "experiment",
       "Correct. An experiment is a process that produces outcomes (the lecture: any process of observation that has an uncertain outcome). (L2, Experiment)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "If two events are not mutually exclusive events, then \\(P(A\\cup B)\\) is equal to",
     "o": [
      [
       "\\(P(A)+P(B)\\)",
       "This is the special rule of addition, valid only when the events are mutually exclusive."
      ],
      [
       "\\(P(A)/P(B)\\)",
       "Dividing two probabilities is not a rule for the union; a ratio appears only in conditional probability."
      ],
      [
       "\\(P(A)\\cdot P(B)\\)",
       "The product is the rule for \\(P(A\\cap B)\\) of independent events, not for the union."
      ],
      [
       "\\(P(A)+P(B)-P(A\\cap B)\\)",
       "Correct. This is the general rule of addition: subtract the common part once, because it was counted twice. (L2, General rule of addition)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "A single die is thrown twice, the probability of getting the sum = 9 is",
     "o": [
      [
       "4/9",
       "4/9 puts the 4 pairs over 9; the total number of outcomes is 36, not 9."
      ],
      [
       "1/9",
       "Correct. The pairs are (3,6), (4,5), (5,4), (6,3): \\(\\frac{4}{36}=\\frac{1}{9}\\). (L2, Example 8)"
      ],
      [
       "2/9",
       "2/9 is 8/36, but only four pairs add to 9."
      ],
      [
       "none of these",
       "1/9 is exactly 4/36, so the right value is in the list."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "A single die is thrown twice, the probability of getting the sum = 8 is",
     "o": [
      [
       "1/6",
       "1/6 is 6/36, the probability of the sum 7; the sum 8 has only five pairs."
      ],
      [
       "1/18",
       "1/18 is 2/36, the probability of the sum 3 or of the sum 11."
      ],
      [
       "5/36",
       "Correct. The pairs are (2,6), (3,5), (4,4), (5,3), (6,2): five of 36, so \\(\\frac{5}{36}\\). (L2, table of the two dice)"
      ],
      [
       "none of these",
       "5/36 is in the list, so \"none of these\" is not right."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "A single die is thrown twice, the probability of getting the sum either 8 or 9 is",
     "o": [
      [
       "3/4",
       "3/4 is the probability that the sum is neither 8 nor 9 (the complement)."
      ],
      [
       "1/4",
       "Correct. The two sums cannot happen together, so add: \\(\\frac{5}{36}+\\frac{4}{36}=\\frac{9}{36}=\\frac{1}{4}\\). (L2, Special rule of addition)"
      ],
      [
       "1/9",
       "1/9 is the probability of the sum 9 alone."
      ],
      [
       "5/36",
       "5/36 is the probability of the sum 8 alone."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Two events A and B are mutually exclusive if they have no sample space outcomes in common.",
     "o": [
      [
       "True",
       "Correct. This is the lecture definition word for word; then \\(P(A\\cap B)=0\\). (L2, Mutually exclusive events)"
      ],
      [
       "False",
       "No common outcome means that A and B cannot occur together, which is exactly what mutually exclusive means."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(IV) = 0.27",
     "o": [
      [
       "True",
       "Correct. Row total of IV over the grand total: \\(\\frac{40}{150}=0.267\\approx 0.27\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Group IV has 40 of the 150 companies, and \\(40\\div 150=0.267\\), which rounds to 0.27."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(I and A) = 0.31",
     "o": [
      [
       "True",
       "0.31 does not come from this table: \"and\" takes the inside cell 20 over 150, about 0.13."
      ],
      [
       "False",
       "Correct. The cell where row I meets column A is 20: \\(\\frac{20}{150}=0.133\\). (L2, Intersection of events)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(II or B) = 0.95",
     "o": [
      [
       "True",
       "Even without subtracting the common cell the sum is \\(\\frac{95}{150}=0.63\\); the correct count is 85, which gives 0.57."
      ],
      [
       "False",
       "Correct. \\(\\frac{20}{150}+\\frac{75}{150}-\\frac{10}{150}=\\frac{85}{150}=0.567\\). (L2, General rule of addition)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(A) = 0.50",
     "o": [
      [
       "True",
       "Correct. Column total of A over the grand total: \\(\\frac{75}{150}=0.50\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Exactly half of the companies (75 of 150) are above, so the stated 0.50 is right."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(I and II) = 0.53",
     "o": [
      [
       "True",
       "0.53 is \\(\\frac{60+20}{150}\\), which is P(I <b>or</b> II), not P(I and II)."
      ],
      [
       "False",
       "Correct. A company belongs to one industry group only, so I and II are mutually exclusive and P(I and II) = 0. (L2, Mutually exclusive events)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(A or B) = 1",
     "o": [
      [
       "True",
       "Correct. Every company is either above or below: \\(\\frac{75+75}{150}=1\\), a sure event. (L2, Properties of probability)"
      ],
      [
       "False",
       "A and B together cover all 150 companies and share none, so the union has probability 1."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "When drawing one card out of a deck of 52 playing cards, the probability of getting heart or a face card (king, queen, or jack) is 0.4807.",
     "o": [
      [
       "True",
       "0.4807 is \\(\\frac{25}{52}\\): the 3 face cards of hearts were counted twice. Subtract them."
      ],
      [
       "False",
       "Correct. 13 hearts + 12 face cards - 3 cards that are both = 22: \\(\\frac{22}{52}=\\frac{11}{26}=0.423\\). (L2, General rule of addition)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The following table describes 200 people who entered a clothing store according to sex and age.<pre>Age         Male Female Total\nUnder 30     60    50    110\n30 or over   80    10     90\nTotal       140    60    200</pre><br>The probability that a random chosen person is under 30 is 0.3",
     "o": [
      [
       "True",
       "0.3 is \\(\\frac{60}{200}\\), which counts the males under 30 (or all the females), not everybody under 30."
      ],
      [
       "False",
       "Correct. Row total over the grand total: \\(\\frac{110}{200}=0.55\\). (L2, Classical probability rule)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The following table describes 200 people who entered a clothing store according to sex and age.<pre>Age         Male Female Total\nUnder 30     60    50    110\n30 or over   80    10     90\nTotal       140    60    200</pre><br>The probability that a random chosen person is a female and under 30 is 0.85.",
     "o": [
      [
       "True",
       "\"And\" cannot be larger than P(female) = 0.30. The value 0.85 is \\(\\frac{110+60}{200}\\), a sum of two totals."
      ],
      [
       "False",
       "Correct. The common cell is 50: \\(\\frac{50}{200}=0.25\\). (L2, Intersection of events)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The following table describes 200 people who entered a clothing store according to sex and age.<pre>Age         Male Female Total\nUnder 30     60    50    110\n30 or over   80    10     90\nTotal       140    60    200</pre><br>The probability that a random chosen person is a male or \"30 or over\" is 0.95.",
     "o": [
      [
       "True",
       "Count the people directly: only the 50 females under 30 are outside, so 150 of 200 are inside, 0.75."
      ],
      [
       "False",
       "Correct. \\(\\frac{140}{200}+\\frac{90}{200}-\\frac{80}{200}=\\frac{150}{200}=0.75\\). (L2, General rule of addition)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "If you toss a coin once, the coin is bias for head with probability \\(\\frac{1}{5}\\), then the probability of getting a tail is \\(\\frac{3}{5}\\).",
     "o": [
      [
       "True",
       "\\(\\frac{1}{5}+\\frac{3}{5}=\\frac{4}{5}\\), not 1, so head and tail would not cover all the outcomes."
      ],
      [
       "False",
       "Correct. \\(P(H)+P(T)=1\\), so \\(P(T)=1-\\frac{1}{5}=\\frac{4}{5}\\). (L2, the sum of the probabilities is 1.) The photo is very small; if the two fractions in your copy add to 1 (such as \\(\\frac{1}{5}\\) and \\(\\frac{4}{5}\\), or \\(\\frac{1}{3}\\) and \\(\\frac{2}{3}\\)), the statement is True."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The collection of the all outcomes for an experiment is called a sample space",
     "o": [
      [
       "True",
       "Correct. This is the lecture definition word for word; it is denoted by S. (L2, Sample space)"
      ],
      [
       "False",
       "An event is only a part of the outcomes; the collection of all of them is the sample space."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110, Midterm 2021/22 Model B"
    },
    {
     "q": "The probability of obtaining an ace, king, or a ten when one card is drawn from a well-shuffled deck of 52 playing cards is 0.2307.",
     "o": [
      [
       "True",
       "Correct. The three events are mutually exclusive: \\(\\frac{4}{52}+\\frac{4}{52}+\\frac{4}{52}=\\frac{12}{52}=0.2308\\) (the paper cuts it to 0.2307). (L2, Special rule of addition)"
      ],
      [
       "False",
       "12 cards of 52 give \\(\\frac{3}{13}=0.23077\\ldots\\); the paper only dropped the extra digits."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "If you roll two dice, the probability of getting the number 6 both times is 1/36.",
     "o": [
      [
       "True",
       "Correct. Only one outcome of the 36 is (6,6): \\(\\frac{1}{36}\\). (L2, Example 8)"
      ],
      [
       "False",
       "The pair (6,6) is one cell of the 36 in the table, and \\(\\frac{1}{6}\\times\\frac{1}{6}\\) gives the same value."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "Two mutually exclusive events cannot occur together.",
     "o": [
      [
       "True",
       "Correct. They have no common outcome, so \\(P(A\\cap B)=0\\). (L2, Mutually exclusive events)"
      ],
      [
       "False",
       "The lecture says it in the same words: events A and B cannot occur together."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "A card is drawn from a pack of 52 cards, the probability of getting a king of a black suit is 1/26.",
     "o": [
      [
       "True",
       "Correct. There are two black kings (spades and clubs): \\(\\frac{2}{52}=\\frac{1}{26}\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Four kings, of which two are red and two are black, so 2 of the 52 cards: \\(\\frac{1}{26}\\)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "If three unbiased coins are tossed, then the probability of getting at least one head is 6/8.",
     "o": [
      [
       "True",
       "\\(\\frac{6}{8}\\) counts the outcomes with one or two heads and forgets HHH, which also has at least one head."
      ],
      [
       "False",
       "Correct. There are 8 outcomes and only TTT has no head: \\(1-\\frac{1}{8}=\\frac{7}{8}\\). (L2, Complement; same question in Revision 1)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "If you roll two dice, the probability of getting the number 3 both times is 2/36.",
     "o": [
      [
       "True",
       "The pair (3,3) is a single cell in the table. A pair of two different numbers, such as 3 and 4, has two cells."
      ],
      [
       "False",
       "Correct. Only one outcome of the 36 is (3,3): \\(\\frac{1}{36}\\). (L2, Example 8)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "Probability of an event is a number that measures the chance that the event will occur.",
     "o": [
      [
       "True",
       "Correct. Probability is a number between 0 and 1 that measures the chance of an event. (L2, Probability)"
      ],
      [
       "False",
       "The sentence is the definition itself; the closer the number is to 1, the greater the chance."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "An event that includes one of the final outcomes for an experiment is called a compound event.",
     "o": [
      [
       "True",
       "A compound event is a collection of more than one outcome, such as getting an even number with a die."
      ],
      [
       "False",
       "Correct. An event with one and only one final outcome is a <b>simple</b> event. (L2, Simple event)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "When drawing one card out of a deck of 52 playing cards, the probability of getting heart or a face card (king, queen, or jack) is \\(\\frac{11}{26}\\).",
     "o": [
      [
       "True",
       "Correct. 13 hearts + 12 face cards - 3 that are both = 22: \\(\\frac{22}{52}=\\frac{11}{26}\\). (L2, General rule of addition)"
      ],
      [
       "False",
       "The three face cards of hearts are subtracted once. Without that you would get \\(\\frac{25}{52}\\), which is wrong."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "Suppose a card is drawn from a deck of 52 playing cards, the probability of getting a king or a queen is \\(\\frac{2}{13}\\).",
     "o": [
      [
       "True",
       "Correct. A card cannot be both, so add: \\(\\frac{4}{52}+\\frac{4}{52}=\\frac{8}{52}=\\frac{2}{13}\\). (L2, Special rule of addition)"
      ],
      [
       "False",
       "There are 4 kings and 4 queens with no card in common, so 8 of 52 cards, which reduces to \\(\\frac{2}{13}\\)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A, Midterm 2021/22 Model B"
    },
    {
     "q": "If you roll two dice, the probability of getting a sum as 2 is 1/36.",
     "o": [
      [
       "True",
       "Correct. Only (1,1) gives the sum 2: \\(\\frac{1}{36}\\). (L2, Example 8)"
      ],
      [
       "False",
       "The smallest possible sum is 2 and it needs a 1 on both dice, which is one outcome of the 36."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>this table is called contingency table.",
     "o": [
      [
       "True",
       "Correct. It classifies the same people by two characteristics, sex and education, with the totals. (L2, Contingency tables)"
      ],
      [
       "False",
       "A frequency distribution has one variable only; a table that crosses two variables is a contingency table."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A, Midterm 2021/22 Model B"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person has college education is 0.195",
     "o": [
      [
       "True",
       "Correct. Row total of College over the grand total: \\(\\frac{39}{200}=0.195\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Of the 200 adults 39 have college education, and 39 divided by 200 is exactly 0.195."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person has college education or a female is 0.755",
     "o": [
      [
       "True",
       "0.755 is \\(\\frac{39+112}{200}\\): the 17 women with college education were counted twice."
      ],
      [
       "False",
       "Correct. \\(\\frac{39}{200}+\\frac{112}{200}-\\frac{17}{200}=\\frac{134}{200}=0.67\\). (L2, General rule of addition)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person is a male is 0.44",
     "o": [
      [
       "True",
       "Correct. Column total of Male over the grand total: \\(\\frac{88}{200}=0.44\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Of the 200 adults 88 are men, and 88 divided by 200 is exactly 0.44."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person is a female and has elementary education is 0.252",
     "o": [
      [
       "True",
       "The digits 2 and 5 are exchanged: 45 divided by 200 is 0.225, not 0.252."
      ],
      [
       "False",
       "Correct. The common cell is 45: \\(\\frac{45}{200}=0.225\\). (L2, Intersection of events)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that The person has elementary education and college education is 0.61",
     "o": [
      [
       "True",
       "0.61 is \\(\\frac{83+39}{200}\\), the probability of elementary <b>or</b> college."
      ],
      [
       "False",
       "Correct. Each person has one education level in the table, so the two events are mutually exclusive and the probability is <b>0</b>. (L2, Mutually exclusive events)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "When drawing one card out of a deck of 52 playing cards, the probability of getting a Jack and a red card is \\(\\frac{1}{26}\\).",
     "o": [
      [
       "True",
       "Correct. There are two red jacks (hearts and diamonds): \\(\\frac{2}{52}=\\frac{1}{26}\\). (L2, Intersection of events)"
      ],
      [
       "False",
       "\"And\" asks for cards that are both a jack and red. Only 2 of the 52 cards are, so the value is right."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "If you roll two dice, the probability of getting a sum as 4 is 3/36.",
     "o": [
      [
       "True",
       "Correct. The pairs are (1,3), (2,2), (3,1): \\(\\frac{3}{36}\\). (L2, Example 8)"
      ],
      [
       "False",
       "Exactly three of the 36 outcomes add to 4, so the stated probability is right (it reduces to 1/12)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person has secondary education is 0.39.",
     "o": [
      [
       "True",
       "Correct. Row total of Secondary over the grand total: \\(\\frac{78}{200}=0.39\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Of the 200 adults 78 have secondary education, and 78 divided by 200 is exactly 0.39."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person has secondary education or a female is 0.25",
     "o": [
      [
       "True",
       "0.25 is \\(\\frac{50}{200}\\), the probability of secondary <b>and</b> female, the common cell only."
      ],
      [
       "False",
       "Correct. \\(\\frac{78}{200}+\\frac{112}{200}-\\frac{50}{200}=\\frac{140}{200}=0.70\\). (L2, General rule of addition)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person is a female is 0.56.",
     "o": [
      [
       "True",
       "Correct. Column total of Female over the grand total: \\(\\frac{112}{200}=0.56\\). (L2, Classical probability rule)"
      ],
      [
       "False",
       "Of the 200 adults 112 are women, and 112 divided by 200 is exactly 0.56."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person is a male and has college education is 0.22",
     "o": [
      [
       "True",
       "0.22 reads the count 22 as if the total were 100. The total in this table is 200."
      ],
      [
       "False",
       "Correct. The common cell is 22, and it is divided by 200: \\(\\frac{22}{200}=0.11\\). (L2, Intersection of events)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that The person has secondary education and college education is 0.585.",
     "o": [
      [
       "True",
       "0.585 is \\(\\frac{78+39}{200}\\), the probability of secondary <b>or</b> college."
      ],
      [
       "False",
       "Correct. Each person has one education level in the table, so the two events are mutually exclusive and the probability is <b>0</b>. (L2, Mutually exclusive events)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model B"
    }
   ]
  },
  {
   "n": 3,
   "title": "Conditional Probability and Bayes' Theorem",
   "notes": [
    {
     "h": "Conditional probability: meaning and formula",
     "pts": [
      "<b>Conditional probability</b> is the probability that an event will occur <b>given that another event has already occurred</b>. \\(P(B|A)\\) is read \"the probability of B given that A has already occurred\".",
      "\\[P(B|A)=\\frac{P(A\\ and\\ B)}{P(A)}\\] \\[P(A|B)=\\frac{P(A\\ and\\ B)}{P(B)}\\] The top is always the joint probability. The bottom is the event <b>after the bar</b>, the one that is known.",
      "The slide says \"the conditional probability of A is written as P(B|A)\"; it should say <b>of B</b>, as the next line of the slide reads it ‡.",
      "If the known event has probability 0, the conditional probability is <b>undefined</b> (course book: the condition is \\(P(B)>0\\)).",
      "<b>Words that signal it</b>: \"given that\", \"if ... what is the probability\", \"knowing that\", \"of those who\", \"on condition that\". The board note: the bar means <b>if</b> or <b>given</b>.",
      "<b>Example 7</b>: a card is drawn. The probability that it is a jack, given that it is red: \\[\\frac{P(jack\\cap red)}{P(red)}=\\frac{2/52}{26/52}=\\frac{2}{26}\\] The sample space shrank from 52 cards to the 26 red ones."
     ],
     "formula": [
      "P(B|A) = P(A and B) / P(A)",
      "P(A|B) = P(A and B) / P(B)",
      "the event after the bar goes to the bottom"
     ]
    },
    {
     "h": "Conditional probability by counting",
     "pts": [
      "<b>Shortcut</b>: keep only the outcomes of the known event, then count inside them: \\[P(B|A)=\\frac{n(A\\cap B)}{n(A)}\\]",
      "<b>Example 8, last part</b>: two dice. If the first die shows an even number, what is the probability that the sum = 8? The even first die has 18 pairs; inside them the sum is 8 in (2,6), (4,4), (6,2): \\[P(8|E)=\\frac{3/36}{18/36}=\\frac{3}{18}\\]",
      "Compare: without the condition \\(P(8)=\\frac{5}{36}\\). The pairs (3,5) and (5,3) do not count here because their first die is odd.",
      "<b>Board example</b>: a family has two children. What is the probability that both are boys given that at least one is a boy? S = {BB, BG, GB, GG}, at least one boy = {BB, BG, GB}: \\[\\frac{1/4}{3/4}=\\frac{1}{3}\\]",
      "<b>Board example (Venn)</b>: 400 persons in S; M only 160, both 40, S only 60. So M = 200 and S = 100. \\[P(M|S)=\\frac{40}{100}=0.4\\]\\[P(S|M)=\\frac{40}{200}=0.2\\] The top is the same, the bottom changes: \\(P(A|B)\\) and \\(P(B|A)\\) are different."
     ],
     "fig": [
      "st-dice-given",
      "st-two-bars"
     ],
     "figAt": {
      "st-dice-given": 2,
      "st-two-bars": 4
     },
     "figH": {
      "st-dice-given": "Two dice: the first is even, 18 pairs are left",
      "st-two-bars": "Same top, two different bottoms"
     }
    },
    {
     "h": "Conditional probability from a table",
     "pts": [
      "<b>Rule</b>: the known event gives a new total. Inside cell ÷ total of the <b>given</b> row or column, <b>not</b> ÷ the grand total. This is the most common mistake in the exam.",
      "<b>Course book table</b> (100 patients, above). Male and group B: \\(\\frac{20}{100}=0.2\\). Female and group A: \\(\\frac{15}{100}=0.15\\). Group A <b>given</b> male: \\[\\frac{30/100}{67/100}=\\frac{30}{67}=0.448\\]",
      "<b>Revision 2, 2(c)</b>: of the 10 clients whose main interest is commodities, 5 are bankers: \\[P(banker|commod.)=\\frac{5/331}{10/331}=\\frac{5}{10}=0.5\\]",
      "<b>Revision ONLINE 2023</b>, table of 900: \\(P(A_1|B_2)=\\frac{220}{600}=0.367\\) and \\(P(B_1|A_3)=\\frac{50}{200}=0.25\\). Table of 1100: \\(P(B_1|A_2)=\\frac{117}{320}\\), <b>not</b> \\(\\frac{117}{500}\\), because A2 is the known event (500 is the total of B1).",
      "<b>Board table</b> (three machines, 1000 items): good 180, 200, 450 (830); defective 20, 100, 50 (170); totals 200, 300, 500. \\[P(M_1|good)=\\frac{180}{830}=0.217\\]\\[P(M_2|good)=\\frac{200}{830}=0.241\\] Given S itself nothing changes: \\(P(M_1|S)=\\frac{200}{1000}\\).",
      "<b>Book exercise 5</b> (skilled 370, 410, 55 = 835; unskilled 30, 90, 45 = 165; sections 400, 500, 100). First section on condition that he is skilled: \\(\\frac{370}{835}=0.443\\). Unskilled on condition that he is from the third section: \\(\\frac{45}{100}=0.45\\).",
      "<b>Watch the wording</b> (Revision 2, 1(b)): \"a defective motor produced by shift 3 does not have a misaligned component\" was solved as the joint probability \\(\\frac{23}{160}=0.1437\\). Read as \"given shift 3\" it is \\(\\frac{23}{28}=0.8214\\) ‡. In the exam follow the word \"given\"."
     ],
     "table": [
      [
       "Gender",
       "A",
       "B",
       "O",
       "Total"
      ],
      [
       "Male",
       "30",
       "20",
       "17",
       "67"
      ],
      [
       "Female",
       "15",
       "10",
       "8",
       "33"
      ],
      [
       "Total",
       "45",
       "30",
       "25",
       "100"
      ]
     ],
     "fig": [
      "st-shrink"
     ],
     "figAt": {
      "st-shrink": 1
     },
     "figH": {
      "st-shrink": "The table shrinks to the row or column you know"
     }
    },
    {
     "h": "Conditional probability from given probabilities",
     "pts": [
      "<b>Course book, flights</b>: departs on time \\(P(D)=0.83\\), arrives on time \\(P(A)=0.82\\), both \\(P(D\\cap A)=0.78\\).",
      "(a) Arrives on time given that it departed on time: \\[P(A|D)=\\frac{0.78}{0.83}=0.94\\] The book prints 0.82 in the bottom, but its result 0.94 comes from 0.83 ‡.",
      "(b) Departed on time given that it arrived on time: \\[P(D|A)=\\frac{0.78}{0.82}=0.95\\]",
      "The formula also works backwards: \\(P(A\\cap B)=P(A|B)\\,P(B)\\), and \\(P(B)=\\frac{P(A\\cap B)}{P(A|B)}\\)."
     ]
    },
    {
     "h": "The multiplication rule",
     "pts": [
      "<b>General multiplication rule</b> (book): \\[P(A\\cap B)=P(A|B)\\,P(B)\\]\\[=P(B|A)\\,P(A)\\]",
      "<b>Without replacement</b> (book): a box has n white and m red balls. The first ball is white with probability \\(\\frac{n}{n+m}\\). It is not returned, so the second is red with probability \\[P(red|white)=\\frac{m}{m+n-1}\\]",
      "Example with numbers: 5 red and 4 blue balls, two are drawn without replacement. Both red: \\[\\frac{5}{9}\\times\\frac{4}{8}=\\frac{20}{72}=0.278\\] With replacement it would be \\(\\frac{5}{9}\\times\\frac{5}{9}=\\frac{25}{81}=0.309\\).",
      "The Misr committee question (Lecture 2) is the same rule four times: \\(\\frac{4}{12}\\times\\frac{3}{11}\\times\\frac{2}{10}\\times\\frac{1}{9}\\)."
     ],
     "fig": [
      "st-draw"
     ],
     "figAt": {
      "st-draw": 2
     },
     "figH": {
      "st-draw": "Two red balls: keep the first out, or put it back"
     }
    },
    {
     "h": "Independent events",
     "pts": [
      "Two events are <b>independent</b> if the probability of one event occurring is unaffected by the occurrence or nonoccurrence of the other. If it is affected, they are <b>dependent</b>.",
      "For independent events: \\[P(A\\cap B)=P(A)\\,P(B)\\] and \\(P(A|B)=P(A)\\).",
      "<b>Book example</b>: 60% of the members of an association made airline reservations. Two members are selected; the number of members is very large, so R1 and R2 are independent: \\[0.60\\times 0.60=0.36\\]",
      "<b>Exam type</b>: a process gives 0.1 defective items; two items are chosen. Both good \\(0.9\\times 0.9=0.81\\). Both defective \\(0.1\\times 0.1=0.01\\). Exactly one good \\(2\\times 0.9\\times 0.1=0.18\\). At least one good \\(1-0.01=0.99\\).",
      "<b>Test for independence</b>: compare \\(P(A\\cap B)\\) with \\(P(A)P(B)\\). In the blood table \\(P(A|male)=\\frac{30}{67}=0.448\\) and \\(P(A)=\\frac{45}{100}=0.45\\): close but not equal, so not exactly independent.",
      "<b>Do not mix the two ideas</b>: mutually exclusive means they cannot occur together, \\(P(A\\cap B)=0\\). Independent means no effect, \\(P(A\\cap B)=P(A)P(B)\\). If both probabilities are above 0, mutually exclusive events are <b>dependent</b>: when one occurs, the other becomes impossible ‡."
     ],
     "table": [
      [
       "",
       "Mutually exclusive",
       "Independent"
      ],
      [
       "Meaning",
       "Cannot occur together",
       "One does not affect the other"
      ],
      [
       "P(A and B)",
       "0",
       "P(A) × P(B)"
      ],
      [
       "P(A or B)",
       "P(A) + P(B)",
       "P(A) + P(B) − P(A)P(B)"
      ],
      [
       "Example",
       "Jack and ace, one card",
       "Two different dice"
      ]
     ]
    },
    {
     "h": "Bayes' theorem: the idea, the tree and the steps",
     "pts": [
      "<b>When to use it</b>: something can come from several causes (machines, coins, urns, officers). We know how often each cause gives the result. The result <b>has happened</b>, and we want the probability of a cause.",
      "<b>Book definition</b>: a formula that describes how to update the probabilities of hypotheses when given evidence. \\(P(H)\\) is the probability before the evidence, \\(P(H|E)\\) after it: \\[P(H|E)=\\frac{P(E|H)}{P(E)}\\,P(H)\\]",
      "<b>General form</b>: if \\(B_1,\\dots,B_m\\) form a partition of the sample space, \\[P(B_j|A)=\\frac{P(A|B_j)P(B_j)}{\\sum_i P(A|B_i)P(B_i)}\\]",
      "<b>The tree</b>: the first branches are the causes with their probabilities (they add to 1). From every cause draw the results with their conditional probabilities (they also add to 1). Multiply along a path; add the paths that end in the observed result.",
      "<b>Four steps</b>: (1) name the events and write \\(P(\\text{cause})\\) and \\(P(\\text{result}|\\text{cause})\\); (2) multiply each pair; (3) add the products: this is the total probability of the result; (4) divide the product of the wanted cause by the total.",
      "<b>Check</b>: the answers for all the causes add to 1. The answer must also lie between 0 and 1, because the top is one of the terms of the bottom."
     ],
     "formula": [
      "P(cause|result) =",
      "   P(result|cause) x P(cause)",
      "   --------------------------",
      "   sum of the same product over all causes"
     ],
     "fig": [
      "st-tree"
     ],
     "figAt": {
      "st-tree": 4
     },
     "figH": {
      "st-tree": "The tree, branch by branch: four exam stories"
     }
    },
    {
     "h": "Example 1: three machines and a defective bullet",
     "pts": [
      "Three machines x, y and z of <b>equal capacities</b> are producing bullets. The probabilities that the machines produce defectives are 0.1, 0.2 and 0.1 respectively. A bullet is taken at random from a day's production and is found to be defective. What is the probability that it came from machine x?",
      "<b>Equal capacities</b> means \\(P(x)=P(y)=P(z)=\\frac{1}{3}\\). The tree also shows the good bullets: \\(P(G|x)=0.9\\), \\(P(G|y)=0.8\\), \\(P(G|z)=0.9\\).",
      "\\[P(x|D)=\\frac{P(x\\cap D)}{P(D)}\\]\\[=\\frac{\\frac13(0.1)}{\\frac13(0.1)+\\frac13(0.2)+\\frac13(0.1)}\\]\\[=0.25\\]",
      "The other two: \\(P(y|D)=0.5\\) and \\(P(z|D)=0.25\\); together with x they add to 1. When the causes are equally likely, the \\(\\frac13\\) cancels: \\(\\frac{0.1}{0.1+0.2+0.1}\\)."
     ],
     "table": [
      [
       "Machine",
       "P(cause)",
       "P(D|cause)",
       "Product",
       "P(cause|D)"
      ],
      [
       "x",
       "1/3",
       "0.1",
       "0.0333",
       "0.25"
      ],
      [
       "y",
       "1/3",
       "0.2",
       "0.0667",
       "0.50"
      ],
      [
       "z",
       "1/3",
       "0.1",
       "0.0333",
       "0.25"
      ],
      [
       "Total",
       "1",
       "",
       "0.1333",
       "1"
      ]
     ]
    },
    {
     "h": "Example 2: three coins, two heads (Sheet 1)",
     "pts": [
      "There are 3 coins, identical in appearance, one of which is ideal and the other two biased with probabilities \\(\\frac13\\) and \\(\\frac23\\) respectively for a head. One coin is taken at random and tossed <b>twice</b>. A head appears both times. What is the probability that the ideal coin was chosen?",
      "The two tosses of the same coin are independent, so multiply: \\[P(HH|1st)=\\frac12\\times\\frac12=\\frac14\\]\\[P(HH|2nd)=\\frac13\\times\\frac13=\\frac19\\]\\[P(HH|3rd)=\\frac23\\times\\frac23=\\frac49\\]",
      "\\[P(1st|HH)=\\frac{\\frac13\\cdot\\frac14}{\\frac13\\cdot\\frac14+\\frac13\\cdot\\frac19+\\frac13\\cdot\\frac49}\\]\\[=\\frac{\\frac{1}{12}}{\\frac{1}{12}+\\frac{1}{27}+\\frac{4}{27}}=\\frac{9}{29}\\]\\[=0.310\\]",
      "The other coins: \\(\\frac{4}{29}\\) and \\(\\frac{16}{29}\\); the sum is 1. The most likely coin is the one with \\(P(H)=\\frac23\\). <b>Mistake to avoid</b>: using \\(\\frac12\\), \\(\\frac13\\), \\(\\frac23\\) without squaring gives \\(\\frac13\\); the coin was tossed twice."
     ]
    },
    {
     "h": "Example 3: two loan officers",
     "pts": [
      "A bank has two loan officers. 25% of all loan applications were processed by Mr. Sanger (S) and 75% by Terry (T). Of Sanger's applications 32% were rejected (R) and 68% approved (A); of Terry's 24% were rejected and 76% approved. One application is selected at random and it was <b>approved</b>. What is the probability it was processed by Terry?",
      "\\[P(T|A)=\\frac{P(T)P(A|T)}{P(T)P(A|T)+P(S)P(A|S)}\\]\\[=\\frac{(0.75)(0.76)}{(0.75)(0.76)+(0.25)(0.68)}\\]\\[=\\frac{0.57}{0.57+0.17}=\\frac{0.57}{0.74}\\]\\[=0.7703\\]",
      "(The slide prints 0.7707, and \"0.0.76\" in the data; \\(\\frac{0.57}{0.74}=0.77027\\) ‡.) Here the causes are <b>not</b> equally likely, so \\(P(T)\\) and \\(P(S)\\) do not cancel.",
      "Choose the branch that matches the result: approved uses 0.76 and 0.68. If the application were rejected we would use 0.24 and 0.32: \\(\\frac{0.18}{0.18+0.08}=0.692\\)."
     ]
    },
    {
     "h": "Example 4: three urns, one white and one red ball",
     "pts": [
      "Urn 1: 1 white, 2 black, 3 red. Urn 2: 2 white, 1 black, 1 red. Urn 3: 4 white, 5 black, 3 red. One urn is chosen at random and <b>two balls</b> are drawn. They happen to be white and red (event A). What is the probability that they came from urn 2 or 3?",
      "The order is not stated, so take <b>both orders</b>, white then red and red then white, without replacement: \\[P(A|U_1)=\\frac16\\cdot\\frac35+\\frac36\\cdot\\frac15=\\frac15\\]\\[P(A|U_2)=\\frac24\\cdot\\frac13+\\frac14\\cdot\\frac23=\\frac13\\]\\[P(A|U_3)=\\frac{4}{12}\\cdot\\frac{3}{11}+\\frac{3}{12}\\cdot\\frac{4}{11}=\\frac{2}{11}\\]",
      "Every urn has probability \\(\\frac13\\): \\[P(U_2|A)=\\frac{\\frac13\\cdot\\frac13}{\\frac13\\cdot\\frac15+\\frac13\\cdot\\frac13+\\frac13\\cdot\\frac{2}{11}}\\]\\[=\\frac{55}{118}=0.466\\]",
      "The solved sheet stops here, but the question asks for urn 2 <b>or</b> 3. The same way \\(P(U_3|A)=\\frac{30}{118}\\), and the urns are mutually exclusive, so \\[P(U_2\\ or\\ U_3|A)=\\frac{55+30}{118}\\]\\[=\\frac{85}{118}=0.720\\] Check: \\(1-P(U_1|A)=1-\\frac{33}{118}\\) ‡.",
      "<b>If the order is stated, use one order only.</b> Summer Final 2022/2023: U1 has 2 red and 1 green, U2 has 1 red and 2 green; first red, second green: \\[P(A|U_1)=\\frac23\\cdot\\frac12=\\frac13\\]\\[P(A|U_2)=\\frac13\\cdot\\frac22=\\frac13\\] so \\(P(U_1|A)=\\frac12\\)."
     ]
    },
    {
     "h": "Bayes when the total is already given (course book)",
     "pts": [
      "If the question gives \\(P(E)\\) directly, no tree is needed: \\[P(H|E)=\\frac{P(E|H)\\,P(H)}{P(E)}\\]",
      "<b>King given a face card</b>: \\(P(King)=\\frac{4}{52}=\\frac{1}{13}\\), \\(P(Face|King)=1\\), \\(P(Face)=\\frac{3}{13}\\): \\[P(King|Face)=\\frac{1}{3/13}\\cdot\\frac{1}{13}=\\frac13\\]",
      "<b>Fire and smoke</b>: dangerous fires are rare (1%), smoke is fairly common (10%), and 90% of dangerous fires make smoke: \\[P(Fire|Smoke)=\\frac{0.90\\times 0.01}{0.10}=0.09\\] So 9%, although 90% of fires make smoke.",
      "<b>Picnic</b>: 50% of rainy days start cloudy, 40% of days start cloudy, 10% of days are rainy (3 of 30). \\(P(Rain)=0.1\\) and \\[P(Rain|Cloud)=\\frac{0.5\\times 0.1}{0.4}=0.125\\]"
     ],
     "fig": [
      "st-hundred"
     ],
     "figAt": {
      "st-hundred": 3
     },
     "figH": {
      "st-hundred": "Bayes without a formula: 100 squares"
     }
    },
    {
     "h": "Exam types: most likely cause, boxes, two causes",
     "pts": [
      "<b>The most likely cause</b> (Final 2023/2024): printer problems hardware 0.01, software 0.06, other 0.03; failure given each 0.9, 0.2, 0.5. Compute the products, then compare: the largest product wins, because the bottom is the same for all.",
      "\\[P(F)=0.009+0.012+0.015=0.036\\]\\[P(H|F)=0.25,\\ P(S|F)=0.333\\]\\[P(O|F)=0.417\\] The most likely cause is <b>other</b>, although a hardware problem has the largest failure rate (0.9) and software is the most common problem (0.06).",
      "<b>Two boxes</b> (Final 2022/2023 BS212): box A has one penny and one dime, box B two dimes. \\(P(D|A)=\\frac12\\). \\[P(A|D)=\\frac{\\frac12\\cdot\\frac12}{\\frac12\\cdot\\frac12+\\frac12\\cdot 1}=\\frac13\\]\\[P(A|P)=1\\] because only box A has a penny.",
      "<b>Notice the direction</b>: \\(P(D|A)\\) goes along the tree, from cause to result (read it directly). \\(P(A|D)\\) goes back, from result to cause (Bayes).",
      "<b>Two causes with data that do not add to 1</b> (Midterm 2022/2023): \\(P(A_1)=0.2\\), \\(P(A_2)=0.5\\), \\(P(B|A_1)=0.45\\), \\(P(B|A_2)=0.55\\). Taking B as coming only from A1 and A2: \\[P(B)=0.09+0.275=0.365\\]\\[P(A_1|B)=\\frac{0.09}{0.365}=0.2466\\]\\[P(A_2|B)=\\frac{0.275}{0.365}=0.7534\\] Write the assumption in one line, because \\(0.2+0.5\\) is not 1."
     ],
     "table": [
      [
       "Cause",
       "P(cause)",
       "P(F|cause)",
       "Product",
       "P(cause|F)"
      ],
      [
       "Hardware",
       "0.01",
       "0.9",
       "0.009",
       "0.25"
      ],
      [
       "Software",
       "0.06",
       "0.2",
       "0.012",
       "0.333"
      ],
      [
       "Other",
       "0.03",
       "0.5",
       "0.015",
       "0.417"
      ],
      [
       "Total",
       "0.10",
       "",
       "0.036",
       "1"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Conditional probability",
     "The probability that an event will occur given that another event has already occurred."
    ],
    [
     "Formula of P(B|A)",
     "\\(P(B|A)=\\frac{P(A\\ and\\ B)}{P(A)}\\): joint probability over the probability of the known event."
    ],
    [
     "How to read P(B|A)",
     "The probability of B given that A has already occurred."
    ],
    [
     "Conditional probability from a table",
     "Inside cell over the total of the GIVEN row or column, not over the grand total."
    ],
    [
     "Is P(A|B) the same as P(B|A)?",
     "No. The top is the same, but the bottoms are \\(P(B)\\) and \\(P(A)\\). Board example: 40/100 and 40/200."
    ],
    [
     "When is P(A|B) undefined?",
     "When \\(P(B)=0\\); the definition needs \\(P(B)>0\\)."
    ],
    [
     "General multiplication rule",
     "\\(P(A\\cap B)=P(A|B)\\,P(B)=P(B|A)\\,P(A)\\)."
    ],
    [
     "Independent events",
     "The probability of one event occurring is unaffected by the occurrence or nonoccurrence of the other."
    ],
    [
     "Rule for independent events",
     "\\(P(A\\cap B)=P(A)\\,P(B)\\), and \\(P(A|B)=P(A)\\)."
    ],
    [
     "Mutually exclusive or independent?",
     "Mutually exclusive: \\(P(A\\cap B)=0\\). Independent: \\(P(A\\cap B)=P(A)P(B)\\)."
    ],
    [
     "Drawing without replacement",
     "After a white ball from n white and m red, \\(P(red|white)=\\frac{m}{m+n-1}\\): the total drops by 1."
    ],
    [
     "What Bayes' theorem does",
     "It describes how to update the probabilities of hypotheses when given evidence: from P(result|cause) to P(cause|result)."
    ],
    [
     "Bayes' theorem, general form",
     "\\(P(B_j|A)=\\frac{P(A|B_j)P(B_j)}{\\sum_i P(A|B_i)P(B_i)}\\)."
    ],
    [
     "Total probability of the result",
     "Add the products over all causes: \\(P(A)=\\sum_i P(A|B_i)P(B_i)\\). It is the bottom of Bayes."
    ],
    [
     "Rule of the tree diagram",
     "Multiply along a path, add between paths. The branches from one point add to 1."
    ],
    [
     "\"Equal capacities\" or \"chosen at random\" with three causes",
     "Every cause has probability \\(\\frac13\\), and the \\(\\frac13\\) cancels in Bayes."
    ],
    [
     "Which cause is the most likely?",
     "The one with the largest product \\(P(\\text{result}|\\text{cause})P(\\text{cause})\\); the bottom is the same for all."
    ],
    [
     "Two balls \"white and red\" from an urn",
     "Order not stated: add both orders. Order stated (first red, second green): one order only."
    ]
   ],
   "qa": [
    [
     "There are 3 coins, identical in appearance, one of which is ideal and the other two biased with probabilities 1/3 and 2/3 respectively for a head. One coin is taken at random and tossed twice. If a head appears both the times, what is the probability that the ideal coin was chosen?",
     "Each coin has probability \\(\\frac13\\). Two heads: \\(P(HH|1)=\\frac14\\), \\(P(HH|2)=\\frac19\\), \\(P(HH|3)=\\frac49\\). \\[P(1|HH)=\\frac{\\frac13\\cdot\\frac14}{\\frac13\\cdot\\frac14+\\frac13\\cdot\\frac19+\\frac13\\cdot\\frac49}\\]\\[=\\frac{\\frac1{12}}{\\frac1{12}+\\frac1{27}+\\frac4{27}}=\\frac{9}{29}=0.310\\]",
     "Sheet 1"
    ],
    [
     "Three machines x, y and z of equal capacities are producing bullets. The probabilities that the machines produce defectives are 0.1, 0.2 and 0.1 respectively. A bullet is taken at random from a day's production and is found to be defective. What is the probability that it came from machine x?",
     "Equal capacities: \\(P(x)=P(y)=P(z)=\\frac13\\). \\[P(x|D)=\\frac{\\frac13(0.1)}{\\frac13(0.1)+\\frac13(0.2)+\\frac13(0.1)}\\]\\[=0.25\\]",
     "Lecture example"
    ],
    [
     "A bank has two loan officers. Sanger processed 25% of the applications (32% rejected, 68% approved) and Terry 75% (24% rejected, 76% approved). A randomly selected application was approved. What is the probability it was processed by Terry?",
     "\\[P(T|A)=\\frac{(0.75)(0.76)}{(0.75)(0.76)+(0.25)(0.68)}\\]\\[=\\frac{0.57}{0.57+0.17}=\\frac{0.57}{0.74}=0.7703\\] (The slide prints 0.7707 ‡.)",
     "Lecture example"
    ],
    [
     "Urn 1 has 1 white, 2 black, 3 red balls; urn 2 has 2 white, 1 black, 1 red; urn 3 has 4 white, 5 black, 3 red. One urn is chosen at random and two balls drawn. They happen to be white and red. What is the probability that they came from urn 2 or 3?",
     "Both orders, without replacement: \\(P(A|U_1)=\\frac15\\), \\(P(A|U_2)=\\frac13\\), \\(P(A|U_3)=\\frac{2}{11}\\). Dividing each by the sum (the \\(\\frac13\\) cancels): \\(P(U_2|A)=\\frac{55}{118}\\) and \\(P(U_3|A)=\\frac{30}{118}\\). \\[P(U_2\\ or\\ U_3|A)=\\frac{85}{118}=0.720\\] The solved sheet stops at \\(\\frac{55}{118}\\), which answers urn 2 only ‡.",
     "Lecture example (solved Bayes sheet)"
    ],
    [
     "A card is drawn at random from a deck of cards. What is the probability that it is a jack, given that it is red?",
     "\\[P(jack|red)=\\frac{P(jack\\cap red)}{P(red)}\\]\\[=\\frac{2/52}{26/52}=\\frac{2}{26}=\\frac{1}{13}\\]",
     "Lecture example"
    ],
    [
     "If an investment client's main investment interest is commodities, what is the probability that he or she is a banker? (331 clients; 10 have commodities as main interest, 5 of them are bankers.)",
     "The known event is commodities: \\[P(banker|commod.)=\\frac{5/331}{10/331}=\\frac{5}{10}=0.5\\]",
     "Revision 2"
    ],
    [
     "The probability that a flight departs on time is 0.83, that it arrives on time is 0.82, and that it departs and arrives on time is 0.78. Find the probability that a plane (a) arrives on time given that it departed on time, (b) departed on time given that it has arrived on time.",
     "(a) \\(P(A|D)=\\frac{0.78}{0.83}=0.94\\). (b) \\(P(D|A)=\\frac{0.78}{0.82}=0.95\\). The top is the same; the bottom is the known event. (The book prints 0.82 in the bottom of (a) by mistake ‡.)",
     "Book example"
    ],
    [
     "The factory table: skilled workers 370, 410, 55 (total 835); unskilled 30, 90, 45 (total 165); sections 400, 500, 100. Find the probability of selecting a worker from the first section on condition that he is skilled, and of an unskilled worker on condition that he is from the third section.",
     "First section given skilled: \\(\\frac{370}{835}=0.443\\). Unskilled given the third section: \\(\\frac{45}{100}=0.45\\).",
     "Book exercise 5"
    ],
    [
     "What is the difference between mutually exclusive events and independent events? Give an example of each.",
     "Mutually exclusive events cannot occur together: \\(P(A\\cap B)=0\\), for example a jack and an ace in one card. Independent events do not affect each other: \\(P(A\\cap B)=P(A)P(B)\\), for example the results of two dice."
    ]
   ],
   "quiz": [
    {
     "q": "Given the table below<pre>        A1    A2    A3  Total\nB1     223   117   160    500\nB2     212   203   185    600\nTotal  435   320   345   1100</pre>\\(P(B_1|A_2)=117/500\\)",
     "o": [
      [
       "True",
       "500 is the total of B1. The known event is A2, so its total 320 goes to the bottom."
      ],
      [
       "False",
       "Correct. The known event is A2, so its total 320 goes to the bottom: \\(P(B_1|A_2)=\\frac{117/1100}{320/1100}=\\frac{117}{320}\\)."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "Given the table below<pre>        A1    A2    A3  Total\nB1     100   150    50    300\nB2     220   230   150    600\nTotal  320   380   200    900</pre>\\(P(A_1|B_2)\\) =",
     "o": [
      [
       "220/900",
       "This is the joint probability \\(P(A_1\\cap B_2)\\); it ignores that B2 is known."
      ],
      [
       "220/320",
       "This is the reversed condition, \\(P(B_2|A_1)\\), with the total of A1."
      ],
      [
       "220/600",
       "Correct. The known event is B2, whose total is 600; the common cell is 220."
      ],
      [
       "320/600",
       "The top must be the common cell of A1 and B2, not the whole total of A1."
      ]
     ],
     "a": 2,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "There are 3 coins, identical in appearance, one of which ideal and the other two biases with probabilities 1/3 and 2/3 respectively for a head. One coin is taken at random and tossed twice. If a head appears both the times, what is the probability that the ideal coin was chosen?",
     "o": [
      [
       "1/3",
       "This is the probability before the tosses, or the result when the head probabilities are not squared."
      ],
      [
       "9/29",
       "Correct. \\(\\frac{\\frac1{12}}{\\frac1{12}+\\frac1{27}+\\frac4{27}}=\\frac{9}{29}\\): two heads give 1/4, 1/9 and 4/9 for the three coins."
      ],
      [
       "16/29",
       "This is the probability of the coin with \\(P(H)=\\frac23\\), the most likely one."
      ],
      [
       "1/4",
       "This is \\(P(HH|ideal)\\), the opposite direction: result given the cause."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "In a survey of 331 clients, 10 have commodities as their main investment interest and 5 of these are bankers; there are 129 bankers in all. If an investment client's main investment interest is commodities, what is the probability that he or she is a banker?",
     "o": [
      [
       "0.5",
       "Correct. The total is the 10 commodities clients: \\(\\frac{5}{10}=0.5\\)."
      ],
      [
       "0.015",
       "This is \\(\\frac{5}{331}\\), banker <b>and</b> commodities, without using the condition."
      ],
      [
       "0.039",
       "This is \\(\\frac{5}{129}\\), the probability of commodities given that the client is a banker."
      ],
      [
       "0.390",
       "This is \\(\\frac{129}{331}\\), the marginal probability of a banker."
      ]
     ],
     "a": 0,
     "src": "Revision 2"
    },
    {
     "q": "A card is drawn at random from a deck of cards. What is the probability that it is a jack, given that it is red?",
     "o": [
      [
       "2/52",
       "This is a jack <b>and</b> red; the condition reduces the deck to 26 cards."
      ],
      [
       "4/26",
       "Only two of the four jacks are red, so the top is 2."
      ],
      [
       "2/4",
       "This is the probability of red given a jack, the reversed condition."
      ],
      [
       "2/26",
       "Correct. \\(\\frac{2/52}{26/52}=\\frac{2}{26}\\): two red jacks among the 26 red cards."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "You roll two dice. If the first die shows an even number, what is the probability that the sum = 8?",
     "o": [
      [
       "3/18",
       "Correct. The even first die has 18 pairs; (2,6), (4,4), (6,2) add to 8."
      ],
      [
       "5/18",
       "This also counts (3,5) and (5,3), whose first die is odd."
      ],
      [
       "5/36",
       "This is the probability of the sum 8 without any condition."
      ],
      [
       "3/36",
       "This is the joint probability; it must still be divided by 18/36."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Three machines x, y, and z of equal capacities produce bullets; the probabilities that they produce defectives are 0.1, 0.2, and 0.1 respectively. A bullet taken at random is found to be defective. What is the probability that it came from machine x?",
     "o": [
      [
       "0.10",
       "This is \\(P(D|x)\\), given in the question; we need \\(P(x|D)\\)."
      ],
      [
       "0.333",
       "This is \\(P(x)\\) before we knew that the bullet is defective."
      ],
      [
       "0.25",
       "Correct. \\(\\frac{\\frac13(0.1)}{\\frac13(0.1+0.2+0.1)}=\\frac{0.1}{0.4}=0.25\\). The equal shares of 1/3 cancel."
      ],
      [
       "0.50",
       "This is the answer for machine y, which has the largest defective rate."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Of all loan applications, 25% are processed by Sanger (68% of his are approved) and 75% by Terry (76% of his are approved). A random application was approved. The probability that Terry processed it is about",
     "o": [
      [
       "0.57",
       "This is only the top, the joint probability of Terry and approved; divide it by 0.74."
      ],
      [
       "0.77",
       "Correct. Terry's path over the sum of both approved paths: \\(\\frac{(0.75)(0.76)}{(0.75)(0.76)+(0.25)(0.68)}=\\frac{0.57}{0.74}=0.7703\\)."
      ],
      [
       "0.53",
       "This is \\(\\frac{0.76}{0.76+0.68}\\); it forgets that Terry handles 75% of the applications."
      ],
      [
       "0.23",
       "This is the probability for Sanger, the other officer."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Urn 1: 1 white, 2 black, 3 red. Urn 2: 2 white, 1 black, 1 red. Urn 3: 4 white, 5 black, 3 red. One urn is chosen at random and two balls are drawn; they are one white and one red. What is the probability that they came from urn 2 or 3?",
     "o": [
      [
       "55/118",
       "This is the probability for urn 2 alone; the part of urn 3 is missing."
      ],
      [
       "2/3",
       "This is the probability before the draw; the drawn colours change it."
      ],
      [
       "33/118",
       "This is the probability for urn 1, the complement of the question."
      ],
      [
       "85/118",
       "Correct. \\(\\frac{55}{118}+\\frac{30}{118}=\\frac{85}{118}=0.720\\), from the conditional values 1/5, 1/3 and 2/11."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "100 patients: 67 males (30 of blood group A, 20 of B, 17 of O) and 33 females (15, 10, 8). Find the probability that a chosen patient has blood group A given that he is a male.",
     "o": [
      [
       "30/67",
       "Correct. \\(\\frac{30/100}{67/100}=\\frac{30}{67}\\): the males are the new total."
      ],
      [
       "30/100",
       "This is male <b>and</b> group A; the condition changes the total to 67."
      ],
      [
       "30/45",
       "This is the probability of a male given group A, the reversed condition."
      ],
      [
       "45/100",
       "This is the marginal probability of group A for all patients."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "A flight departs on time with probability 0.83, arrives on time with probability 0.82, and does both with probability 0.78. The probability that it arrives on time given that it departed on time is",
     "o": [
      [
       "0.95",
       "This is \\(\\frac{0.78}{0.82}\\), departed given that it arrived on time."
      ],
      [
       "0.68",
       "This is \\(0.83\\times 0.82\\), a product that is right only for independent events and for \"and\"."
      ],
      [
       "0.94",
       "Correct. The known event is \"departed on time\": \\(\\frac{0.78}{0.83}=0.94\\)."
      ],
      [
       "0.87",
       "This is \\(0.83+0.82-0.78\\), the probability of the union."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "60 percent of the members of a very large association made airline reservations last year. Two members are selected at random. The probability that both made reservations is",
     "o": [
      [
       "0.60",
       "This is for one member only; the second member must also have made a reservation."
      ],
      [
       "0.36",
       "Correct. The selections are independent: \\(0.60\\times 0.60=0.36\\)."
      ],
      [
       "1.20",
       "This adds the two probabilities; a probability can never be more than 1."
      ],
      [
       "0.16",
       "This is \\(0.40\\times 0.40\\), the probability that neither made a reservation."
      ]
     ],
     "a": 1,
     "src": "Book example"
    },
    {
     "q": "Dangerous fires are rare (1%), smoke is fairly common (10%), and 90% of dangerous fires make smoke. The probability of dangerous fire when there is smoke is",
     "o": [
      [
       "0.90",
       "This is \\(P(Smoke|Fire)\\), given in the question; the condition must be reversed."
      ],
      [
       "0.009",
       "This is the top only, \\(0.90\\times 0.01\\); divide it by \\(P(Smoke)=0.10\\)."
      ],
      [
       "0.10",
       "This is the probability of smoke on any day, the bottom of the formula."
      ],
      [
       "0.09",
       "Correct. Bayes with the total given: \\(\\frac{0.90\\times 0.01}{0.10}=0.09\\)."
      ]
     ],
     "a": 3,
     "src": "Book example"
    },
    {
     "q": "50% of all rainy days start off cloudy, about 40% of days start cloudy, and 10% of days are rainy. If the morning is cloudy, the probability of rain is",
     "o": [
      [
       "0.05",
       "This is \\(0.5\\times 0.1\\), rain and cloud together; it still needs dividing by 0.4."
      ],
      [
       "0.20",
       "This is \\(0.5\\times 0.4\\); the top needs P(Rain), not P(Cloud)."
      ],
      [
       "0.125",
       "Correct. \\(\\frac{0.5\\times 0.1}{0.4}=0.125\\): the cloud raises the chance from 10% to 12.5%."
      ],
      [
       "0.50",
       "This is \\(P(Cloud|Rain)\\), the direction that is given in the question."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "A family has two children. What is the probability that both are boys given that at least one is a boy?",
     "o": [
      [
       "1/4",
       "This is the probability of two boys without the condition."
      ],
      [
       "1/3",
       "Correct. The condition leaves BB, BG and GB, and one of these three is BB."
      ],
      [
       "1/2",
       "This would be right if we knew that the <b>first</b> child is a boy, which leaves only BB and BG."
      ],
      [
       "3/4",
       "This is the probability of the condition itself, at least one boy."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "A factory has 835 skilled and 165 unskilled workers. The first section has 400 workers, 370 of them skilled. The probability of selecting a worker from the first section on condition that he is skilled is",
     "o": [
      [
       "370/835",
       "Correct. The known event is \"skilled\", so the total is 835: \\(\\frac{370}{835}=0.443\\)."
      ],
      [
       "370/400",
       "This is skilled given the first section, the reversed condition."
      ],
      [
       "370/1000",
       "This is the joint probability, skilled and from the first section."
      ],
      [
       "400/1000",
       "This is the marginal probability of the first section, with no condition."
      ]
     ],
     "a": 0,
     "src": "Book exercise 5"
    },
    {
     "q": "\\(P(A)=0.6\\), \\(P(B)=0.5\\) and \\(P(A\\cap B)=0.3\\). The events A and B are",
     "o": [
      [
       "mutually exclusive",
       "That needs no common part, \\(P(A\\cap B)=0\\), but here it is 0.3."
      ],
      [
       "dependent",
       "Dependent would need \\(P(A\\cap B)\\ne 0.6\\times 0.5\\), but the two are equal."
      ],
      [
       "complementary",
       "Complementary events have probabilities that add to 1 and no common part; here the sum is 1.1."
      ],
      [
       "independent",
       "Correct. This is the test for independence: the product \\(0.6\\times 0.5=0.3\\) equals \\(P(A\\cap B)\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "\\(P(A\\cap B)=0.18\\) and \\(P(A|B)=0.45\\). Then \\(P(B)\\) is",
     "o": [
      [
       "0.081",
       "This multiplies \\(0.18\\times 0.45\\); the unknown is the bottom of the fraction, so divide."
      ],
      [
       "0.40",
       "Correct. Turn the conditional formula around: \\(P(B)=\\frac{P(A\\cap B)}{P(A|B)}=\\frac{0.18}{0.45}=0.40\\)."
      ],
      [
       "2.5",
       "This is the division upside down; a probability cannot be greater than 1."
      ],
      [
       "0.27",
       "This is \\(0.45-0.18\\); the conditional formula has a division, not a subtraction."
      ]
     ],
     "a": 1
    },
    {
     "q": "A box has 5 red and 4 blue balls. Two balls are drawn without replacement. The probability that both are red is",
     "o": [
      [
       "25/81",
       "This is with replacement: the second draw kept 5 red of 9."
      ],
      [
       "20/81",
       "The red count was reduced to 4, but the total must also drop from 9 to 8."
      ],
      [
       "5/18",
       "Correct. \\(\\frac59\\times\\frac48=\\frac{20}{72}=\\frac{5}{18}\\): both the count and the total drop by 1."
      ],
      [
       "1/2",
       "This is \\(\\frac48\\), the second draw alone, given that the first was red."
      ]
     ],
     "a": 2
    },
    {
     "q": "Machine 1 makes 60% of the items with 3% defective, and machine 2 makes 40% with 5% defective. The probability that a random item is defective is",
     "o": [
      [
       "0.038",
       "Correct. Multiply along each path, then add the two paths: \\(0.6(0.03)+0.4(0.05)=0.018+0.020=0.038\\)."
      ],
      [
       "0.08",
       "This adds 3% and 5% directly, without the share of each machine."
      ],
      [
       "0.04",
       "This is the simple average of 3% and 5%; it is right only when the machines make equal amounts."
      ],
      [
       "0.018",
       "This is only the path of machine 1; the items of machine 2 are missing."
      ]
     ],
     "a": 0
    },
    {
     "q": "The following table relates the weights and heights of a group of individuals participating in an observational study.<pre>          Tall  Med. Short Total\nObese       18    28    14    60\nNormal      20    51    28    99\nUnderw.     12    25     9    46\nTotal       50   104    51   205</pre><br>the probability that a randomly chosen individual from this group is Tall given that the individual is Obese is equal to 0.36",
     "o": [
      [
       "True",
       "0.36 is \\(\\frac{18}{50}\\), the reversed condition P(Obese | Tall). Here the known event is Obese, so divide by 60."
      ],
      [
       "False",
       "Correct. \"Given Obese\" means the total is the Obese row: \\(P(\\text{Tall}|\\text{Obese})=\\frac{18}{60}=0.30\\). (L3, Conditional probability)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Two or more events are said to be ............ if occurrence or non-occurrence of any of them does not affect the probability of occurrence or non-occurrence of other events.",
     "o": [
      [
       "independent",
       "Correct. Independent events: the probability of one is unaffected by whether the other occurs. (Revision 2, Independent events; course book chapter V)"
      ],
      [
       "dependent",
       "Dependent events are the opposite: the occurrence of one changes the probability of the other."
      ],
      [
       "compound",
       "Compound describes one event that has more than one outcome; it says nothing about effect between events."
      ],
      [
       "none of these",
       "The exact term, independent, is the first choice, so \"none of these\" is not right."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(A|I) = 0.33",
     "o": [
      [
       "True",
       "Correct. Given I, the total is the row of I: \\(\\frac{20}{60}=0.333\\). (L3, Conditional probability)"
      ],
      [
       "False",
       "Divide by the known group I (60 companies), not by 150: \\(20\\div 60=0.33\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(III|A) = 0.27",
     "o": [
      [
       "True",
       "Correct. Given A, the total is the column of A: \\(\\frac{20}{75}=0.267\\approx 0.27\\). (L3, Conditional probability)"
      ],
      [
       "False",
       "Divide by the known column A (75 companies): \\(20\\div 75=0.267\\), which rounds to 0.27."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The following table describes 200 people who entered a clothing store according to sex and age.<pre>Age         Male Female Total\nUnder 30     60    50    110\n30 or over   80    10     90\nTotal       140    60    200</pre><br>The probability that a random chosen person is under 30 given that he is a male is 0.7857.",
     "o": [
      [
       "True",
       "0.7857 is \\(\\frac{110}{140}\\): it used all people under 30 instead of only the 60 males under 30."
      ],
      [
       "False",
       "Correct. Given male, the total is 140: \\(\\frac{60}{140}=0.4286\\). (L3, Conditional probability)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Box A is known to contain one Penny (P) and one dime (D) while box B contains two dimes. A box is chosen randomly and then a coin is randomly selected from the box.<br>If box A is selected in the first step, the probability that a dime (D) will be selected in the second step is 0.50",
     "o": [
      [
       "True",
       "Correct. Box A has two coins and one of them is a dime: \\(P(D|A)=\\frac{1}{2}=0.50\\). (L3, Conditional probability)"
      ],
      [
       "False",
       "Once box A is known, only its two coins count, and one of the two is a dime."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Box A is known to contain one Penny (P) and one dime (D) while box B contains two dimes. A box is chosen randomly and then a coin is randomly selected from the box.<br>If a dime (D) is selected in the second step, the probability that it came from box A is 0.33",
     "o": [
      [
       "True",
       "Correct. Divide the path through A by all the ways to get a dime: \\(P(A|D)=\\frac{\\frac{1}{2}\\times\\frac{1}{2}}{\\frac{1}{2}\\times\\frac{1}{2}+\\frac{1}{2}\\times 1}=\\frac{0.25}{0.75}=\\frac{1}{3}\\). (L3, Bayes theorem)"
      ],
      [
       "False",
       "There are three equally likely dimes, one in A and two in B, so the chance that it is the one from A is 1/3."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Box A is known to contain one Penny (P) and one dime (D) while box B contains two dimes. A box is chosen randomly and then a coin is randomly selected from the box.<br>If a penny (P) is selected in the second step, the probability that it came from box A is 1.",
     "o": [
      [
       "True",
       "Correct. Box B has no penny, so \\(P(P|B)=0\\) and \\(P(A|P)=\\frac{0.25}{0.25+0}=1\\). (L3, Bayes theorem)"
      ],
      [
       "False",
       "The only penny in the two boxes is in box A, so a penny must have come from A."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The overall proportion of defective items in a continuous production process is 0.1. The probability that<br>Two randomly chosen items will both be non-defective is 0.81.",
     "o": [
      [
       "True",
       "Correct. \\(P(\\text{good})=0.9\\), and the items are independent: \\(0.9\\times 0.9=0.81\\). (L3, Independent events)"
      ],
      [
       "False",
       "For independent items multiply the two probabilities of being good, 0.9 each; the product is 0.81."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The overall proportion of defective items in a continuous production process is 0.1. The probability that<br>Two randomly chosen items will both be defective is 0.01.",
     "o": [
      [
       "True",
       "Correct. Independent items: \\(0.1\\times 0.1=0.01\\). (L3, Independent events; the same as a binomial with \\(n=2\\))"
      ],
      [
       "False",
       "Both defective means defective and defective, so multiply 0.1 by 0.1, which is 0.01."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The overall proportion of defective items in a continuous production process is 0.1. The probability that<br>At least one of two randomly chosen items will be non-defective is 0.18.",
     "o": [
      [
       "True",
       "0.18 is the probability of <b>exactly</b> one non-defective: \\(2\\times 0.9\\times 0.1\\). \"At least one\" also includes both good."
      ],
      [
       "False",
       "Correct. Use the complement: \\(1-P(\\text{both defective})=1-0.01=0.99\\). (L3, Independent events; L2, Complement)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person is a female given that the person has college education is 0.463.",
     "o": [
      [
       "True",
       "The digits are exchanged: 17 divided by 39 is 0.436, not 0.463."
      ],
      [
       "False",
       "Correct. Given college, the total is 39: \\(\\frac{17}{39}=0.436\\). (L3, Conditional probability)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>If person is picked up from the group, the probability that the person is a female given that the person has elementary education is 0.542.",
     "o": [
      [
       "True",
       "Correct. Given elementary, the total is 83: \\(\\frac{45}{83}=0.542\\). (L3, Conditional probability)"
      ],
      [
       "False",
       "Divide by the known group, the 83 with elementary education, not by 200: 45 over 83 is 0.542."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    }
   ]
  },
  {
   "n": 4,
   "title": "Discrete Random Variables: Distribution, Mean and Standard Deviation",
   "notes": [
    {
     "h": "Random variable: the two definitions",
     "pts": [
      "<b>Definition 1</b>: a <b>random variable</b> is a variable whose value is determined by the outcome of an experiment. That is, a random variable represents an uncertain outcome.",
      "<b>Definition 2</b>: a <b>random variable</b> is a function that associates a real number with each element in the sample space. (The course book: a function that assigns a real number to each element in the sample space of a random experiment.)",
      "<b>What it means</b>: toss a coin twice. The outcomes HH, HT, TH, TT are not numbers. If x is the number of heads, then HH gives 2, HT gives 1, TH gives 1 and TT gives 0. The <b>values of x are always numbers</b>.",
      "A random variable can be <b>discrete</b> or <b>continuous</b>."
     ]
    },
    {
     "h": "Discrete and continuous random variables",
     "pts": [
      "<b>Discrete random variable</b>: a random variable that assumes <b>countable values</b>. The book: it can assume only certain clearly separated values, and it is usually the result of <b>counting</b> something.",
      "<b>Continuous random variable</b> (book): it can assume an infinite number of values within a given range, and it is usually the result of some type of <b>measurement</b>.",
      "<b>Quick test</b>: \"the number of ...\" is discrete; \"the time, length, distance or weight of ...\" is continuous."
     ],
     "table": [
      [
       "Discrete (count)",
       "Continuous (measure)"
      ],
      [
       "Number of employees working at a company (lecture)",
       "The distance students travel to class (book)"
      ],
      [
       "Number of heads obtained in three tosses of a coin (lecture)",
       "The time it takes to drive to work (book)"
      ],
      [
       "Number of customers visiting a bank during any given hour (lecture)",
       "The length of an afternoon nap (book)"
      ],
      [
       "Number of students in a class; number of children in a family (book)",
       "The length of time of a particular phone call (book)"
      ],
      [
       "Number of cars entering a carwash in an hour (book)",
       "The length of each program on the radio (book)"
      ],
      [
       "Number of loans, or of home mortgages approved, at Misr Bank last week (book)",
       "The weight of each student in this class (book)"
      ]
     ]
    },
    {
     "h": "Probability distribution and its two conditions",
     "pts": [
      "<b>Definition</b>: the <b>probability distribution of a discrete random variable</b> lists all the possible values that the random variable can assume and their corresponding probabilities. (The book: a listing of all the outcomes of an experiment and the probability associated with each outcome.)",
      "<b>Condition 1</b>: the probability assigned to each value of x lies in the range 0 to 1: \\[0\\le P(x)\\le 1\\ \\text{for each }x\\]",
      "<b>Condition 2</b>: the sum of the probabilities assigned to all possible values of x is equal to 1: \\[\\sum P(x)=1\\]",
      "The book also lists three characteristics: (1) the probability of a particular outcome is between 0 and 1 inclusive; (2) the outcomes are <b>mutually exclusive</b> events; (3) the list is <b>exhaustive</b>, so the sum of the probabilities of the various events is equal to 1.",
      "Do not mix it with the <b>cumulative distribution function</b>, which gives \\(P(X\\le x)\\), the probability added up to x ‡. The list \"values and their probabilities\" is the probability distribution."
     ]
    },
    {
     "h": "Building a distribution from an experiment: coins",
     "pts": [
      "<b>Book example</b>: toss a coin three times and observe the number of heads. What is the probability distribution for the number of heads? The sample space has 8 equally likely results: TTT, TTH, THT, THH, HTT, HTH, HHT, HHH. Their numbers of heads are 0, 1, 1, 2, 1, 2, 2, 3.",
      "<b>Method</b>: (1) write the sample space; (2) write the value of x beside each outcome; (3) count how many outcomes give each value and divide by the total; (4) check that the sum is 1: \\[\\tfrac18+\\tfrac38+\\tfrac38+\\tfrac18=\\tfrac88=1\\]",
      "<b>Board example</b>: a coin is tossed twice, S = {HH, HT, TH, TT}, x = number of heads. Then \\(P(0)=\\frac14,\\ P(1)=\\frac24,\\ P(2)=\\frac14\\).",
      "<b>Another variable on the same experiment</b> (asked in the midterm): x = heads minus tails in three tosses. HHH gives 3; HHT, HTH, THH give 2 − 1 = 1; HTT, THT, TTH give 1 − 2 = −1; TTT gives −3. So x takes the values 3, 1, −1, −3 with probabilities 1/8, 3/8, 3/8, 1/8. A random variable <b>may be negative; a probability may not</b>."
     ],
     "table": [
      [
       "Number of heads x",
       "Results",
       "P(x)"
      ],
      [
       "0",
       "TTT",
       "1/8 = 0.125"
      ],
      [
       "1",
       "TTH, THT, HTT",
       "3/8 = 0.375"
      ],
      [
       "2",
       "THH, HTH, HHT",
       "3/8 = 0.375"
      ],
      [
       "3",
       "HHH",
       "1/8 = 0.125"
      ],
      [
       "Total",
       "8 results",
       "8/8 = 1.000"
      ]
     ],
     "fig": [
      "st-coins3"
     ],
     "figAt": {
      "st-coins3": 1
     },
     "figH": {
      "st-coins3": "Eight results become a distribution"
     }
    },
    {
     "h": "Which table is a valid distribution? (lecture Example 1)",
     "pts": [
      "<b>Question</b>: explain whether or not each of the tables a, b, c is a valid probability distribution. If it is valid, show why; otherwise, show which condition is not satisfied.",
      "<b>a) Not valid</b>: one of the probabilities is negative, \\(P(1)=-1\\). (Also \\(P(3)=2\\) is greater than 1 ‡.) The sum is 1, but that does not save it: condition 1 is broken.",
      "<b>b) Not valid</b>: the sum of all probabilities is not equal to 1: \\[0.25+0.35+0.30=0.90\\]",
      "<b>c) Valid</b>: each probability is in the range 0 to 1, and \\[\\tfrac27+\\tfrac47+\\tfrac17=\\tfrac77=1\\] ‡ The slide shows both conditions satisfied and then writes \"does not represent a valid probability distribution\". That \"not\" is a slip: the table <b>is valid</b>."
     ],
     "table": [
      [
       "a) x",
       "P(x)",
       "b) x",
       "P(x)",
       "c) x",
       "P(x)"
      ],
      [
       "1",
       "−1",
       "2",
       "0.25",
       "0",
       "2/7"
      ],
      [
       "2",
       "0",
       "4",
       "0.35",
       "1",
       "4/7"
      ],
      [
       "3",
       "2",
       "6",
       "0.30",
       "2",
       "1/7"
      ],
      [
       "Sum",
       "1",
       "Sum",
       "0.90",
       "Sum",
       "1"
      ]
     ],
     "fig": [
      "st-valid"
     ],
     "figAt": {
      "st-valid": 3
     },
     "figH": {
      "st-valid": "You are the judge: valid or not?"
     }
    },
    {
     "h": "More tables to judge (book and board)",
     "pts": [
      "<b>Book (a)</b>: x = 0, 1, 2, 3 with 0.08, 0.11, 0.39, 0.27. Every value is in the range 0 to 1, but the sum is 0.85, so it is <b>not valid</b>.",
      "<b>Book (b)</b>: x = 2, 3, 4, 5 with 0.25, 0.34, 0.28, 0.13. Every value is in the range and the sum is 1, so it is <b>valid</b>. The values of x do not have to start at 0.",
      "<b>Book (c)</b>: x = 7, 8, 9 with 0.70, 0.50, −0.20. The sum is 1, but one probability is negative, so it is <b>not valid</b>.",
      "<b>Board</b>: x = −1, 0, 1 with 1/3, 1/3, 1/3 is <b>valid</b> (x itself may be negative). x = 2, 4, 5 with 0.25, 0.35, 0.3 is <b>not valid</b> (sum 0.90). x = −2, −1, 0, 2, 1 with −1, 0, 0.3, 1, 0.4 is <b>not valid</b> (a negative probability).",
      "<b>Order of work</b>: first look for a negative probability or one above 1; if there is none, add them all and compare with 1."
     ]
    },
    {
     "h": "Turning words into P(...)",
     "pts": [
      "For a <b>discrete</b> variable the sign decides whether the end value is counted, so \\(P(x\\lt 3)\\) and \\(P(x\\le 3)\\) are different. Add the probabilities of every value that fits.",
      "<b>At least</b> means that number or more. <b>At most</b> (also \"no more than\") means that number or less. <b>More than</b> and <b>less than</b> (also \"fewer than\") leave the number itself out.",
      "<b>Complement</b>: when most values fit, subtract the few that do not: \\[P(x\\ge a)=1-P(x\\lt a)\\] \\[P(x\\gt a)=1-P(x\\le a)\\]",
      "A value that is not in the table has probability 0, for example \\(P(x=4)=0\\) when x is only 0 to 3 (board)."
     ],
     "table": [
      [
       "Words",
       "Symbol",
       "Values if x is 0, 1, 2, 3"
      ],
      [
       "exactly 2",
       "\\(P(x=2)\\)",
       "2"
      ],
      [
       "less than 2 / fewer than 2",
       "\\(P(x\\lt 2)\\)",
       "0, 1"
      ],
      [
       "at most 2 / no more than 2",
       "\\(P(x\\le 2)\\)",
       "0, 1, 2"
      ],
      [
       "more than 2 / greater than 2",
       "\\(P(x\\gt 2)\\)",
       "3"
      ],
      [
       "at least 2",
       "\\(P(x\\ge 2)\\)",
       "2, 3"
      ],
      [
       "1 not included, 3 included",
       "\\(P(1\\lt x\\le 3)\\)",
       "2, 3"
      ],
      [
       "from 0 to 3",
       "\\(P(0\\le x\\le 3)\\)",
       "all of them"
      ]
     ],
     "fig": [
      "st-words"
     ],
     "figAt": {
      "st-words": 2
     },
     "figH": {
      "st-words": "Pick the words, see which bars light up"
     }
    },
    {
     "h": "Lecture Example 2: reading a table",
     "pts": [
      "<b>Given</b>: x = 0, 1, 2, 3 with P(x) = 0.20, 0.15, 0.25, 0.40.",
      "<b>a)</b> \\(P(x=1)=0.15\\).",
      "<b>b)</b> \\[P(x\\le 1)=P(0)+P(1)\\] \\[=0.20+0.15=0.35\\]",
      "<b>c)</b> \\[P(1\\lt x\\le 3)=P(2)+P(3)\\] \\[=0.25+0.40=0.65\\] ‡ The solution slide types \\(1\\le x\\), but the question and the numbers use \\(1\\lt x\\). With \\(1\\le x\\le 3\\) the answer would be 0.80.",
      "<b>d)</b> Less than 3: \\[P(x\\lt 3)=0.20+0.15+0.25=0.60\\] The complement gives the same: \\(1-0.40=0.60\\).",
      "<b>e)</b> In the interval from 0 to 3: \\(P(0\\le x\\le 3)=1\\), because these are all the values.",
      "<b>Board, same table</b>: \\(P(x=2)=0.25\\); \\(P(x=4)=0\\); \\(P(x\\ge 1)=0.15+0.25+0.40=0.80\\); \\(P(x\\lt 2)=0.20+0.15=0.35\\)."
     ],
     "table": [
      [
       "x",
       "0",
       "1",
       "2",
       "3"
      ],
      [
       "P(x)",
       "0.20",
       "0.15",
       "0.25",
       "0.40"
      ]
     ]
    },
    {
     "h": "Finding an unknown constant (C, c or k)",
     "pts": [
      "<b>Rule</b>: the probabilities add to 1. Write the sum, put it equal to 1, solve. Then check that every probability is between 0 and 1.",
      "<b>Type 1, one missing probability</b> (Revision ONLINE 2023): x = 1, 2, 3, 4 with 0.13, 0.11, C, 0.23. \\[C=1-(0.13+0.11+0.23)=0.53\\] Then \\(P(x\\lt 2)=0.13\\), \\(P(x\\ge 3)=0.53+0.23=0.76\\), \\(P(x\\le 3)=0.13+0.11+0.53=0.77\\).",
      "‡ The answer sheet of that revision marks \"the probability that X is at least 3 is 0.76\" as False, but its own working 0.53 + 0.23 gives exactly 0.76. The statement is <b>True</b>.",
      "<b>Type 2, fractions</b> (book): x = 1, 2, 3, 4 with 1/4, C, 1/2, 1/8. \\[\\tfrac14+C+\\tfrac12+\\tfrac18=1\\Rightarrow C=\\tfrac18\\]",
      "<b>Type 3, multiples of k</b>: with probabilities k, 2k, 3k add the coefficients: \\(6k=1\\), so \\(k=\\frac16\\).",
      "<b>Type 4, a formula</b>: \\(f(x)=c(x^2+4)\\) for x = 0, 1, 2, 3. Put each x in the bracket: 4, 5, 8, 13. \\[c(4+5+8+13)=30c=1\\] \\[c=\\tfrac1{30}\\]"
     ],
     "fig": [
      "st-findk"
     ],
     "figAt": {
      "st-findk": 0
     },
     "figH": {
      "st-findk": "Slide the constant until the bars add to 1"
     }
    },
    {
     "h": "Probability graph and probability histogram",
     "pts": [
      "<b>Book example</b> (the table with C = 1/8): the <b>probability graph</b> draws a vertical line above each value of x, and its height is P(x): 1/4 at 1, 1/8 at 2, 1/2 at 3 and 1/8 at 4.",
      "The <b>probability histogram</b> draws touching bars of width 1 centred on each value (edges 0.5, 1.5, 2.5, 3.5, 4.5) with the same heights. ‡ The book's picture draws the last bar at 1/4; it must be 1/8, because P(4) = 1/8.",
      "<b>Same example, part (c)</b>: \\[P(x\\gt 1)=1-P(1)=1-\\tfrac14=\\tfrac34\\] \\[P(0\\lt x\\lt 2)=P(1)=\\tfrac14\\] \\[P(x\\ge 2)=\\tfrac18+\\tfrac12+\\tfrac18=\\tfrac34\\]",
      "‡ The question of the book prints P(x) &gt; 2 while the solution works out \\(P(x\\ge 2)\\). For \"greater than 2\" the answer is \\(\\frac12+\\frac18=\\frac58\\)."
     ],
     "table": [
      [
       "x",
       "1",
       "2",
       "3",
       "4"
      ],
      [
       "P(x)",
       "1/4",
       "1/8",
       "1/2",
       "1/8"
      ]
     ],
     "fig": [
      "st-graphhist"
     ],
     "figAt": {
      "st-graphhist": 1
     },
     "figH": {
      "st-graphhist": "Same table, two drawings"
     }
    },
    {
     "h": "Mean (expected value) of a discrete random variable",
     "pts": [
      "<b>Definition</b>: the <b>mean</b> (or <b>expected value</b>) of a discrete random variable, denoted by \\(\\mu\\) or \\(E(x)\\), is \\[\\mu=E(x)=\\sum xP(x)\\] The book: the mean is a typical value used to represent the central location of a probability distribution, and it is also referred to as its expected value.",
      "<b>Lecture Example 3</b>: x is the number of errors that a randomly selected page of a book contains. The table gives P(x). Multiply across, then add the last column: \\[\\mu=0+0.16+0.12+0.12+0.04=0.44\\]",
      "<b>Meaning</b>: 0.44 error per page on average. The book: the mean is the value expected to occur per repetition, on average, if the experiment is performed a large number of times. The mean does not have to be one of the values of x, and you never divide by the number of values: the probabilities already do the weighting."
     ],
     "table": [
      [
       "x",
       "P(x)",
       "x P(x)"
      ],
      [
       "0",
       "0.73",
       "0"
      ],
      [
       "1",
       "0.16",
       "0.16"
      ],
      [
       "2",
       "0.06",
       "0.12"
      ],
      [
       "3",
       "0.04",
       "0.12"
      ],
      [
       "4",
       "0.01",
       "0.04"
      ],
      [
       "Sum",
       "1.00",
       "0.44"
      ]
     ],
     "fig": [
      "st-balance"
     ],
     "figAt": {
      "st-balance": 2
     },
     "figH": {
      "st-balance": "The mean is the balance point"
     }
    },
    {
     "h": "Standard deviation: the table method (lecture Example 4)",
     "pts": [
      "<b>Definition</b>: the <b>standard deviation</b> of a discrete random variable x measures the <b>spread</b> of its probability distribution and is computed as \\[\\sigma=\\sqrt{\\sum x^2P(x)-\\mu^2}\\] The value under the root is the <b>variance</b> \\(\\sigma^2\\).",
      "<b>Example 4</b>: x = 0 to 5 with P(x) = 0.02, 0.20, 0.30, 0.30, 0.10, 0.08. Add the columns \\(xP(x)\\), \\(x^2\\) and \\(x^2P(x)\\).",
      "<b>Mean</b>: \\[\\mu=\\sum xP(x)=2.50\\] <b>Variance</b>: \\[\\sigma^2=7.70-(2.5)^2=7.70-6.25=1.45\\] <b>Standard deviation</b>: \\[\\sigma=\\sqrt{1.45}=1.204\\]",
      "<b>Usual mistakes</b>: subtracting \\(\\mu\\) instead of \\(\\mu^2\\); squaring P(x) as well (only x is squared); stopping at 1.45, which is the variance; forgetting that the mean measures the center and the standard deviation measures the spread."
     ],
     "table": [
      [
       "x",
       "P(x)",
       "x P(x)",
       "x²",
       "x² P(x)"
      ],
      [
       "0",
       "0.02",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "0.20",
       "0.20",
       "1",
       "0.20"
      ],
      [
       "2",
       "0.30",
       "0.60",
       "4",
       "1.20"
      ],
      [
       "3",
       "0.30",
       "0.90",
       "9",
       "2.70"
      ],
      [
       "4",
       "0.10",
       "0.40",
       "16",
       "1.60"
      ],
      [
       "5",
       "0.08",
       "0.40",
       "25",
       "2.00"
      ],
      [
       "Sum",
       "1.00",
       "2.50",
       "",
       "7.70"
      ]
     ],
     "fig": [
      "st-varcols",
      "st-spread"
     ],
     "figAt": {
      "st-varcols": 2,
      "st-spread": 3
     },
     "figH": {
      "st-varcols": "The variance, column by column",
      "st-spread": "Same mean, different spread"
     }
    },
    {
     "h": "Variance by the definition (course book)",
     "pts": [
      "<b>Computational steps</b>: 1. Subtract the mean from each value, and square this difference. 2. Multiply each squared difference by its probability. 3. Sum the resulting products to arrive at the variance. \\[\\sigma^2=\\sum (x-\\mu)^2P(x)\\] The standard deviation is the <b>positive</b> square root: \\(\\sigma=\\sqrt{\\sigma^2}\\).",
      "<b>Book example</b> (cars John expects to sell on a Saturday): x = 0, 1, 2, 3, 4 with 0.10, 0.20, 0.30, 0.30, 0.10. \\[\\mu=0+0.20+0.60+0.90+0.40=2.1\\] The table gives \\(\\sigma^2=1.290\\), so \\(\\sigma=\\sqrt{1.29}=1.136\\).",
      "<b>Both formulas agree</b>: here \\(\\sum x^2P(x)=0.2+1.2+2.7+1.6=5.7\\), and \\(5.7-2.1^2=5.7-4.41=1.29\\). The lecture formula is quicker."
     ],
     "table": [
      [
       "x",
       "P(x)",
       "x − μ",
       "(x − μ)²",
       "(x − μ)² P(x)"
      ],
      [
       "0",
       "0.10",
       "0 − 2.1",
       "4.41",
       "0.441"
      ],
      [
       "1",
       "0.20",
       "1 − 2.1",
       "1.21",
       "0.242"
      ],
      [
       "2",
       "0.30",
       "2 − 2.1",
       "0.01",
       "0.003"
      ],
      [
       "3",
       "0.30",
       "3 − 2.1",
       "0.81",
       "0.243"
      ],
      [
       "4",
       "0.10",
       "4 − 2.1",
       "3.61",
       "0.361"
      ],
      [
       "Sum",
       "1.00",
       "",
       "",
       "1.290"
      ]
     ]
    },
    {
     "h": "More solved examples: mean and variance",
     "pts": [
      "<b>Book</b>: x = 0, 1, 2, 3 with 0.1, 0.3, 0.5, 0.1. \\[\\mu=0+0.3+1.0+0.3=1.6\\] \\[\\sigma^2=0.256+0.108+0.08+0.196=0.64\\] \\[\\sigma=0.8\\] Check: \\(\\sum x^2P(x)=0.3+2.0+0.9=3.2\\) and \\(3.2-1.6^2=0.64\\).",
      "<b>Board</b>: x = 0, 1, 2, each with probability 1/3. \\[\\mu=0+\\tfrac13+\\tfrac23=1\\] \\[\\sum x^2P(x)=0+\\tfrac13+\\tfrac43=\\tfrac53\\] \\[\\sigma^2=\\tfrac53-1=\\tfrac23=0.667\\] \\[\\sigma=0.816\\]",
      "<b>Book exercise 15</b> (profit in millions of dollars): high sales +4.5 with probability 0.32, mediocre sales +1.2 with 0.51, low sales −2.3 (a loss) with 0.17. The table of x is 4.5, 1.2, −2.3 with 0.32, 0.51, 0.17. \\[\\mu=1.44+0.612-0.391=1.661\\]",
      "Its spread: \\[\\sum x^2P(x)=6.48+0.7344+0.8993\\] \\[=8.1137\\] \\[\\sigma^2=8.1137-1.661^2=5.3548\\] \\[\\sigma=2.314\\] So the expected profit is $1.661 million a year with a standard deviation of $2.314 million."
     ]
    }
   ],
   "cards": [
    [
     "Random variable (definition 1)",
     "A variable whose value is determined by the outcome of an experiment. It represents an uncertain outcome."
    ],
    [
     "Random variable (definition 2)",
     "A function that associates a real number with each element in the sample space."
    ],
    [
     "Discrete random variable",
     "A random variable that assumes countable values. Example: the number of heads in three tosses of a coin."
    ],
    [
     "Continuous random variable",
     "It can assume an infinite number of values within a given range; usually the result of measurement (time, distance, weight)."
    ],
    [
     "Probability distribution of a discrete random variable",
     "It lists all the possible values that the random variable can assume and their corresponding probabilities."
    ],
    [
     "The two conditions of a probability distribution",
     "1. \\(0\\le P(x)\\le 1\\) for each x. 2. \\(\\sum P(x)=1\\). Both must hold."
    ],
    [
     "The three characteristics in the course book",
     "1. Each probability is between 0 and 1 inclusive. 2. The outcomes are mutually exclusive events. 3. The list is exhaustive, so the probabilities add to 1."
    ],
    [
     "A table adds to 1 but has P(x) = -0.20. Valid?",
     "No. A probability cannot be negative, so the first condition is violated even though the sum is 1."
    ],
    [
     "At least 2, in symbols",
     "\\(P(x\\ge 2)=1-P(x\\lt 2)\\): 2 is included."
    ],
    [
     "At most 2 (no more than 2), in symbols",
     "\\(P(x\\le 2)\\): 2 is included."
    ],
    [
     "More than 2 and less than 2, in symbols",
     "More than 2: \\(P(x\\gt 2)=1-P(x\\le 2)\\). Less than 2: \\(P(x\\lt 2)\\). The number 2 is not included in either."
    ],
    [
     "How to find an unknown constant C, c or k",
     "Add all the probabilities, put the sum equal to 1 and solve. Example: \\(k+2k+3k=6k=1\\), so \\(k=\\frac16\\)."
    ],
    [
     "Mean or expected value of a discrete random variable",
     "\\(\\mu=E(x)=\\sum xP(x)\\)"
    ],
    [
     "Standard deviation of a discrete random variable (lecture formula)",
     "\\(\\sigma=\\sqrt{\\sum x^2P(x)-\\mu^2}\\)"
    ],
    [
     "Variance by the definition (book)",
     "\\(\\sigma^2=\\sum(x-\\mu)^2P(x)\\). It gives the same number as \\(\\sum x^2P(x)-\\mu^2\\)."
    ],
    [
     "What does the mean measure, and what does the standard deviation measure?",
     "The mean gives the central location of the distribution. The standard deviation measures the spread of the distribution."
    ],
    [
     "Distribution of the number of heads in three tosses",
     "x = 0, 1, 2, 3 with probabilities 1/8, 3/8, 3/8, 1/8."
    ],
    [
     "Probability graph and probability histogram",
     "Graph: a vertical line above each value with height P(x). Histogram: touching bars of width 1 centred on each value with height P(x)."
    ]
   ],
   "qa": [
    [
     "Explain whether or not each table is a valid probability distribution. a) x = 1, 2, 3 with P(x) = -1, 0, 2. b) x = 2, 4, 6 with 0.25, 0.35, 0.30. c) x = 0, 1, 2 with 2/7, 4/7, 1/7.",
     "a) Not valid: one of the probabilities is negative (and one is greater than 1). b) Not valid: the sum is \\(0.25+0.35+0.30=0.90\\), not 1. c) Valid: each probability is in the range 0 to 1 and \\(\\frac27+\\frac47+\\frac17=1\\). (‡ The solution slide says table c is not valid; that is a slip, since it shows both conditions satisfied.)",
     "Lecture Example 1"
    ],
    [
     "x = 0, 1, 2, 3 with P(x) = 0.20, 0.15, 0.25, 0.40. Find P(x = 1), P(x <= 1), P(1 < x <= 3), the probability that x is less than 3, and the probability that x is in the interval from 0 to 3.",
     "\\(P(x=1)=0.15\\). \\(P(x\\le1)=0.20+0.15=0.35\\). \\(P(1\\lt x\\le3)=0.25+0.40=0.65\\). \\(P(x\\lt3)=0.20+0.15+0.25=0.60\\). \\(P(0\\le x\\le3)=1\\).",
     "Lecture Example 2"
    ],
    [
     "From this distribution find the mean and the standard deviation: x = 0, 1, 2, 3, 4, 5 with P(x) = 0.02, 0.20, 0.30, 0.30, 0.10, 0.08.",
     "\\[\\mu=0+0.20+0.60+0.90+0.40+0.40=2.50\\] \\[\\sum x^2P(x)=0+0.20+1.20+2.70+1.60+2.00=7.70\\] \\[\\sigma=\\sqrt{7.70-2.5^2}=\\sqrt{1.45}=1.204\\]",
     "Lecture Example 4"
    ],
    [
     "X takes the values 1, 2, 3, 4 with P(x) = 1/4, C, 1/2, 1/8. (a) Find C. (b) Describe the probability graph and the histogram. (c) Find P(x > 1), P(0 < x < 2) and P(x >= 2).",
     "(a) \\(\\frac14+C+\\frac12+\\frac18=1\\), so \\(C=\\frac18\\). (b) Graph: vertical lines above 1, 2, 3, 4 with heights 1/4, 1/8, 1/2, 1/8. Histogram: bars of width 1 centred on 1, 2, 3, 4 with the same heights. (c) \\(P(x\\gt1)=1-\\frac14=\\frac34\\); \\(P(0\\lt x\\lt2)=P(1)=\\frac14\\); \\(P(x\\ge2)=\\frac18+\\frac12+\\frac18=\\frac34\\).",
     "Book 6.3"
    ],
    [
     "John expects to sell 0, 1, 2, 3 or 4 cars on a Saturday with probabilities 0.10, 0.20, 0.30, 0.30, 0.10. Find the mean and the variance.",
     "\\[\\mu=0(0.10)+1(0.20)+2(0.30)+3(0.30)+4(0.10)\\] \\[=2.1\\] \\[\\sigma^2=\\sum(x-\\mu)^2P(x)\\] \\[=0.441+0.242+0.003+0.243+0.361=1.290\\] Check with the short formula: \\(5.7-2.1^2=1.29\\).",
     "Book 6.3"
    ],
    [
     "A new product earns $4.5 million a year if sales are high, $1.2 million if they are mediocre, and loses $2.3 million if they are low. The probabilities are 0.32, 0.51 and 0.17. Write the probability distribution of the profit x and calculate its mean and standard deviation.",
     "x = 4.5, 1.2, -2.3 with P(x) = 0.32, 0.51, 0.17 (sum 1). \\[\\mu=1.44+0.612-0.391=1.661\\] \\[\\sum x^2P(x)=6.48+0.7344+0.8993=8.1137\\] \\[\\sigma=\\sqrt{8.1137-1.661^2}=\\sqrt{5.3548}=2.314\\] The mean is $1.661 million and the standard deviation is $2.314 million.",
     "Book Exercises (6)"
    ],
    [
     "Toss a coin three times. Write the probability distribution for the number of heads and check that it is valid.",
     "There are 8 equally likely results. 0 heads: TTT, 1/8. 1 head: TTH, THT, HTT, 3/8. 2 heads: THH, HTH, HHT, 3/8. 3 heads: HHH, 1/8. Every probability is between 0 and 1 and \\(\\frac18+\\frac38+\\frac38+\\frac18=1\\), so it is valid.",
     "Book 6.1"
    ],
    [
     "What is the difference between a discrete and a continuous random variable? Give two examples of each.",
     "A discrete random variable assumes countable values and usually comes from counting, for example the number of employees working at a company and the number of customers visiting a bank during any given hour. A continuous random variable can assume an infinite number of values within a given range and usually comes from measurement, for example the time it takes to drive to work and the weight of each student in a class."
    ]
   ],
   "quiz": [
    {
     "q": "The following table gives the probability distribution of a random variable X.<pre>X      1     2     3    4\nP(x)  0.13  0.11   C   0.23</pre>The value of the constant C is 0.35.",
     "o": [
      [
       "True",
       "0.35 does not make the sum 1: 0.13 + 0.11 + 0.35 + 0.23 = 0.82."
      ],
      [
       "False",
       "Correct. \\(C=1-(0.13+0.11+0.23)=0.53\\), because the probabilities add to 1."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "The following table gives the probability distribution of a random variable X.<pre>X      1     2     3    4\nP(x)  0.13  0.11   C   0.23</pre>The probability that the random variable X is less than 2 is 0.24.",
     "o": [
      [
       "True",
       "0.24 is 0.13 + 0.11, which is \"at most 2\". \"Less than 2\" leaves 2 out."
      ],
      [
       "False",
       "Correct. Less than 2 means only x = 1, so \\(P(X\\lt 2)=0.13\\)."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "The following table gives the probability distribution of a random variable X.<pre>X      1     2     3    4\nP(x)  0.13  0.11   C   0.23</pre>The probability that the random variable X is at least 3 is 0.76.",
     "o": [
      [
       "True",
       "Correct. \\(C=0.53\\), so \\(P(X\\ge 3)=0.53+0.23=0.76\\). ‡ The revision sheet marks this False, although its own working gives 0.53 + 0.23 = 0.76."
      ],
      [
       "False",
       "This is what the revision sheet prints ‡, but the sum 0.53 + 0.23 is exactly 0.76, so the statement is true."
      ]
     ],
     "a": 0,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "The following table gives the probability distribution of a random variable X.<pre>X      1     2     3    4\nP(x)  0.13  0.11   C   0.23</pre>The probability that the random variable X is at most 3 is 0.77.",
     "o": [
      [
       "True",
       "Correct. At most 3 means the values 1, 2 and 3: \\(0.13+0.11+0.53=0.77\\), or \\(1-P(4)=1-0.23\\)."
      ],
      [
       "False",
       "At most 3 includes 1, 2 and 3. With C = 0.53 their sum is 0.77, so the statement holds."
      ]
     ],
     "a": 0,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "x = 0, 1, 2, 3 with P(x) = 0.20, 0.15, 0.25, 0.40. Find \\(P(1\\lt x\\le 3)\\).",
     "o": [
      [
       "0.80",
       "This adds P(1) = 0.15 too. The sign before x is &lt;, so 1 is not included."
      ],
      [
       "0.40",
       "This is P(3) only. The value 2 also lies between 1 and 3 and was left out."
      ],
      [
       "0.65",
       "Correct. The values that fit are 2 and 3: 0.25 + 0.40 = 0.65."
      ],
      [
       "0.25",
       "This is P(2) only. The sign ≤ 3 means that 3 is included as well."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "x = 0, 1, 2 with P(x) = 2/7, 4/7, 1/7. Is this a valid probability distribution?",
     "o": [
      [
       "Yes: every P(x) is from 0 to 1 and the sum is 1",
       "Correct. \\(\\frac27+\\frac47+\\frac17=1\\). ‡ The solution slide proves both conditions but then types \"not valid\" by mistake."
      ],
      [
       "No: the sum of the probabilities is less than 1",
       "The numerators 2 + 4 + 1 = 7, so the sum is 7/7 = 1 and not less."
      ],
      [
       "No: the probabilities are not equal to each other",
       "Nothing requires equal probabilities. The two conditions are only the range 0 to 1 and the sum 1."
      ],
      [
       "No: x = 0 is not allowed in a distribution",
       "x may be zero or even negative. Only the probabilities have to be from 0 to 1."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Let x be the number of errors on a randomly selected page: x = 0, 1, 2, 3, 4 with P(x) = 0.73, 0.16, 0.06, 0.04, 0.01. The mean of x is",
     "o": [
      [
       "0.088",
       "This is 0.44 divided by 5. The probabilities already weight the values, so there is no division by the number of values."
      ],
      [
       "0.44",
       "Correct. Multiply each value by its probability and add: \\(\\sum xP(x)=0+0.16+0.12+0.12+0.04=0.44\\)."
      ],
      [
       "2",
       "This is the plain average of 0, 1, 2, 3, 4. It ignores the probabilities completely."
      ],
      [
       "1",
       "This is the sum of P(x), which is 1 for every distribution. The mean needs x times P(x)."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "x = 0, 1, 2, 3, 4, 5 with P(x) = 0.02, 0.20, 0.30, 0.30, 0.10, 0.08. The standard deviation is",
     "o": [
      [
       "1.45",
       "This is the variance \\(7.70-6.25\\). The square root is still missing."
      ],
      [
       "2.775",
       "This is \\(\\sqrt{7.70}\\): the square of the mean was never subtracted."
      ],
      [
       "2.280",
       "This is \\(\\sqrt{7.70-2.50}\\): the mean was subtracted without squaring it."
      ],
      [
       "1.204",
       "Correct. The mean is 2.5, its square is taken from 7.70, then the root: \\(\\sigma=\\sqrt{7.70-2.5^2}=\\sqrt{1.45}=1.204\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "X takes the values 1, 2, 3, 4 with P(x) = 1/4, C, 1/2, 1/8. The value of the constant C is",
     "o": [
      [
       "1/4",
       "With C = 1/4 the sum would be \\(\\frac98\\), more than 1. Balancing with the first value is not the rule."
      ],
      [
       "7/8",
       "This is the sum of the three known probabilities. C is what is left: 1 − 7/8."
      ],
      [
       "1/8",
       "Correct. All four probabilities must add to 1: \\(C=1-\\left(\\frac14+\\frac12+\\frac18\\right)=1-\\frac78=\\frac18\\)."
      ],
      [
       "3/8",
       "This forgets one term: \\(1-\\frac12-\\frac18=\\frac38\\) leaves out P(1) = 1/4."
      ]
     ],
     "a": 2,
     "src": "Book 6.3"
    },
    {
     "q": "John expects to sell 0, 1, 2, 3, 4 cars on a Saturday with probabilities 0.10, 0.20, 0.30, 0.30, 0.10, so the mean is 2.1. The variance is",
     "o": [
      [
       "1.29",
       "Correct. Squared differences times probabilities: \\(\\sum(x-\\mu)^2P(x)=0.441+0.242+0.003+0.243+0.361=1.290\\), the same as \\(5.7-4.41\\)."
      ],
      [
       "1.136",
       "This is \\(\\sqrt{1.29}\\), the standard deviation, while the question asks for the variance."
      ],
      [
       "3.6",
       "This is 5.7 − 2.1: the mean has to be squared before it is subtracted."
      ],
      [
       "5.7",
       "This is \\(\\sum x^2P(x)\\) alone. The square of the mean, 4.41, was not subtracted."
      ]
     ],
     "a": 0,
     "src": "Book 6.3"
    },
    {
     "q": "x = 7, 8, 9 with P(x) = 0.70, 0.50, −0.20. Why is this table not a valid probability distribution?",
     "o": [
      [
       "The sum of the probabilities is not equal to 1",
       "The sum is 0.70 + 0.50 − 0.20 = 1.00, so the second condition is satisfied here."
      ],
      [
       "One of the probabilities is negative",
       "Correct. −0.20 violates \\(0\\le P(x)\\le1\\), even though the total is 1."
      ],
      [
       "The values of x do not start from 0",
       "x may start anywhere. The book's valid table (b) starts from 2."
      ],
      [
       "Two of the probabilities are at least 0.50",
       "Large probabilities are allowed as long as each is at most 1 and the total is 1. The size 0.50 is not the problem."
      ]
     ],
     "a": 1,
     "src": "Book 6.2"
    },
    {
     "q": "A product earns $4.5 million with probability 0.32, earns $1.2 million with probability 0.51 and loses $2.3 million with probability 0.17. The mean profit in millions of dollars is",
     "o": [
      [
       "2.443",
       "The loss was added as +2.3. It must enter as −2.3: 1.44 + 0.612 − 0.391."
      ],
      [
       "1.133",
       "This is (4.5 + 1.2 − 2.3) ÷ 3, a plain average that ignores the probabilities."
      ],
      [
       "2.052",
       "This is 1.44 + 0.612: the loss was left out completely instead of being subtracted."
      ],
      [
       "1.661",
       "Correct. The loss enters with a minus sign: \\(4.5(0.32)+1.2(0.51)-2.3(0.17)=1.661\\)."
      ]
     ],
     "a": 3,
     "src": "Book Exercises (6)"
    },
    {
     "q": "Which of these is a <b>continuous</b> random variable?",
     "o": [
      [
       "The number of children in a family",
       "It is counted (0, 1, 2, ...), so the values are separate: a discrete variable."
      ],
      [
       "The length of a particular phone call",
       "Correct. Time is measured, and it can be any value within a range."
      ],
      [
       "The number of cars entering a carwash in an hour",
       "\"In an hour\" is only the period; the variable itself is a count, so it is discrete."
      ],
      [
       "The number of employees working at a company",
       "This is one of the lecture's examples of a discrete random variable, because employees are counted."
      ]
     ],
     "a": 1
    },
    {
     "q": "x = −2, 0, 1, 3 with P(x) = 0.2, 0.3, 0.4, 0.1. Find E(x).",
     "o": [
      [
       "0.3",
       "Correct. Each value times its probability, with the sign kept: \\((-2)(0.2)+0+0.4+0.3=0.3\\)."
      ],
      [
       "1.1",
       "The minus sign of −2 was lost: 0.4 + 0.4 + 0.3 = 1.1."
      ],
      [
       "0.5",
       "This is (−2 + 0 + 1 + 3) ÷ 4, the plain average without the probabilities."
      ],
      [
       "0.7",
       "The term of −2 was left out: only 0.4 + 0.3 were added."
      ]
     ],
     "a": 0
    },
    {
     "q": "x can be 0, 1, 2, 3 or 4. Which expression gives the probability of \"at least 2\"?",
     "o": [
      [
       "\\(P(3)+P(4)\\)",
       "This is \"more than 2\". The words \"at least 2\" include the value 2 itself."
      ],
      [
       "\\(P(0)+P(1)+P(2)\\)",
       "This is \"at most 2\": it goes down from 2 instead of going up."
      ],
      [
       "\\(1-[P(0)+P(1)]\\)",
       "Correct. The values 2, 3 and 4 are everything except 0 and 1."
      ],
      [
       "\\(1-P(x\\le 2)\\)",
       "Subtracting P(x ≤ 2) also removes the value 2, so this is \"more than 2\"."
      ]
     ],
     "a": 2
    },
    {
     "q": "\\(P(x)=\\frac{x}{10}\\) for x = 1, 2, 3, 4. Find \\(P(x\\gt 2)\\).",
     "o": [
      [
       "0.9",
       "This is P(2) + P(3) + P(4). The sign &gt; does not include 2."
      ],
      [
       "0.3",
       "This is P(1) + P(2), the complement of what is asked."
      ],
      [
       "0.5",
       "Two of the four values fit, but the four values are not equally likely, so 2/4 is wrong."
      ],
      [
       "0.7",
       "Correct. Greater than 2 leaves only 3 and 4: \\(P(3)+P(4)=0.3+0.4=0.7\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "A fair coin is tossed twice and x is the number of heads. Find P(x = 1).",
     "o": [
      [
       "1/3",
       "x has three values, but they are not equally likely: 1 comes from two outcomes, HT and TH."
      ],
      [
       "1/2",
       "Correct. HT and TH are 2 of the 4 equally likely outcomes: 2/4."
      ],
      [
       "1/4",
       "This counts HT only. TH also gives exactly one head."
      ],
      [
       "3/4",
       "This is the probability of at least one head (HT, TH, HH), not exactly one."
      ]
     ],
     "a": 1
    },
    {
     "q": "A table that lists a value of x with probability 0 can still be a valid probability distribution.",
     "o": [
      [
       "True",
       "Correct. The condition is \\(0\\le P(x)\\le 1\\), and 0 is included. The other probabilities must still add to 1."
      ],
      [
       "False",
       "Zero is allowed because the range 0 to 1 is inclusive. Only negative values and values above 1 are forbidden."
      ]
     ],
     "a": 0
    },
    {
     "q": "The value of k of the following probability distribution of a random variable X is<pre>X      0    1    2\nP(X)   k    2k   3k</pre>",
     "o": [
      [
       "3/6",
       "3/6 is 3k, the probability of X = 2, not k itself."
      ],
      [
       "2/6",
       "2/6 is 2k, the probability of X = 1, not k itself."
      ],
      [
       "1/6",
       "Correct. The probabilities must add to 1: \\(k+2k+3k=6k=1\\), so \\(k=\\frac{1}{6}\\). (L4, Conditions of a probability distribution)"
      ],
      [
       "none of these",
       "1/6 makes the sum equal to 1 and it is listed."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The expected value of a discrete random variable X is given by",
     "o": [
      [
       "\\(\\sum xP(x)\\)",
       "Correct. Multiply each value by its probability and add: \\(E(x)=\\mu=\\sum xP(x)\\). (L4, Mean and standard deviation)"
      ],
      [
       "\\(\\sum P(x)\\)",
       "The sum of the probabilities is always 1; it is a condition, not the mean."
      ],
      [
       "0",
       "The expected value is 0 only for some special distributions, for example the standard normal."
      ],
      [
       "1",
       "1 is the sum of the probabilities, not the expected value in general."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "A random variable that assumes countable values is called a continuous random variable.",
     "o": [
      [
       "True",
       "A continuous random variable can take any value in an interval, so its values cannot be counted."
      ],
      [
       "False",
       "Correct. Countable values belong to a <b>discrete</b> random variable. (L4, Discrete random variable)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>P(x = 16) = 0.10",
     "o": [
      [
       "True",
       "Correct. Read it directly from the table under 16: the probability is 0.10. (L4, Probability distribution of a discrete random variable)"
      ],
      [
       "False",
       "The table gives the value under 16 directly, and it is 0.10, so there is nothing to calculate."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>\\(P(15\\lt x\\lt 20)=1\\)",
     "o": [
      [
       "True",
       "The answer 1 needs both ends: \\(P(15\\le x\\le 20)=1\\). Here 0.05 and 0.10 must be left out."
      ],
      [
       "False",
       "Correct. The ends 15 and 20 are not included: \\(0.10+0.25+0.30+0.20=0.85\\). (L4, Example 2)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>\\(P(x\\le 19)=0.90\\)",
     "o": [
      [
       "True",
       "Correct. Use the complement: \\(1-P(20)=1-0.10=0.90\\). (L4, Example 2)"
      ],
      [
       "False",
       "Adding from 15 to 19 gives \\(0.05+0.10+0.25+0.30+0.20=0.90\\), the same as the statement."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>\\(P(x\\gt 17)=0.60\\)",
     "o": [
      [
       "True",
       "Correct. 17 is not included: \\(0.30+0.20+0.10=0.60\\). (L4, Example 2)"
      ],
      [
       "False",
       "Only 18, 19 and 20 are greater than 17, and their probabilities add to 0.60."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>The expected value is 18.70",
     "o": [
      [
       "True",
       "18.70 is above the true mean 17.8; multiply each value by its own probability and add again."
      ],
      [
       "False",
       "Correct. \\(\\sum xP(x)=0.75+1.6+4.25+5.4+3.8+2=17.8\\). (L4, Mean of a discrete random variable)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>The variance is 1.29",
     "o": [
      [
       "True",
       "1.29 is \\(\\sqrt{1.66}\\), the <b>standard deviation</b>. The variance is the number before the root."
      ],
      [
       "False",
       "Correct. \\(\\sum x^2P(x)=318.5\\), so \\(\\sigma^2=318.5-17.8^2=318.5-316.84=1.66\\). (L4, Standard deviation of a discrete random variable)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The number of trucks arriving hourly at a warehouse facility has been found to follow the probability distribution in the following table<pre>X     0   1    2    3    4    5    6\nP(x)  C  0.05 0.15 0.25 0.30 0.10 0.05</pre><br>The value of C is 0.1.",
     "o": [
      [
       "True",
       "Correct. The probabilities add to 1: \\(C=1-(0.05+0.15+0.25+0.30+0.10+0.05)=1-0.90=0.10\\). (L4, Conditions of a probability distribution)"
      ],
      [
       "False",
       "The six known probabilities add to 0.90, so exactly 0.10 is left for X = 0."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of trucks arriving hourly at a warehouse facility has been found to follow the probability distribution in the following table<pre>X     0   1    2    3    4    5    6\nP(x)  C  0.05 0.15 0.25 0.30 0.10 0.05</pre><br>The probability that the random variable X more than one is 0.85.",
     "o": [
      [
       "True",
       "Correct. More than one leaves out 0 and 1: \\(P(X\\gt 1)=1-[P(0)+P(1)]=1-(0.10+0.05)=0.85\\). (L4, Example 2)"
      ],
      [
       "False",
       "Adding from 2 to 6 gives \\(0.15+0.25+0.30+0.10+0.05=0.85\\), the same value."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of trucks arriving hourly at a warehouse facility has been found to follow the probability distribution in the following table<pre>X     0   1    2    3    4    5    6\nP(x)  C  0.05 0.15 0.25 0.30 0.10 0.05</pre><br>The probability that the random variable X at most one is 0.20.",
     "o": [
      [
       "True",
       "The two probabilities add to 0.15, not 0.20. Check with the complement: \\(P(X\\gt 1)=0.85\\) and \\(1-0.85=0.15\\)."
      ],
      [
       "False",
       "Correct. At most one means 0 or 1: \\(P(X\\le 1)=P(0)+P(1)=0.10+0.05=0.15\\). (L4, Example 2)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of trucks arriving hourly at a warehouse facility has been found to follow the probability distribution in the following table<pre>X     0   1    2    3    4    5    6\nP(x)  C  0.05 0.15 0.25 0.30 0.10 0.05</pre><br>The probability that X at least 3 is 0.25.",
     "o": [
      [
       "True",
       "0.25 is only P(X = 3). \"At least 3\" also includes 4, 5 and 6."
      ],
      [
       "False",
       "Correct. At least 3 means 3 or more: \\(P(X\\ge 3)=0.25+0.30+0.10+0.05=0.70\\). (L4, Example 2)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of trucks arriving hourly at a warehouse facility has been found to follow the probability distribution in the following table<pre>X     0   1    2    3    4    5    6\nP(x)  C  0.05 0.15 0.25 0.30 0.10 0.05</pre><br>The probability that X is greater than 6 equals 1.",
     "o": [
      [
       "True",
       "The value 1 belongs to \\(P(X\\le 6)\\), the sure event. Nothing in the table is above 6."
      ],
      [
       "False",
       "Correct. 6 is the largest possible value, so X greater than 6 is an impossible event with probability <b>0</b>. (L4, Example 2; L2, Impossible event)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The mean of a discrete random variable measures the spread of its probability distribution.",
     "o": [
      [
       "True",
       "The mean \\(\\sum xP(x)\\) says where the distribution is centered; two distributions can have the same mean and very different spreads."
      ],
      [
       "False",
       "Correct. The spread is measured by the <b>standard deviation</b>. The mean is the expected value, the center. (L4, Mean and standard deviation)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "A random variable is a function that associates a real number with each element in the sample space.",
     "o": [
      [
       "True",
       "Correct. This is one of the two definitions in the lecture, word for word. (L4, Random variable)"
      ],
      [
       "False",
       "For example, in tossing coins the function gives each outcome its number of heads, which is a real number."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "Let X be a random variable giving the number of heads minus the number of tails in three tosses of a coin. The value x of X for each sample point is {HHH, HHT, HTH, HTT, TTH, HTT, THT, TTT}.",
     "o": [
      [
       "True",
       "The set lists outcomes of the experiment, not the numbers that X gives to them. It also writes HTT twice and leaves out THH."
      ],
      [
       "False",
       "Correct. The values of a random variable are numbers. Here heads minus tails gives 3 (HHH), 1 (two heads), \\(-1\\) (one head) and \\(-3\\) (TTT), so \\(x\\) is 3, 1, \\(-1\\) or \\(-3\\). (L4, Random variable)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A, Midterm 2021/22 Model B"
    },
    {
     "q": "The value c so that the function \\(f(x)=c(x^2+4)\\), for \\(x=0,1,2,3\\); can serve as a probability distribution of the discrete random variable equals 1.",
     "o": [
      [
       "True",
       "With c = 1 the four values would be 4, 5, 8 and 13. A probability cannot be more than 1, and their sum would be 30."
      ],
      [
       "False",
       "Correct. The sum must be 1: \\(c(4+5+8+13)=30c=1\\), so \\(c=\\frac{1}{30}\\). (L4, Conditions of a probability distribution)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A, Midterm 2021/22 Model B"
    },
    {
     "q": "The cumulative distribution function of a discrete random variable lists all possible values that the random variable can assume and their corresponding probabilities.",
     "o": [
      [
       "True",
       "A cumulative function gives \\(P(X\\le x)\\), the sum of the probabilities up to a value, not the probability of each value."
      ],
      [
       "False",
       "Correct. That is the <b>probability distribution</b> of a discrete random variable. (L4, Probability distribution)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "A random variable that assumes countable values is called a discrete random variable.",
     "o": [
      [
       "True",
       "Correct. This is the lecture definition of a discrete random variable. (L4, Discrete random variable)"
      ],
      [
       "False",
       "A continuous variable takes any value in an interval and cannot be counted, so countable values mean discrete."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    }
   ]
  },
  {
   "n": 5,
   "title": "Binomial and Poisson Distributions",
   "notes": [
    {
     "h": "Binomial experiment, trial and random variable",
     "pts": [
      "The <b>binomial probability distribution</b> is one of the most widely used discrete probability distributions. It is applied to find the probability that an outcome will occur x times in n performances of an experiment.",
      "One repetition of a binomial experiment is called a <b>trial</b> or <b>Bernoulli trial</b>.",
      "<b>Binomial experiment</b>: an experiment that consists of n independent, identical trials, each of which results in either a success or a failure and is such that the probability of success on any trial is the same.",
      "<b>Binomial random variable</b>: a random variable that is defined to be the total number of successes in n trials of a binomial experiment. <b>Binomial distribution</b>: the probability distribution that describes a binomial random variable. The board writes x ~ B(n, p).",
      "<b>\"Success\" is only a name</b> for the outcome you count ‡. In \"the probability that a flight is late\", late is the success."
     ]
    },
    {
     "h": "Characteristics of the binomial distribution",
     "pts": [
      "<b>Lecture list</b>: (1) The experiment consists of n trials. (2) Each trial results in a success or a failure. (3) The probability of a success on any trial is p and remains constant from trial to trial. (4) This implies that the probability of failure, q, on any trial is 1 − p and remains constant from trial to trial. (5) The trials are independent (that is, the results of the trials have nothing to do with each other).",
      "<b>Book list</b>: only two possible outcomes on a particular trial; the outcomes are mutually exclusive; the random variable is the result of counts; each trial is independent of any other trial.",
      "<b>Book exercise 10</b>: is tossing a coin 10 times a binomial experiment? <b>Yes</b>: n = 10 identical trials; each gives a head or a tail; p = 1/2 stays the same for a fair coin; the tosses are independent.",
      "<b>Not binomial</b> ‡: drawing cards one after another <b>without</b> replacement, because the probability changes and the draws are not independent."
     ]
    },
    {
     "h": "The binomial formula",
     "pts": [
      "The probability of obtaining x successes in n trials: \\[P(x)=\\frac{n!}{x!\\,(n-x)!}\\,p^xq^{n-x}\\] for x = 0, 1, 2, ..., n.",
      "The fraction is the number of combinations, also written \\(C^n_x\\) (the nCr key of the calculator). It counts in how many orders the x successes can come.",
      "<b>Check</b>: the two powers x and n − x add to n, and p + q = 1.",
      "<b>When p = q = 0.5</b> (Sheet 2): \\(p^xq^{n-x}=(0.5)^n\\), so \\[P(x)=\\frac{n!}{x!\\,(n-x)!}(0.5)^n\\]"
     ],
     "table": [
      [
       "Symbol",
       "Meaning"
      ],
      [
       "n",
       "total number of trials"
      ],
      [
       "p",
       "probability of success"
      ],
      [
       "q = 1 − p",
       "probability of failure"
      ],
      [
       "x",
       "number of successes in n trials"
      ],
      [
       "n − x",
       "number of failures in n trials"
      ]
     ],
     "fig": [
      "st-strings"
     ],
     "figAt": {
      "st-strings": 1
     },
     "figH": {
      "st-strings": "Why the fraction? Count the strings"
     }
    },
    {
     "h": "\"Exactly x\": lecture Examples 6 and 7, book and board",
     "pts": [
      "<b>Example 6</b>: find P(x = 2) for a binomial random variable with n = 10 and p = 0.1. \\[P(2)=\\frac{10!}{2!\\,8!}(0.1)^2(0.9)^8\\] \\[=45(0.01)(0.430467)=0.1937\\] ‡ The slide writes (0.1) in the second line without the square; it must be \\((0.1)^2=0.01\\). The answer 0.1937 is right.",
      "<b>Example 7 (A)</b>: a professional basketball player makes a free throw with probability 0.8. He shoots four free throws. Probability of exactly two: \\[P(2)=\\frac{4!}{2!\\,2!}(0.80)^2(0.20)^2\\] \\[=6(0.64)(0.04)=0.1536\\]",
      "<b>Book</b>: a component survives a shock test with probability 3/4. Exactly 2 of the next 4 survive: \\[P(2)=6\\left(\\tfrac34\\right)^2\\left(\\tfrac14\\right)^2=\\tfrac{27}{128}=0.21\\] ‡ The book prints 266 in one denominator; it is 256.",
      "<b>Board</b>: a coin is tossed 3 times (n = 3, p = q = 1/2). (1) Three heads: \\(P(3)=\\frac18\\). (2) Two tails and one head, so x = 1 head: \\(P(1)=3\\cdot\\frac12\\cdot\\frac14=\\frac38\\). (3) At least one head: \\(1-P(0)=1-\\frac18=\\frac78\\)."
     ],
     "fig": [
      "st-binomial"
     ],
     "figAt": {
      "st-binomial": 0
     },
     "figH": {
      "st-binomial": "Move n and p, watch the formula fill in"
     }
    },
    {
     "h": "At least, at most, more than: use the complement",
     "pts": [
      "Turn the words into a list of x values, then choose the shorter side. The table is for n = 5 (board).",
      "<b>Example 7 (B)</b>: at least one free throw out of four: \\[P(x\\ge1)=1-P(x\\lt1)=1-P(0)\\] \\[=1-\\frac{4!}{0!\\,4!}(0.8)^0(0.2)^4\\] \\[=1-0.0016=0.9984\\] The lecture says it: you could add P(1), P(2), P(3), P(4), but using the complement of the event makes your job easier.",
      "<b>Remember</b>: 0! = 1 and any number to the power 0 is 1, so \\(P(0)=q^n\\) and \\(P(n)=p^n\\).",
      "<b>Book</b>: the defective rate is 3% and 20 items are picked. At least one defective: \\[1-(0.97)^{20}=0.4562\\]",
      "<b>Book</b>: five flights a day, each late with probability 0.20. None is late: \\[P(0)=(0.80)^5=0.3277\\]"
     ],
     "table": [
      [
       "Words (n = 5)",
       "Values of x",
       "Shorter way"
      ],
      [
       "none",
       "0",
       "qⁿ"
      ],
      [
       "at least 1",
       "1, 2, 3, 4, 5",
       "1 − P(0)"
      ],
      [
       "at least 2",
       "2, 3, 4, 5",
       "1 − [P(0) + P(1)]"
      ],
      [
       "at most 3",
       "0, 1, 2, 3",
       "1 − [P(4) + P(5)]"
      ],
      [
       "more than 2",
       "3, 4, 5",
       "P(3) + P(4) + P(5)"
      ],
      [
       "fewer than 2",
       "0, 1",
       "P(0) + P(1)"
      ]
     ],
     "fig": [
      "st-bin-words"
     ],
     "figAt": {
      "st-bin-words": 0
     },
     "figH": {
      "st-bin-words": "Which side is shorter?"
     }
    },
    {
     "h": "Binomial word problems, solved",
     "pts": [
      "<b>Lecture</b>: 8% of people who purchase sports cars are men. If 30 sports car owners are randomly selected, the probability that exactly 3 are men: \\[P(3)=\\frac{30!}{3!\\,27!}(0.08)^3(0.92)^{27}\\] \\[=0.2188\\]",
      "<b>Revision ONLINE 2023</b>: 60% are men, 10 owners, exactly 7 men: \\[P(7)=\\frac{10!}{7!\\,3!}(0.6)^7(0.4)^3=0.2150\\]",
      "<b>Revision 1</b>: 10% of all checks are \"hot\" checks. Of the next 25 checks, no more than 3 are hot: \\[P(0)=(0.9)^{25}=0.0718\\] \\[P(1)=0.1994\\] \\[P(2)=0.2659\\] \\[P(3)=0.2265\\] \\[P(x\\le3)=0.7636\\]",
      "<b>Book exercise 11</b>: 2% of packages arrive late; 10 are mailed. \\[P(1)=10(0.02)(0.98)^9=0.1667\\] \\[P(0)=(0.98)^{10}=0.8171\\] \\[P(x\\le1)=0.9838\\]",
      "<b>Reading n and p</b>: \"one out of 10\" means p = 0.1. Guessing a question with five choices means p = 1/5. \"Exactly 20 percent of 5 accounts\" means x = 1. n is the size of the <b>sample in the question</b>, not the size of an old survey that only gives p."
     ]
    },
    {
     "h": "Mean, variance and standard deviation of the binomial",
     "pts": [
      "If x is a binomial random variable, then \\[\\mu=np\\] \\[\\sigma^2=npq\\] \\[\\sigma=\\sqrt{npq}\\]",
      "<b>Trap</b>: the exam gives the variance and calls it the standard deviation, or the opposite. Check whether the root was taken.",
      "<b>Two notes on the table</b>: the revision sheet writes 1.774 for n = 15, p = 0.30 (1.7748 with the digits cut) and marks it True. Its other two bomb statements are False: the variance is 2.25, not 1.5, and 2.88, not 1.697 (1.697 is the standard deviation)."
     ],
     "table": [
      [
       "Example",
       "n",
       "p",
       "np",
       "npq",
       "√npq"
      ],
      [
       "Late flights (book)",
       "5",
       "0.20",
       "1",
       "0.8",
       "0.894"
      ],
      [
       "Bombs that hit the target",
       "9",
       "0.50",
       "4.5",
       "2.25",
       "1.5"
      ],
      [
       "Bombs that hit the target",
       "12",
       "0.40",
       "4.8",
       "2.88",
       "1.697"
      ],
      [
       "Bombs that hit the target (Sheet 2)",
       "10",
       "0.60",
       "6",
       "2.4",
       "1.549"
      ],
      [
       "Revision ONLINE item 25",
       "15",
       "0.30",
       "4.5",
       "3.15",
       "1.775"
      ],
      [
       "Vouchers in error",
       "20",
       "0.10",
       "2",
       "1.8",
       "1.342"
      ],
      [
       "Teens who volunteer (book exercise 12)",
       "60",
       "0.56",
       "33.6",
       "14.784",
       "3.845"
      ]
     ]
    },
    {
     "h": "A whole binomial distribution, and the Bernoulli distribution",
     "pts": [
      "<b>Book exercise</b>: 35% of senior executives say that good employees leave companies because they are unhappy with the management. x is the number, in a random sample of three, who hold this opinion. Use n = 3, p = 0.35, q = 0.65 for x = 0, 1, 2, 3 (table).",
      "The four probabilities add to 1, as in any distribution. The <b>bar graph</b> has bars at 0, 1, 2, 3 with these heights; the tallest is at x = 1.",
      "<b>Bernoulli process</b> (book): each trial results in an outcome that may be classified as a success or a failure; the probability of success, p, remains constant from trial to trial; the repeated trials are independent.",
      "<b>Bernoulli distribution</b> (book): the binomial with <b>n = 1</b>. One outcome is labelled 1 and the other 0: \\[P(x)=p^x(1-p)^{1-x},\\quad x=0,1\\] \\[\\mu=p,\\quad \\sigma^2=pq,\\quad \\sigma=\\sqrt{pq}\\]"
     ],
     "table": [
      [
       "x",
       "Calculation",
       "P(x)"
      ],
      [
       "0",
       "(0.65)³",
       "0.2746"
      ],
      [
       "1",
       "3 (0.35)(0.65)²",
       "0.4436"
      ],
      [
       "2",
       "3 (0.35)² (0.65)",
       "0.2389"
      ],
      [
       "3",
       "(0.35)³",
       "0.0429"
      ],
      [
       "Sum",
       "",
       "1.0000"
      ]
     ]
    },
    {
     "h": "Poisson distribution: what it is and when to use it",
     "pts": [
      "The <b>Poisson probability distribution</b>, named after the French mathematician Simeon D. Poisson, is another important probability distribution of a discrete random variable that has a large number of applications. It provides a good model for data that represent the <b>number of occurrences of a specified event in a given unit of time or space</b>.",
      "<b>Lecture examples</b>: the number of calls received by a switchboard during a given period of time; the number of accidents that occur at a company during a one-month period; the number of television sets sold at a department store during a given week; the number of customer arrivals at a checkout counter during a given minute.",
      "<b>Three conditions</b> must be satisfied to apply it: (1) x is a discrete random variable. (2) The occurrences are random. (3) The occurrences are independent.",
      "<b>Book, Poisson experiments</b>: they yield the number of outcomes occurring during a given time interval (a minute, a day, a week, a month, or even a year) or in a specified region (a line segment, an area, a volume, a piece of material). Examples: telephone calls per hour in an office, days school is closed due to snow, games postponed due to rain, field mice per acre, bacteria in a given culture, typing errors per page.",
      "<b>Book, assumptions</b>: (1) the probability is proportional to the length of the interval; (2) the intervals are independent. The distribution is always <b>positively skewed</b>, x has <b>no specific upper limit</b>, and as µ becomes larger it becomes more symmetrical."
     ]
    },
    {
     "h": "Poisson formula, mean and standard deviation",
     "pts": [
      "Let \\(\\mu\\) be the average number of units that an event occurs in a certain period of time or space. The probability of x occurrences is \\[P(x)=\\frac{\\mu^xe^{-\\mu}}{x!}\\] for x = 0, 1, 2, 3, ...",
      "<b>Mean</b> = \\(\\mu\\). <b>Variance</b> = \\(\\mu\\). <b>Standard deviation</b>: \\(\\sigma=\\sqrt{\\mu}\\). The mean and the variance are equal.",
      "<b>Only one parameter</b>: \\(\\mu\\) (Revision ONLINE 2023, item 24). e is a constant, e = 2.71828, evaluated with the \\(e^x\\) key of the calculator, and x is the variable. The binomial has two parameters, n and p.",
      "The course book writes \\(\\lambda\\) in place of \\(\\mu\\): \\(P(x)=\\frac{e^{-\\lambda}\\lambda^x}{x!}\\). It is the same formula.",
      "<b>Useful</b>: \\(P(0)=e^{-\\mu}\\) and \\(P(x\\ge1)=1-e^{-\\mu}\\). Always write the minus sign in the power of e ‡ (on the board photo the minus sign is missing after substituting)."
     ],
     "fig": [
      "st-poisson"
     ],
     "figAt": {
      "st-poisson": 2
     },
     "figH": {
      "st-poisson": "One slider for the whole Poisson"
     }
    },
    {
     "h": "Lecture Examples 1 and 2: accidents and the washing machine",
     "pts": [
      "<b>Example 1</b>: the average number of traffic accidents on a section of highway is two per week. (1) No accidents in a 1-week period, \\(\\mu=2\\): \\[P(0)=\\frac{2^0e^{-2}}{0!}=e^{-2}=0.135335\\]",
      "(2) At most three accidents in a <b>2-week</b> period: the average is now 2(2) = 4. \\[P(0)=0.0183\\] \\[P(1)=0.0733\\] \\[P(2)=0.1465\\] \\[P(3)=0.1954\\] \\[P(x\\le3)=0.4335\\]",
      "‡ The slide writes P(0) = 0.18316. The right value is \\(e^{-4}=0.018316\\). The slide's total 0.433471 is right, because it was made with the right number.",
      "<b>Example 2</b> (also book exercise 14): a washing machine breaks down an average of three times per month. (1) Exactly two breakdowns next month: \\[P(2)=\\frac{3^2e^{-3}}{2!}=\\frac{9(0.049787)}2\\] \\[=0.2240\\]",
      "(2) At most one breakdown: \\[P(0)+P(1)=0.0498+0.1494=0.1992\\] (Without rounding the parts it is 0.1991, the value in the revision sheet; the difference is only rounding ‡.)"
     ]
    },
    {
     "h": "Changing μ when the interval changes",
     "pts": [
      "<b>Rule</b>: \\(\\mu\\) must belong to the interval in the question. If the average is \\(\\mu_1\\) in time \\(t_1\\), then in time \\(t_2\\) \\[\\mu_2=\\frac{\\mu_1\\times t_2}{t_1}\\] Write both times in the same unit. Do this <b>before</b> using the formula.",
      "<b>Lecture Example 3</b>: on average 7 messages in 2 hours. (1) 9 messages in 2 hours: \\[P(9)=\\frac{7^9e^{-7}}{9!}=0.1014\\] (2) 24 messages in 8 hours: \\(\\mu_2=\\frac{7\\times8}2=28\\), \\[P(24)=\\frac{28^{24}e^{-28}}{24!}=0.060095\\] (The slide writes \"28h\"; 28 is a number of messages, not hours ‡.)",
      "<b>Revision 1, Handy Home Center</b>: 4 customers on average over 5 minutes. (a) Exactly four in 5 minutes: \\(P(4)=0.1954\\). (b) More than one: \\[1-[P(0)+P(1)]\\] \\[=1-(0.0183+0.0733)=0.9084\\] (c) Exactly six in <b>10</b> minutes, \\(\\mu=8\\): \\[P(6)=\\frac{8^6e^{-8}}{6!}=0.1221\\] ‡ In (b) the sheet writes \\(P(X\\ge1)\\) for \"more than one\"; it should be \\(P(X\\gt1)\\). In (c) it writes \\(e^{-6}\\) and P(8); the working is \\(e^{-8}\\) and P(6). All three results are right.",
      "<b>Revision ONLINE 2023, cars</b>: (A) 180 cars per hour is \\(\\frac{180}{60}=3\\) per minute. Less than 2 in a minute: \\(P(0)+P(1)=e^{-3}+3e^{-3}=0.1991\\). (B) 120 per hour is 2 per minute. At least 2: \\[1-(0.1353+0.2707)=0.5940\\]",
      "<b>Board, the park</b>: five customers arrive on average in ten minutes. (1) Exactly 3 in ten minutes, \\(\\mu=5\\): 0.1404. (2) Exactly 3 in <b>20</b> minutes, \\(\\mu=10\\): 0.0076. (3) At least 3 in 20 minutes: \\[1-[P(0)+P(1)+P(2)]=0.9972\\]"
     ],
     "fig": [
      "st-unit"
     ],
     "figAt": {
      "st-unit": 0
     },
     "figH": {
      "st-unit": "New interval, new mean"
     }
    },
    {
     "h": "More Poisson examples, and Poisson for a large n",
     "pts": [
      "<b>Particles</b> (book and Revision ONLINE 2023): on average 4 radioactive particles pass a counter in 1 millisecond. \\[P(6)=\\frac{4^6e^{-4}}{6!}=0.1042\\]",
      "<b>Tankers</b> (book): on average 10 tankers arrive each day. At most 15 in a day: \\[P(X\\le15)=\\sum_{x=0}^{15}\\frac{e^{-10}10^x}{x!}=0.9513\\] <b>Calls</b> (book exercise 13): a household gets 9.5 calls per week; exactly 6: \\(P(6)=0.0764\\).",
      "<b>Theorem</b> (book): let X be a binomial random variable. When \\(n\\to\\infty\\), \\(p\\to0\\) and \\(np\\) stays constant at \\(\\mu\\), the binomial probabilities approach the Poisson probabilities with \\[\\mu=np\\]",
      "<b>Book example</b>: on average 1 in every 1000 glass items has bubbles. In a sample of 8000, the probability of fewer than 7 such items: \\(\\mu=8000(0.001)=8\\), \\[P(X\\lt7)=\\sum_{x=0}^{6}P(x)=0.3134\\] ‡ The book prints 800 for n in one line; n is 8000."
     ],
     "fig": [
      "st-limit"
     ],
     "figAt": {
      "st-limit": 3
     },
     "figH": {
      "st-limit": "The binomial turns into the Poisson"
     }
    },
    {
     "h": "Binomial or Poisson? How to decide",
     "pts": [
      "<b>Fixed number of trials n with a probability p</b>: binomial. <b>An average rate in a period of time or space, with no n</b>: Poisson.",
      "<b>Vouchers</b> (Revision ONLINE 2023): one out of 10 vouchers contains an error; X is the number in error out of 20. There is a fixed n = 20 and p = 0.1, so X is <b>binomial</b>: \\(P(0)=(0.9)^{20}=0.1216\\), \\(\\mu=2\\), \\(\\sigma=1.342\\)."
     ],
     "table": [
      [
       "",
       "Binomial",
       "Poisson"
      ],
      [
       "The question gives",
       "n and p",
       "an average μ per period"
      ],
      [
       "Values of x",
       "0, 1, ..., n",
       "0, 1, 2, ... (no upper limit)"
      ],
      [
       "Mean",
       "np",
       "μ"
      ],
      [
       "Variance",
       "npq",
       "μ"
      ],
      [
       "Standard deviation",
       "√npq",
       "√μ"
      ],
      [
       "P(0)",
       "qⁿ",
       "e^(−μ)"
      ],
      [
       "Key words",
       "\"of 20 selected\", \"30% of\"",
       "\"on average ... per hour\""
      ]
     ],
     "fig": [
      "st-choose"
     ],
     "figAt": {
      "st-choose": 0
     },
     "figH": {
      "st-choose": "Binomial or Poisson? Eight questions"
     }
    }
   ],
   "cards": [
    [
     "Trial (Bernoulli trial)",
     "One repetition of a binomial experiment."
    ],
    [
     "Binomial experiment",
     "An experiment that consists of n independent, identical trials, each of which results in either a success or a failure, and the probability of success on any trial is the same."
    ],
    [
     "Binomial random variable",
     "The total number of successes in n trials of a binomial experiment."
    ],
    [
     "Characteristics of the binomial distribution",
     "1. n trials. 2. Each trial is a success or a failure. 3. p is constant from trial to trial. 4. q = 1 - p is constant from trial to trial. 5. The trials are independent."
    ],
    [
     "Binomial formula",
     "\\(P(x)=\\frac{n!}{x!\\,(n-x)!}\\,p^xq^{n-x}\\) for x = 0, 1, ..., n, with \\(q=1-p\\)."
    ],
    [
     "Binomial: mean, variance, standard deviation",
     "\\(\\mu=np,\\ \\sigma^2=npq,\\ \\sigma=\\sqrt{npq}\\)"
    ],
    [
     "Binomial formula when p = q = 0.5",
     "\\(P(x)=\\frac{n!}{x!\\,(n-x)!}(0.5)^n\\)"
    ],
    [
     "Shortcut for P(0) in the binomial",
     "\\(P(0)=q^n\\), because \\(0!=1\\) and \\(p^0=1\\)."
    ],
    [
     "At least one success",
     "\\(P(x\\ge1)=1-P(0)\\). Binomial: \\(1-q^n\\). Poisson: \\(1-e^{-\\mu}\\)."
    ],
    [
     "At least 2 with n = 5",
     "\\(P(2)+P(3)+P(4)+P(5)=1-[P(0)+P(1)]\\)"
    ],
    [
     "Bernoulli distribution",
     "The binomial with n = 1: \\(P(x)=p^x(1-p)^{1-x}\\), x = 0, 1. Mean p, variance pq."
    ],
    [
     "Poisson distribution: what does it model?",
     "The number of occurrences of a specified event in a given unit of time or space."
    ],
    [
     "Three conditions of the Poisson distribution",
     "1. x is a discrete random variable. 2. The occurrences are random. 3. The occurrences are independent."
    ],
    [
     "Poisson formula",
     "\\(P(x)=\\frac{\\mu^xe^{-\\mu}}{x!}\\) for x = 0, 1, 2, 3, ... with e = 2.71828. The book writes \\(\\lambda\\) for \\(\\mu\\)."
    ],
    [
     "Poisson: mean, variance, standard deviation",
     "Mean \\(\\mu\\), variance \\(\\mu\\), standard deviation \\(\\sqrt\\mu\\)."
    ],
    [
     "Parameters of the two distributions",
     "Binomial: n and p. Poisson: only the mean."
    ],
    [
     "The interval changes. What do you do first?",
     "Change the mean: \\(\\mu_2=\\frac{\\mu_1t_2}{t_1}\\), both times in the same unit. Example: 7 in 2 hours is 28 in 8 hours."
    ],
    [
     "Poisson in place of the binomial",
     "When n is very large and p is close to 0, use the Poisson with \\(\\mu=np\\). Example: n = 8000, p = 0.001, \\(\\mu=8\\)."
    ],
    [
     "Shape of the Poisson distribution (book)",
     "Always positively skewed, no specific upper limit for x, and more symmetrical as the mean becomes larger."
    ]
   ],
   "qa": [
    [
     "The manager of a retail store knows that 10% of all checks written are \"hot\" checks. Of the next 25 checks written at the store, what is the probability that no more than 3 checks are hot?",
     "Binomial with \\(n=25,\\ p=0.10,\\ q=0.90\\). \\[P(x\\le3)=P(0)+P(1)+P(2)+P(3)\\] \\[P(0)=(0.90)^{25}=0.0718\\] \\[P(1)=25(0.10)(0.90)^{24}=0.1994\\] \\[P(2)=300(0.10)^2(0.90)^{23}=0.2659\\] \\[P(3)=2300(0.10)^3(0.90)^{22}=0.2265\\] \\[P(x\\le3)=0.7636\\]",
     "Revision 1"
    ],
    [
     "Handy Home Center: on average 4 customers arrive at the information booth over a 5-minute period (Poisson). (a) Probability that exactly four people arrive in 5 minutes? (b) More than one person? (c) Exactly six people over a 10-minute period?",
     "(a) \\(\\mu=4\\): \\[P(4)=\\frac{4^4e^{-4}}{4!}=0.1954\\] (b) \\[P(X\\gt1)=1-[P(0)+P(1)]\\] \\[=1-(0.0183+0.0733)=0.9084\\] (c) For 10 minutes \\(\\mu=8\\): \\[P(6)=\\frac{8^6e^{-8}}{6!}=0.1221\\]",
     "Revision 1"
    ],
    [
     "On average 180 cars per hour pass a point on a road. Congestion will occur if less than 2 cars pass the point in any one minute. What is the probability of congestion? If instead the average is 120 cars per hour, what is the probability that at least 2 cars pass in one minute?",
     "First: \\(\\mu=\\frac{180}{60}=3\\) per minute. \\[P(X\\lt2)=P(0)+P(1)=e^{-3}+3e^{-3}\\] \\[=0.1991\\] Second: \\(\\mu=\\frac{120}{60}=2\\). \\[P(X\\ge2)=1-[P(0)+P(1)]\\] \\[=1-(0.1353+0.2707)=0.5940\\]",
     "Revision ONLINE 2023"
    ],
    [
     "A professional basketball player makes a free throw with probability 0.8. He shoots four free throws. What is the probability that he makes (A) exactly two, (B) at least one?",
     "\\(n=4,\\ p=0.8,\\ q=0.2\\). (A) \\[P(2)=\\frac{4!}{2!\\,2!}(0.8)^2(0.2)^2=0.1536\\] (B) Use the complement: \\[P(x\\ge1)=1-P(0)=1-(0.2)^4\\] \\[=1-0.0016=0.9984\\]",
     "Lecture Example 7"
    ],
    [
     "The average number of traffic accidents on a section of highway is two per week. Find the probability of (1) no accidents during a 1-week period, (2) at most three accidents during a 2-week period.",
     "(1) \\(\\mu=2\\): \\(P(0)=e^{-2}=0.1353\\). (2) For two weeks \\(\\mu=2(2)=4\\): \\[P(x\\le3)=0.0183+0.0733+0.1465\\] \\[+\\,0.1954=0.4335\\] (‡ The slide prints P(0) as 0.18316; it is 0.0183.)",
     "Lecture Example 1"
    ],
    [
     "2% of the packages mailed through a delivery company do not arrive within the specified time. A corporation mails 10 packages. Find the probability that (a) exactly one, (b) at most one, will not arrive within the specified time.",
     "Binomial, \"success\" = the package is late: \\(n=10,\\ p=0.02,\\ q=0.98\\). (a) \\[P(1)=10(0.02)(0.98)^9=0.1667\\] (b) \\[P(0)=(0.98)^{10}=0.8171\\] \\[P(x\\le1)=0.8171+0.1667=0.9838\\]",
     "Book Exercises (6)"
    ],
    [
     "56% of teens volunteer time for charitable causes. A sample of 60 teens is selected and x is the number who volunteer. Find the mean and standard deviation of x.",
     "Binomial with \\(n=60,\\ p=0.56,\\ q=0.44\\). \\[\\mu=np=60(0.56)=33.6\\] \\[\\sigma=\\sqrt{npq}=\\sqrt{60(0.56)(0.44)}\\] \\[=\\sqrt{14.784}=3.845\\]",
     "Book Exercises (6)"
    ],
    [
     "Consider the experiment consisting of 10 tosses of a coin. Determine whether or not it is a binomial experiment.",
     "Yes, it satisfies all the conditions: 1. There are n = 10 identical trials (tosses). 2. Each trial has only two outcomes, a head (success) or a tail (failure). 3. For a fair coin the probability of a head is p = 1/2 and of a tail q = 1/2, and they stay the same on every toss. 4. The tosses are independent.",
     "Book Exercises (6)"
    ],
    [
     "State the conditions of the Poisson distribution and give three examples of variables that follow it.",
     "Conditions: x is a discrete random variable; the occurrences are random; the occurrences are independent. Examples: the number of calls received by a switchboard during a given period of time, the number of accidents that occur at a company during a one-month period, the number of customer arrivals at a checkout counter during a given minute."
    ]
   ],
   "quiz": [
    {
     "q": "The parameters of the Poisson Distribution are",
     "o": [
      [
       "\\(\\mu\\)",
       "Correct. The mean is the only number you need to fix the whole distribution."
      ],
      [
       "\\(\\mu\\) and X",
       "X is the random variable, the number of occurrences you ask about. It is not a parameter."
      ],
      [
       "\\(\\mu\\) and e",
       "e = 2.71828 is a fixed constant that never changes from one Poisson problem to another."
      ]
     ],
     "a": 0,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "The mean and standard deviation of a binomial distribution with n = 15, and p = 0.30 respectively are 4.5 and 1.774",
     "o": [
      [
       "True",
       "Correct. \\(np=4.5\\) and \\(\\sqrt{npq}=\\sqrt{3.15}=1.7748\\); the sheet cuts the digits to 1.774."
      ],
      [
       "False",
       "Both numbers come from the right formulas. 1.774 instead of 1.775 is only cut digits, and the sheet accepts it."
      ]
     ],
     "a": 0,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff will contain an error. X is the number of vouchers in error out of 20 randomly selected vouchers. The random variable X is distributed as",
     "o": [
      [
       "Poisson distribution",
       "Poisson needs an average rate per period with no fixed n. Here exactly 20 vouchers are examined."
      ],
      [
       "Binomial distribution",
       "Correct. There are n = 20 trials, each in error or not, with constant p = 0.1."
      ],
      [
       "Normal distribution",
       "The normal distribution is for continuous variables. X is a count from 0 to 20."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff will contain an error. X is the number of vouchers in error out of 20 randomly selected vouchers. The probability that no vouchers will contain an error is",
     "o": [
      [
       "0",
       "An event with probability 0 is impossible, but 20 good vouchers in a row can happen: \\((0.9)^{20}\\)."
      ],
      [
       "0.878",
       "This is \\(1-(0.9)^{20}\\), the probability that at least one voucher has an error."
      ],
      [
       "0.122",
       "Correct. All 20 must be free of errors: \\(P(0)=q^n=(0.9)^{20}=0.1216\\), which rounds to 0.122."
      ]
     ],
     "a": 2,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "60% of people who purchase sports cars are men. If 10 sports car owners are randomly selected, the probability that exactly 7 are men 0.215.",
     "o": [
      [
       "True",
       "Correct. The binomial formula gives \\(120(0.6)^7(0.4)^3=0.2150\\) with n = 10 and x = 7."
      ],
      [
       "False",
       "n = 10, p = 0.6, q = 0.4 and x = 7 give 0.2150, so the printed value is right."
      ]
     ],
     "a": 0,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "If the probability that a bomb dropped from a place will strike the target is 50% and if 9 bombs are dropped then the mean and variance are 4.5, 1.5 respectively.",
     "o": [
      [
       "True",
       "1.5 is \\(\\sqrt{2.25}\\), the standard deviation. The statement calls it the variance."
      ],
      [
       "False",
       "Correct. The mean 4.5 is right, but the variance is \\(npq=9(0.5)(0.5)=2.25\\)."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "If the probability that a bomb dropped from a place will strike the target is 40% and if 12 bombs are dropped then the mean and variance are 4.8, 1.697 respectively.",
     "o": [
      [
       "True",
       "1.697 is the square root of 2.88. The variance is the number before the root."
      ],
      [
       "False",
       "Correct. The mean is 4.8, but the variance is \\(12(0.4)(0.6)=2.88\\); 1.697 is the standard deviation."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "8% of people who purchase sports cars are men. If 30 sports car owners are randomly selected, the probability that exactly 3 are men equals 0.2881.",
     "o": [
      [
       "True",
       "The digits are swapped: the binomial formula gives 0.2188 and not 0.2881."
      ],
      [
       "False",
       "Correct. With n = 30, p = 0.08 and x = 3: \\(4060(0.08)^3(0.92)^{27}=0.2188\\)."
      ]
     ],
     "a": 1,
     "src": "Revision ONLINE 2023"
    },
    {
     "q": "In a Binomial Distribution, if p = q, then P(X = x) is given by",
     "o": [
      [
       "\\(\\frac{n!}{x!\\,(n-x)!}(0.5)^n\\)",
       "Correct. p = q means both are 0.5, and \\((0.5)^x(0.5)^{n-x}=(0.5)^n\\)."
      ],
      [
       "\\(\\frac{n!}{x!}(0.5)^n\\)",
       "The factor \\((n-x)!\\) is missing from the denominator, so the number of orders is counted wrongly."
      ],
      [
       "\\(\\frac{n!}{x!\\,(n-x)!}p^{(n-x)}\\)",
       "Only the failures' power is written. The factor \\(p^x\\) of the successes was left out."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "If the probability that a bomb dropped from a place will strike the target is 60% and if 10 bombs are dropped, the mean and variance are",
     "o": [
      [
       "0.6, 0.24",
       "These are p and pq for a single bomb. Both must be multiplied by n = 10."
      ],
      [
       "6, 2.4",
       "Correct. \\(np=10(0.6)=6\\) and \\(npq=10(0.6)(0.4)=2.4\\) give the mean and the variance."
      ],
      [
       "0.4, 0.16",
       "0.4 is q, the probability of missing, and 0.16 is its square. Neither uses n."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Let \\(X\\) be the number of heads obtained in 40 independent tosses of a fair coin. Then \\(X\\) is a Binomial random variable with",
     "o": [
      [
       "n = 40, p = 0",
       "p = 0 would mean that a head can never appear. A fair coin has p = 0.5."
      ],
      [
       "n = 0.5, p = 40",
       "The two numbers are swapped: n is a whole number of trials and p cannot be more than 1."
      ],
      [
       "n = 40, p = 0.5",
       "Correct. There are 40 trials, and a fair coin gives a head with probability 0.5."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "A basketball player makes a free throw with probability 0.8 and shoots four free throws. The probability that he makes at least one is",
     "o": [
      [
       "0.0016",
       "This is P(0), the probability that he misses all four. It still has to be subtracted from 1."
      ],
      [
       "0.0256",
       "This is P(1), exactly one. \"At least one\" also includes 2, 3 and 4."
      ],
      [
       "0.8000",
       "This is the probability for a single throw. With four throws the chance of at least one is higher."
      ],
      [
       "0.9984",
       "Correct. \\(1-P(0)=1-(0.2)^4=1-0.0016=0.9984\\), using the complement of the event."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Accidents on a section of highway average two per week. The probability of at most three accidents during a 2-week period is",
     "o": [
      [
       "0.8571",
       "This keeps μ = 2, the average of one week. For two weeks μ is 4."
      ],
      [
       "0.4335",
       "Correct. \\(\\mu=4\\) and P(0) + P(1) + P(2) + P(3) = 0.0183 + 0.0733 + 0.1465 + 0.1954."
      ],
      [
       "0.1954",
       "This is P(3) alone. \"At most three\" also includes 0, 1 and 2."
      ],
      [
       "0.2381",
       "This adds only P(0), P(1) and P(2). The value 3 is included in \"at most three\"."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "A student receives on average 7 messages in 2 hours. To find the probability of 24 messages in 8 hours, the mean to use is",
     "o": [
      [
       "7",
       "This is the average for 2 hours only. The question is about 8 hours."
      ],
      [
       "56",
       "This is 7 × 8, which treats 7 as the average for one hour. It must be divided by 2."
      ],
      [
       "28",
       "Correct. \\(\\mu_2=\\frac{7\\times8}{2}=28\\) messages, and then P(24) = 0.0601."
      ],
      [
       "24",
       "24 is x, the number of messages asked about. The mean comes from the rate and the time."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "A washing machine breaks down an average of three times per month. The probability of exactly two breakdowns next month is",
     "o": [
      [
       "0.2240",
       "Correct. Put μ = 3 and x = 2 in the Poisson formula: \\(\\frac{3^2e^{-3}}{2!}=\\frac{9(0.049787)}2=0.2240\\)."
      ],
      [
       "0.4481",
       "The division by 2! was forgotten: 9 × 0.049787 = 0.4481."
      ],
      [
       "0.1804",
       "The numbers were swapped: this is \\(\\frac{2^3e^{-2}}{3!}\\), with μ = 2 and x = 3."
      ],
      [
       "0.1494",
       "This is P(1), one breakdown, not two breakdowns."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "There are five flights daily and the probability that any flight arrives late is 0.20. The probability that none of the flights are late today is",
     "o": [
      [
       "0.0003",
       "This is \\((0.20)^5\\), the probability that all five are late."
      ],
      [
       "0.6723",
       "This is 1 − 0.3277, the probability that at least one flight is late."
      ],
      [
       "0.4096",
       "This is P(1), exactly one late flight: \\(5(0.20)(0.80)^4\\)."
      ],
      [
       "0.3277",
       "Correct. None late means five times not late: \\(P(0)=(0.80)^5=0.3277\\)."
      ]
     ],
     "a": 3,
     "src": "Book 6.4"
    },
    {
     "q": "Which variable is modelled by a Poisson distribution?",
     "o": [
      [
       "The number of heads in 12 tosses of a coin",
       "There is a fixed number of trials, n = 12, with constant p, so this is binomial."
      ],
      [
       "The number of defective items among 50 inspected",
       "A sample of fixed size 50 where each item is defective or not is a binomial experiment."
      ],
      [
       "The number of calls a switchboard receives in an hour",
       "Correct. It counts occurrences in a period of time, and there is no fixed number of trials."
      ],
      [
       "The time between two calls at a switchboard",
       "Time is measured, so this is a continuous variable. Poisson is for a discrete count."
      ]
     ],
     "a": 2
    },
    {
     "q": "For a binomial variable with n = 6 and p = 0.5, P(x = 4) equals",
     "o": [
      [
       "0.0156",
       "This is \\((0.5)^6\\) alone. The 15 orders in which four successes can come were not counted."
      ],
      [
       "0.2344",
       "Correct. \\(\\frac{6!}{4!\\,2!}(0.5)^6=\\frac{15}{64}=0.2344\\): 15 orders, each with probability 1/64."
      ],
      [
       "0.3438",
       "This is P(4) + P(5) + P(6), the probability of at least four."
      ],
      [
       "0.0938",
       "This is \\(\\frac{6}{64}\\), which uses the coefficient of x = 5 instead of x = 4."
      ]
     ],
     "a": 1
    },
    {
     "q": "For a binomial variable with n = 50 and p = 0.2, the variance is",
     "o": [
      [
       "8",
       "Correct. \\(npq=50(0.2)(0.8)=8\\), and the standard deviation would be 2.828."
      ],
      [
       "10",
       "This is np, the mean. The variance needs one more factor, q = 0.8."
      ],
      [
       "2.828",
       "This is \\(\\sqrt8\\), the standard deviation. The variance has no root."
      ],
      [
       "40",
       "This is nq, the expected number of failures."
      ]
     ],
     "a": 0
    },
    {
     "q": "A help desk gets on average 4 calls per hour. The probability of no calls during half an hour is",
     "o": [
      [
       "0.0183",
       "This is \\(e^{-4}\\), the probability for a whole hour. For half an hour μ is 2."
      ],
      [
       "0.0003",
       "This is \\(e^{-8}\\): the mean was doubled, but half an hour has half the mean."
      ],
      [
       "0.8647",
       "This is \\(1-e^{-2}\\), the probability of at least one call in half an hour."
      ],
      [
       "0.1353",
       "Correct. The mean for half an hour is 2, so \\(P(0)=e^{-2}=0.1353\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Let the random variable X represent the number of correct responses on a multiple-choice test that has 15 questions. Each question has five multiple choice answers. the mean value of X if the person randomly guesses is equal to 3.",
     "o": [
      [
       "True",
       "Correct. Binomial with \\(n=15\\) and \\(p=\\frac{1}{5}=0.2\\): \\(\\mu=np=15\\times 0.2=3\\). (L5, Mean of the binomial distribution)"
      ],
      [
       "False",
       "A random guess is right with probability \\(\\frac{1}{5}\\) because there are five answers. So the mean is \\(15\\div 5=3\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Let the random variable X represent the number of correct responses on a multiple-choice test that has 15 questions. Each question has five multiple choice answers. The standard deviation of X if the person randomly guesses is equal to 2.4.",
     "o": [
      [
       "True",
       "2.4 is the variance npq. The standard deviation needs the square root: \\(\\sqrt{2.4}=1.55\\)."
      ],
      [
       "False",
       "Correct. \\(\\sigma^2=npq=15\\times 0.2\\times 0.8=2.4\\) is the variance. The standard deviation is \\(\\sqrt{2.4}=1.549\\). (L5, Mean and variance of the binomial distribution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "In a binomial distribution, if n is the number of trials and p is the probability of success, then the mean value is given by",
     "o": [
      [
       "np",
       "Correct. \\(\\mu=np\\): the number of trials times the probability of success. (L5, Mean of the binomial distribution)"
      ],
      [
       "n",
       "n is only the number of trials; it would be the mean only if every trial succeeded."
      ],
      [
       "p",
       "p is the probability of success in one trial, not the mean number of successes."
      ],
      [
       "np(1 - p)",
       "np(1 - p) is npq, the variance of the binomial distribution."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(\\mu\\) is the mean of a Poisson distribution, then the variance is given by",
     "o": [
      [
       "\\(\\mu^2\\)",
       "\\(\\mu^2\\) is the square of the mean; the lecture gives \\(\\sigma=\\sqrt{\\mu}\\), and squaring that gives \\(\\mu\\)."
      ],
      [
       "\\(\\sqrt{\\mu}\\)",
       "The square root of the mean is the <b>standard deviation</b> of the Poisson distribution, not its variance."
      ],
      [
       "\\(\\mu\\)",
       "Correct. In the Poisson distribution the variance equals the mean: \\(\\sigma^2=\\mu\\). (L5, Poisson: mean and standard deviation; course book: Variance = Mean)"
      ],
      [
       "\\(\\frac{\\mu}{2}\\)",
       "There is no rule that halves the mean; variance and mean are equal here."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "A sortie of 20 aeroplane is sent on an operational flight. The chance that an aeroplane fails to return is 5%. The probability that one planes does not return is",
     "o": [
      [
       "0.95",
       "0.95 is q, the probability that one given aeroplane returns."
      ],
      [
       "0.0362",
       "0.0362 is not the result; \\(20\\times 0.05\\times 0.95^{19}\\) is 0.3774, about ten times larger."
      ],
      [
       "0.773",
       "0.773 is more than double the true value 0.3774."
      ],
      [
       "none of these",
       "Correct. Binomial, \\(n=20,\\ p=0.05\\): \\(P(1)=20(0.05)(0.95)^{19}=0.3774\\), which is not in the list. (L5, Binomial formula)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "A sortie of 20 aeroplane is sent on an operational flight. The chance that an aeroplane fails to return is 5%. The probability that at most one return is",
     "o": [
      [
       "0.765",
       "0.765 is close to 0.7358 but not equal to it; no rounding of 0.7358 gives 0.765."
      ],
      [
       "0.333",
       "0.333 matches neither reading: they give almost 0 or 0.7358."
      ],
      [
       "0.537",
       "0.537 matches neither reading: they give almost 0 or 0.7358."
      ],
      [
       "none of these",
       "Correct. As written, \"at most one returns\" means 19 or 20 of the planes are lost, and that probability is practically 0. If the paper meant \"at most one <b>fails</b> to return\": \\(P(0)+P(1)=0.3585+0.3774=0.7358\\). Neither value is listed, so both readings give \"none of these\". (L5, Binomial formula)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "On average, six people per hour use an electronic teller machine during the prime shopping hours in a department store.<br>the probability that exactly six people will use the machine during a randomly selected hour is 0.1606",
     "o": [
      [
       "True",
       "Correct. Poisson with \\(\\mu=6\\): \\(P(6)=\\frac{6^6e^{-6}}{6!}=0.1606\\). (L5, Poisson formula)"
      ],
      [
       "False",
       "The period is one hour, so the mean stays 6, and the formula with \\(x=6\\) gives exactly 0.1606."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "On average, six people per hour use an electronic teller machine during the prime shopping hours in a department store.<br>the probability that no one will use the facility during a 10-min interval is 0.0024.",
     "o": [
      [
       "True",
       "0.0024 is \\(e^{-6}\\) (0.00248), the answer for a whole hour. The mean was not changed for 10 minutes."
      ],
      [
       "False",
       "Correct. For 10 minutes \\(\\mu=6\\times\\frac{10}{60}=1\\), so \\(P(0)=e^{-1}=0.3679\\). (L5, Changing μ with the interval)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "On average, six people per hour use an electronic teller machine during the prime shopping hours in a department store.<br>the probability that one person will use the facility during a 5-min interval is 0.6065.",
     "o": [
      [
       "True",
       "0.6065 is \\(P(0)=e^{-0.5}\\), the probability that <b>no one</b> uses it in 5 minutes."
      ],
      [
       "False",
       "Correct. For 5 minutes \\(\\mu=6\\times\\frac{5}{60}=0.5\\), so \\(P(1)=0.5e^{-0.5}=0.3033\\). (L5, Poisson formula)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "An average of five calls for service per hour are received by a machine repair department. The probability that<br>exactly three calls for service will be received in a randomly selected hour is 0.4014",
     "o": [
      [
       "True",
       "0.4014 has the digits of 0.1404 in another order. Even the most likely value has a probability of only 0.1755 here."
      ],
      [
       "False",
       "Correct. Poisson, \\(\\mu=5\\): \\(P(3)=\\frac{5^3e^{-5}}{3!}=0.1404\\). (L5, Poisson formula)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "An average of five calls for service per hour are received by a machine repair department. The probability that<br>fewer than two calls will be received in a randomly selected hour is 0.2649.",
     "o": [
      [
       "True",
       "The stated value is far too big. With a mean of five calls this is rare: about 0.04, not 0.26."
      ],
      [
       "False",
       "Correct. Fewer than two means 0 or 1: \\(P(0)+P(1)=0.0067+0.0337=0.0404\\). (L5, Poisson formula)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Because of economic conditions, a firm reports that 30 percent of its accounts receivable from other business firms are overdue. If an accountant takes a random sample of five such accounts, the probability of<br>None of the accounts is overdue is 0.1680.",
     "o": [
      [
       "True",
       "Correct. Binomial, \\(n=5,\\ p=0.3\\): \\(P(0)=(0.7)^5=0.16807\\). (L5, Binomial formula)"
      ],
      [
       "False",
       "None overdue means five accounts in a row that are not overdue: \\(0.7^5=0.16807\\), printed as 0.1680."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "Because of economic conditions, a firm reports that 30 percent of its accounts receivable from other business firms are overdue. If an accountant takes a random sample of five such accounts, the probability of<br>Exactly two accounts are overdue is 0.3087.",
     "o": [
      [
       "True",
       "Correct. Two overdue and three not overdue: \\(P(2)=\\frac{5!}{2!\\,3!}(0.3)^2(0.7)^3=10\\times 0.09\\times 0.343=0.3087\\). (L5, Binomial formula)"
      ],
      [
       "False",
       "There are 10 ways to choose the two overdue accounts, and each way has probability \\(0.09\\times 0.343\\): 0.3087."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "Because of economic conditions, a firm reports that 30 percent of its accounts receivable from other business firms are overdue. If an accountant takes a random sample of five such accounts, the probability of<br>Exactly 20 percent of the accounts are overdue is 0.3601.",
     "o": [
      [
       "True",
       "Correct. 20% of 5 accounts is 1 account: \\(P(1)=5(0.3)(0.7)^4=0.36015\\). (L5, Binomial formula)"
      ],
      [
       "False",
       "Change the percentage to a count first: 20% of five is one account. Then the formula gives 0.36015."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 20 randomly selected vouchers.<br>The probability that at least one vouchers will contain an error is 0.1216.",
     "o": [
      [
       "True",
       "0.1216 is the probability that <b>no</b> voucher has an error; \"at least one\" is its complement, 0.8784."
      ],
      [
       "False",
       "Correct. \\(P(0)=(0.9)^{20}=0.1216\\), so \\(P(X\\ge 1)=1-0.1216=0.8784\\). (L5, Example 7: use the complement)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 20 randomly selected vouchers.<br>The probability that no more than one contains an error 0.2701.",
     "o": [
      [
       "True",
       "0.2701 is only \\(P(1)=20(0.1)(0.9)^{19}\\) (0.27017). The probability of 0 errors must be added."
      ],
      [
       "False",
       "Correct. No more than one is 0 or 1: \\(P(0)+P(1)=0.1216+0.2702=0.3917\\) (0.3918 if you add the rounded values). (L5, Binomial formula)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 20 randomly selected vouchers.<br>The mean of the random variable X is 2.",
     "o": [
      [
       "True",
       "Correct. \\(\\mu=np=20\\times 0.1=2\\). (L5, Mean of the binomial distribution)"
      ],
      [
       "False",
       "One voucher in ten has an error, so out of 20 vouchers we expect 2, exactly as stated."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 20 randomly selected vouchers.<br>The standard deviation of the random variable X is 1.34.",
     "o": [
      [
       "True",
       "Correct. \\(\\sigma=\\sqrt{npq}=\\sqrt{20\\times 0.1\\times 0.9}=\\sqrt{1.8}=1.34\\). (L5, Mean and variance of the binomial distribution)"
      ],
      [
       "False",
       "The variance is 1.8, and its square root is 1.3416, which is 1.34 to two decimals."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 15 randomly selected vouchers.<br>The probability that at most one vouchers will contain an error is 0.2059.",
     "o": [
      [
       "True",
       "0.2059 is only \\(P(0)=(0.9)^{15}\\). The probability of exactly one error, 0.3432, must be added."
      ],
      [
       "False",
       "Correct. At most one is 0 or 1: \\(P(0)+P(1)=0.2059+0.3432=0.5490\\). (L5, Binomial formula)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 15 randomly selected vouchers.<br>The probability that greater than one contains an error 0.5491.",
     "o": [
      [
       "True",
       "About 0.549 is the probability of <b>at most</b> one error. Greater than one is what remains: 0.451."
      ],
      [
       "False",
       "Correct. More than one is the complement of 0 or 1: \\(P(X\\gt 1)=1-[P(0)+P(1)]=1-0.5490=0.4510\\). (L5, use the complement)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 15 randomly selected vouchers.<br>The mean of the random variable X is 1.5.",
     "o": [
      [
       "True",
       "Correct. \\(\\mu=np=15\\times 0.1=1.5\\). (L5, Mean of the binomial distribution)"
      ],
      [
       "False",
       "Fifteen vouchers with one error in ten give an expected 1.5; a mean does not have to be a whole number."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 15 randomly selected vouchers.<br>The standard deviation of the random variable X is 1.16.",
     "o": [
      [
       "True",
       "Correct. \\(\\sigma=\\sqrt{npq}=\\sqrt{15\\times 0.1\\times 0.9}=\\sqrt{1.35}=1.16\\). (L5, Mean and variance of the binomial distribution)"
      ],
      [
       "False",
       "The variance is 1.35, and its square root is 1.1619, which is 1.16 to two decimals."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model B"
    }
   ]
  },
  {
   "n": 6,
   "title": "Measures of Central Tendency, Dispersion and Skewness",
   "notes": [
    {
     "h": "Measures of central tendency, and the mean",
     "pts": [
      "A <b>measure of central tendency</b> gives the <b>center</b> of a histogram or a frequency distribution curve. It is a single value that represents a set of data. There are three: the <b>mean</b>, the <b>median</b> and the <b>mode</b>.",
      "The <b>mean</b> (arithmetic mean) is the <b>sum of all the observations divided by the number of observations</b>. For raw (ungrouped) data: \\[\\bar{x}=\\frac{\\sum x}{n}\\qquad\\mu=\\frac{\\sum x}{N}\\]",
      "\\(\\bar{x}\\) (read \"x bar\") is the mean of a <b>sample</b> of n values. \\(\\mu\\) (the Greek letter mu) is the mean of a <b>population</b> of N values. \\(\\sum\\) is the capital sigma: add.",
      "<b>Lecture example</b>: 92, 96, 61, 86, 79, 84. \\[\\bar{x}=\\frac{92+96+61+86+79+84}{6}=\\frac{498}{6}=83\\]",
      "<b>Book examples</b>: 1, 2, 2, 4, 5, 10 has mean \\(\\frac{24}{6}=4\\). The grades 90, 62, 92, 83, 78, 83, 81 have mean \\(\\frac{569}{7}=81.29\\) (the book cuts it to 81.285). 2, 7, 8, 14, 15 has mean \\(\\frac{46}{5}=9.2\\).",
      "<b>The mean is affected by extreme values (outliers).</b> Book: 1, 1, 1, 1, 51 has mean \\(\\frac{55}{5}=11\\), although four of the five values are 1. Board example: 6, 7, 8, 2000 has mean \\(\\frac{2021}{4}=505.25\\), a value close to none of them.",
      "From the mean back to the sum: \\(\\sum x=n\\bar{x}\\). Book: six persons have mean age 46 and five of them are 57, 39, 44, 51, 37. The sixth is \\(6(46)-228=276-228=48\\) years."
     ],
     "fig": [
      "st-balance6"
     ],
     "figAt": {
      "st-balance6": 5
     },
     "figH": {
      "st-balance6": "The mean is the balance point: move one weight"
     }
    },
    {
     "h": "Properties of the mean (book)",
     "pts": [
      "(1) The sum of the <b>squares</b> of the deviations from the mean, \\(\\sum(x-\\bar{x})^2\\), is <b>least</b> (minimum): from any other number it would be larger.",
      "(2) The sum of the deviations of the items from their mean is <b>zero</b>: \\(\\sum(x-\\bar{x})=0\\).",
      "(3) A set of data has <b>only one mean</b> (the mean is unique).",
      "(4) The mean is a very useful measure for comparing two or more populations.",
      "(5) The mean is affected by extreme values (outliers).",
      "(6) All the values are included in computing the mean."
     ]
    },
    {
     "h": "The median",
     "pts": [
      "The <b>median</b> is the <b>middle of the data after the data are arranged</b> in ascending or descending order; half the observations are less than the median and half are more. It is the value of the middle term in a ranked data set.",
      "<b>Steps for raw data</b>: (1) arrange the data; (2) median position \\(=\\frac{n+1}{2}\\); (3) read the value at this position. If n is <b>odd</b> it is the middle value. If n is <b>even</b> it is the average of the two middle values.",
      "<b>Lecture example, n odd</b>: 5, 10, 20, 8, 17. Arranged: 5, 8, 10, 17, 20. Position \\(\\frac{5+1}{2}=3\\)rd. The median = 10.",
      "<b>Lecture example, n even</b>: 33, 52, 30, 42, 12, 40, 18, 5, 46, 60, 27, 38. Arranged: 5, 12, 18, 27, 30, 33, 38, 40, 42, 46, 52, 60. Position \\(\\frac{12+1}{2}=6.5\\), between the 6th and the 7th. \\[\\text{median}=\\frac{33+38}{2}=35.5\\]",
      "<b>The position is not the median.</b> 6.5 is a place in the list; 35.5 is the answer.",
      "<b>Book example</b>: 30, 10, 20, 50, 40, 60 gives \\(\\frac{30+40}{2}=35\\). 7, 5, 14, 10, 3 gives 7.",
      "<b>Two book slips</b> ‡. For 5, 6, 0, 100, 20, 99, 3 the book lists the ordered data with a 2 instead of the 6 and answers 5; the right order is 0, 3, 5, 6, 20, 99, 100 and the median is <b>6</b>. For the 13 values 51, 20, 12, ..., 31 the 7th value is <b>30</b>; the book prints 3.",
      "<b>Properties</b>: the median is <b>not influenced by outliers</b>, so it is preferred over the mean for data sets that contain outliers. It is used to find the middle value, and to tell whether a value falls into the upper half or the lower half of the distribution."
     ],
     "fig": [
      "st-median-cross"
     ],
     "figAt": {
      "st-median-cross": 3
     },
     "figH": {
      "st-median-cross": "The median by crossing out from both ends"
     }
    },
    {
     "h": "The mode",
     "pts": [
      "The <b>mode</b> is the value of the observation that <b>appears most frequently</b>. A data set can have one mode, more than one mode, or no mode.",
      "<b>One mode</b> (lecture): 8, 3, 5, 7, 5, 3, 6, 5. The value 5 appears three times. Mode = 5 (not 3, which is how often it appears).",
      "<b>Two modes</b> (lecture): 11, 8, 10, 17, 8, 12, 17, 6, 17, 8. Both 8 and 17 appear three times. Mode = 8, 17.",
      "<b>No mode</b> (lecture): 8, 3, 5, 7, 5, 3, 8, 7, 5, 3, 8, 7. Every value appears three times, so no value is more frequent. The same if every value appears once: 1, 2, 3, 4.",
      "<b>Book examples</b>: speeds 77, 82, 74, 81, 79, 84, 74, 78: mode 74. Ages 21, 19, 27, 22, 29, 19, 25, 21, 22, 30: three modes, 19, 21 and 22. Student status senior, sophomore, senior, junior, senior: mode \"senior\".",
      "<b>Properties</b>: (1) the mode is not always unique, and it may not exist; (2) it can be determined for all levels of data, nominal, ordinal and ratio, so it is the only one that works for <b>qualitative</b> data; (3) it is the easiest average to compute; (4) it is not affected by extreme values."
     ],
     "fig": [
      "st-mode-stacks"
     ],
     "figAt": {
      "st-mode-stacks": 3
     },
     "figH": {
      "st-mode-stacks": "One mode, two modes, no mode"
     }
    },
    {
     "h": "Which measure, and where they sit on the curve",
     "table": [
      [
       "",
       "Mean",
       "Median",
       "Mode"
      ],
      [
       "Needs ordering?",
       "No",
       "Yes",
       "No"
      ],
      [
       "Affected by outliers?",
       "Yes",
       "No",
       "No"
      ],
      [
       "How many?",
       "Exactly one",
       "Exactly one",
       "None, one or more"
      ],
      [
       "Qualitative data?",
       "No",
       "No",
       "Yes"
      ]
     ],
     "pts": [
      "We cannot say for sure which measure is best overall. The mean is the most used and includes each value. The median is better when a data set includes outliers. The mode is simple to locate but not of much use in practical applications.",
      "<b>Symmetric</b> curve with one peak: mean = median = mode, all at the center.",
      "<b>Skewed to the right</b>: mode &lt; median &lt; mean. The outliers in the right tail pull the mean to the right.",
      "<b>Skewed to the left</b>: mean &lt; median &lt; mode. The outliers in the left tail pull the mean to the left.",
      "The <b>mode is always at the peak</b>, the median lies between the other two, and the mean is on the side of the long tail.",
      "The mean and the median apply only to quantitative data; the mode can be used with quantitative or qualitative data."
     ]
    },
    {
     "h": "Mean, mode and median of a frequency table (book, Sheet 2)",
     "table": [
      [
       "Class",
       "f",
       "x",
       "xf"
      ],
      [
       "10-",
       "2",
       "15",
       "30"
      ],
      [
       "20-",
       "5",
       "25",
       "125"
      ],
      [
       "30-40",
       "3",
       "35",
       "105"
      ],
      [
       "Total",
       "10",
       "",
       "260"
      ]
     ],
     "pts": [
      "When data are grouped we do not know the exact values, so each class is represented by its <b>midpoint</b> x. <b>Mean</b>: \\[\\bar{x}=\\frac{\\sum xf}{\\sum f}\\]",
      "<b>Sheet 2</b>: the table shows the frequencies 2, 5, 3 of the classes 10-, 20-, 30-40. \\[\\bar{x}=\\frac{30+125+105}{10}=\\frac{260}{10}=26\\]",
      "<b>Mode</b>: take the class with the largest frequency. L.L. is its lower limit, i its width, \\(f_1\\) the frequency <b>before</b> the largest and \\(f_3\\) the frequency <b>next</b> (after) it. \\[\\text{mode}=L.L.+\\frac{f_3}{f_1+f_3}\\times i\\] Sheet 2: \\(20+\\frac{3}{2+3}\\times10=26\\).",
      "<b>Median</b>: position \\(\\frac{\\sum f}{2}\\) (not n + 1). Find the first class whose cumulative frequency reaches this position. C.F.P. is the cumulative frequency before it and F its own frequency. \\[\\text{median}=L.L.+\\frac{\\text{position}-C.F.P.}{F}\\times i\\] Sheet 2 table: \\(20+\\frac{5-2}{5}\\times10=26\\).",
      "<b>Book examples of the mean</b>: classes 10- to 50-60 with f = 2, 3, 3, 2, 5: \\(\\frac{575}{15}=38.3\\). Classes 8- to 24-28 with f = 3, 5, 8, 12, 8: \\(\\frac{716}{36}=19.889\\)."
     ],
     "fig": [
      "st-grouped"
     ],
     "figAt": {
      "st-grouped": 3
     },
     "figH": {
      "st-grouped": "Mean, mode and median of a frequency table"
     }
    },
    {
     "h": "Measures of dispersion and the range",
     "pts": [
      "<b>Measures of dispersion</b> give the <b>spread</b> of a distribution. The <b>range, variance, and standard deviation</b> are three such measures. The words dispersion, spread and variation have the same meaning.",
      "Why we need them: two data sets with the same mean may have completely different spreads. For example 9, 10, 11 and 0, 10, 20 both have mean 10.",
      "The <b>range</b> is the simplest measure of dispersion to calculate: \\[\\text{Range}=\\text{Largest value}-\\text{Smallest value}\\]",
      "<b>Lecture example</b>: 3, 9, 8, 20, 15, 10, 12. Range = 20 − 3 = 17. <b>Book example</b>: 201, 170, 220, 110, 213, 192, 137, 112, 131. Range = 220 − 110 = 110.",
      "For <b>grouped data</b> (book): Range = upper limit of the last class − lower limit of the first class. Classes 10- to 18-20: 20 − 10 = 10. Classes 40- to 80-90: 90 − 40 = 50. Sheet 2 table (10- to 30-40): 40 − 10 = 30.",
      "The range, like the mean, has the disadvantage of being <b>influenced by outliers</b>; it uses only two of the values."
     ]
    },
    {
     "h": "Variance and standard deviation: meaning and formulas",
     "pts": [
      "The quantity \\(x-\\mu\\) or \\(x-\\bar{x}\\) is called the <b>deviation</b> of the x value from the mean. The sum of the deviations is always zero: \\[\\sum(x-\\mu)=0\\qquad\\sum(x-\\bar{x})=0\\] That is why we square them.",
      "<b>Variance</b>: \\[\\sigma^2=\\frac{\\sum(x-\\mu)^2}{N}\\qquad s^2=\\frac{\\sum(x-\\bar{x})^2}{n-1}\\] \\(\\sigma^2\\) (sigma squared) is for a <b>population</b>, \\(s^2\\) for a <b>sample</b>.",
      "<b>Standard deviation</b>: the <b>positive square root of the variance</b>, \\(\\sigma=\\sqrt{\\sigma^2}\\) and \\(s=\\sqrt{s^2}\\). It is the most-used measure of dispersion.",
      "<b>What it tells</b>: how closely the values of a data set are clustered around the mean. A <b>lower</b> value means the values are spread over a relatively smaller range around the mean; a <b>larger</b> value means a relatively larger range.",
      "<b>Sample or population?</b> \"A sample of\", or some of the items: divide by n − 1. \"All\" the items (all employees of the company): divide by N. In the exams the data are a sample.",
      "Variance and standard deviation are <b>never negative</b>. Usually they are positive, but if a data set has <b>no variation</b> (9, 9, 9, 9) both are <b>zero</b>. So the statement \"they are always positive\" is <b>False</b> (Revision 2023).",
      "The mean and s are measured in the units of the data (pounds); the variance is in squared units. ‡"
     ],
     "fig": [
      "st-spread6"
     ],
     "figAt": {
      "st-spread6": 5
     },
     "figH": {
      "st-spread6": "Same mean, more and more spread"
     }
    },
    {
     "h": "Variance and standard deviation: worked examples",
     "table": [
      [
       "x",
       "\\(x-\\bar{x}\\)",
       "\\((x-\\bar{x})^2\\)"
      ],
      [
       "82",
       "−2",
       "4"
      ],
      [
       "95",
       "11",
       "121"
      ],
      [
       "67",
       "−17",
       "289"
      ],
      [
       "92",
       "8",
       "64"
      ],
      [
       "Σ = 336",
       "0",
       "478"
      ]
     ],
     "pts": [
      "<b>Lecture example</b>: the midterm scores of a <b>sample</b> of four students are 82, 95, 67, 92. Find the mean, the deviations, the variance and the standard deviation. (The same numbers came in the final of 2023/2024.)",
      "Step 1, the mean: \\(\\bar{x}=\\frac{336}{4}=84\\). Step 2, deviations and squares: see the table. Check: the deviations add to 0. \\(\\sum(x-\\bar{x})^2=478\\).",
      "Step 3, the variance: \\[s^2=\\frac{478}{4-1}=\\frac{478}{3}=159.33\\] Step 4, the standard deviation: \\[s=\\sqrt{159.33}=12.62\\]",
      "<b>Book example, a sample of 5 companies</b>: 75, 107, 271, 138, 71. \\(\\bar{x}=132.4\\), \\(\\sum(x-\\bar{x})^2=26951.2\\), \\(s^2=\\frac{26951.2}{4}=6737.8\\), \\(s=82.084\\).",
      "<b>Book example, all 6 employees</b> (a population, divide by N): 88.50, 108.40, 65.50, 52.50, 79.80, 54.60. \\(\\mu=74.883\\), \\(\\sum(x-\\mu)^2=2333.43\\), \\(\\sigma^2=\\frac{2333.43}{6}=388.90\\), \\(\\sigma=19.72\\). (The book has 2334.789 and 389.131, because it wrote the first deviation as 13.667 instead of 13.617. ‡)",
      "<b>On the calculator</b> the key sx (or \\(\\sigma_{n-1}\\)) gives s for a sample and \\(\\sigma x\\) (or \\(\\sigma_n\\)) gives \\(\\sigma\\) for a population. ‡"
     ],
     "fig": [
      "st-var-table"
     ],
     "figAt": {
      "st-var-table": 2
     },
     "figH": {
      "st-var-table": "The variance table, one row at a time"
     }
    },
    {
     "h": "Variance of a frequency table (book)",
     "table": [
      [
       "Time",
       "f",
       "x",
       "xf",
       "x²f"
      ],
      [
       "0-",
       "4",
       "5",
       "20",
       "100"
      ],
      [
       "10-",
       "9",
       "15",
       "135",
       "2025"
      ],
      [
       "20-",
       "6",
       "25",
       "150",
       "3750"
      ],
      [
       "30-",
       "4",
       "35",
       "140",
       "4900"
      ],
      [
       "40-50",
       "2",
       "45",
       "90",
       "4050"
      ],
      [
       "Σ",
       "25",
       "",
       "535",
       "14825"
      ]
     ],
     "pts": [
      "With x the midpoint of a class: \\[\\sigma^2=\\frac{\\sum f(x-\\mu)^2}{N}\\qquad s^2=\\frac{\\sum f(x-\\bar{x})^2}{n-1}\\]",
      "<b>Short-cut formulas</b>: \\[\\sigma^2=\\frac{\\sum x^2f-\\frac{(\\sum xf)^2}{N}}{N}\\] \\[s^2=\\frac{\\sum x^2f-\\frac{(\\sum xf)^2}{n}}{n-1}\\]",
      "<b>Book example</b>: daily commuting times of <b>all</b> 25 employees (table). It is a population: \\[\\sigma^2=\\frac{14825-\\frac{535^2}{25}}{25}=\\frac{3376}{25}=135.04\\] \\[\\sigma=\\sqrt{135.04}=11.62\\]"
     ]
    },
    {
     "h": "Quartiles and the interquartile range",
     "pts": [
      "A <b>measure of position</b> determines the position of a single value in relation to other values in a sample or a population data set. <b>Quartiles</b> are the summary measures that divide a <b>ranked</b> data set into <b>four equal parts</b>. Percentiles and the percentile rank are other measures of position (book); the median is the 50th percentile.",
      "About 25% of the values are less than \\(Q_1\\) and 75% greater. \\(Q_2\\) is the <b>median</b>. About 75% of the values are less than \\(Q_3\\) and 25% greater.",
      "<b>Positions</b> in the ranked data: \\[Q_1:\\ (n+1)\\times\\frac14\\qquad Q_3:\\ (n+1)\\times\\frac34\\] If the position falls between two values, the course takes their average.",
      "<b>Interquartile range</b>: \\[IQR=Q_3-Q_1\\] It is the spread of the middle 50% of the data, so outliers do not affect it. ‡",
      "<b>Lecture example</b>: 47, 28, 39, 51, 33, 37, 59, 24, 33. Ranked: 24, 28, 33, 33, 37, 39, 47, 51, 59 (n = 9). Position of \\(Q_1\\): \\(10\\times\\frac14=2.5\\), so \\(Q_1=\\frac{28+33}{2}=30.5\\). Position of \\(Q_3\\): \\(10\\times\\frac34=7.5\\), so \\(Q_3=\\frac{47+51}{2}=49\\). \\(IQR=49-30.5=18.5\\).",
      "The slide writes the position of \\(Q_1\\) as 2.25; 10 ÷ 4 is <b>2.5</b>. Its answer 30.5 is right. ‡ The median \\(Q_2\\) is the 5th value, 37, and the age 28 falls in the lowest 25% of the ages.",
      "<b>Book example</b>: 15, 8, 29, 33, 26, 17, 18, 11, 21, 41, 12. Ranked: 8, 11, 12, 15, 17, 18, 21, 26, 29, 33, 41 (n = 11). \\(Q_1\\) is the 3rd value, 12; \\(Q_3\\) is the 9th value, 29; \\(IQR=29-12=17\\)."
     ],
     "fig": [
      "st-quartiles"
     ],
     "figAt": {
      "st-quartiles": 5
     },
     "figH": {
      "st-quartiles": "Quartiles: first the position, then the value"
     }
    },
    {
     "h": "Coefficient of variation (book)",
     "pts": [
      "\\(s^2\\) and s are in the original units, so it is difficult to compare the variability of two data sets if they are in <b>different units</b>, or if the magnitude of the numbers is very different (a stock of $300 and a stock of $0.25).",
      "The <b>coefficient of variation</b> has no units: \\[C.V=\\frac{s}{\\bar{x}}\\times100\\] The data set with the larger C.V is relatively more spread.",
      "<b>Book example</b>. X = 1, 2, 3, 4, 5: mean 3, s = 1.58, \\(C.V=\\frac{1.58}{3}\\times100=52.7\\%\\). Y = 0, 0, 0, 5, 10: mean 3, s = 4.47, \\(C.V=\\frac{4.47}{3}\\times100=149\\%\\). Y is more spread."
     ]
    },
    {
     "h": "Skewness",
     "table": [
      [
       "Class",
       "f",
       "x",
       "xf",
       "x²f",
       "C.f"
      ],
      [
       "20-",
       "36",
       "25",
       "900",
       "22500",
       "36"
      ],
      [
       "30-",
       "43",
       "35",
       "1505",
       "52675",
       "79"
      ],
      [
       "40-",
       "26",
       "45",
       "1170",
       "52650",
       "105"
      ],
      [
       "50-",
       "16",
       "55",
       "880",
       "48400",
       "121"
      ],
      [
       "60-70",
       "7",
       "65",
       "455",
       "29575",
       "128"
      ],
      [
       "Σ",
       "128",
       "",
       "4910",
       "205800",
       ""
      ]
     ],
     "pts": [
      "<b>Skewness</b> is a measure of the <b>asymmetry</b> of the probability distribution of a real-valued random variable about its mean. Shape can be described by the degree of asymmetry.",
      "mean &gt; median: <b>positive</b> or right-skewness (the longer tail is on the <b>right</b>). mean = median: <b>symmetry</b> or zero-skewness. mean &lt; median: <b>negative</b> or left-skewness (the longer tail is on the <b>left</b>).",
      "<b>First coefficient (with the mode)</b> and <b>second coefficient (with the median)</b>, called Pearson's coefficients: \\[SK=\\frac{\\text{mean}-\\text{mode}}{\\sigma}\\] \\[SK=\\frac{3(\\text{mean}-\\text{median})}{\\sigma}\\] For a sample, use s in place of σ.",
      "<b>With the midterm scores</b> 82, 95, 67, 92 (asked in the final of 2023/2024): mean 84, median \\(\\frac{82+92}{2}=87\\), s = 12.62. \\[SK=\\frac{3(84-87)}{12.62}=\\frac{-9}{12.62}=-0.713\\] Negative: skewed to the left.",
      "<b>Book example (grouped)</b>: the table. Mean \\(\\frac{4910}{128}=38.36\\). Mode \\(30+\\frac{26}{36+26}\\times10=34.19\\). Median: position 64, \\(30+\\frac{64-36}{43}\\times10=36.51\\). \\(\\sigma=\\sqrt{\\frac{205800}{128}-(\\frac{4910}{128})^2}=\\sqrt{136.37}=11.68\\).",
      "Then \\(SK=\\frac{38.36-34.19}{11.68}=+0.357\\), or by the other way \\(SK=\\frac{3(38.36-36.51)}{11.68}=+0.475\\). The two coefficients differ in value but both are positive: skewed to the right.",
      "<b>Quartile coefficient of skewness</b> (book): \\[SK=\\frac{Q_1+Q_3-2Q_2}{Q_3-Q_1}\\] In a table the positions are \\(\\frac{\\sum f}{4}\\), \\(\\frac{2\\sum f}{4}\\), \\(\\frac{3\\sum f}{4}\\), with the median formula. For f = 8, 12, 16, 14, 10 on 10- to 50-60: \\(Q_1=25.8\\), \\(Q_2=36.25\\), \\(Q_3=46.4\\), \\(SK=\\frac{-0.3}{20.6}=-0.015\\), almost symmetric. (Without rounding the quartiles it is −0.012. ‡)"
     ],
     "fig": [
      "st-skew"
     ],
     "figAt": {
      "st-skew": 1
     },
     "figH": {
      "st-skew": "Bend the curve: where do the three averages go?"
     }
    }
   ],
   "cards": [
    [
     "Measure of central tendency",
     "A single value that represents a set of data; it gives the center of a histogram or a frequency distribution curve. The three measures: mean, median, mode."
    ],
    [
     "Mean (raw data)",
     "The sum of all the observations divided by the number of observations: \\(\\bar{x}=\\frac{\\sum x}{n}\\) for a sample, \\(\\mu=\\frac{\\sum x}{N}\\) for a population."
    ],
    [
     "Median (raw data)",
     "The middle of the data after arranging them. Position \\(\\frac{n+1}{2}\\). Odd n: the middle value. Even n: the average of the two middle values."
    ],
    [
     "Mode",
     "The value of the observation that appears most frequently. There can be one mode, more than one, or no mode."
    ],
    [
     "Which measures are affected by outliers?",
     "The mean and the range (and the variance and standard deviation). The median, the mode and the interquartile range are not."
    ],
    [
     "Mean, median, mode on a curve",
     "Symmetric: all equal. Skewed right: mode < median < mean. Skewed left: mean < median < mode."
    ],
    [
     "Mean of a frequency table",
     "\\(\\bar{x}=\\frac{\\sum xf}{\\sum f}\\), where x is the midpoint of each class."
    ],
    [
     "Mode of a frequency table (book)",
     "\\(L.L.+\\frac{f_3}{f_1+f_3}\\times i\\): lower limit of the class with the largest frequency, \\(f_1\\) the frequency before it, \\(f_3\\) after it, i the class width."
    ],
    [
     "Median of a frequency table (book)",
     "Position \\(\\frac{\\sum f}{2}\\); median = \\(L.L.+\\frac{\\text{position}-C.F.P.}{F}\\times i\\), where C.F.P. is the prior cumulative frequency and F the frequency of the median class."
    ],
    [
     "Measures of dispersion",
     "Measures that give the spread of a distribution. The range, variance, and standard deviation are three such measures."
    ],
    [
     "Range",
     "Largest value − smallest value. For a frequency table: upper limit of the last class − lower limit of the first class."
    ],
    [
     "Deviation from the mean",
     "The quantity \\(x-\\bar{x}\\) (or \\(x-\\mu\\)). The sum of the deviations is always zero: \\(\\sum(x-\\bar{x})=0\\)."
    ],
    [
     "Sample variance and population variance",
     "Sample: \\(s^2=\\frac{\\sum(x-\\bar{x})^2}{n-1}\\). Population: \\(\\sigma^2=\\frac{\\sum(x-\\mu)^2}{N}\\)."
    ],
    [
     "Standard deviation",
     "The positive square root of the variance. It tells how closely the values are clustered around the mean. It is never negative, and it is zero when all the values are equal."
    ],
    [
     "Quartiles",
     "Three measures that divide a ranked data set into four equal parts. Positions: \\(Q_1\\) at \\((n+1)\\times\\frac14\\), \\(Q_3\\) at \\((n+1)\\times\\frac34\\). \\(Q_2\\) is the median."
    ],
    [
     "Interquartile range (IQR)",
     "\\(IQR=Q_3-Q_1\\), the difference between the third and the first quartiles."
    ],
    [
     "Coefficient of variation",
     "\\(C.V=\\frac{s}{\\bar{x}}\\times100\\). It has no units, so it compares the spread of data sets in different units or of very different size."
    ],
    [
     "Skewness: signs",
     "mean > median: positive, right-skewed, long tail on the right. mean = median: symmetric, zero. mean < median: negative, left-skewed, long tail on the left."
    ],
    [
     "Pearson's coefficients of skewness",
     "First: \\(SK=\\frac{\\text{mean}-\\text{mode}}{\\sigma}\\). Second: \\(SK=\\frac{3(\\text{mean}-\\text{median})}{\\sigma}\\)."
    ]
   ],
   "qa": [
    [
     "The midterm scores of a sample of four students are 82, 95, 67, and 92. Find the mean, the deviations from the mean, the variance and the standard deviation.",
     "Mean: \\(\\frac{336}{4}=84\\). Deviations: −2, 11, −17, 8 (their sum is 0). Squares: 4, 121, 289, 64, with sum 478. It is a sample, so \\(s^2=\\frac{478}{3}=159.33\\) and \\(s=\\sqrt{159.33}=12.62\\).",
     "Lecture example"
    ],
    [
     "For the ages 47, 28, 39, 51, 33, 37, 59, 24, 33 find the three quartiles and the interquartile range.",
     "Ranked: 24, 28, 33, 33, 37, 39, 47, 51, 59, n = 9. \\(Q_1\\) at position 2.5: \\(\\frac{28+33}{2}=30.5\\). \\(Q_2\\) at position 5: 37. \\(Q_3\\) at position 7.5: \\(\\frac{47+51}{2}=49\\). \\(IQR=49-30.5=18.5\\) years.",
     "Lecture example"
    ],
    [
     "Decide: (a) the range is the difference between the largest and smallest value; (b) the mean of 7, 10, 5, 6, 4 is 7; (c) the median of 12, 14, 22, 37, 40 is 22; (d) the mode of 10, 12, 10, 10, 11 is 10.",
     "(a) True, this is the definition. (b) False: \\(\\frac{32}{5}=6.4\\); 7 is only the first value in the list. (c) True: the data are already ordered and the 3rd of the 5 values is 22. (d) True: 10 appears three times.",
     "Revision 2023"
    ],
    [
     "For the marks 5, 8, 7, 4, 10, 6, 9 calculate the range, the interquartile range, the standard deviation and the coefficient of variation.",
     "Ranked: 4, 5, 6, 7, 8, 9, 10. Range = 6. \\(Q_1\\) is the 2nd value, 5; \\(Q_3\\) is the 6th value, 9; IQR = 4. Mean \\(\\frac{49}{7}=7\\), \\(\\sum(x-\\bar{x})^2=28\\), \\(s=\\sqrt{\\frac{28}{6}}=2.16\\). \\(C.V=\\frac{2.16}{7}\\times100=30.86\\%\\).",
     "Book exercise"
    ],
    [
     "For 8, 2, 4, 3, 12, 7, 5, 9, 11, 10, 6 find the range, the interquartile range, the mean deviation, the standard deviation, the coefficient of variation and the coefficient of skewness.",
     "n = 11, sum 77, mean 7; ranked, the 6th value (median) is 7. Range = 12 − 2 = 10. \\(Q_1\\) = 3rd value = 4, \\(Q_3\\) = 9th value = 10, IQR = 6. Mean deviation (the average distance from the mean ‡) = \\(\\frac{\\sum|x-\\bar{x}|}{n}=\\frac{30}{11}=2.73\\). \\(s=\\sqrt{\\frac{110}{10}}=3.32\\). \\(C.V=\\frac{3.32}{7}\\times100=47.4\\%\\). \\(SK=\\frac{3(7-7)}{3.32}=0\\): symmetric.",
     "Book exercise"
    ],
    [
     "The number of monitors produced in a sample of 10 days: 24, 32, 27, 23, 35, 33, 29, 40, 23, 28. Calculate the mean, median, and mode.",
     "Mean: \\(\\frac{294}{10}=29.4\\). Ranked: 23, 23, 24, 27, 28, 29, 32, 33, 35, 40; position 5.5, so the median is \\(\\frac{28+29}{2}=28.5\\). Mode: 23, the only value that appears twice.",
     "Book exercise"
    ],
    [
     "For the frequency table 10- (20), 20- (15), 30- (30), 40- (10), 50-60 (25) find the mean, and also the mode and the median by the book's formulas.",
     "Midpoints 15, 25, 35, 45, 55; \\(\\sum xf=3550\\), \\(\\sum f=100\\), mean = 35.5. The largest frequency is 30 (class 30-), before it 15 and after it 10: mode = \\(30+\\frac{10}{15+10}\\times10=34\\). Position 50, cumulative frequency before the class 30- is 35: median = \\(30+\\frac{50-35}{30}\\times10=35\\).",
     "Book exercise"
    ],
    [
     "A data set contains one very large value. Which measure of central tendency do you choose, and why? Show it with 6, 7, 8, 2000.",
     "The median, because it is not influenced by outliers. The mean of 6, 7, 8, 2000 is \\(\\frac{2021}{4}=505.25\\), which is far from every value; the median is \\(\\frac{7+8}{2}=7.5\\), which represents most of the data. There is no mode here because every value appears once."
    ],
    [
     "Explain how the mean, the median and the mode are placed in a symmetric distribution and in distributions skewed to the right and to the left.",
     "Symmetric with one peak: the three are identical and lie at the center. Skewed to the right: the mean is the largest, the mode is the smallest, and the median lies between them, because the outliers of the right tail pull the mean. Skewed to the left: the mean is the smallest and the mode is the largest, with the median between them. The mode is always at the peak."
    ],
    [
     "For 86, 79, 92, 84, 69, 88, 91, 83, 96, 78, 82, 85 find the range, the interquartile range, the standard deviation, the coefficient of variation and the coefficient of skewness.",
     "Ranked: 69, 78, 79, 82, 83, 84, 85, 86, 88, 91, 92, 96 (n = 12). Range = 96 − 69 = 27. \\(Q_1\\) at position \\(13\\times\\frac14=3.25\\), between the 3rd and 4th values: \\(\\frac{79+82}{2}=80.5\\). \\(Q_3\\) at position \\(13\\times\\frac34=9.75\\), between the 9th and 10th: \\(\\frac{88+91}{2}=89.5\\). IQR = 89.5 − 80.5 = 9. Mean \\(\\frac{1013}{12}=84.42\\), median \\(\\frac{84+85}{2}=84.5\\). \\(\\sum(x-\\bar{x})^2=566.92\\), \\(s=\\sqrt{\\frac{566.92}{11}}=7.18\\). \\(C.V=\\frac{7.18}{84.42}\\times100=8.5\\%\\). There is no mode, so use the median: \\(SK=\\frac{3(\\text{mean}-\\text{median})}{s}=-0.035\\) (mean not rounded), almost symmetric.",
     "Book exercise"
    ],
    [
     "The ages of 50 students: 16- (7), 18- (10), 20- (18), 22- (12), 24-26 (3). Find the range, the interquartile range, the mean deviation, the standard deviation, the coefficient of variation and the coefficient of skewness.",
     "Range = 26 − 16 = 10. Cumulative frequencies: 7, 17, 35, 47, 50. \\(Q_1\\): position 12.5, \\(18+\\frac{12.5-7}{10}\\times2=19.1\\). \\(Q_3\\): position 37.5, \\(22+\\frac{37.5-35}{12}\\times2=22.42\\). IQR = 3.32. Midpoints 17, 19, 21, 23, 25: \\(\\sum xf=1038\\), mean = 20.76. Mean deviation ‡ \\(=\\frac{\\sum f|x-\\bar{x}|}{\\sum f}=\\frac{87.84}{50}=1.76\\). \\(\\sum x^2f=21794\\), \\(s^2=\\frac{21794-\\frac{1038^2}{50}}{49}=\\frac{245.12}{49}=5.00\\), \\(s=2.24\\). \\(C.V=\\frac{2.24}{20.76}\\times100=10.8\\%\\). Median: position 25, \\(20+\\frac{25-17}{18}\\times2=20.89\\). \\(SK=\\frac{3(20.76-20.89)}{2.24}=-0.17\\): slightly skewed to the left. The exercise does not say sample or population: dividing by N = 50 gives \\(\\sigma=2.21\\), C.V = 10.7% and SK = −0.17.",
     "Book exercise"
    ],
    [
     "For the frequency table 15- (1), 25- (2), 35- (5), 45- (10), 65- (15), 75- (4), 85-95 (3) find the range, the interquartile range, the standard deviation, the coefficient of variation and the coefficient of skewness.",
     "Look at the limits first: there is no class 55-, so as printed the class 45- goes up to 65; its width is 20 and its midpoint is 55. ‡ Range = 95 − 15 = 80. \\(\\sum f=40\\), cumulative frequencies: 1, 3, 8, 18, 33, 37, 40. \\(Q_1\\): position 10, \\(45+\\frac{10-8}{10}\\times20=49\\). \\(Q_3\\): position 30, \\(65+\\frac{30-18}{15}\\times10=73\\). IQR = 24. Midpoints 20, 30, 40, 55, 70, 80, 90: \\(\\sum xf=2470\\), mean = 61.75. \\(\\sum x^2f=163850\\), \\(s^2=\\frac{163850-\\frac{2470^2}{40}}{39}=\\frac{11327.5}{39}=290.45\\), \\(s=17.04\\). \\(C.V=\\frac{17.04}{61.75}\\times100=27.6\\%\\). Median: position 20, \\(65+\\frac{20-18}{15}\\times10=66.33\\). \\(SK=\\frac{3(61.75-66.33)}{17.04}=-0.81\\): skewed to the left. For a population divide by 40: \\(\\sigma=16.83\\), C.V = 27.3%, SK = −0.82.",
     "Book exercise"
    ],
    [
     "Find the mean, median and mode: (a) the population 5, −7, 2, 0, −9, 16, 10, 7; (b) the sample 14, 18, −10, 8, 8, −16; (c) 952, 1129, 231, 668, 49, 149; (d) 11, 8, 12, 15, 11, 21, 16, 11, 6, 10, 11; (e) 8, 2, 4, 3, 10, 8, 4, 9, 8, 11, 10, 12. (f) Find the median of 312, 257, 421, 289, 526, 374, 497.",
     "(a) \\(\\mu=\\frac{24}{8}=3\\); ranked −9, −7, 0, 2, 5, 7, 10, 16, median \\(\\frac{2+5}{2}=3.5\\); no mode. (b) \\(\\bar{x}=\\frac{22}{6}=3.67\\); ranked −16, −10, 8, 8, 14, 18, median 8; mode 8. (The book prints \"- 1 08\"; it is read here as −10, 8. ‡) (c) \\(\\frac{3178}{6}=529.67\\); median \\(\\frac{231+668}{2}=449.5\\); no mode, because each value occurs once. (d) \\(\\frac{132}{11}=12\\); the 6th ranked value is 11; mode 11 (four times). (e) \\(\\frac{89}{12}=7.42\\); ranked 2, 3, 4, 4, 8, 8, 8, 9, 10, 10, 11, 12, median \\(\\frac{8+8}{2}=8\\); mode 8. (f) Ranked 257, 289, 312, 374, 421, 497, 526: the 4th value, 374.",
     "Book exercise"
    ],
    [
     "(a) Find the mean of the table 12- (18), 15- (24), 18- (35), 21- (48), 24- (65), 27-30 (10). (b) The mean income of five families is 699,520. What is their total income?",
     "(a) Midpoints 13.5, 16.5, 19.5, 22.5, 25.5, 28.5. \\(\\sum xf=243+396+682.5+1080+1657.5+285=4344\\) and \\(\\sum f=200\\), so \\(\\bar{x}=\\frac{4344}{200}=21.72\\). (b) \\(\\sum x=n\\bar{x}=5\\times699520=3497600\\).",
     "Book exercise"
    ],
    [
     "For 1, 2, 4, 7, 9, 12 find the range, the variance and the standard deviation (board example of the section, left without numbers there).",
     "Range = 12 − 1 = 11. Mean \\(\\frac{35}{6}=5.83\\). \\(\\sum(x-\\bar{x})^2=90.83\\), so \\(s^2=\\frac{90.83}{6-1}=18.17\\) and \\(s=\\sqrt{18.17}=4.26\\).",
     "Lecture: section board"
    ]
   ],
   "quiz": [
    {
     "q": "The value of the middle term in a ranked data set is called the",
     "o": [
      [
       "mean",
       "The mean is the sum divided by the number of values; it needs no ranking and may equal none of the values."
      ],
      [
       "median",
       "Correct. Ranked means arranged in order, and the middle term of the ordered data is the median."
      ],
      [
       "mode",
       "The mode is the most frequent value; it can be anywhere in the ranked list."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Which of the following summary measures is influenced by extreme values?",
     "o": [
      [
       "mean",
       "Correct. Every value enters the sum, so one very large or very small value pulls the mean."
      ],
      [
       "median",
       "It depends only on the middle of the ordered data, so an extreme value at the end does not move it."
      ],
      [
       "mode",
       "It depends on how often a value appears, and an extreme value normally appears once."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Which of the following is given by the difference between the largest and the smallest values of a data set?",
     "o": [
      [
       "variance",
       "The variance uses the squared deviations of all the values from the mean."
      ],
      [
       "range",
       "Correct. Range = largest value − smallest value."
      ],
      [
       "mean",
       "The mean measures the center, while a difference between the two ends measures spread."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The mean of the following data 4, 2, 6, 3, 5 is",
     "o": [
      [
       "5",
       "5 is the number of values (and the last value), not the sum divided by the number."
      ],
      [
       "6",
       "6 is the third value as written and also the largest one; nothing was averaged."
      ],
      [
       "4",
       "Correct. The sum is 20 and there are 5 values: \\(\\frac{20}{5}=4\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "The median of the following data 7, 15, 23, 25 is",
     "o": [
      [
       "15",
       "This is only the 2nd value; with four values the median lies between the 2nd and the 3rd."
      ],
      [
       "23",
       "This is only the 3rd value; it must be averaged with the 2nd one."
      ],
      [
       "19",
       "Correct. Position \\(\\frac{4+1}{2}=2.5\\), so the median is \\(\\frac{15+23}{2}=19\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "For the frequency table<pre>Class      10-  20-  30-40\nFrequency   2    5    3</pre>the mean is",
     "o": [
      [
       "26",
       "Correct. Use the midpoints 15, 25, 35 and divide by the sum of the frequencies: \\(\\frac{30+125+105}{10}=\\frac{260}{10}=26\\)."
      ],
      [
       "19",
       "Too small: even if every value were at the lower limit of its class, the mean would be 21."
      ],
      [
       "24",
       "The working gives 260 ÷ 10; 24 does not come from the midpoints 15, 25 and 35."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "For the frequency table<pre>Class      10-  20-  30-40\nFrequency   2    5    3</pre>the mode is",
     "o": [
      [
       "5",
       "5 is the largest frequency; the mode is a value of x inside that class, not the count."
      ],
      [
       "20",
       "20 is the lower limit of the modal class; the second part of the formula was not added."
      ],
      [
       "26",
       "Correct. The class 20- has the largest frequency; by the book's formula: \\(20+\\frac{3}{2+3}\\times10=26\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "For the frequency table<pre>Class      10-  20-  30-40\nFrequency   2    5    3</pre>the range is",
     "o": [
      [
       "10",
       "10 is the width of one class (and the lower limit of the first), not of the whole table."
      ],
      [
       "3",
       "3 is the difference 5 − 2 between frequencies, or the number of classes; the range uses the class limits."
      ],
      [
       "30",
       "Correct. Upper limit of the last class minus lower limit of the first class: 40 − 10 = 30."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "The mode for the values (77, 82, 74, 81, 79, 84, 74, 78) is",
     "o": [
      [
       "43",
       "43 is not one of the values; a mode is always a value of the data."
      ],
      [
       "74",
       "Correct. 74 appears twice and every other value appears once."
      ],
      [
       "81",
       "81 appears only once, so it is not the most frequent value."
      ],
      [
       "79",
       "79 is one of the two middle values after ordering, and it appears only once."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "The mean for the follow values (50, 20, 80) is",
     "o": [
      [
       "33.33",
       "This comes from a sum of 100, so the value 50 was left out of the sum 150."
      ],
      [
       "20",
       "20 is the smallest value; it stands in the middle of the list only because the list is not ordered."
      ],
      [
       "50",
       "Correct. \\(\\frac{50+20+80}{3}=\\frac{150}{3}=50\\). It is also the median here."
      ],
      [
       "zero",
       "Zero is the sum of the deviations from the mean, not the mean of positive values."
      ]
     ],
     "a": 2,
     "src": "Revision 1"
    },
    {
     "q": "The median of {9, 4, 6, 7, 5, 2} is",
     "o": [
      [
       "3.5",
       "This is the position \\(\\frac{6+1}{2}=3.5\\), not the value at this position."
      ],
      [
       "5.5",
       "Correct. Ordered: 2, 4, 5, 6, 7, 9. The 3rd and 4th values are 5 and 6, and their average is 5.5."
      ],
      [
       "2",
       "2 is the smallest value (and the last one written), so it cannot be the middle."
      ],
      [
       "9",
       "9 is the largest value; it is only the first one written."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "The range for the following data (201, 170, 220, 110, 213, 192, 137, 112, 131) is",
     "o": [
      [
       "120",
       "A subtraction slip: 220 − 110 is 110, not 120."
      ],
      [
       "110",
       "Correct. The largest value is 220 and the smallest is 110: 220 − 110 = 110."
      ],
      [
       "220",
       "This is the largest value; the smallest one was not subtracted."
      ],
      [
       "213",
       "213 is just one of the values, the second largest."
      ]
     ],
     "a": 1,
     "src": "Revision 1"
    },
    {
     "q": "The value of the variance and standard deviation are always positive.",
     "o": [
      [
       "True",
       "They are usually positive and never negative, but they are zero when all the values are equal, so \"always\" fails."
      ],
      [
       "False",
       "Correct. If a data set has no variation, the variance and the standard deviation are both zero."
      ]
     ],
     "a": 1,
     "src": "Revision 2023"
    },
    {
     "q": "The mean and median for the following data 10, 7, 2, 11, 13, 8, 6 are 8.14 and 8 respectively.",
     "o": [
      [
       "True",
       "Correct. \\(\\frac{57}{7}=8.14\\). Ordered: 2, 6, 7, 8, 10, 11, 13, and the 4th value is 8."
      ],
      [
       "False",
       "Both numbers are right. The unordered list has 11 in the 4th place, which is the usual way to go wrong here."
      ]
     ],
     "a": 0,
     "src": "Revision 2023"
    },
    {
     "q": "The mean and mode for the following data 7, 3, 6, 5, 5, 10 are 6 and 5 respectively.",
     "o": [
      [
       "True",
       "Correct. \\(\\frac{36}{6}=6\\), and 5 is the only value that appears twice."
      ],
      [
       "False",
       "The sum is 36 for 6 values, so the mean is 6, and the mode is 5; both parts hold."
      ]
     ],
     "a": 0,
     "src": "Revision 2023"
    },
    {
     "q": "The standard deviation of the sample 14, 9, 20, 11, 16 is",
     "o": [
      [
       "18.5",
       "This is the variance \\(\\frac{74}{4}=18.5\\); the square root is missing."
      ],
      [
       "3.85",
       "This is \\(\\sqrt{\\frac{74}{5}}\\): divided by n, which is for a population."
      ],
      [
       "8.60",
       "This is \\(\\sqrt{74}\\): the sum of squares was not divided by n − 1."
      ],
      [
       "4.30",
       "Correct. It is a sample, so divide by 5 − 1 = 4: \\(\\bar{x}=14\\), \\(\\sum(x-\\bar{x})^2=74\\), \\(s=\\sqrt{\\frac{74}{4}}=4.30\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Two groups have the same mean mark, 14. Group A has s = 1.2 and group B has s = 4.5. What does this say?",
     "o": [
      [
       "The marks of group A are closer to the mean than the marks of group B",
       "Correct. A lower standard deviation means the values are clustered more closely around the mean."
      ],
      [
       "The students of group B are better than the students of group A",
       "The means are equal; the standard deviation measures spread and not level."
      ],
      [
       "Group A has fewer students than group B",
       "The standard deviation says nothing about how many values there are."
      ],
      [
       "The marks of group A are more spread than the marks of group B",
       "It is the reverse: the larger s belongs to the more spread group, B."
      ]
     ],
     "a": 0
    },
    {
     "q": "For the frequency table<pre>Class      0-  10-  20-  30-40\nFrequency   4    6    8    2</pre>the mean is",
     "o": [
      [
       "14",
       "The lower limits 0, 10, 20, 30 were used in place of the midpoints: 280 ÷ 20."
      ],
      [
       "19",
       "Correct. Use the midpoints 5, 15, 25, 35 and divide by the sum of the frequencies: \\(\\frac{20+90+200+70}{20}=\\frac{380}{20}=19\\)."
      ],
      [
       "95",
       "380 was divided by the 4 classes; the divisor is the sum of the frequencies, 20."
      ],
      [
       "24",
       "The upper limits 10, 20, 30, 40 were used in place of the midpoints: 480 ÷ 20."
      ]
     ],
     "a": 1
    },
    {
     "q": "A sample has mean 60, median 56 and standard deviation 8. Pearson's second coefficient of skewness is",
     "o": [
      [
       "0.5",
       "This is \\(\\frac{60-56}{8}\\): the 3 in the second coefficient was forgotten."
      ],
      [
       "12",
       "This is only the top, 3(60 − 56); it must be divided by 8."
      ],
      [
       "1.5",
       "Correct. \\(\\frac{3(60-56)}{8}=\\frac{12}{8}=1.5\\), positive, so skewed to the right."
      ],
      [
       "\\(-1.5\\)",
       "The order was reversed: it is mean minus median, and here the mean is the larger one."
      ]
     ],
     "a": 2
    },
    {
     "q": "The interquartile range of 12, 15, 9, 30, 18, 21, 24 is",
     "o": [
      [
       "21",
       "This is the range 30 − 9, which uses the two ends and not the quartiles."
      ],
      [
       "18",
       "This is the median (the 4th value after ordering), which is the second quartile."
      ],
      [
       "24",
       "This is \\(Q_3\\) alone; \\(Q_1=12\\) must be subtracted from it."
      ],
      [
       "12",
       "Correct. Ordered: 9, 12, 15, 18, 21, 24, 30. \\(Q_1\\) is the 2nd value 12, \\(Q_3\\) the 6th value 24: 24 − 12 = 12."
      ]
     ],
     "a": 3
    },
    {
     "q": "The mean for the following sample 18, 25, 42, 44, 47, 49, 22 and 49 is equal to 37.",
     "o": [
      [
       "True",
       "Correct. The sum is 296 and there are 8 values: \\(\\bar{x}=\\frac{296}{8}=37\\). (L6, The mean)"
      ],
      [
       "False",
       "Add all eight values (49 is counted twice): 296. Then \\(296\\div 8=37\\), exactly the stated value."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "For the sample 18, 25, 42, 44, 47, 49, 22 and 49, the median is equal to 42.",
     "o": [
      [
       "True",
       "42 is only the 4th ordered value. With an even number of values you take the average of the 4th and the 5th: 43."
      ],
      [
       "False",
       "Correct. Order the data: 18, 22, 25, 42, 44, 47, 49, 49. With \\(n=8\\) the position is \\(\\frac{8+1}{2}=4.5\\), so the median is \\(\\frac{42+44}{2}=43\\). (L6, The median)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "For the sample 18, 25, 42, 44, 47, 49, 22 and 49, the mode is equal to 49.",
     "o": [
      [
       "True",
       "Correct. 49 appears twice and every other value appears once, so 49 is the most frequent value. (L6, The mode)"
      ],
      [
       "False",
       "The mode exists here: 49 is repeated (two times), while each other value comes only once."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "For the sample 18, 25, 42, 44, 47, 49, 22 and 49, the standard deviation is equal to 170.3",
     "o": [
      [
       "True",
       "170.3 is the variance. The square root was not taken: the standard deviation is about 13.05."
      ],
      [
       "False",
       "Correct. \\(\\sum(x-\\bar{x})^2=1192\\), so the <b>variance</b> is \\(s^2=\\frac{1192}{7}=170.29\\). The standard deviation is its root: \\(s=\\sqrt{170.29}=13.05\\). (L6, Variance and standard deviation)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Suppose the midterm scores of a sample of four students are 82, 95, 67, and 92, then the mean equals",
     "o": [
      [
       "84",
       "Correct. \\(\\bar{x}=\\frac{82+95+67+92}{4}=\\frac{336}{4}=84\\). This is the lecture example. (L6, Variance and standard deviation)"
      ],
      [
       "112",
       "112 is 336 divided by 3. There are four scores, so divide by 4."
      ],
      [
       "211",
       "211 is larger than every score; a mean always lies between the smallest and the largest value."
      ],
      [
       "none of these",
       "The right value 84 is in the list, so \"none of these\" cannot be chosen."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Suppose the midterm scores of a sample of four students are 82, 95, 67, and 92. The median is equal to",
     "o": [
      [
       "82",
       "82 is only the 2nd ordered value; with an even count you average the two middle values."
      ],
      [
       "87",
       "Correct. Order them: 67, 82, 92, 95. With four values the median is the average of the 2nd and 3rd: \\(\\frac{82+92}{2}=87\\). (L6, The median)"
      ],
      [
       "92",
       "92 is only the 3rd ordered value; it must be averaged with 82."
      ],
      [
       "none of these",
       "87 is listed as a choice, so \"none of these\" is not right."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Suppose the midterm scores of a sample of four students are 82, 95, 67, and 92. The standard deviation is equal to",
     "o": [
      [
       "159.33",
       "159.33 is the variance; the standard deviation is its square root."
      ],
      [
       "12.6",
       "Correct. \\(\\sum(x-\\bar{x})^2=4+121+289+64=478\\). For a sample \\(s^2=\\frac{478}{3}=159.33\\), so \\(s=\\sqrt{159.33}=12.62\\approx 12.6\\). (L6, Variance and standard deviation)"
      ],
      [
       "119.5",
       "119.5 is 478 divided by 4, the population variance; the data are a sample, and the root is missing too."
      ],
      [
       "none of these",
       "12.6 is the right value rounded to one decimal, so it is in the list."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Suppose the midterm scores of a sample of four students are 82, 95, 67, and 92. The second Pearson's coefficient of skewness is equal to",
     "o": [
      [
       "\\(-0.238\\)",
       "\\(-0.238\\) is \\(\\frac{84-87}{12.62}\\): the factor 3 of the formula was forgotten."
      ],
      [
       "0.177",
       "The mean is less than the median, so the coefficient must be negative; a positive value is impossible."
      ],
      [
       "\\(-9\\)",
       "\\(-9\\) is only the numerator \\(3(84-87)\\); it was not divided by the standard deviation."
      ],
      [
       "none of these",
       "Correct. \\(SK=\\frac{3(\\text{mean}-\\text{median})}{s}=\\frac{3(84-87)}{12.62}=\\frac{-9}{12.62}=-0.713\\), which is not in the list. (L6, Measures of skewness)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "A positive skewness indicates",
     "o": [
      [
       "The tail on both sides of the distribution is longer or fatter.",
       "Equal tails on the two sides mean a symmetric curve, whose skewness is zero."
      ],
      [
       "The tail on the left side of the distribution is longer or fatter.",
       "A longer left tail is negative skewness, where the mean is less than the median."
      ],
      [
       "The tail on the right side of the distribution is longer or fatter.",
       "Correct. Positive skewness is right-skewness: mean &gt; median, and the long tail is on the right. (L6, Measures of skewness)"
      ],
      [
       "none of these",
       "The right-tail statement is listed, so \"none of these\" is not right."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The mode for the following data 12, 20, 21, 23, 25 is 25.",
     "o": [
      [
       "True",
       "25 is only the largest value. The mode is the most frequent value, and here nothing is repeated."
      ],
      [
       "False",
       "Correct. Every value appears once, so there is no mode. (L6, The mode)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The mean of the following data 21, 18, 9, 12 is 15.",
     "o": [
      [
       "True",
       "Correct. Add the values and divide by their number: \\(\\bar{x}=\\frac{21+18+9+12}{4}=\\frac{60}{4}=15\\). (L6, The mean)"
      ],
      [
       "False",
       "The four values add to 60, and 60 divided by 4 is exactly 15, as stated."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "The median of the following data 2, 2, 4, 7, 5, 4, 2 is 2.",
     "o": [
      [
       "True",
       "2 is the mode (it appears three times), not the median. The middle ordered value is 4."
      ],
      [
       "False",
       "Correct. Order them: 2, 2, 2, 4, 4, 5, 7. The position is \\(\\frac{7+1}{2}=4\\), so the median is the 4th value, 4. (L6, The median)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "Measures of dispersion are the measures that describe the dispersion variability.",
     "o": [
      [
       "True",
       "Correct. Measures of dispersion give the spread of a distribution: range, variance and standard deviation. (L6, Measures of dispersion)"
      ],
      [
       "False",
       "Dispersion, spread and variability name the same idea, so the sentence agrees with the lecture definition."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer, Midterm 2022/23 Model A"
    },
    {
     "q": "The mean for the following data 2, 4, 6, 10, 15 is 7.4",
     "o": [
      [
       "True",
       "Correct. The sum of the five values is 37, so \\(\\bar{x}=\\frac{37}{5}=7.4\\). (L6, The mean)"
      ],
      [
       "False",
       "Adding the five values gives 37, and \\(37\\div 5\\) is exactly 7.4, as stated."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The median for the following data 7, 10, 12, 20, 9, 17, 29 is 20",
     "o": [
      [
       "True",
       "20 is the middle value of the data <b>before</b> ordering. The data must be arranged first."
      ],
      [
       "False",
       "Correct. Order them: 7, 9, 10, 12, 17, 20, 29. The 4th value is 12. (L6, The median)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Mode of a data set is the most frequently value.",
     "o": [
      [
       "True",
       "Correct. The mode is the value of the observation that appears most frequently. (L6, The mode)"
      ],
      [
       "False",
       "The value that is repeated most is the definition of the mode; the mean and the median are found in other ways."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of cars sold by each of the 10 salespeople in an automobile dealership during a particular month, arranged in ascending order is: 2, 4, 7, 10, 10, 10, 12, 12, 14, 15<br>The mean of the number of cars is 9.6.",
     "o": [
      [
       "True",
       "Correct. The sum is 96 and there are 10 values: \\(\\frac{96}{10}=9.6\\). (L6, The mean)"
      ],
      [
       "False",
       "Adding the ten values gives 96, and dividing by 10 gives exactly 9.6, as stated."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of cars sold by each of the 10 salespeople in an automobile dealership during a particular month, arranged in ascending order is: 2, 4, 7, 10, 10, 10, 12, 12, 14, 15<br>The median of the number of cars is 10.",
     "o": [
      [
       "True",
       "Correct. With \\(n=10\\) the position is 5.5: the average of the 5th and 6th values, \\(\\frac{10+10}{2}=10\\). (L6, The median)"
      ],
      [
       "False",
       "The data are already ordered, and the two middle values (5th and 6th) are both 10."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The number of cars sold by each of the 10 salespeople in an automobile dealership during a particular month, arranged in ascending order is: 2, 4, 7, 10, 10, 10, 12, 12, 14, 15<br>The mode of the number of cars is 10 and 12.",
     "o": [
      [
       "True",
       "Two modes need the same highest frequency. Here 10 has frequency 3 and 12 has frequency 2."
      ],
      [
       "False",
       "Correct. 10 appears three times and 12 only twice, so the mode is 10 alone. (L6, The mode)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The mean and median of the messages received on 7 consecutive days 12, 11, 3, 1, 4, 9, 9 are 7 and 9 respectively.",
     "o": [
      [
       "True",
       "Correct. \\(\\bar{x}=\\frac{49}{7}=7\\). Ordered: 1, 3, 4, 9, 9, 11, 12, so the 4th value, the median, is 9. (L6, The mean and The median)"
      ],
      [
       "False",
       "Both numbers are right: the sum is 49 over 7 days, and the middle ordered value is the 4th one, 9."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "The standard deviation for the following sample 6, 8, 1, 5, 10 is 3.00.",
     "o": [
      [
       "True",
       "Dividing by \\(n=5\\) gives 3.03, still not 3.00; for a sample divide by \\(n-1=4\\), which gives 3.39."
      ],
      [
       "False",
       "Correct. \\(\\bar{x}=6\\), \\(\\sum(x-\\bar{x})^2=0+4+25+1+16=46\\), \\(s=\\sqrt{\\frac{46}{4}}=\\sqrt{11.5}=3.39\\). (L6, Variance and standard deviation)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model A"
    },
    {
     "q": "Measure of central tendency is a single value that represents a set of data.",
     "o": [
      [
       "True",
       "Correct. A measure of central tendency gives the center of the distribution as one value: mean, median or mode. (L6, Measures of central tendency)"
      ],
      [
       "False",
       "It is one number that stands for the whole data set, for example the mean 84 for four scores."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "The mean and median of the messages received on 7 consecutive days 11, 9, 13, 10, 14, 19, 19 are 13.5 and 13 respectively.",
     "o": [
      [
       "True",
       "Correct. Ordered: 9, 10, 11, 13, 14, 19, 19, so the median is 13. The mean is \\(\\frac{95}{7}=13.571\\), which the paper cuts to 13.5. (L6, The mean and The median.) There is no official key: these papers often cut digits instead of rounding, so we mark it True; with exact rounding the mean is 13.57, or 13.6."
      ],
      [
       "False",
       "The method and the median are right, and 13.5 is 13.571 with the extra digits cut. Write 13.57 if you calculate it yourself."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "The standard deviation for the following sample 9, 6, 3, 7, 5 is 3.22.",
     "o": [
      [
       "True",
       "Neither formula gives 3.22: dividing by \\(n-1=4\\) gives 2.24, and dividing by \\(n=5\\) gives 2."
      ],
      [
       "False",
       "Correct. \\(\\bar{x}=6\\), \\(\\sum(x-\\bar{x})^2=9+0+9+1+1=20\\), \\(s=\\sqrt{\\frac{20}{4}}=\\sqrt{5}=2.24\\). (L6, Variance and standard deviation)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model B"
    },
    {
     "q": "The difference between the largest and the smallest values in a data set is called quartile.",
     "o": [
      [
       "True",
       "Quartiles are three values that divide the ordered data into four equal parts; they are not a difference."
      ],
      [
       "False",
       "Correct. That difference is the <b>range</b>. (L6, The range)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model A"
    },
    {
     "q": "To calculate the mean, you first need to arrange your data in numerical order.",
     "o": [
      [
       "True",
       "The sum is the same in any order, so arranging the data does not change the mean."
      ],
      [
       "False",
       "Correct. The mean only needs the sum and the count. Ordering is needed for the <b>median</b>. (L6, The mean and The median)"
      ]
     ],
     "a": 1,
     "src": "Midterm 2021/22 Model B"
    },
    {
     "q": "Standard deviation is the square root of the variance.",
     "o": [
      [
       "True",
       "Correct. \\(s=\\sqrt{s^2}\\) for a sample, and \\(\\sigma=\\sqrt{\\sigma^2}\\) for a population. (L6, Variance and standard deviation)"
      ],
      [
       "False",
       "The variance is in squared units; taking its square root gives the standard deviation in the units of the data."
      ]
     ],
     "a": 0,
     "src": "Midterm 2021/22 Model B"
    }
   ]
  },
  {
   "n": 7,
   "title": "Continuous Variables and the Normal Distribution",
   "notes": [
    {
     "h": "Continuous random variable",
     "pts": [
      "<b>Continuous random variable:</b> it can assume <b>any value over an interval</b>. The number of values in any interval is infinite, so the possible number of values that a continuous random variable can assume is also <b>infinite</b>.",
      "<b>Discrete random variable</b> (Lectures 4 and 5): its values are <b>countable</b>, for example the number of heads in 3 tosses: 0, 1, 2 or 3.",
      "The easy test: do you <b>count</b> it or <b>measure</b> it? Number of students, defects, calls: discrete. Time, height, weight, income, battery life: continuous.",
      "<b>One single value has probability 0.</b> There are infinitely many values, so \\(P(X=a)=0\\) and we can find the probability of a <b>range of values</b> only (course book 6.5).",
      "Result: with a continuous variable \\(P(X\\lt a)=P(X\\le a)\\). The equal sign changes nothing. (With binomial and Poisson it does change the answer.)"
     ],
     "table": [
      [
       "Discrete",
       "Continuous"
      ],
      [
       "Values are countable",
       "Any value over an interval"
      ],
      [
       "Number of cars, number of heads",
       "Time, height, income, weight"
      ],
      [
       "P(X = a) can be more than 0",
       "P(X = a) = 0"
      ],
      [
       "Add probabilities",
       "Find the area under a curve"
      ],
      [
       "Binomial, Poisson",
       "Normal (and uniform, exponential in the book)"
      ]
     ]
    },
    {
     "h": "The normal distribution: shape",
     "pts": [
      "The <b>normal distribution</b> is the most important of all continuous probability distributions.",
      "It is <b>bell shaped</b>.",
      "It is <b>symmetrical around the mean</b> \\(\\mu\\): the two halves are identical.",
      "It ranges from <b>minus infinity to plus infinity</b>: the two <b>tails</b> get closer to the axis but, in theory, never end.",
      "<b>Mean, median and mode are equal</b>, all at the centre under the top of the curve (figure on the slide).",
      "The <b>total area under the curve is 1</b>, so each half has area <b>0.5</b> (board notes). This 0.5 is used in almost every problem."
     ],
     "fig": [
      "st-normal-facts"
     ],
     "figAt": {
      "st-normal-facts": 5
     },
     "figH": {
      "st-normal-facts": "The bell and its five facts"
     }
    },
    {
     "h": "Mean and standard deviation: the two parameters",
     "pts": [
      "The mean \\(\\mu\\) and the standard deviation \\(\\sigma\\) are the <b>parameters</b> of the normal distribution. Given these two values, we can find the area under the normal curve for any interval.",
      "There is not just one normal curve but a <b>family</b> of normal curves. Each set of values of \\(\\mu\\) and \\(\\sigma\\) gives a different normal distribution.",
      "<b>First figure of the slide:</b> same mean \\(\\mu=50\\) with \\(\\sigma=5,\\ 10,\\ 16\\). The centre stays, and a <b>larger</b> \\(\\sigma\\) makes the curve <b>lower and wider</b>.",
      "<b>Second figure:</b> same \\(\\sigma=5\\) with \\(\\mu=20,\\ 30,\\ 40\\). The shape stays the same and the curve <b>moves</b> to the right as \\(\\mu\\) grows."
     ],
     "table": [
      [
       "Change",
       "Effect on the curve"
      ],
      [
       "μ larger, σ the same",
       "Moves right, same shape"
      ],
      [
       "σ larger, μ the same",
       "Lower and wider, same centre"
      ],
      [
       "σ smaller, μ the same",
       "Higher and narrower, same centre"
      ]
     ],
     "fig": [
      "st-mu-sigma"
     ],
     "figAt": {
      "st-mu-sigma": 3
     },
     "figH": {
      "st-mu-sigma": "Change σ, then change μ"
     }
    },
    {
     "h": "The density function",
     "pts": [
      "The density of the normal random variable \\(X\\) with mean \\(\\mu\\) and variance \\(\\sigma^2\\) is \\[n(x;\\mu,\\sigma)=\\frac{1}{\\sqrt{2\\pi}\\,\\sigma}\\,e^{-\\frac{1}{2\\sigma^2}(x-\\mu)^2}\\] for \\(-\\infty\\lt x\\lt\\infty\\), where \\(\\pi=3.14159\\ldots\\) and \\(e=2.71828\\ldots\\)",
      "The mean and variance of \\(n(x;\\mu,\\sigma)\\) are \\(\\mu\\) and \\(\\sigma^2\\). Hence the standard deviation is \\(\\sigma\\).",
      "<b>Probability is an area.</b> \\(P(a\\lt X\\lt b)\\) is the area under the curve between \\(a\\) and \\(b\\). We do not integrate this function by hand: we change to \\(z\\) and use a table."
     ]
    },
    {
     "h": "Standard normal distribution and the z value",
     "pts": [
      "A normal distribution whose <b>mean is zero</b> and <b>standard deviation is one</b> is called the <b>standard normal distribution</b>. Its variance is also 1, and its mean, median and mode are all 0.",
      "Any normal distribution can be <b>converted</b> to the standard normal with simple algebra: \\[Z=\\frac{X-\\mu}{\\sigma}\\]",
      "The units on the horizontal axis are called \\(z\\) values (or z scores). They are <b>positive to the right</b> of the mean and <b>negative to the left</b>.",
      "<b>Meaning:</b> the \\(z\\) value of a point gives the <b>distance between the mean and that point in terms of the standard deviation</b>. \\(z=2\\): two standard deviations to the right of the mean. \\(z=-2\\): two standard deviations to the left.",
      "<b>Example:</b> \\(\\mu=50,\\ \\sigma=10\\). For \\(x=60\\): \\(z=\\frac{60-50}{10}=1\\). For \\(x=45\\): \\(z=\\frac{45-50}{10}=-0.5\\). For \\(x=50\\): \\(z=0\\).",
      "<b>Traps:</b> subtract in the order \\(x-\\mu\\), so a value below the mean gives a negative \\(z\\). Divide by the <b>standard deviation</b>: if the problem gives the variance, take its square root first."
     ],
     "fig": [
      "st-z-ruler"
     ],
     "figAt": {
      "st-z-ruler": 4
     },
     "figH": {
      "st-z-ruler": "One point, two rulers: x and z"
     }
    },
    {
     "h": "Reading the course's z table, step by step",
     "pts": [
      "The course table gives one thing only: the <b>area from 0 to z</b>, that is \\(P(0\\lt Z\\lt z)\\). It starts at .0000 for \\(z=0\\) and gets close to .5000.",
      "<b>Step 1.</b> Write \\(z\\) with two decimals (1.5 is 1.50) and ignore a minus sign for now.",
      "<b>Step 2.</b> <b>First column = integer + first decimal.</b> For 2.23 go down to the row <b>2.2</b>.",
      "<b>Step 3.</b> <b>Top row = second decimal place.</b> For 2.23 go across to the column <b>.03</b>.",
      "<b>Step 4.</b> Read the cell where they meet: <b>.4871</b>. So \\(P(0\\lt Z\\lt 2.23)=0.4871\\).",
      "<b>Step 5. Negative z:</b> the table has no negative values. The curve is symmetrical, so the area from \\(-2.23\\) to 0 is the same as from 0 to 2.23: also 0.4871. <b>An area is never negative.</b>",
      "More readings to try: \\(1.50\\) gives .4332, \\(1.52\\) gives .4357, \\(0.67\\) gives .2486, \\(1.96\\) gives .4750, \\(0.05\\) gives .0199.",
      "<b>Do not mix 0.5 and 0.05:</b> 0.5 is row 0.5, column .00 (.1915), but 0.05 is row 0.0, column .05 (.0199).",
      "<b>Past the last row</b> (3.59 in the course table) the area is practically 0.5, so the tail is practically 0 ‡",
      "<b>In the exam</b> the few rows you need are printed in the paper, always as areas from 0 to z. Other books print the area from \\(-\\infty\\) to \\(z\\); there, \\(z=0\\) gives .5000 ‡",
      "<b>Printing mistakes:</b> the small table in the 2023 revision sheet has .0417 for 0.18 (right: .0714), .4869 for 2.31 (right: .4896) and, in two places, .4949 for 2.51 (right: .4940) ‡"
     ],
     "table": [
      [
       "z",
       ".00",
       ".01",
       ".02",
       ".03",
       ".04",
       ".05",
       ".06",
       ".07",
       ".08",
       ".09"
      ],
      [
       "0.5",
       ".1915",
       ".1950",
       ".1985",
       ".2019",
       ".2054",
       ".2088",
       ".2123",
       ".2157",
       ".2190",
       ".2224"
      ],
      [
       "1.0",
       ".3413",
       ".3438",
       ".3461",
       ".3485",
       ".3508",
       ".3531",
       ".3554",
       ".3577",
       ".3599",
       ".3621"
      ],
      [
       "1.5",
       ".4332",
       ".4345",
       ".4357",
       ".4370",
       ".4382",
       ".4394",
       ".4406",
       ".4418",
       ".4429",
       ".4441"
      ],
      [
       "1.6",
       ".4452",
       ".4463",
       ".4474",
       ".4484",
       ".4495",
       ".4505",
       ".4515",
       ".4525",
       ".4535",
       ".4545"
      ],
      [
       "1.9",
       ".4713",
       ".4719",
       ".4726",
       ".4732",
       ".4738",
       ".4744",
       ".4750",
       ".4756",
       ".4761",
       ".4767"
      ],
      [
       "2.0",
       ".4772",
       ".4778",
       ".4783",
       ".4788",
       ".4793",
       ".4798",
       ".4803",
       ".4808",
       ".4812",
       ".4817"
      ],
      [
       "2.1",
       ".4821",
       ".4826",
       ".4830",
       ".4834",
       ".4838",
       ".4842",
       ".4846",
       ".4850",
       ".4854",
       ".4857"
      ],
      [
       "2.2",
       ".4861",
       ".4864",
       ".4868",
       ".4871",
       ".4875",
       ".4878",
       ".4881",
       ".4884",
       ".4887",
       ".4890"
      ]
     ],
     "fig": [
      "st-z-table"
     ],
     "figAt": {
      "st-z-table": 7
     },
     "figH": {
      "st-z-table": "Row, column, cell: read the z table"
     }
    },
    {
     "h": "From the table to any probability: the six cases",
     "pts": [
      "Always <b>draw the bell, mark 0 and z, and shade</b> what the question wants. Then decide: add, or subtract.",
      "Let \\(A(z)\\) mean the table number for \\(z\\) without its sign. Every question is one of the six rows of the table here.",
      "<b>A tail</b> (the shaded part does not contain 0): \\(0.5-A\\). It is always less than 0.5.",
      "<b>More than half</b> (one side that contains 0): \\(0.5+A\\). It is always more than 0.5.",
      "<b>Between two values:</b> on <b>opposite</b> sides of 0, add the two areas; on the <b>same</b> side, subtract the smaller area from the larger.",
      "<b>Quick check:</b> the answer must be between 0 and 1, and it must fit the drawing (a small shaded part cannot give 0.95)."
     ],
     "table": [
      [
       "Wanted (a, b positive)",
       "Rule",
       "Example"
      ],
      [
       "P(Z > a)",
       "0.5 - A(a)",
       "P(Z > 1.6) = 0.5 - .4452 = .0548"
      ],
      [
       "P(Z &lt; -a)",
       "0.5 - A(a)",
       "P(Z &lt; -2.23) = 0.5 - .4871 = .0129"
      ],
      [
       "P(Z &lt; a)",
       "0.5 + A(a)",
       "P(Z &lt; 1.52) = 0.5 + .4357 = .9357"
      ],
      [
       "P(Z > -a)",
       "0.5 + A(a)",
       "P(Z > -2.26) = 0.5 + .4881 = .9881"
      ],
      [
       "P(-a &lt; Z &lt; b)",
       "A(a) + A(b)",
       "P(-0.5 &lt; Z &lt; 1) = .1915 + .3413 = .5328"
      ],
      [
       "P(a &lt; Z &lt; b)",
       "A(b) - A(a)",
       "P(1 &lt; Z &lt; 1.6) = .4452 - .3413 = .1039"
      ]
     ],
     "fig": [
      "st-six-cases"
     ],
     "figAt": {
      "st-six-cases": 5
     },
     "figH": {
      "st-six-cases": "The six cases: shade, read, add or subtract"
     }
    },
    {
     "h": "Slide and board examples with Z",
     "pts": [
      "<b>What is P(Z > 1.6)?</b> Right tail. Row 1.6, column .00: .4452. \\[P(Z\\gt1.6)=0.5-0.4452=0.0548\\]",
      "<b>What is P(Z &lt; -2.23)?</b> Left tail. Row 2.2, column .03: .4871. \\[P(Z\\lt-2.23)=0.5-0.4871=0.0129\\]",
      "The slide writes the middle step as P(0 &lt; Z &lt; -2.23). No number is above 0 and below -2.23 at once; it means \\(P(-2.23\\lt Z\\lt0)=P(0\\lt Z\\lt2.23)\\). The answer .0129 is right. ‡",
      "<b>What is P(Z &lt; 1.52)?</b> The left half and a piece of the right. Row 1.5, column .02: .4357. \\[P(Z\\lt1.52)=0.5+0.4357=0.9357\\]",
      "<b>Board:</b> \\(P(Z\\lt2.21)\\): \\[0.5+0.4864=0.9864\\]",
      "<b>Board:</b> \\(P(Z\\gt-2.26)\\), row 2.2, column .06: \\[0.5+0.4881=0.9881\\]",
      "<b>Board:</b> \\(P(1\\lt Z\\lt1.6)\\), both on the right side, so subtract: \\[0.4452-0.3413=0.1039\\]",
      "<b>Sheet 2, items 22 and 23:</b> \\[P(-0.62\\lt Z\\lt0.62)=2(0.2324)=0.4648\\] \\[P(1\\lt Z\\lt1.05)=0.3531-0.3413=0.0118\\]"
     ]
    },
    {
     "h": "From X to Z: the full solution of an exam problem",
     "pts": [
      "<b>The steps:</b> (1) write \\(\\mu\\), \\(\\sigma\\) and what is wanted as \\(P(\\ldots)\\); (2) draw the bell; (3) change every \\(x\\) to \\(z=\\frac{x-\\mu}{\\sigma}\\); (4) read the table; (5) add or subtract; (6) write the answer in words.",
      "<b>Words to signs:</b> \"less than, below, under\" is \\(\\lt\\); \"more than, exceeds, greater than\" is \\(\\gt\\); \"at least\" is \\(\\ge\\); \"at most\" is \\(\\le\\).",
      "<b>Computer example (slides):</b> the time required to build a computer is normally distributed with mean 50 minutes and standard deviation 10 minutes. Find the probability that a computer is assembled in between 45 and 60 minutes, \\(P(45\\lt X\\lt60)\\).",
      "Change both limits: \\[z_1=\\frac{45-50}{10}=-0.5\\] \\[z_2=\\frac{60-50}{10}=1\\]",
      "Opposite sides of 0, so add: \\[P(-0.5\\lt Z\\lt1)=0.1915+0.3413\\] \\[=0.5328\\] About 53% of the computers are built in 45 to 60 minutes.",
      "The board also asks \\(P(45\\lt X\\lt70)\\): \\(z_2=\\frac{70-50}{10}=2\\), so \\[0.1915+0.4772=0.6687\\]",
      "<b>Weekly income (Example 3):</b> the weekly income of shift foremen in the glass industry is normal with mean 1000 and standard deviation 100. Find the probability that the income is <b>less than 790</b>. \\[z=\\frac{790-1000}{100}=-2.10\\] \\[P(Z\\lt-2.10)=0.5-0.4821=0.0179\\]",
      "<b>Between 840 and 1200 (book exercise 2):</b> \\[z_1=\\frac{840-1000}{100}=-1.6\\] \\[z_2=\\frac{1200-1000}{100}=2\\] \\[0.4452+0.4772=0.9224\\]"
     ],
     "fig": [
      "st-x-to-z"
     ],
     "figAt": {
      "st-x-to-z": 0
     },
     "figH": {
      "st-x-to-z": "Six full problems, from x to the answer"
     }
    },
    {
     "h": "Revision sheet examples",
     "pts": [
      "<b>P(X > 44)</b> with \\(\\mu=32,\\ \\sigma=5\\): \\[z=\\frac{44-32}{5}=2.4\\] \\[P(Z\\gt2.4)=0.5-0.4918=0.0082\\] (The printed solution writes X > 45 in its first line; the numbers use 44 ‡)",
      "<b>P(X &lt; 35)</b> with \\(\\mu=25,\\ \\sigma=4\\): \\[z=\\frac{35-25}{4}=2.5\\] \\[P(Z\\lt2.5)=0.5+0.4938=0.9938\\]",
      "<b>P(X > 22)</b> with \\(\\mu=20,\\ \\sigma=3\\): \\(z=\\frac{2}{3}=0.67\\) (round to two decimals), so \\[P(Z\\gt0.67)=0.5-0.2486=0.2514\\]",
      "<b>Forest fires, two values on the same side:</b> the acres burned per year are normal with mean 4300 and standard deviation 750. Find \\(P(2500\\lt X\\lt4200)\\). \\[z_1=\\frac{2500-4300}{750}=-2.40\\] \\[z_2=\\frac{4200-4300}{750}=-0.13\\]",
      "Both are left of 0, so subtract the smaller area from the larger: \\[0.4918-0.0517=0.4401\\] <b>Trap:</b> adding here gives 0.5435, which is wrong: the piece from \\(-0.13\\) to 0 is not wanted at all."
     ]
    },
    {
     "h": "From a probability to a number of students",
     "pts": [
      "To turn a probability into \"how many\", multiply by the total: \\[\\text{number}=N\\times P\\] then round to a whole number.",
      "<b>Revision 1:</b> the heights of 300 students are normally distributed with mean 68.0 inches and standard deviation 3.0 inches. How many students have heights (A) greater than 72, (B) less than or equal to 64, (C) between 65 and 71 inches?",
      "<b>A.</b> \\(z=\\frac{72-68}{3}=1.33\\): \\[P=0.5-0.4082=0.0918\\] \\[300\\times0.0918=27.54\\approx28\\]",
      "<b>B.</b> \\(z=\\frac{64-68}{3}=-1.33\\): the same tail on the left, \\[P(Z\\le-1.33)=0.0918\\] so again about <b>28</b> students. (The printed solution writes \"greater than\" in the steps; the question and the number 0.0918 are for \"less than or equal to 64\" ‡)",
      "<b>C.</b> \\(z=-1\\) and \\(z=1\\): \\[P=0.3413+0.3413=0.6826\\] \\[300\\times0.6826=204.78\\approx205\\]",
      "<b>Useful to know:</b> within 1 standard deviation of the mean there is .6826 of the data, within 2 there is .9544 (from the table: 2 × .4772), within 3 there is .9974 (2 × .4987) ‡"
     ]
    },
    {
     "h": "Backwards: from an area to z and to x",
     "pts": [
      "The book notes that sometimes the <b>area is known</b> and we want the boundary \\(x\\) that marks it. Then the table is used <b>from the inside to the edge</b>.",
      "<b>Steps:</b> (1) find the area between 0 and the boundary; (2) look for it <b>inside</b> the table and read \\(z\\) from the row and the column; (3) give \\(z\\) a minus sign if the boundary is left of the mean; (4) turn it back: \\[x=\\mu+z\\sigma\\]",
      "<b>Example (ours):</b> \\(\\mu=100,\\ \\sigma=15\\). Which value has 2.5% of the data above it? Area from 0: \\(0.5-0.025=0.4750\\). Inside the table .4750 is at row 1.9, column .06, so \\(z=1.96\\). \\[x=100+1.96(15)=129.4\\]",
      "This is where the famous 1.96 of the 95% confidence interval comes from (Lecture 8): the middle 95% leaves 2.5% in each tail."
     ],
     "fig": [
      "st-area-to-x"
     ],
     "figAt": {
      "st-area-to-x": 2
     },
     "figH": {
      "st-area-to-x": "Backwards: from the area to x"
     }
    },
    {
     "h": "Book only: density functions with integration",
     "pts": [
      "The slides and the papers we have do not ask this part; it is in the course book (6.5 to 6.6).",
      "Every continuous variable \\(X\\) has a <b>probability density function (p.d.f.)</b> \\(f\\) with: (i) \\(f(x)\\ge0\\); (ii) \\(\\int_{-\\infty}^{\\infty}f(x)\\,dx=1\\); (iii) \\(P(a\\le X\\le b)=\\int_a^b f(x)\\,dx\\).",
      "<b>Example:</b> \\(f(x)=\\frac19x^2\\) for \\(0\\lt x\\lt3\\), and 0 elsewhere. It is a p.d.f.: \\(f(x)\\ge0\\) and \\[\\int_0^3\\tfrac19x^2\\,dx=\\Big[\\tfrac{x^3}{27}\\Big]_0^3=1\\]",
      "With the same function: \\[P(X\\le2)=\\tfrac{8}{27}\\] \\[P(X\\gt1)=\\tfrac{27-1}{27}=\\tfrac{26}{27}\\] \\[P(2\\le X\\le3)=\\tfrac{27-8}{27}=\\tfrac{19}{27}\\]",
      "<b>Unknown constant:</b> \\(f(x)=k\\sqrt x\\) for \\(0\\lt x\\lt1\\). The total area is 1: \\[\\int_0^1k\\sqrt x\\,dx=\\tfrac23k=1\\Rightarrow k=\\tfrac32\\] \\[P(X\\lt\\tfrac14)=\\Big[x^{3/2}\\Big]_0^{1/4}=\\tfrac18\\]",
      "<b>Mean and variance:</b> replace the sums by integrals. \\[E(X)=\\int_a^b x\\,f(x)\\,dx\\] \\[V(X)=E(X^2)-\\mu^2\\] (The book's first line forgets the \\(x\\) inside the integral; its example uses it ‡)",
      "<b>Example:</b> \\(f(x)=\\frac38x^2\\) on \\([0,2]\\): \\[E(X)=\\int_0^2\\tfrac38x^3\\,dx=\\Big[\\tfrac{3x^4}{32}\\Big]_0^2=\\tfrac32\\]",
      "<b>Properties:</b> \\(E(X+Y)=E(X)+E(Y)\\); \\(E(aX+b)=aE(X)+b\\); \\(\\mathrm{Var}(aX+b)=a^2\\,\\mathrm{Var}(X)\\); if \\(X\\) and \\(Y\\) are independent, \\(\\mathrm{Var}(X+Y)=\\mathrm{Var}(X)+\\mathrm{Var}(Y)\\)."
     ]
    },
    {
     "h": "Book only: uniform and exponential distributions",
     "pts": [
      "<b>Uniform</b> (also called rectangular): \\(f(x)=\\frac{1}{b-a}\\) for \\(a\\le x\\le b\\). The graph is a rectangle, so probability = base × height: \\[P(x_1\\le X\\le x_2)=(x_2-x_1)\\cdot\\frac{1}{b-a}\\]",
      "<b>Example:</b> the gasoline sold daily is uniform from 2000 to 5000 gallons, so the height is \\(\\frac{1}{3000}\\). \\[P(2500\\le X\\le3000)=\\tfrac{500}{3000}=0.1667\\] \\[P(X\\ge4000)=\\tfrac{1000}{3000}=0.3333\\] \\[P(X=2500)=0\\]",
      "<b>Exponential:</b> \\(f(x)=\\lambda e^{-\\lambda x}\\) for \\(x\\ge0\\); \\(\\lambda\\) is its parameter. Its mean and standard deviation are equal: \\[\\mu=\\sigma=\\frac1\\lambda\\]",
      "<b>Its three rules:</b> \\[P(X\\gt x)=e^{-\\lambda x}\\] \\[P(X\\lt x)=1-e^{-\\lambda x}\\] \\[P(x_1\\lt X\\lt x_2)=e^{-\\lambda x_1}-e^{-\\lambda x_2}\\]",
      "<b>Battery, \\(\\lambda=0.05\\) per hour:</b> \\(\\mu=\\sigma=\\frac{1}{0.05}=20\\) hours. \\[P(10\\lt X\\lt15)=e^{-0.5}-e^{-0.75}\\] \\[=0.6065-0.4724=0.1341\\] \\[P(X\\gt20)=e^{-1}=0.3679\\] (The book prints 0.0665 for 0.6065 ‡)",
      "<b>Checkout counter, 6 services per hour:</b> work in minutes, \\(\\lambda=\\frac{6}{60}=0.1\\) per minute. \\[P(X\\lt5)=1-e^{-0.5}=0.3935\\] \\[P(X\\gt10)=e^{-1}=0.3679\\] \\[P(5\\lt X\\lt8)=e^{-0.5}-e^{-0.8}=0.1572\\]",
      "<b>Book exercises 8 and 9, answers:</b> \\(\\lambda=0.5\\): \\(P(X\\gt1)=0.6065\\), \\(P(X\\gt0.4)=0.8187\\), \\(P(X\\lt0.5)=0.2212\\), \\(P(X\\lt2)=0.6321\\). \\(\\lambda=0.3\\): \\(P(X\\gt2)=0.5488\\), \\(P(X\\lt4)=0.6988\\), \\(P(1\\lt X\\lt2)=0.1920\\), \\(P(X=3)=0\\)."
     ],
     "table": [
      [
       "Distribution",
       "Shape",
       "Parameters"
      ],
      [
       "Normal",
       "Bell, symmetrical",
       "μ and σ"
      ],
      [
       "Uniform",
       "Rectangle",
       "a and b"
      ],
      [
       "Exponential",
       "Falls from λ toward 0",
       "λ"
      ]
     ],
     "fig": [
      "st-flat-fall"
     ],
     "figAt": {
      "st-flat-fall": 6
     },
     "figH": {
      "st-flat-fall": "A rectangle and a falling curve"
     }
    }
   ],
   "cards": [
    [
     "Continuous random variable",
     "A random variable that can assume any value over an interval. The number of its possible values is infinite."
    ],
    [
     "P(X = a) for a continuous variable",
     "0. Only a range of values has a probability, so P(X < a) and P(X ≤ a) are equal."
    ],
    [
     "Shape of the normal curve",
     "Bell shaped, symmetrical around the mean, and ranges from minus infinity to plus infinity."
    ],
    [
     "Mean, median and mode of a normal distribution",
     "They are equal, at the centre of the curve."
    ],
    [
     "Total area under the normal curve",
     "1, with 0.5 on each side of the mean."
    ],
    [
     "Parameters of the normal distribution",
     "The mean μ and the standard deviation σ."
    ],
    [
     "What does a larger σ do to the curve?",
     "It becomes lower and wider around the same centre."
    ],
    [
     "What does a larger μ do to the curve?",
     "It moves to the right and keeps its shape."
    ],
    [
     "Density function of the normal distribution",
     "\\[n(x;\\mu,\\sigma)=\\frac{1}{\\sqrt{2\\pi}\\,\\sigma}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}\\]"
    ],
    [
     "Standard normal distribution",
     "The normal distribution with mean 0 and standard deviation 1."
    ],
    [
     "Formula of z",
     "\\(z=\\frac{x-\\mu}{\\sigma}\\)"
    ],
    [
     "Meaning of a z value",
     "The distance between the mean and the point in terms of the standard deviation. Positive to the right, negative to the left."
    ],
    [
     "What does the course z table give?",
     "The area from 0 to z: P(0 < Z < z)."
    ],
    [
     "How do you find 2.23 in the table?",
     "First column: 2.2 (integer + first decimal). Top row: .03 (second decimal). The cell is .4871."
    ],
    [
     "Rule for a tail: P(Z > a) or P(Z < -a), a positive",
     "0.5 minus the table area. Example: P(Z > 1.6) = 0.5 - 0.4452 = 0.0548"
    ],
    [
     "Rule for P(Z < a) or P(Z > -a), a positive",
     "0.5 plus the table area. Example: P(Z < 1.52) = 0.5 + 0.4357 = 0.9357"
    ],
    [
     "Rule for an area between two z values",
     "Opposite sides of 0: add the two areas. Same side: larger minus smaller."
    ],
    [
     "From z back to x",
     "\\(x=\\mu+z\\sigma\\)"
    ],
    [
     "From a probability to a number of items",
     "Multiply the total number by the probability and round to a whole number: 300 × 0.0918 = 27.54, about 28."
    ],
    [
     "Uniform distribution (book)",
     "f(x) = 1/(b - a) for a ≤ x ≤ b. Probability = base × height."
    ],
    [
     "Exponential distribution (book)",
     "f(x) = λe^(-λx) for x ≥ 0, mean = standard deviation = 1/λ, and P(X > x) = e^(-λx)."
    ]
   ],
   "qa": [
    [
     "If the heights of 300 students are normally distributed with mean 68.0 inches and standard deviation 3.0 inches, how many students have heights: A. greater than 72 inches? B. less than or equal to 64 inches? C. between 65 and 71 inches?",
     "A. \\(z=\\frac{72-68}{3}=1.33\\), so \\(P=0.5-0.4082=0.0918\\) and \\(300\\times0.0918=27.54\\), about 28 students. B. \\(z=\\frac{64-68}{3}=-1.33\\). By symmetry the tail is again 0.0918, so about 28 students. C. \\(z_1=-1\\) and \\(z_2=1\\): \\(P=0.3413+0.3413=0.6826\\) and \\(300\\times0.6826=204.78\\), about 205 students.",
     "Revision 1"
    ],
    [
     "The average number of acres burned by forest and range fires in a large New Mexico county is 4,300 acres per year, with a standard deviation of 750 acres. The distribution of the number of acres burned is normal. What is the probability that between 2,500 and 4,200 acres will be burned in any given year?",
     "\\(\\mu=4300,\\ \\sigma=750\\). \\[z_1=\\frac{2500-4300}{750}=-2.40\\] \\[z_2=\\frac{4200-4300}{750}=-0.13\\] Both values are on the left of the mean, so subtract the areas: \\[P(-2.40\\lt Z\\lt-0.13)=0.4918-0.0517\\] \\[=0.4401\\]",
     "Revision sheet 2023, Q7 C"
    ],
    [
     "Let X be a random variable that is normally distributed with a mean of 32 and a standard deviation of 5. Find P(X > 44).",
     "\\[z=\\frac{44-32}{5}=2.4\\] The right tail is wanted: \\[P(Z\\gt2.4)=0.5-0.4918=0.0082\\]",
     "Revision sheet 2023, Q7 A"
    ],
    [
     "The weekly income of shift foremen in the glass industry follows the normal distribution with a mean of 1000 and a standard deviation of 100. What is the probability of selecting a foreman whose income is (a) less than 790, (b) between 840 and 1,200?",
     "(a) \\(z=\\frac{790-1000}{100}=-2.10\\), so \\(P=0.5-0.4821=0.0179\\). (b) \\(z_1=\\frac{840-1000}{100}=-1.6\\) and \\(z_2=\\frac{1200-1000}{100}=2\\). They are on opposite sides of 0, so add: \\(P=0.4452+0.4772=0.9224\\).",
     "Book Exercises (6), 1 and 2"
    ],
    [
     "Use the table to find P(-1.6 < Z < 2), P(Z < -0.5), P(Z < 1), P(Z < -2.23) and P(0 < Z < 1.6).",
     "P(-1.6 < Z < 2) = 0.4452 + 0.4772 = 0.9224. P(Z < -0.5) = 0.5 - 0.1915 = 0.3085. P(Z < 1) = 0.5 + 0.3413 = 0.8413. P(Z < -2.23) = 0.5 - 0.4871 = 0.0129. P(0 < Z < 1.6) = 0.4452, read directly from the table.",
     "Book Exercises (6), 3 to 7"
    ],
    [
     "What are the properties of the normal distribution, and what are its parameters?",
     "It is the most important of all continuous probability distributions. It is bell shaped, symmetrical around the mean, and ranges from minus infinity to plus infinity. The mean, median and mode are equal, and the total area under the curve is 1 (0.5 on each side). Its parameters are the mean μ and the standard deviation σ: each pair of values gives a different curve."
    ],
    [
     "What is the difference between the normal distribution and the standard normal distribution? How do we convert one to the other?",
     "A normal distribution can have any mean μ and any positive standard deviation σ, so there is a whole family of them. The standard normal distribution is the one with mean 0 and standard deviation 1. We convert with \\(z=\\frac{x-\\mu}{\\sigma}\\), and then one table is enough for every normal distribution."
    ],
    [
     "Explain how to read P(0 < Z < 1.52) from the table, then use it for P(Z > 1.52), P(Z < 1.52) and P(-1.52 < Z < 1.52).",
     "Row 1.5 (integer and first decimal), column .02 (second decimal): 0.4357. Then P(Z > 1.52) = 0.5 - 0.4357 = 0.0643. P(Z < 1.52) = 0.5 + 0.4357 = 0.9357. P(-1.52 < Z < 1.52) = 0.4357 + 0.4357 = 0.8714."
    ]
   ],
   "quiz": [
    {
     "q": "If the random variable \\(X\\) is normally distributed with a mean of 20 and a standard deviation of 3. The probability that \\(X\\) is greater than 22 is",
     "o": [
      [
       "0.2514",
       "Correct. \\(z=\\frac{22-20}{3}=0.67\\) and the right tail is \\(0.5-0.2486=0.2514\\), because the question says greater than."
      ],
      [
       "0.2486",
       "This is the table area from 0 to 0.67. The question wants the tail after 0.67, so subtract it from 0.5."
      ],
      [
       "0.7486",
       "This is \\(0.5+0.2486\\), the probability that \\(X\\) is less than 22, not greater."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023, Q1 (35)"
    },
    {
     "q": "In Standard normal distribution, the value of mode is",
     "o": [
      [
       "2",
       "The number 2 is just a point two standard deviations to the right of the centre; the curve is far below its top there."
      ],
      [
       "1",
       "1 is the standard deviation (and the variance) of the standard normal distribution, not its mode."
      ],
      [
       "0",
       "Correct. In a normal curve mean = median = mode, and the standard normal distribution has mean 0."
      ]
     ],
     "a": 2,
     "src": "Sheet 2, Q1 (17)"
    },
    {
     "q": "Using the standard normal table (area from 0 to 0.62 is .2324), \\(P(-0.62\\lt Z\\lt0.62)\\) is",
     "o": [
      [
       "0.2324",
       "This is only the right half, from 0 to 0.62. The left half from \\(-0.62\\) to 0 has the same area and must be added."
      ],
      [
       "0.4648",
       "Correct. The two sides are symmetrical: \\(0.2324+0.2324=0.4648\\)."
      ],
      [
       "0.4668",
       "A slip in the doubling: \\(2\\times0.2324\\) is 0.4648, not 0.4668."
      ]
     ],
     "a": 1,
     "src": "Sheet 2, Q1 (22)"
    },
    {
     "q": "Using the standard normal table (area from 0 to 1.00 is .3413 and from 0 to 1.05 is .3531), \\(P(1\\lt Z\\lt1.05)\\) is",
     "o": [
      [
       "0.3531",
       "This is the area from 0 to 1.05. It still contains the part from 0 to 1, which is not wanted."
      ],
      [
       "0.0118",
       "Correct. Both values are on the right of 0, so subtract: \\(0.3531-0.3413=0.0118\\)."
      ],
      [
       "0.3413",
       "This is the area from 0 to 1, exactly the part that must be taken away."
      ]
     ],
     "a": 1,
     "src": "Sheet 2, Q1 (23)"
    },
    {
     "q": "What is \\(P(-1.6\\lt Z\\lt2)\\)?",
     "o": [
      [
       "0.0320",
       "This subtracts the areas, \\(0.4772-0.4452\\). Subtract only when both values are on the same side of 0."
      ],
      [
       "0.4772",
       "This is only the part from 0 to 2. The part from \\(-1.6\\) to 0 is missing."
      ],
      [
       "0.9772",
       "This is \\(P(Z\\lt2)=0.5+0.4772\\), which also counts everything to the left of \\(-1.6\\)."
      ],
      [
       "0.9224",
       "Correct. The values are on opposite sides of 0, so add: \\(0.4452+0.4772=0.9224\\)."
      ]
     ],
     "a": 3,
     "src": "Book Exercises (6), 3"
    },
    {
     "q": "What is \\(P(Z\\lt-0.5)\\)?",
     "o": [
      [
       "0.1915",
       "This is the area between \\(-0.5\\) and 0. The question wants what lies to the left of \\(-0.5\\)."
      ],
      [
       "0.3085",
       "Correct. This is a left tail, so subtract the table area from one half: \\(0.5-0.1915=0.3085\\)."
      ],
      [
       "0.6915",
       "This is \\(0.5+0.1915\\), which is \\(P(Z\\gt-0.5)\\), the other side."
      ],
      [
       "0.4801",
       "This reads 0.05 in place of 0.5: \\(0.5-0.0199\\). For 0.5 use row 0.5, column .00."
      ]
     ],
     "a": 1,
     "src": "Book Exercises (6), 4"
    },
    {
     "q": "Let \\(X\\) be a random variable that is normally distributed with a mean of 25 and a standard deviation of 4. Find \\(P(X\\lt35)\\).",
     "o": [
      [
       "0.4938",
       "This is only the table area from 0 to 2.5. \"Less than\" also includes the whole left half, 0.5."
      ],
      [
       "0.0062",
       "This is \\(0.5-0.4938\\), the probability of more than 35."
      ],
      [
       "0.9938",
       "Correct. \\(z=\\frac{35-25}{4}=2.5\\), and less than a value above the mean takes the left half too: \\(0.5+0.4938=0.9938\\)."
      ],
      [
       "0.7357",
       "This divides by the variance 16 and gets \\(z=0.63\\). The formula divides by the standard deviation 4."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023, Q7 A"
    },
    {
     "q": "If the heights of 300 students are normally distributed with mean 68.0 inches and standard deviation 3.0 inches, how many students have heights greater than 72 inches?",
     "o": [
      [
       "122",
       "This is \\(300\\times0.4082\\), the students between 68 and 72 inches. The tail is \\(0.5-0.4082\\)."
      ],
      [
       "272",
       "This is \\(300\\times0.9082\\), the students shorter than 72 inches."
      ],
      [
       "9",
       "0.0918 is about 9%, which is a percentage. The question asks for a number out of 300 students."
      ],
      [
       "28",
       "Correct. \\(z=1.33\\), the right tail is \\(0.5-0.4082=0.0918\\), and the number of students is \\(300\\times0.0918=27.54\\approx28\\)."
      ]
     ],
     "a": 3,
     "src": "Revision 1"
    },
    {
     "q": "Which of these is a continuous random variable?",
     "o": [
      [
       "The number of defective pens in a box of 144",
       "Defective pens are counted (0, 1, 2, ...), so this variable is discrete."
      ],
      [
       "The time a student needs to finish an exam",
       "Correct. Time is measured, and it can take any value over an interval."
      ],
      [
       "The number of heads in 10 tosses of a coin",
       "This can only be 0, 1, ..., 10. It is a binomial variable, which is discrete."
      ],
      [
       "The number of calls received in one hour",
       "Calls are counted, so this is discrete; it is the usual Poisson variable."
      ]
     ],
     "a": 1
    },
    {
     "q": "The parameters of the normal distribution are",
     "o": [
      [
       "\\(n\\) and \\(p\\)",
       "These are the parameters of the binomial distribution: the number of trials and the probability of success."
      ],
      [
       "0 and 1",
       "These are the mean and standard deviation of one special case only, the standard normal distribution."
      ],
      [
       "\\(\\mu\\) and \\(\\sigma\\)",
       "Correct. Given the mean and the standard deviation, we can find the area for any interval."
      ],
      [
       "\\(x\\) and \\(z\\)",
       "\\(x\\) is a value of the variable and \\(z\\) is its standardised form; neither one fixes the curve."
      ]
     ],
     "a": 2
    },
    {
     "q": "A point has \\(z=-1.5\\). This means that the point is",
     "o": [
      [
       "1.5 standard deviations to the left of the mean",
       "Correct. The size of \\(z\\) is the distance in standard deviations, and the minus sign means left of the mean."
      ],
      [
       "1.5 units to the left of the mean, whatever \\(\\sigma\\) is",
       "The distance is counted in standard deviations. In units it is \\(1.5\\sigma\\), which depends on \\(\\sigma\\)."
      ],
      [
       "1.5 standard deviations to the right of the mean",
       "That would be \\(z=+1.5\\). Negative values are on the left side."
      ],
      [
       "a mistake, because \\(z\\) cannot be negative",
       "\\(z\\) can be negative. It is the area (the probability) that can never be negative."
      ]
     ],
     "a": 0
    },
    {
     "q": "Two normal curves have the same mean. Curve A has \\(\\sigma=5\\) and curve B has \\(\\sigma=16\\). Compared with A, curve B is",
     "o": [
      [
       "moved to the right",
       "A move to the right comes from a larger mean, and the two means here are equal."
      ],
      [
       "higher and narrower",
       "This describes a smaller standard deviation. B has the larger one."
      ],
      [
       "the same curve",
       "Each pair of \\(\\mu\\) and \\(\\sigma\\) gives a different curve, and here the two values of \\(\\sigma\\) are different."
      ],
      [
       "lower and wider",
       "Correct. A larger standard deviation spreads the values, and since the area stays 1 the curve becomes lower."
      ]
     ],
     "a": 3
    },
    {
     "q": "For the standard normal distribution, \\(P(Z\\gt-1.25)\\) is (area from 0 to 1.25 is .3944)",
     "o": [
      [
       "0.1056",
       "This is \\(0.5-0.3944\\), the small tail to the left of \\(-1.25\\)."
      ],
      [
       "0.3944",
       "This is only the part from \\(-1.25\\) to 0. The whole right half must be added."
      ],
      [
       "0.8944",
       "Correct. The wanted part contains 0: \\(0.3944+0.5=0.8944\\)."
      ],
      [
       "-0.3944",
       "An area is never negative. The minus sign of \\(z\\) only tells the side."
      ]
     ],
     "a": 2
    },
    {
     "q": "Areas from 0 to z: 0.70 gives .2580 and 1.80 gives .4641. Then \\(P(-1.8\\lt Z\\lt-0.7)\\) is",
     "o": [
      [
       "0.2061",
       "Correct. Both values are left of 0, so subtract: \\(0.4641-0.2580=0.2061\\)."
      ],
      [
       "0.7221",
       "This adds the areas. Adding is for values on opposite sides of 0."
      ],
      [
       "0.2779",
       "This is \\(1-0.7221\\), the area outside \\(-0.7\\) and 1.8 on opposite sides, a different question."
      ],
      [
       "0.0359",
       "This is \\(0.5-0.4641\\), only the tail to the left of \\(-1.8\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "If \\(X\\) is normally distributed with mean 50, then \\(P(X=50)=0.5\\).",
     "o": [
      [
       "True",
       "0.5 is the area on one side of the mean, \\(P(X\\lt50)\\). One exact value of a continuous variable has probability 0."
      ],
      [
       "False",
       "Correct. For a continuous variable the probability of a single value is 0; only an interval has an area."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the course table, which \\(z\\) has the area .4750 between 0 and \\(z\\)?",
     "o": [
      [
       "0.18",
       "This looks up the value .475 as a z. The area is inside the table; .4750 is not a z value."
      ],
      [
       "1.96",
       "Correct. .4750 is in row 1.9 and column .06, so \\(z=1.96\\)."
      ],
      [
       "1.69",
       "This swaps the digits. Row 1.6, column .09 holds .4545."
      ],
      [
       "1.65",
       "Row 1.6, column .05 holds .4505. That is the value used for 90%, not for .4750."
      ]
     ],
     "a": 1
    },
    {
     "q": "The life of electronic tubes of a certain type may be assumed to be normally distributed with mean 155 hours and standard deviation 19 hours. (Table, areas from 0 to z: 1.00 gives .3413 and 2.00 gives .4772.)<br>The probability that the life of randomly chosen tube is between 136 hours and 174 hours is",
     "o": [
      [
       "0.3413",
       "0.3413 is only one half, the area from 0 to 1; the area from -1 to 0 must be added."
      ],
      [
       "0",
       "0 would come from subtracting the two equal areas; they lie on opposite sides of the mean, so add them."
      ],
      [
       "0.6826",
       "Correct. \\(z_1=\\frac{136-155}{19}=-1\\) and \\(z_2=\\frac{174-155}{19}=1\\), so \\(P=0.3413+0.3413=0.6826\\). (L7, Calculating normal probabilities)"
      ],
      [
       "none of these",
       "0.6826 is in the list, so \"none of these\" is not right."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The life of electronic tubes of a certain type may be assumed to be normally distributed with mean 155 hours and standard deviation 19 hours. (Table, areas from 0 to z: 1.00 gives .3413 and 2.00 gives .4772.)<br>The probability that the life of randomly chosen tube less than 117 is",
     "o": [
      [
       "0.4714",
       "0.4714 is not even the table value; the table gives 0.4772 for z = 2.00, and it still has to be taken from 0.5."
      ],
      [
       "0.4772",
       "0.4772 is the area from -2 to 0; the question asks for the tail beyond it, 0.5 - 0.4772."
      ],
      [
       "0.0228",
       "Correct. \\(z=\\frac{117-155}{19}=-2\\), so \\(P(Z\\lt -2)=0.5-0.4772=0.0228\\). (L7, Using the normal table)"
      ],
      [
       "none of these",
       "0.0228 is in the list, so \"none of these\" is not right."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The mean and variance of the standard normal distribution are \\(\\infty\\) and 1 respectively.",
     "o": [
      [
       "True",
       "The variance 1 is right but the mean is 0. Infinity is only how far the curve extends on each side."
      ],
      [
       "False",
       "Correct. The standard normal distribution has mean <b>0</b> and standard deviation 1, so its variance is 1 too. (L7, Standard normal distribution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The shape of the normal distribution curve is bell shaped.",
     "o": [
      [
       "True",
       "Correct. The normal curve is bell shaped and symmetrical around the mean. (L7, The normal distribution)"
      ],
      [
       "False",
       "The lecture lists bell shaped as the first property of the normal curve, so the statement is right."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Model B"
    }
   ]
  },
  {
   "n": 8,
   "title": "Sampling Distribution and Confidence Intervals",
   "notes": [
    {
     "h": "Population, sample survey and simple random sample",
     "pts": [
      "<b>Sample survey:</b> the technique of collecting information from a <b>portion</b> of the population is called a sample survey.",
      "<b>Simple random sample:</b> a sample that is selected in such a way that each member of the population has the same <b>chance</b> of being included in the sample.",
      "The slide prints \"has the same being included in the sample\": the word \"chance\" is missing. Exams copied the sentence as it is and it counts as <b>True</b>. ‡",
      "<b>Population distribution:</b> the probability distribution of the <b>population data</b>.",
      "<b>Trap that repeats:</b> \"The population distribution is the technique of collecting information from a portion of the population\" is <b>False</b>. That is a sample survey.",
      "<b>Symbols:</b> a number that describes the population is a <b>parameter</b>; the same number calculated from a sample is a <b>statistic</b>."
     ],
     "table": [
      [
       "Measure",
       "Population (parameter)",
       "Sample (statistic)"
      ],
      [
       "Mean",
       "μ",
       "x̄"
      ],
      [
       "Standard deviation",
       "σ",
       "s"
      ],
      [
       "Size",
       "N",
       "n"
      ],
      [
       "Proportion (book)",
       "p",
       "p̄"
      ]
     ]
    },
    {
     "h": "Population distribution: the five salaries",
     "pts": [
      "<b>Example 1:</b> a small company has only five employees. Their annual salaries in thousands of dollars are 17, 24, 35, 35, 43. Find the frequency distribution and the probability distribution.",
      "<b>Frequency:</b> count each different value; the total is \\(N=5\\). <b>Probability:</b> divide each frequency by \\(N\\): \\[P(x)=\\frac{f}{N}\\]",
      "35 appears twice, so its probability is \\(\\frac25\\). The probabilities must add up to 1: \\(\\frac15+\\frac15+\\frac25+\\frac15=1\\).",
      "<b>Board example, 8 values:</b> 12, 17, 18, 6, 17, 17, 5, 6. Arrange them, then: \\(P(5)=\\frac18,\\ P(6)=\\frac28,\\ P(12)=\\frac18\\) \\[P(17)=\\tfrac38,\\quad P(18)=\\tfrac18\\] The sum is 1."
     ],
     "table": [
      [
       "x",
       "f",
       "P(x)"
      ],
      [
       "17",
       "1",
       "1/5"
      ],
      [
       "24",
       "1",
       "1/5"
      ],
      [
       "35",
       "2",
       "2/5"
      ],
      [
       "43",
       "1",
       "1/5"
      ],
      [
       "Total",
       "N = 5",
       "1"
      ]
     ]
    },
    {
     "h": "Sampling distribution of the sample mean: samples of size 2",
     "pts": [
      "The probability distribution of \\(\\bar x\\) is called its <b>sampling distribution</b>. It lists the various values that \\(\\bar x\\) can assume and the probability for each value of \\(\\bar x\\).",
      "<b>In general,</b> the probability distribution of a sample statistic is called its sampling distribution.",
      "<b>Example 2:</b> a population consists of four values: 2, 2, 4 and 6. List all samples of size 2 and compute the mean of each; then compare the mean of the sample means with the population mean.",
      "<b>How to miss nothing:</b> take the first value with each value after it, then the second with each one after it, and so on. The two 2s are <b>two different members</b>, so (2, 4) and (2, 6) appear twice.",
      "Mean of the sample means: \\[\\bar{\\bar X}=\\frac{\\sum\\bar x}{\\text{number of samples}}\\] \\[=\\frac{2+3+4+3+4+5}{6}=\\frac{21}{6}=3.5\\]",
      "Population mean: \\[\\mu=\\frac{2+2+4+6}{4}=3.5\\] <b>Conclusion:</b> \\(\\bar{\\bar X}=\\mu\\), the two values are equal. Write this sentence in the exam.",
      "From the table, the sampling distribution of \\(\\bar x\\) itself is: \\(P(2)=\\frac16,\\ P(3)=\\frac26,\\ P(4)=\\frac26,\\ P(5)=\\frac16\\), sum 1."
     ],
     "table": [
      [
       "Sample",
       "Values",
       "Mean"
      ],
      [
       "1",
       "2, 2",
       "(2 + 2)/2 = 2"
      ],
      [
       "2",
       "2, 4",
       "(2 + 4)/2 = 3"
      ],
      [
       "3",
       "2, 6",
       "(2 + 6)/2 = 4"
      ],
      [
       "4",
       "2, 4",
       "(2 + 4)/2 = 3"
      ],
      [
       "5",
       "2, 6",
       "(2 + 6)/2 = 4"
      ],
      [
       "6",
       "4, 6",
       "(4 + 6)/2 = 5"
      ]
     ],
     "fig": [
      "st-all-samples"
     ],
     "figAt": {
      "st-all-samples": 3
     },
     "figH": {
      "st-all-samples": "All samples of size 2, and where their means land"
     }
    },
    {
     "h": "How many samples? Size 3 and more examples",
     "pts": [
      "The number of different samples of size \\(n\\) from \\(N\\) values is the combination \\[{}_NC_n=\\frac{N!}{n!\\,(N-n)!}\\] (on the board: 4 nCr 2 = 6 on the calculator). Find it first, then you know when your list is complete.",
      "<b>Example with size 3:</b> population 12, 12, 14, 15, 20. Number of samples: \\({}_5C_3=10\\). They are in the table.",
      "Mean of the sample means: the ten means add up to 146, so \\[\\bar{\\bar X}=\\frac{146}{10}=14.6\\] \\[\\mu=\\frac{12+12+14+15+20}{5}=\\frac{73}{5}=14.6\\] Equal again.",
      "The slide says \"four values\" but lists five, and it cuts the means (12.66, 14.66, 13.66, 15.66); rounded they are 12.67, 14.67, 13.67, 15.67. ‡",
      "<b>Revision sheet:</b> population 3, 5, 7, 9, size 2. Samples (3,5), (3,7), (3,9), (5,7), (5,9), (7,9) have means 4, 5, 6, 6, 7, 8. \\[\\bar{\\bar X}=\\frac{36}{6}=6\\] \\[\\mu=\\frac{24}{4}=6\\]",
      "<b>Board exercise (left to solve):</b> population 2, 4, 8, 10, 5, size 2. There are \\({}_5C_2=10\\) samples with means 3, 5, 6, 3.5, 6, 7, 4.5, 9, 6.5, 7.5. \\[\\bar{\\bar X}=\\frac{58}{10}=5.8\\] \\[\\mu=\\frac{29}{5}=5.8\\]"
     ],
     "table": [
      [
       "Sample",
       "Values",
       "Mean"
      ],
      [
       "1",
       "12, 12, 14",
       "12.67"
      ],
      [
       "2",
       "12, 12, 15",
       "13"
      ],
      [
       "3",
       "12, 12, 20",
       "14.67"
      ],
      [
       "4",
       "12, 14, 15",
       "13.67"
      ],
      [
       "5",
       "12, 14, 20",
       "15.33"
      ],
      [
       "6",
       "12, 15, 20",
       "15.67"
      ],
      [
       "7",
       "12, 14, 15",
       "13.67"
      ],
      [
       "8",
       "12, 14, 20",
       "15.33"
      ],
      [
       "9",
       "12, 15, 20",
       "15.67"
      ],
      [
       "10",
       "14, 15, 20",
       "16.33"
      ]
     ]
    },
    {
     "h": "Central limit theorem and z for a sample mean",
     "pts": [
      "<b>Central limit theorem:</b> the sampling distribution of the sample means approaches a <b>normal distribution</b> as the sample size gets larger, <b>no matter what the shape of the population distribution</b>. This holds especially for sample sizes over 30.",
      "In simple words: take more and larger samples, and the graph of their means looks more and more like a bell.",
      "If \\(\\bar X\\) is the mean of a sample of size \\(n\\) from a population with mean \\(\\mu\\) and finite variance \\(\\sigma^2\\), use \\[Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\]",
      "\\(\\sigma_{\\bar x}=\\frac{\\sigma}{\\sqrt n}\\) is the standard deviation of the sample mean, called the <b>standard error</b>. It gets smaller as \\(n\\) grows, so means of large samples stay close to \\(\\mu\\).",
      "If the population itself is normal, \\(\\bar X\\) is normal for <b>any</b> sample size, even 15 or 16 ‡",
      "<b>Which z?</b> The question is about <b>one item</b>: divide by \\(\\sigma\\) (Lecture 7). The question is about the <b>mean (average) of a sample</b> of \\(n\\): divide by \\(\\frac{\\sigma}{\\sqrt n}\\)."
     ],
     "formula": [
      "one item:     z = (x - mu) / sigma",
      "sample mean:  z = (xbar - mu) / (sigma / sqrt(n))"
     ],
     "fig": [
      "st-clt",
      "st-std-error"
     ],
     "figAt": {
      "st-clt": 1,
      "st-std-error": 5
     },
     "figH": {
      "st-clt": "Sample means pile up into a bell",
      "st-std-error": "One bulb, or the mean of 16 bulbs?"
     }
    },
    {
     "h": "Probability of a sample mean: worked examples",
     "pts": [
      "<b>Light bulbs (slides):</b> bulb life is approximately normal with mean 800 hours and standard deviation 40 hours. Find the probability that a random sample of 16 bulbs has an average life of less than 775 hours.",
      "Standard error \\(\\frac{40}{\\sqrt{16}}=10\\). \\[z=\\frac{775-800}{10}=-2.5\\] \\[P(Z\\lt-2.5)=0.5-0.4938=0.0062\\]",
      "<b>Weekly wages (Revision sheet, Q8):</b> normal with mean $455 and standard deviation $60, sample of 36 workers. Standard error: \\(\\frac{60}{\\sqrt{36}}=10\\).",
      "<b>(a) Between $469 and $480:</b> \\(z_1=\\frac{469-455}{10}=1.4\\), \\(z_2=\\frac{480-455}{10}=2.5\\). Same side, subtract: \\[0.4938-0.4192=0.0746\\]",
      "<b>(b) Within $15 of the population mean:</b> from 440 to 470, so \\(z=\\pm1.5\\): \\[0.4332+0.4332=0.8664\\]",
      "<b>(c) Lower than the population mean by $20 or more:</b> \\(\\bar x\\le435\\), \\(z=\\frac{435-455}{10}=-2\\): \\[0.5-0.4772=0.0228\\]",
      "<b>Reading the words:</b> \"within \\(k\\) of the mean\" means from \\(\\mu-k\\) to \\(\\mu+k\\); \"more than the mean by at least \\(k\\)\" means \\(\\bar x\\ge\\mu+k\\); \"lower by \\(k\\) or more\" means \\(\\bar x\\le\\mu-k\\)."
     ],
     "fig": [
      "st-mean-z"
     ],
     "figAt": {
      "st-mean-z": 6
     },
     "figH": {
      "st-mean-z": "Six problems with a sample mean"
     }
    },
    {
     "h": "Estimation: steps, estimate and estimator",
     "pts": [
      "<b>Estimation:</b> the assignment of value(s) to a population parameter based on a value of the corresponding sample statistic is called estimation.",
      "<b>The procedure has four steps:</b> (1) select a sample; (2) collect the required information from the members of the sample; (3) calculate the value of the sample statistic; (4) assign value(s) to the corresponding population parameter.",
      "<b>Estimate:</b> the <b>value(s)</b> assigned to a population parameter based on the value of a sample statistic.",
      "<b>Estimator:</b> the <b>sample statistic</b> used to estimate a population parameter.",
      "<b>Example:</b> a sample of textbooks has mean price $48.40. The estimator is \\(\\bar x\\) (the rule); the estimate is 48.40 (the number); the parameter is \\(\\mu\\).",
      "<b>Trap:</b> \"The value(s) assigned to a population parameter ... is called an estimator\" is <b>False</b>: it is an <b>estimate</b>."
     ]
    },
    {
     "h": "Point estimate, interval estimate and confidence level",
     "pts": [
      "<b>Point estimate:</b> the value of a sample statistic that is used to estimate a population parameter. It is <b>one number</b>. The point estimate of \\(\\mu\\) is \\(\\bar x\\); the point estimate of \\(\\sigma\\) is \\(s\\).",
      "<b>Interval estimate:</b> an <b>interval</b> is constructed around the point estimate, and it is stated that this interval is likely to contain the corresponding population parameter.",
      "<b>Confidence interval (book):</b> a range of <b>values</b>, defined by the confidence level, within which the population parameter is estimated to fall.",
      "<b>Confidence level (book):</b> the <b>likelihood</b>, expressed as a percentage or a probability, that a specified interval will contain the population parameter. It is written \\((1-\\alpha)100\\%\\).",
      "<b>95% level:</b> 5 chances out of 100 (1 out of 20) that the interval does <b>not</b> contain the population mean. <b>99% level:</b> 1 chance out of 100.",
      "<b>What 95% really says (book):</b> if we take many samples and build an interval from each one, about 95% of these intervals will contain the population mean.",
      "<b>Doubtful exam sentence:</b> \"A confidence interval gives the probability within which the true value of the parameter will lie\" (Final 2024/25). By the definitions above the interval gives <b>values</b> and the <b>level</b> is the probability, so we mark it False. There is no official key, and many question banks count it True."
     ],
     "fig": [
      "st-ci-catch"
     ],
     "figAt": {
      "st-ci-catch": 5
     },
     "figH": {
      "st-ci-catch": "20 intervals: how many contain μ?"
     }
    },
    {
     "h": "Confidence interval for μ with large samples",
     "pts": [
      "<b>Formula.</b> If \\(\\sigma\\) is known: \\[\\bar x\\pm z\\,\\sigma_{\\bar x},\\quad\\sigma_{\\bar x}=\\frac{\\sigma}{\\sqrt n}\\] If \\(\\sigma\\) is not known, use \\(s\\) from the sample: \\[\\bar x\\pm z\\,s_{\\bar x},\\quad s_{\\bar x}=\\frac{s}{\\sqrt n}\\]",
      "<b>Steps:</b> (1) write \\(n,\\ \\bar x,\\ \\sigma\\) or \\(s,\\ z\\); (2) error \\(E=z\\frac{\\sigma}{\\sqrt n}\\); (3) lower limit \\(\\bar x-E\\); (4) upper limit \\(\\bar x+E\\); (5) write \\(\\text{lower}\\le\\mu\\le\\text{upper}\\).",
      "<b>Where z comes from:</b> the middle area is the confidence level, half of it on each side of 0. For 95%: \\(0.95/2=0.4750\\), and the table has .4750 at row 1.9, column .06, so \\(z=1.96\\).",
      "For 90%, \\(0.4500\\) lies between .4495 (1.64) and .4505 (1.65), so the course's papers print 1.64, 1.645 or 1.65. For 99%, \\(0.4950\\) lies between .4949 (2.57) and .4951 (2.58): the course uses 2.58. <b>Always use the z printed in the question.</b>",
      "The interval is always <b>centred on \\(\\bar x\\)</b>: \\(\\bar x=\\frac{\\text{lower}+\\text{upper}}{2}\\). A quick check for your answer and for True or False items ‡"
     ],
     "table": [
      [
       "Confidence level",
       "Area from 0 to z",
       "z"
      ],
      [
       "90%",
       "0.4500",
       "1.64, 1.645 or 1.65"
      ],
      [
       "95%",
       "0.4750",
       "1.96"
      ],
      [
       "98%",
       "0.4900",
       "2.33"
      ],
      [
       "99%",
       "0.4950",
       "2.58"
      ]
     ],
     "fig": [
      "st-ci-build"
     ],
     "figAt": {
      "st-ci-build": 1
     },
     "figH": {
      "st-ci-build": "Build the interval, limit by limit"
     }
    },
    {
     "h": "Confidence interval: solved examples",
     "pts": [
      "<b>Example 3 (slides):</b> a sample of 81 observations from a normal population has mean 40 and standard deviation 5. Find the 95% interval (\\(z=1.96\\)). \\[E=1.96\\times\\frac{5}{\\sqrt{81}}=1.089\\] \\[40-1.089=38.911\\] \\[40+1.089=41.089\\]",
      "The slide writes the limits as 38.91 and 41.08: it cuts the last digit. Rounded, the upper limit is 41.09. The difference is only rounding. ‡",
      "<b>Managers' income (slides and book):</b> a random sample of 256 managers has mean $45420; the population standard deviation is $2050. (1) What is the population mean? It is unknown; its <b>point estimate</b> is $45420. (2) A reasonable range at 95%: \\[E=1.96\\times\\frac{2050}{\\sqrt{256}}=251.125\\] \\[45168.875\\le\\mu\\le45671.125\\]",
      "<b>Textbook prices (Revision sheet, Q6):</b> \\(n=36,\\ \\bar x=48.40,\\ \\sigma=4.50\\), 90% with \\(z=1.65\\). Point estimate: $48.40. \\[E=1.65\\times\\frac{4.50}{\\sqrt{36}}=1.2375\\] \\[\\$47.16\\le\\mu\\le\\$49.64\\]",
      "<b>Sheet 2, items 24 and 25:</b> \\(n=40,\\ \\bar x=800,\\ s=35,\\ z=1.96\\). Point estimate 800. \\[E=1.96\\times\\frac{35}{\\sqrt{40}}=10.85\\] \\[789.15\\le\\mu\\le810.85\\] (choice A, printed as 789.1 to 810.8).",
      "<b>Book:</b> \\(n=100,\\ \\bar x=30,\\ \\sigma=4,\\ z=1.96\\): \\[E=1.96\\times\\frac{4}{\\sqrt{100}}=0.784\\] \\[29.216\\le\\mu\\le30.784\\]",
      "<b>Book exercise 2:</b> 500 men watch sports 9.75 hours a week on average, \\(s=2.2\\). 90% interval (\\(z=1.65\\)): \\[E=1.65\\times\\frac{2.2}{\\sqrt{500}}=0.16\\] \\[9.59\\le\\mu\\le9.91\\]"
     ]
    },
    {
     "h": "What makes the interval wide or narrow",
     "pts": [
      "The width is decided by three things: the <b>sample size</b> \\(n\\), the <b>variability</b> in the population (\\(\\sigma\\), usually estimated by \\(s\\)), and the <b>level of confidence</b>.",
      "<b>Larger \\(n\\):</b> smaller standard error, <b>narrower</b> interval. Because of the square root, four times the sample gives half the width ‡",
      "<b>Larger \\(\\sigma\\)</b> or <b>higher confidence level</b> (larger \\(z\\)): <b>wider</b> interval. To be more sure, we must accept a wider range.",
      "<b>Example (ours):</b> \\(\\bar x=150,\\ s=16,\\ n=64\\), standard error 2. At 95%: \\(150\\pm3.92\\). At 99%: \\(150\\pm5.16\\), which is wider."
     ],
     "table": [
      [
       "Change",
       "Width of the interval"
      ],
      [
       "n increases",
       "Narrower"
      ],
      [
       "σ (or s) increases",
       "Wider"
      ],
      [
       "Confidence level increases",
       "Wider"
      ]
     ],
     "fig": [
      "st-ci-width"
     ],
     "figAt": {
      "st-ci-width": 2
     },
     "figH": {
      "st-ci-width": "Three knobs: n, s and the level"
     }
    },
    {
     "h": "Book: small samples and the t distribution",
     "pts": [
      "<b>\\(\\sigma\\) known</b> (book 7.2): use z if the sample is large, or if it is small and the population is <b>normal</b>. If it is small and the population is not normal, a nonparametric method is needed (not in this course).",
      "<b>\\(\\sigma\\) unknown, small sample</b> (\\(n\\lt30\\)), normal population (book 7.3): use t. \\[\\bar x\\pm t\\,\\frac{s}{\\sqrt n},\\quad df=n-1\\]",
      "<b>\\(\\sigma\\) unknown, large sample:</b> use the normal distribution as an approximation (or the last row, \\(\\infty\\), of the t table).",
      "<b>The t distribution:</b> like z it is continuous, bell shaped and symmetrical, with mean 0. It is a <b>family</b>: it has only one parameter, the <b>degrees of freedom</b> \\(df=n-1\\). It is flatter and more spread out than z, and approaches z as \\(n\\) increases.",
      "Its standard deviation is \\(\\sqrt{\\frac{df}{df-2}}\\). For \\(df=9\\): \\(\\sqrt{\\frac97}=1.134\\), a little more than 1.",
      "<b>Reading the t table:</b> row = df, column = area in the right tail. For \\(df=16\\) and 0.05 in the right tail, \\(t=1.746\\). For an interval, each tail has \\(\\frac{\\alpha}{2}\\): 99% gives 0.005.",
      "<b>Book exercise 1:</b> 25 policyholders pay $685 on average, \\(s=74\\), normal population, 99%. \\(df=24\\), \\(t=2.797\\): \\[E=2.797\\times\\frac{74}{\\sqrt{25}}=41.40\\] \\[643.60\\le\\mu\\le726.40\\]",
      "<b>\\(n=30\\) exactly:</b> the slides say z for \"greater than 30\" and t for \"less than 30\"; the board, the book and the revision sheet write z for \\(n\\ge30\\)."
     ],
     "table": [
      [
       "σ",
       "Sample",
       "Use"
      ],
      [
       "Known",
       "n ≥ 30",
       "z with σ"
      ],
      [
       "Known",
       "n &lt; 30, normal population",
       "z with σ"
      ],
      [
       "Unknown",
       "n ≥ 30",
       "z with s"
      ],
      [
       "Unknown",
       "n &lt; 30, normal population",
       "t with s, df = n - 1"
      ]
     ],
     "fig": [
      "st-z-or-t"
     ],
     "figAt": {
      "st-z-or-t": 3
     },
     "figH": {
      "st-z-or-t": "z or t? Answer three questions"
     }
    },
    {
     "h": "Book: confidence interval for a proportion",
     "pts": [
      "A <b>population proportion</b> \\(p\\) is the part of the population that has some attribute (pays cash, is defective). The sample proportion is \\(\\bar p=\\frac{x}{n}\\), its point estimate.",
      "<b>Interval for large samples:</b> \\[\\bar p\\pm z\\sqrt{\\frac{\\bar p(1-\\bar p)}{n}}\\]",
      "<b>Example:</b> 16 of 50 students had been bitten by a dog. \\(\\bar p=\\frac{16}{50}=0.32\\). At 95%: \\[1.96\\sqrt{\\frac{0.32\\times0.68}{50}}=0.13\\] \\[0.19\\le p\\le0.45\\]",
      "<b>Example, union merger:</b> 1600 of 2000 members plan to vote yes; at least three-fourths (0.75) are needed. \\(\\bar p=0.80\\). \\[1.96\\sqrt{\\frac{0.80\\times0.20}{2000}}=0.018\\] \\[0.782\\le p\\le0.818\\] The whole interval is above 0.75, so the merger will likely pass.",
      "<b>Book exercise 3:</b> 12% of 50 auto claims were fraudulent. Point estimate: 12%. 99% interval (\\(z=2.58\\)): \\[2.58\\sqrt{\\frac{0.12\\times0.88}{50}}=0.119\\] \\[0.001\\le p\\le0.239\\] that is from about 0.1% to 23.9%."
     ]
    }
   ],
   "cards": [
    [
     "Sample survey",
     "The technique of collecting information from a portion of the population."
    ],
    [
     "Simple random sample",
     "A sample selected in such a way that each member of the population has the same chance of being included in the sample."
    ],
    [
     "Population distribution",
     "The probability distribution of the population data."
    ],
    [
     "Sampling distribution",
     "The probability distribution of a sample statistic. For x̄ it lists the values x̄ can assume and the probability of each."
    ],
    [
     "Mean of all the sample means",
     "It equals the population mean: \\(\\bar{\\bar X}=\\mu\\)."
    ],
    [
     "Number of samples of size n from N values",
     "\\({}_NC_n=\\frac{N!}{n!(N-n)!}\\). From 4 values, size 2: 6 samples."
    ],
    [
     "Central limit theorem",
     "The sampling distribution of the sample means approaches a normal distribution as the sample size gets larger, no matter what the shape of the population distribution, especially for sizes over 30."
    ],
    [
     "z for a sample mean",
     "\\(z=\\frac{\\bar x-\\mu}{\\sigma/\\sqrt n}\\)"
    ],
    [
     "Standard error of the mean",
     "\\(\\sigma_{\\bar x}=\\frac{\\sigma}{\\sqrt n}\\). It gets smaller as n grows."
    ],
    [
     "Estimation",
     "The assignment of value(s) to a population parameter based on a value of the corresponding sample statistic."
    ],
    [
     "The four steps of estimation",
     "1. Select a sample. 2. Collect the required information from its members. 3. Calculate the value of the sample statistic. 4. Assign value(s) to the corresponding population parameter."
    ],
    [
     "Estimate and estimator",
     "Estimate: the value(s) assigned to a population parameter. Estimator: the sample statistic used to estimate it."
    ],
    [
     "Point estimate",
     "The value of a sample statistic that is used to estimate a population parameter. For μ it is x̄."
    ],
    [
     "Interval estimate",
     "An interval constructed around the point estimate that is likely to contain the population parameter."
    ],
    [
     "Confidence level",
     "The likelihood, as a percentage or a probability, that the interval will contain the population parameter: (1 - α)100%."
    ],
    [
     "Confidence interval for μ, large sample",
     "\\(\\bar x\\pm z\\frac{\\sigma}{\\sqrt n}\\) if σ is known, \\(\\bar x\\pm z\\frac{s}{\\sqrt n}\\) if it is not."
    ],
    [
     "z values for 90%, 95% and 99%",
     "90%: 1.64, 1.645 or 1.65. 95%: 1.96. 99%: 2.58. Use the one printed in the question."
    ],
    [
     "What makes a confidence interval narrower?",
     "A larger sample, a smaller standard deviation, or a lower confidence level."
    ],
    [
     "When is t used for an interval of the mean? (book)",
     "When σ is unknown, the sample is small (n < 30) and the population is normal. df = n - 1."
    ],
    [
     "Confidence interval for a proportion (book)",
     "\\(\\bar p\\pm z\\sqrt{\\frac{\\bar p(1-\\bar p)}{n}}\\) with \\(\\bar p=\\frac{x}{n}\\)"
    ]
   ],
   "qa": [
    [
     "A population consists of the following 4 values 3, 5, 7, 9. a. List all samples of size 2, and compute the mean of each sample. b. Compare between the population mean and the mean of the distribution of sample means.",
     "a. There are 6 samples: (3,5) mean 4; (3,7) mean 5; (3,9) mean 6; (5,7) mean 6; (5,9) mean 7; (7,9) mean 8. b. Mean of the sample means: \\[\\frac{4+5+6+6+7+8}{6}=\\frac{36}{6}=6\\] Population mean: \\[\\mu=\\frac{3+5+7+9}{4}=\\frac{24}{4}=6\\] The two values are equal.",
     "Revision sheet 2023, Q5"
    ],
    [
     "A company took a sample of 36 college textbooks. The mean price is $48.40, and the standard deviation of the prices of all such textbooks is known to be $4.50. a. What is the point estimate of the mean price of all such textbooks? b. Construct a 90% (z = 1.65) confidence interval for the mean price.",
     "a. The point estimate is the sample mean, $48.40. b. σ is known and n is large: \\[E=1.65\\times\\frac{4.50}{\\sqrt{36}}=1.2375\\] \\[48.40-1.2375=47.1625\\] \\[48.40+1.2375=49.6375\\] So with 90% confidence the mean price of all such textbooks is between $47.16 and $49.64.",
     "Revision sheet 2023, Q6"
    ],
    [
     "Weekly wages are normally distributed with a mean of $455 and a standard deviation of $60. Find the probability that the mean weekly wage of a random sample of 36 workers would be: a. between $469 and $480; b. within $15 of the population mean; c. lower than the population mean by $20 or more.",
     "Standard error: \\(\\frac{60}{\\sqrt{36}}=10\\). a. \\(z_1=1.4\\) and \\(z_2=2.5\\), same side: \\(0.4938-0.4192=0.0746\\). b. From 440 to 470, \\(z=\\pm1.5\\): \\(0.4332+0.4332=0.8664\\). c. \\(\\bar x\\le435\\), \\(z=-2\\): \\(0.5-0.4772=0.0228\\).",
     "Revision sheet 2023, Q8"
    ],
    [
     "An electrical firm manufactures light bulbs whose length of life is approximately normally distributed, with mean 800 hours and standard deviation 40 hours. Find the probability that a random sample of 16 bulbs will have an average life of less than 775 hours.",
     "The question is about the average of a sample, so divide by the standard error: \\[\\frac{\\sigma}{\\sqrt n}=\\frac{40}{\\sqrt{16}}=10\\] \\[z=\\frac{775-800}{10}=-2.5\\] \\[P(Z\\lt-2.5)=0.5-0.4938=0.0062\\]",
     "Lecture example"
    ],
    [
     "A random sample of 25 life insurance policyholders showed that the average premium they pay is $685 per year with a standard deviation of $74. The premiums have a normal distribution. Make a 99% confidence interval for the population mean.",
     "σ is unknown, n = 25 is less than 30 and the population is normal, so use t with df = 25 - 1 = 24. For 99% each tail is 0.005, so t = 2.797. \\[E=2.797\\times\\frac{74}{\\sqrt{25}}=41.40\\] \\[643.60\\le\\mu\\le726.40\\]",
     "Book Exercises (7), 1"
    ],
    [
     "An insurance company investigated a sample of 50 auto claims and found that 12% were fraudulent. a. What is the point estimate of the percentage of all auto claims that are fraudulent? b. Make a 99% confidence interval for it.",
     "a. 12%, the sample proportion. b. With z = 2.58: \\[2.58\\sqrt{\\frac{0.12\\times0.88}{50}}=0.119\\] \\[0.12-0.119=0.001\\] \\[0.12+0.119=0.239\\] So between about 0.1% and 23.9% of all claims.",
     "Book Exercises (7), 3"
    ],
    [
     "Define estimation, estimate, estimator, point estimate, interval estimate and confidence level.",
     "Estimation: the assignment of value(s) to a population parameter based on a value of the corresponding sample statistic. Estimate: the value(s) assigned to a population parameter based on the value of a sample statistic. Estimator: the sample statistic used to estimate a population parameter. Point estimate: the value of a sample statistic that is used to estimate a population parameter. Interval estimate: an interval constructed around the point estimate, which is likely to contain the population parameter. Confidence level: the likelihood, expressed as a percentage or a probability, that the interval will contain the population parameter."
    ],
    [
     "State the central limit theorem and write the z formula that follows from it.",
     "The sampling distribution of the sample means approaches a normal distribution as the sample size gets larger, no matter what the shape of the population distribution. This holds especially for sample sizes over 30. If \\(\\bar X\\) is the mean of a sample of size n from a population with mean μ and finite variance σ², then \\[Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\]"
    ]
   ],
   "quiz": [
    {
     "q": "The assignment of value(s) to a population parameter based on a value of the corresponding sample statistics is sample survey.",
     "o": [
      [
       "True",
       "A sample survey is only the collecting of information from a portion of the population. Assigning values to a parameter is estimation."
      ],
      [
       "False",
       "Correct. This is the definition of estimation, not of a sample survey."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023, Q1 (19)"
    },
    {
     "q": "The value(s) assigned to a population parameter based on the value of a sample statistic is called an estimator.",
     "o": [
      [
       "True",
       "The estimator is the sample statistic itself, such as the sample mean. The assigned value has another name."
      ],
      [
       "False",
       "Correct. The assigned value is called an estimate; the statistic used to get it is the estimator."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023, Q1 (20)"
    },
    {
     "q": "The value of a sample statistic that is used to estimate a population parameter is called a point estimate.",
     "o": [
      [
       "True",
       "Correct. This is the lecture definition word for word: one value from the sample stands for the parameter."
      ],
      [
       "False",
       "The sentence is the definition from the slides. An interval estimate would be a range built around this value."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023, Q1 (22)"
    },
    {
     "q": "Estimation is a statement about the value of a population parameter developed for the purpose of testing.",
     "o": [
      [
       "True",
       "Estimation assigns a value to the parameter from a sample. A statement made to be tested is something else."
      ],
      [
       "False",
       "Correct. A statement about a parameter developed for testing is a hypothesis (Lecture 9)."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023, Q1 (23)"
    },
    {
     "q": "The \\((1-\\alpha)100\\%\\) confidence interval for \\(\\mu\\) for large samples is",
     "o": [
      [
       "\\(\\bar x\\pm z\\,\\sigma_{\\bar x}\\) if \\(\\sigma\\) is known",
       "Correct. With \\(\\sigma\\) known the standard error is \\(\\sigma_{\\bar x}=\\frac{\\sigma}{\\sqrt n}\\)."
      ],
      [
       "\\(\\bar x\\pm z\\,s_{\\bar x}\\) if \\(\\sigma\\) is known",
       "\\(s_{\\bar x}\\) uses the sample standard deviation, and it is needed only when \\(\\sigma\\) is not known."
      ],
      [
       "\\(\\bar x\\pm z\\,\\sigma_{\\bar x}\\) if \\(s\\) is known",
       "Knowing \\(s\\) does not give \\(\\sigma\\). With only \\(s\\), the formula must use \\(s_{\\bar x}\\)."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023, Q1 (26)"
    },
    {
     "q": "The standard deviation of a population is 3. A sample of 25 observations selected from this population gave a mean equal to 26.9. The resulting 90% confidence interval (\\(z=1.64\\)) for the population mean is (the sheet misprints the right choice as 25.19 to 27.89; corrected here)",
     "o": [
      [
       "5.19 to 7.89",
       "The middle of this interval is 6.54. A confidence interval is always centred on the sample mean 26.9."
      ],
      [
       "21.59 to 27.89",
       "The two limits are not at the same distance from 26.9: one is 5.31 away and the other 0.99."
      ],
      [
       "25.92 to 27.88",
       "Correct. The error is \\(1.64\\times\\frac{3}{\\sqrt{25}}=0.984\\), so the lower and upper limits are \\(26.9\\pm0.984\\)."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023, Q1 (36)"
    },
    {
     "q": "A random sample of 40 observations is selected from a normal population. The sample mean is 800, and the sample standard deviation is 35. The point estimation for the population mean is",
     "o": [
      [
       "50",
       "50 does not appear in the data at all; it is neither the mean nor the standard deviation."
      ],
      [
       "35",
       "35 is the sample standard deviation, the point estimate of \\(\\sigma\\), not of \\(\\mu\\)."
      ],
      [
       "800",
       "Correct. The point estimate of the population mean is the sample mean."
      ]
     ],
     "a": 2,
     "src": "Sheet 2, Q1 (24)"
    },
    {
     "q": "A random sample of 40 observations is selected from a normal population. The sample mean is 800, and the sample standard deviation is 35. The 95% confidence interval (\\(z=1.96\\)) for the population mean is",
     "o": [
      [
       "\\(789.1\\le\\mu\\le810.8\\)",
       "Correct. \\(1.96\\times\\frac{35}{\\sqrt{40}}=10.85\\), so the limits are 789.15 and 810.85 (the sheet cuts the last digit)."
      ],
      [
       "\\(792.5\\le\\mu\\le807.4\\)",
       "Here the error is about 7.5, too small for 95%: it matches a z of about 1.35, not 1.96."
      ],
      [
       "\\(798.5\\le\\mu\\le801.4\\)",
       "Here the error is about 1.5. Dividing 35 by 40 and not by \\(\\sqrt{40}\\) gives a small error like this (1.7)."
      ]
     ],
     "a": 0,
     "src": "Sheet 2, Q1 (25)"
    },
    {
     "q": "A sample of 36 textbooks has a mean price of $48.40. The standard deviation of all such prices is $4.50. The 90% (\\(z=1.65\\)) confidence interval for the mean price is",
     "o": [
      [
       "$40.98 to $55.83",
       "This uses \\(1.65\\times4.50\\) and forgets to divide by \\(\\sqrt{36}=6\\)."
      ],
      [
       "$46.93 to $49.87",
       "This uses 1.96, the value for 95%. The question gives 1.65 for 90%."
      ],
      [
       "$48.19 to $48.61",
       "This divides 4.50 by 36. The formula divides by the square root of \\(n\\), which is 6."
      ],
      [
       "$47.16 to $49.64",
       "Correct. \\(1.65\\times\\frac{4.50}{6}=1.2375\\), taken from and added to 48.40."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2023, Q6"
    },
    {
     "q": "Weekly wages are normal with mean $455 and standard deviation $60. The probability that the mean wage of a random sample of 36 workers is within $15 of the population mean is (area from 0 to 1.50 is .4332)",
     "o": [
      [
       "0.8664",
       "Correct. Standard error 10, so \\(z=\\pm1.5\\) and \\(0.4332+0.4332=0.8664\\)."
      ],
      [
       "0.1974",
       "This uses \\(z=\\frac{15}{60}=0.25\\) and forgets that the question is about the mean of 36 workers."
      ],
      [
       "0.4332",
       "This is one side only, from 455 to 470. Within $15 covers both sides of the mean."
      ],
      [
       "0.0668",
       "This is one tail outside the interval, \\(0.5-0.4332\\), the chance of a mean above 470."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023, Q8 b"
    },
    {
     "q": "A company has five employees with salaries (in thousands) 17, 24, 35, 35, 43. In the population probability distribution, \\(P(35)\\) is",
     "o": [
      [
       "1/5",
       "This ignores that two employees earn 35. The frequency of 35 is 2."
      ],
      [
       "1/4",
       "This divides by the 4 different values. The division is by \\(N=5\\) employees."
      ],
      [
       "2",
       "2 is the frequency. A probability can never be greater than 1."
      ],
      [
       "2/5",
       "Correct. 35 appears twice out of \\(N=5\\), so \\(P(35)=\\frac{2}{5}\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "How many different samples of size 2 can be taken from a population of 6 values?",
     "o": [
      [
       "12",
       "This is \\(6\\times2\\). The number of samples is a combination, not a product of the two sizes."
      ],
      [
       "15",
       "Correct. \\({}_6C_2=\\frac{6\\times5}{2}=15\\). For example, on the calculator: 6 nCr 2."
      ],
      [
       "30",
       "This is \\(6\\times5\\), which counts every pair twice, once in each order."
      ],
      [
       "36",
       "This is \\(6^2\\); it counts orders separately and lets a member be taken twice."
      ]
     ],
     "a": 1
    },
    {
     "q": "The central limit theorem says that, as the sample size gets larger,",
     "o": [
      [
       "the population distribution becomes normal",
       "The population does not change when we take samples. The theorem is about the sample means."
      ],
      [
       "the sample mean becomes larger",
       "The sample mean stays near \\(\\mu\\). What shrinks is its standard error."
      ],
      [
       "the distribution of the sample means approaches a normal distribution",
       "Correct. This happens no matter what the shape of the population is, especially for sizes over 30."
      ],
      [
       "the standard deviation of the population becomes smaller",
       "\\(\\sigma\\) is fixed. The quantity that gets smaller is \\(\\frac{\\sigma}{\\sqrt n}\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "A population has \\(\\sigma=24\\). For samples of size 64, the standard error of the mean is",
     "o": [
      [
       "0.375",
       "This is \\(\\frac{24}{64}\\), dividing by the sample size itself. The division is by \\(\\sqrt{64}=8\\)."
      ],
      [
       "3",
       "Correct. \\(\\frac{\\sigma}{\\sqrt n}=\\frac{24}{\\sqrt{64}}=\\frac{24}{8}=3\\), the standard deviation of the sample mean."
      ],
      [
       "24",
       "24 is the standard deviation of one observation, not of the mean of 64 observations."
      ],
      [
       "192",
       "This multiplies by \\(\\sqrt{64}\\). Means vary less than single values, so the result must be below 24."
      ]
     ],
     "a": 1
    },
    {
     "q": "With the same sample, the confidence level is raised from 95% to 99%. The confidence interval becomes",
     "o": [
      [
       "narrower, because we are more sure",
       "More confidence needs a larger z, and a larger z makes a larger error."
      ],
      [
       "unchanged, because the sample did not change",
       "\\(\\bar x\\) and \\(n\\) are the same, but z changes from 1.96 to 2.58."
      ],
      [
       "centred on another value",
       "The centre is always the sample mean, and it did not change."
      ],
      [
       "wider, because z is larger",
       "Correct. The error \\(z\\frac{\\sigma}{\\sqrt n}\\) grows with z, so both limits move away from the mean."
      ]
     ],
     "a": 3
    },
    {
     "q": "A 95% confidence interval for \\(\\mu\\) is from 45.2 to 50.8. The sample mean and the error are",
     "o": [
      [
       "48 and 2.8",
       "Correct. The centre is \\(\\frac{45.2+50.8}{2}=48\\) and the error is \\(50.8-48=2.8\\)."
      ],
      [
       "48 and 5.6",
       "5.6 is the full width of the interval. The error is half of it."
      ],
      [
       "45.2 and 5.6",
       "45.2 is the lower limit. The sample mean is in the middle of the interval."
      ],
      [
       "50.8 and 1.96",
       "50.8 is the upper limit, and 1.96 is only the z value, not the error."
      ]
     ],
     "a": 0
    },
    {
     "q": "A confidence interval gives the probability within which the true value of the parameter will lie.",
     "o": [
      [
       "True",
       "The sentence mixes two terms. The interval gives limits such as 84.21 to 87.79, and the probability is the confidence level."
      ],
      [
       "False",
       "Correct. By the course definitions a confidence interval is a range of <b>values</b> within which the parameter is estimated to fall; the <b>probability</b> is the confidence level (for example 95%). (L8, Estimation; course book 7.1.) Warning: this wording is common in question banks where it is counted True, and the student who sat this paper marked True. There is no official key, so we follow the course definition."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Out of hundreds of people. You randomly chose 46 men with a mean of 86 inches (height) with a standard deviation of 6.2 inches. Then, the point estimation of the population mean is equal to 86.",
     "o": [
      [
       "True",
       "Correct. The point estimate of the population mean is the sample mean, \\(\\bar{x}=86\\). (L8, Point estimate)"
      ],
      [
       "False",
       "The sample statistic used to estimate μ is the sample mean itself, and it is given as 86 inches."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Out of hundreds of people, you randomly chose 46 men with a mean of 86 inches (height) with a standard deviation of 6.2 inches. The lower and upper bounds of the 95% (Z = 1.96) confidence limits for the population mean are 84.21 and 87.79.",
     "o": [
      [
       "True",
       "Correct. \\(86\\pm 1.96\\times\\frac{6.2}{\\sqrt{46}}=86\\pm 1.79\\), which gives 84.21 and 87.79. (L8, Confidence interval for large samples)"
      ],
      [
       "False",
       "The error is \\(1.96\\times 0.914=1.79\\). Subtract it from 86 and add it to 86: 84.21 and 87.79, as stated."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "You want to rent an unfurnished one-bedroom apartment in Durham, NC next year. The mean monthly rent for a random sample of 60 apartments advertised on Craig's List (a website that lists apartments for rent) is $1000. Assume a population standard deviation of $200. 95% confidence interval (z=1.96) covers the true mean monthly rent of Durham apartments listed on Craig's List is",
     "o": [
      [
       "($999.96, $1000.03)",
       "This interval is only about 3 cents wide each side; the error is 50.61 dollars."
      ],
      [
       "($974.18, $1025.81)",
       "The error here is 25.82, which is \\(\\frac{200}{\\sqrt{60}}\\) alone: it was not multiplied by 1.96."
      ],
      [
       "($949.39, $1050.61)",
       "Correct. \\(1000\\pm 1.96\\times\\frac{200}{\\sqrt{60}}=1000\\pm 50.61\\), from 949.39 to 1050.61. (L8, Confidence interval for large samples)"
      ],
      [
       "none of these",
       "The right interval is the third choice, so \"none of these\" is not right."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "Suppose that the standard deviation of the tube life for a particular brand of TV picture tube is known to be 500, the operating life of the tubes is assumed to be normally distributed. For a sample of 15, the mean operating life is 8900 hr.<br>the 95% (z=1.96) confidence intervals for the estimating the population mean is 8647 to 9153.",
     "o": [
      [
       "True",
       "Correct. \\(8900\\pm 1.96\\times\\frac{500}{\\sqrt{15}}=8900\\pm 253.03\\): from 8647 to 9153. σ is known and the population is normal, so z is right even with \\(n=15\\). (L8, Confidence interval; course book 7.2, Case I)"
      ],
      [
       "False",
       "The sample is small, but σ is known and the population is normal, so z is allowed and these limits are right."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "Suppose that the standard deviation of the tube life for a particular brand of TV picture tube is known to be 500, the operating life of the tubes is assumed to be normally distributed. For a sample of 15, the mean operating life is 8900 hr.<br>the 90% (z=1.645) confidence intervals for the estimating the population mean is 8687.6 to 9112.3.",
     "o": [
      [
       "True",
       "Correct. \\(8900\\pm 1.645\\times\\frac{500}{\\sqrt{15}}=8900\\pm 212.37\\): from 8687.63 to 9112.37 (the paper cuts the last digit). (L8, Confidence interval)"
      ],
      [
       "False",
       "The upper limit is 9112.37; the paper dropped the last digit without rounding, which does not make the interval wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer"
    },
    {
     "q": "A simple random sample is a sample that is selected in such a way that each member of the population has the same being included in the sample.",
     "o": [
      [
       "True",
       "Correct. This is the lecture definition as the slide prints it; the full meaning is \"the same <b>chance</b> of being included\". The same sentence is marked True in the 2023 revision sheet. (L8, Simple random sample)"
      ],
      [
       "False",
       "The word \"chance\" is missing in the slide too, so the paper copied the definition and means it to be true."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The population distribution is the technique of collecting information from a portion of the population.",
     "o": [
      [
       "True",
       "The sentence gives the definition of a sample survey to another term; a distribution is not a way to collect data."
      ],
      [
       "False",
       "Correct. That technique is a <b>sample survey</b>. The population distribution is the probability distribution of the population data. (L8, Sampling distribution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "A consumer agency that proposes that lawyers' rates are too high wanted to estimate the mean hourly rate for all lawyers in New York City. A sample of 70 lawyers taken from New York City showed that the mean hourly rate charged by them is $203 and the standard deviation of hourly charges is $55.<br>the point estimate of the mean hourly charged for all lawyers in New York City is $203.",
     "o": [
      [
       "True",
       "Correct. The point estimate of μ is the sample mean, $203. (L8, Point estimate)"
      ],
      [
       "False",
       "The sample mean is the value used to estimate the population mean, and here it is $203."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "A consumer agency that proposes that lawyers' rates are too high wanted to estimate the mean hourly rate for all lawyers in New York City. A sample of 70 lawyers taken from New York City showed that the mean hourly rate charged by them is $203 and the standard deviation of hourly charges is $55.<br>a 90% (z=1.65) confidence interval for the mean hourly charges for all lawyers in New York City is 129.15 to 312.85",
     "o": [
      [
       "True",
       "The middle of the printed interval is 221, not 203. An interval for the mean must be centred on the sample mean."
      ],
      [
       "False",
       "Correct. \\(203\\pm 1.65\\times\\frac{55}{\\sqrt{70}}=203\\pm 10.85\\): from <b>192.15 to 213.85</b>. (L8, Confidence interval.) The printed limits have the same digits in another order, so they may be a printing mistake for 192.15 to 213.85; as printed the statement is false."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The time taken to learn an assembly job for a new worker hired in the assembly department of a company is normally distributed with mean of 80 hours and a standard deviation of 6 hours. If a random sample of 16 new workers is drawn at random then (table: areas from 0 to z are .4082 for 1.33, .4901 for 2.33 and .4962 for 2.67)<br>the probability that the mean time taken to learn this job between 76 and 78 hours is 0.09.",
     "o": [
      [
       "True",
       "Correct. \\(\\frac{\\sigma}{\\sqrt{n}}=\\frac{6}{4}=1.5\\); \\(z_1=-2.67,\\ z_2=-1.33\\). Both are on the left side: \\(0.4962-0.4082=0.0880\\approx 0.09\\). (L8, Sampling distribution)"
      ],
      [
       "False",
       "Both limits are below the mean, so subtract the two table areas: 0.088, which rounds to 0.09."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The time taken to learn an assembly job for a new worker hired in the assembly department of a company is normally distributed with mean of 80 hours and a standard deviation of 6 hours. If a random sample of 16 new workers is drawn at random then (table: areas from 0 to z are .4082 for 1.33, .4901 for 2.33 and .4962 for 2.67)<br>the probability that the mean time taken to learn this job within 4 hours of the population mean is 0.4962.",
     "o": [
      [
       "True",
       "0.4962 is only the half from 80 to 84. \"Within 4 hours\" takes both sides of the mean."
      ],
      [
       "False",
       "Correct. Within 4 hours means from 76 to 84: \\(P(-2.67\\lt Z\\lt 2.67)=2\\times 0.4962=0.9924\\). (L8, same type as Question 8 b of the 2023 revision)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The time taken to learn an assembly job for a new worker hired in the assembly department of a company is normally distributed with mean of 80 hours and a standard deviation of 6 hours. If a random sample of 16 new workers is drawn at random then (table: areas from 0 to z are .4082 for 1.33, .4901 for 2.33 and .4962 for 2.67)<br>the probability that the mean time taken to learn this job more than the population mean by at least 3.5 hours is 0.01.",
     "o": [
      [
       "True",
       "Correct. \\(P(\\bar{x}\\ge 83.5)\\): \\(z=\\frac{3.5}{1.5}=2.33\\), so \\(0.5-0.4901=0.0099\\approx 0.01\\). (L8, Sampling distribution)"
      ],
      [
       "False",
       "The right tail beyond z = 2.33 is 0.0099, which is 0.01 to two decimals, so the statement is right."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "A sampling distribution is the probability distribution of a sample statistics.",
     "o": [
      [
       "True",
       "Correct. In general, the probability distribution of a sample statistic is called its sampling distribution. (L8, Sampling distribution)"
      ],
      [
       "False",
       "The distribution of the data themselves is the population distribution; for a statistic it is the sampling distribution."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    }
   ]
  },
  {
   "n": 9,
   "title": "Tests of Hypothesis",
   "notes": [
    {
     "h": "What a hypothesis is: null and alternative",
     "pts": [
      "<b>Hypothesis:</b> a statement about the value of a <b>population parameter</b> developed for the purpose of testing. Slide example: \"The mean monthly income for systems analysts is 3625.\"",
      "<b>Hypothesis testing</b> (book): a procedure based on sample evidence and probability theory to determine whether the hypothesis is a reasonable statement. We only have a sample, but the statement is about the whole population.",
      "<b>Null hypothesis \\(H_0\\):</b> a claim (or statement) about a population parameter that is <b>assumed to be true until it is declared false</b>.",
      "<b>Alternative hypothesis \\(H_1\\):</b> a claim about a population parameter that will be true <b>if the null hypothesis is false</b>. So when \\(H_0\\) is rejected, \\(H_1\\) is accepted.",
      "<b>Where does \"equal\" go? Always in \\(H_0\\).</b> \\(H_0\\) carries \\(=\\), \\(\\ge\\) or \\(\\le\\). \\(H_1\\) carries \\(\\ne\\), \\(\\lt\\) or \\(\\gt\\). An option that puts \\(\\lt\\) or \\(\\gt\\) in \\(H_0\\) is wrong.",
      "The hypotheses are about \\(\\mu\\) or \\(p\\), <b>never about the sample</b>: \\(H_0:\\bar{x}=50\\) is not a hypothesis, because \\(\\bar{x}\\) is already known from the sample."
     ]
    },
    {
     "h": "Type I error, Type II error and the significance level",
     "pts": [
      "The table shows the four cases: our decision (rows) against the actual situation (columns). Two cells are correct decisions and two are errors.",
      "<b>Type I error:</b> occurs when a <b>true</b> null hypothesis is <b>rejected</b>. \\(\\alpha\\) is the probability of committing this error, and \\(\\alpha\\) is the <b>significance level</b> of the test.",
      "<b>Type II error:</b> occurs when a <b>false</b> null hypothesis is <b>not rejected</b>. \\(\\beta\\) is the probability of committing this error.",
      "<b>The book's picture is a court:</b> \\(H_0\\) = the defendant is innocent. Type I = convict an innocent person. Type II = acquit a guilty person.",
      "<b>Confidence and significance:</b> confidence level \\(=1-\\alpha\\). So 95% confidence is \\(\\alpha=0.05\\), 98% is 0.02 and 99% is 0.01. An exam may give either one."
     ],
     "table": [
      [
       "Decision",
       "\\(H_0\\) is true",
       "\\(H_0\\) is false"
      ],
      [
       "Do not reject \\(H_0\\)",
       "Correct decision",
       "Type II or \\(\\beta\\) error"
      ],
      [
       "Reject \\(H_0\\)",
       "Type I or \\(\\alpha\\) error",
       "Correct decision"
      ]
     ],
     "fig": [
      "st-court"
     ],
     "figAt": {
      "st-court": 3
     },
     "figH": {
      "st-court": "The court: try cases and count the two errors"
     }
    },
    {
     "h": "Two-tailed, left-tailed and right-tailed tests",
     "pts": [
      "<b>The alternative hypothesis decides the type of test.</b> Look at the sign in \\(H_1\\): it points to the rejection region. \\(\\lt\\) points left, \\(\\gt\\) points right, \\(\\ne\\) means both tails.",
      "<b>One-tailed test:</b> one rejection region (left or right). <b>Two-tailed test:</b> two rejection regions, and \\(\\alpha\\) is divided equally: \\(\\alpha/2\\) in each tail.",
      "<b>Two-tailed words:</b> \"is different from\", \"has changed\", \"is not\", \"whether or not it equals\". The J S Company slide notes the keyword \"has changed\".",
      "<b>Statements that contain equality go to \\(H_0\\):</b> \"at least 65\" is \\(\\mu\\ge 65\\), so \\(H_1:\\mu\\lt 65\\) (left-tailed). \"Not more than 10\", \"at most 10\" is \\(\\mu\\le 10\\), so \\(H_1:\\mu\\gt 10\\) (right-tailed). \"40% or more\" is \\(p\\ge 0.40\\), so \\(H_1:p\\lt 0.40\\).",
      "<b>Statements without equality go to \\(H_1\\):</b> \"has increased\", \"taller than\", \"over 22\", \"higher than 600\" are \\(\\gt\\), so right-tailed. \"Has decreased\", \"less than\" are \\(\\lt\\), so left-tailed.",
      "<b>Same thing written two ways:</b> the book writes \\(H_0:\\mu=\\mu_0\\) even for a one-tailed test; the slides write \\(\\ge\\) or \\(\\le\\). Both are right. The number put in the formula is the same."
     ],
     "table": [
      [
       "",
       "Two-tailed",
       "Left-tailed",
       "Right-tailed"
      ],
      [
       "Sign in \\(H_0\\)",
       "\\(=\\)",
       "\\(=\\) or \\(\\ge\\)",
       "\\(=\\) or \\(\\le\\)"
      ],
      [
       "Sign in \\(H_1\\)",
       "\\(\\ne\\)",
       "\\(\\lt\\)",
       "\\(\\gt\\)"
      ],
      [
       "Rejection region",
       "In both tails",
       "In the left tail",
       "In the right tail"
      ]
     ],
     "fig": [
      "st-tails"
     ],
     "figAt": {
      "st-tails": 1
     },
     "figH": {
      "st-tails": "The sign in H₁ and α move the rejection region"
     }
    },
    {
     "h": "Critical value, test statistic and the five steps",
     "pts": [
      "<b>Test statistic</b> (observed value of z or t, \\(z_{cal}\\)): a value determined from <b>sample information</b>, used to determine whether to reject \\(H_0\\). It is the rule or formula of the test: \\[\\frac{\\text{observed}-\\text{expected}}{\\text{standard error}}\\] where the standard error of the mean is \\(\\sigma/\\sqrt{n}\\).",
      "<b>Critical value</b> (critical point, \\(z_{tab}\\)): the point where the null hypothesis gets rejected. It separates the rejection region from the non-rejection region and comes from a <b>table</b>, not from the sample.",
      "<b>The five steps (tests lecture):</b><br>Step 1: state \\(H_0\\) and \\(H_1\\).<br>Step 2: select the level of significance.<br>Step 3: select the test statistic (and calculate it).<br>Step 4: formulate the decision rule.<br>Step 5: make a decision and interpret the result.",
      "<b>The same steps in the small-samples file and the ANOVA lecture:</b> 1 state the hypotheses; 2 select the distribution to use; 3 determine the rejection and non-rejection regions; 4 calculate the value of the test statistic; 5 make a decision. Either list is accepted course wording.",
      "<b>Decision rule, two-tailed:</b> reject \\(H_0\\) if \\(|z_{cal}|\\gt z_{\\alpha/2}\\).<br><b>Right-tailed:</b> reject if \\(z_{cal}\\gt z_{\\alpha}\\).<br><b>Left-tailed:</b> reject if \\(z_{cal}\\lt -z_{\\alpha}\\).",
      "<b>Watch the sign.</b> The slides compare \\(|z_{cal}|\\) with \\(z_{tab}\\) in one-tailed examples too. That works only when \\(z_{cal}\\) is on the side \\(H_1\\) points to. If \\(H_1:\\mu\\gt 10\\) and \\(z_{cal}=-4\\), do <b>not</b> reject \\(H_0\\) ‡.",
      "<b>How to write the decision:</b> \"Reject \\(H_0\\) and accept \\(H_1\\)\", or \"Do not reject (fail to reject) \\(H_0\\)\". Not rejecting means the sample did not give enough evidence; it does not prove that \\(H_0\\) is true ‡."
     ]
    },
    {
     "h": "Finding the critical value in the tables",
     "pts": [
      "<b>From the normal table (areas from 0 to z).</b> One-tailed: look inside the table for \\(0.5-\\alpha\\). Two-tailed: look for \\(0.5-\\alpha/2\\). Then read z from the edges.",
      "<b>Slide example, \\(\\alpha=0.01\\) two-tailed:</b> \\(0.01/2=0.005\\) and \\(0.5-0.005=0.4950\\). The slide marks 0.4951 in the table (row 2.5, column 0.08; 0.4949 at 2.57 is just as close), so \\(z=\\pm 2.58\\).",
      "<b>\\(\\alpha=0.05\\) one-tailed:</b> \\(0.5-0.05=0.4500\\) lies exactly between 1.64 (.4495) and 1.65 (.4505). The course uses 1.64, 1.645 and 1.65 in different places. Use the value the question gives.",
      "<b>From the t table</b> you need two things: \\(\\alpha\\) and the degrees of freedom \\(df=n-1\\). The course file has two pages, one for one-tailed and one for two-tailed tests. Example: \\(n=25\\), \\(\\alpha=0.01\\) two-tailed, \\(df=24\\): \\(t=\\pm 2.797\\).",
      "<b>If your \\(\\alpha\\) is not in the two-tailed page,</b> use the one-tailed page with \\(\\alpha/2\\). Example: two-tailed 0.02 has no column, so read one-tailed 0.01: at \\(df=25\\) it is 2.485.",
      "The table above collects the common z values, read from the course's normal table. A left-tailed test takes the same number with a minus sign."
     ],
     "table": [
      [
       "\\(\\alpha\\)",
       "z, one-tailed",
       "z, two-tailed"
      ],
      [
       "0.10",
       "1.28",
       "1.645"
      ],
      [
       "0.05",
       "1.645",
       "1.96"
      ],
      [
       "0.03",
       "1.88",
       "2.17"
      ],
      [
       "0.02",
       "2.05",
       "2.33"
      ],
      [
       "0.01",
       "2.33",
       "2.58"
      ]
     ],
     "fig": [
      "st-crit-table"
     ],
     "figAt": {
      "st-crit-table": 3
     },
     "figH": {
      "st-crit-table": "From α to the critical value, inside the table"
     }
    },
    {
     "h": "Decision guide: which test do I use?",
     "pts": [
      "<b>Slide rule.</b> Use the <b>Z-distribution</b> if the population standard deviation is known <b>or</b> the sample is greater than 30. Use the <b>t-distribution</b> if the population standard deviation is unknown <b>and</b> the sample is less than 30.",
      "<b>Ask in this order:</b> (1) A mean or a percentage? A percentage means the proportion test. (2) If a mean, is \\(\\sigma\\) of the <b>population</b> given? If yes, z. (3) If only the sample's \\(s\\) is given, look at n: more than 30 is z, less than 30 is t.",
      "<b>How to know \\(\\sigma\\) from \\(s\\):</b> \"the population standard deviation is\", \"the standard deviation of <b>all</b> such calls\", \"is known to be\" mean \\(\\sigma\\). \"A sample of 25 showed a mean of 46 <b>with a standard deviation of</b> 5\" means \\(s\\).",
      "<b>Exactly n = 30:</b> the lecture says z for \\(n\\gt 30\\) and t for \\(n\\lt 30\\); the revision sheet writes \"large\" as \\(n\\ge 30\\). Following the revision sheet, \\(n=30\\) is large, so z.",
      "<b>Two samples?</b> The course has no test for the difference of two means or two proportions: not in the lectures, the sheets, the book chapter or the past papers we have. It goes from one sample straight to three or more means (ANOVA)."
     ],
     "table": [
      [
       "Question is about",
       "Condition",
       "Use"
      ],
      [
       "one mean",
       "\\(\\sigma\\) known (normal population if n is small)",
       "\\(z=\\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}}\\)"
      ],
      [
       "one mean",
       "\\(\\sigma\\) unknown, \\(n\\gt 30\\)",
       "\\(z=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\)"
      ],
      [
       "one mean",
       "\\(\\sigma\\) unknown, \\(n\\lt 30\\), normal population",
       "\\(t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\), \\(df=n-1\\)"
      ],
      [
       "one proportion",
       "\\(np\\gt 5\\) and \\(nq\\gt 5\\)",
       "\\(z=\\frac{\\hat{p}-p}{\\sqrt{pq/n}}\\)"
      ],
      [
       "three or more means",
       "normal populations, same variance",
       "ANOVA, \\(F\\) (Lecture 10)"
      ]
     ],
     "fig": [
      "st-which-test"
     ],
     "figAt": {
      "st-which-test": 1
     },
     "figH": {
      "st-which-test": "Three questions choose the test"
     }
    },
    {
     "h": "Large samples with z: the three short slide examples",
     "pts": [
      "<b>Two-tailed.</b> \\(H_0:\\mu=50\\), \\(H_1:\\mu\\ne 50\\), \\(\\bar{x}=49\\), \\(\\sigma=5\\), \\(n=36\\), \\(\\alpha=0.05\\) (\\(z=1.96\\)). \\[z=\\frac{49-50}{5/\\sqrt{36}}=\\frac{-1}{0.8333}=-1.2\\] \\(|-1.2|=1.2\\) is not greater than 1.96, so <b>do not reject \\(H_0\\)</b>.",
      "<b>Right-tailed.</b> \\(H_0:\\mu\\le 10\\), \\(H_1:\\mu\\gt 10\\), \\(\\bar{x}=12\\), \\(\\sigma=3\\), \\(n=36\\), \\(\\alpha=0.02\\) (\\(z=2.05\\)). \\[z=\\frac{12-10}{3/\\sqrt{36}}=\\frac{2}{0.5}=4\\] \\(4\\gt 2.05\\), so <b>reject \\(H_0\\), accept \\(H_1\\)</b>.",
      "<b>Left-tailed.</b> \\(H_0:\\mu\\ge 220\\), \\(H_1:\\mu\\lt 220\\), \\(\\bar{x}=215\\), standard deviation 15, \\(n=64\\), \\(\\alpha=0.03\\) (\\(z=1.88\\)). \\[z=\\frac{215-220}{15/\\sqrt{64}}=\\frac{-5}{1.875}=-2.67\\] \\(-2.67\\lt -1.88\\), so <b>reject \\(H_0\\), accept \\(H_1\\)</b>. The slide cuts the value to −2.66 ‡.",
      "<b>Slide slip:</b> the solution slide of the third example repeats \"mean 12, σ = 3, n = 36\" from the example before it. The question and the calculation use 215, 15 and 64, and these are the right data ‡.",
      "<b>Printing mistake in the 2023 revision sheet, Question 11</b> (the two-tailed example with \\(\\mu=50\\)): it writes \"reject \\(H_0\\) if \\(Z_{cal}\\lt Z_{tab}\\)\", which is reversed. The right rule is: reject \\(H_0\\) if \\(|Z_{cal}|\\gt Z_{tab}\\). Its final decision, do not reject \\(H_0\\), is right ‡."
     ],
     "table": [
      [
       "",
       "\\(H_1:\\mu\\ne 50\\)",
       "\\(H_1:\\mu\\gt 10\\)",
       "\\(H_1:\\mu\\lt 220\\)"
      ],
      [
       "\\(\\bar{x}\\)",
       "49",
       "12",
       "215"
      ],
      [
       "standard deviation",
       "5",
       "3",
       "15"
      ],
      [
       "n",
       "36",
       "36",
       "64"
      ],
      [
       "\\(\\alpha\\)",
       "0.05",
       "0.02",
       "0.03"
      ],
      [
       "\\(z_{tab}\\)",
       "\\(\\pm1.96\\)",
       "2.05",
       "\\(-1.88\\)"
      ],
      [
       "\\(z_{cal}\\)",
       "\\(-1.2\\)",
       "4",
       "\\(-2.67\\)"
      ],
      [
       "Decision",
       "do not reject \\(H_0\\)",
       "reject \\(H_0\\)",
       "reject \\(H_0\\)"
      ]
     ]
    },
    {
     "h": "Two-tailed word problems with z: 50.1, Vodafone calls, J S Company desks",
     "pts": [
      "<b>Mean 50.1.</b> A normal population is believed to have mean 50.1. A sample of 36 has mean 53.2, the population standard deviation is 4, and \\(\\alpha=0.05\\) (\\(z=1.96\\)). The alternative is \"not equal to 50.1\". \\[H_0:\\mu=50.1,\\quad H_1:\\mu\\ne 50.1\\] \\[z=\\frac{53.2-50.1}{4/\\sqrt{36}}=\\frac{3.1}{0.6667}=4.65\\] \\(4.65\\gt 1.96\\): <b>reject \\(H_0\\) and accept \\(H_1\\)</b>.",
      "<b>Vodafone calls.</b> The mean call was 12.44 minutes in 2009. A sample of 150 calls has mean 13.71; the standard deviation of <b>all</b> such calls is 2.65. Is the current mean different from 12.44? \\[H_0:\\mu=12.44,\\quad H_1:\\mu\\ne 12.44\\] \\[z=\\frac{13.71-12.44}{2.65/\\sqrt{150}}=\\frac{1.27}{0.2164}=5.87\\] \\(5.87\\gt 2.58\\): <b>reject \\(H_0\\)</b>. The mean length of current calls is different from 12.44 minutes.",
      "<b>Slide slips in the Vodafone example:</b> the question says 2%, but the solution uses \\(\\alpha=0.01\\) and 2.58. For 2% two-tailed the critical value is \\(\\pm 2.33\\) (area 0.4900). The decision line also copies \"4.65 &gt; 1.96\" from the example before; it must be \\(5.87\\gt 2.58\\). The decision is <b>reject</b> in every case ‡.",
      "<b>J S Company desks.</b> Weekly production of the Model A325 desk is normal with mean 200 and \\(\\sigma=16\\). New methods were introduced and new employees hired. Has production <b>changed</b>? \\(n=50\\), \\(\\bar{x}=203.5\\), confidence 99%.<br>Step 1: \\(H_0:\\mu=200\\), \\(H_1:\\mu\\ne 200\\).<br>Step 2: \\(\\alpha=0.01\\), \\(0.01/2=0.005\\), \\(0.5-0.005=0.4950\\), so \\(z=\\pm 2.58\\).<br>Step 3: z, because \\(\\sigma\\) is known.",
      "Step 4: reject \\(H_0\\) if \\(|z|\\gt z_{\\alpha/2}\\): \\[\\left|\\frac{203.5-200}{16/\\sqrt{50}}\\right|=\\frac{3.5}{2.2627}=1.55\\] Step 5: 1.55 is not greater than 2.58, so <b>\\(H_0\\) is not rejected</b>. We conclude that the population mean is not different from 200: the sample does not show that the production rate has changed from 200 per week."
     ]
    },
    {
     "h": "One-tailed word problems with z: school nurse, SAT, diet program",
     "pts": [
      "<b>School nurse (slides).</b> The average height of a 7th grader five years ago was 145 cm, standard deviation 20 cm. The nurse thinks it has <b>increased</b>. 200 students have mean 147. \\[H_0:\\mu\\le 145,\\quad H_1:\\mu\\gt 145\\] \\[z=\\frac{147-145}{20/\\sqrt{200}}=\\frac{2}{1.4142}=1.414\\] At 0.05 (\\(z=1.645\\)): \\(1.414\\lt 1.645\\), so <b>fail to reject \\(H_0\\)</b>. The data do not prove that they are taller now.",
      "<b>SAT (revision sheet).</b> Do girls score <b>higher than 600</b> on average? \\(n=20\\), \\(\\bar{x}=641\\), standard deviation for girls' scores 100. \\[H_0:\\mu\\le 600,\\quad H_1:\\mu\\gt 600\\] \\[z=\\frac{641-600}{100/\\sqrt{20}}=\\frac{41}{22.36}=1.833\\] \\(1.833\\gt 1.645\\): <b>reject \\(H_0\\)</b>, girls score better than 600 on average.",
      "<b>Why z with only 20 girls?</b> The sheet asks for the \"Z-test statistic\", and 100 is read as the standard deviation of <b>all</b> girls' scores, so \\(\\sigma\\) is known. This needs normally distributed scores ‡. If 100 came from the sample, the test would be t with \\(df=19\\) (critical 1.729) and the decision would be the same ‡.",
      "<b>Diet program (Sheet 2, 7 points).</b> Participants are expected to lose <b>over 22</b> pounds. 56 participants: mean 23.5, \\(s=10.2\\), \\(\\alpha=0.05\\) (\\(z=1.64\\)). \\[H_0:\\mu\\le 22,\\quad H_1:\\mu\\gt 22\\] \\(n=56\\gt 30\\), so z with \\(s\\): \\[z=\\frac{23.5-22}{10.2/\\sqrt{56}}=\\frac{1.5}{1.3630}=1.10\\] \\(1.10\\lt 1.64\\): <b>do not reject \\(H_0\\)</b>. The brochure's statement cannot be substantiated (supported) by these findings.",
      "<b>The sample mean alone decides nothing.</b> 23.5 is above 22 and 147 is above 145, but the difference is small next to the standard error, so it can be chance."
     ],
     "fig": [
      "st-steps-z"
     ],
     "figAt": {
      "st-steps-z": 4
     },
     "figH": {
      "st-steps-z": "Five steps, nine examples with z: choose one"
     }
    },
    {
     "h": "Small samples: the t test",
     "pts": [
      "<b>Conditions for the t distribution (all three):</b><br>1. The sample size is small, \\(n\\lt 30\\).<br>2. The population from which the sample is taken is approximately <b>normally distributed</b>.<br>3. The population standard deviation is <b>unknown</b>.",
      "The procedure is the same five steps. The only difference is the t distribution in place of the normal distribution, with \\[t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}},\\qquad df=n-1\\]",
      "<b>Age of CEOs (two-tailed).</b> The mean age was 48 in 1991. A sample of 25 CEOs has mean 46, \\(s=5\\); ages are approximately normal; \\(\\alpha=0.01\\). Is the current mean <b>different</b>?<br>Step 1: \\(H_0:\\mu=48\\), \\(H_1:\\mu\\ne 48\\).<br>Step 2: n is small, the population is normal, \\(\\sigma\\) is unknown: use t.<br>Step 3: area in each tail \\(=0.01/2=0.005\\), \\(df=25-1=24\\), so the critical values are \\(-2.797\\) and \\(2.797\\).",
      "Step 4: \\[t=\\frac{46-48}{5/\\sqrt{25}}=\\frac{-2}{1}=-2\\] Step 5: \\(-2\\) is between \\(-2.797\\) and \\(2.797\\), the non-rejection region. <b>We fail to reject \\(H_0\\)</b>: the current mean age is not different from that of 1991.",
      "<b>Never Die batteries (left-tailed).</b> The company claims its batteries are good, on average, for <b>at least 65</b> months. 15 batteries: mean 63, \\(s=2\\); battery life is approximately normal; \\(\\alpha=0.05\\).<br>Step 1: \\(H_0:\\mu\\ge 65\\), \\(H_1:\\mu\\lt 65\\).<br>Step 2: t (small n, normal, \\(\\sigma\\) unknown).<br>Step 3: the whole 0.05 is in the left tail, \\(df=14\\), critical value \\(-1.761\\).",
      "Step 4: \\[t=\\frac{63-65}{2/\\sqrt{15}}=\\frac{-2}{0.5164}=-3.873\\] Step 5: \\(-3.873\\lt -1.761\\), in the rejection region. <b>Reject \\(H_0\\)</b>: the company's claim is not supported.",
      "<b>Common mistake:</b> using df = n instead of \\(n-1\\), or reading the two-tailed page for a one-tailed test."
     ]
    },
    {
     "h": "Two more t examples: the production line and walking age",
     "pts": [
      "<b>Production line (slide question left without a solution).</b> The administration wishes to test whether the average number of units <b>varies</b> from 60: \\(n=26\\), \\(\\bar{x}=56.42\\), \\(\\mu=60\\), \\(S=10.04\\), \\(\\alpha=0.02\\).<br>Hypotheses: \\(H_0:\\mu=60\\), \\(H_1:\\mu\\ne 60\\). \\(n\\lt 30\\) and only \\(S\\) is known, so t (the population is taken as normal).",
      "Critical value: \\(0.02/2=0.01\\) in each tail, \\(df=25\\), so \\(\\pm 2.485\\). \\[t=\\frac{56.42-60}{10.04/\\sqrt{26}}=\\frac{-3.58}{1.9690}=-1.82\\] \\(-1.82\\) is between \\(-2.485\\) and \\(2.485\\): <b>do not reject \\(H_0\\)</b> ‡ (our solution).",
      "<b>Walking age (book).</b> The claim is a mean of 12.5 months. 18 children: mean 12.9, \\(s=0.80\\), normal population, \\(\\alpha=0.01\\), alternative \"different from 12.5\". \\[H_0:\\mu=12.5,\\quad H_1:\\mu\\ne 12.5\\] \\[t=\\frac{12.9-12.5}{0.80/\\sqrt{18}}=\\frac{0.4}{0.1886}=2.121\\]",
      "\\(df=17\\), two-tailed 0.01: the critical values are \\(\\pm 2.898\\). \\(2.121\\lt 2.898\\): <b>do not reject \\(H_0\\)</b>. The book prints 2.567, which is the <b>one-tailed</b> 0.01 value, and it prints 12.19 for 12.9 in the formula. The decision does not change ‡."
     ],
     "fig": [
      "st-steps-t"
     ],
     "figAt": {
      "st-steps-t": 3
     },
     "figH": {
      "st-steps-t": "The same five steps with t: four examples"
     }
    },
    {
     "h": "Test of a population proportion (large samples)",
     "pts": [
      "<b>When:</b> the question gives a percentage or a count \"x out of n\". \\(p\\) = the hypothesized population proportion (from \\(H_0\\)), \\(q=1-p\\), \\(\\hat{p}=x/n\\) = the sample proportion (the book writes \\(\\bar{p}\\)).",
      "<b>Condition:</b> the sample is considered large when \\(np\\) and \\(nq\\) are <b>both greater than 5</b> (the book: at least 5). Then \\(\\hat{p}\\) is approximately normal with mean \\(p\\) and standard deviation \\(\\sqrt{pq/n}\\), so we use z.",
      "<b>Test statistic:</b> \\[z=\\frac{\\hat{p}-p}{\\sqrt{pq/n}}\\] Under the root use \\(p\\) from \\(H_0\\), <b>not</b> \\(\\hat{p}\\).",
      "<b>Crest toothpaste (two-tailed).</b> Crest had 31.2% of the market. In a sample of 400 people, 29% use it. Is the share <b>different</b> now? \\(\\alpha=0.01\\). \\[H_0:p=0.312,\\quad H_1:p\\ne 0.312\\] \\(np=400(0.312)=124.8\\gt 5\\), \\(nq=400(0.688)=275.2\\gt 5\\). Critical values \\(\\pm 2.58\\). \\[z=\\frac{0.29-0.312}{\\sqrt{(0.312)(0.688)/400}}=\\frac{-0.022}{0.0232}=-0.95\\] \\(-0.95\\) lies between \\(-2.58\\) and 2.58: <b>fail to reject \\(H_0\\)</b>.",
      "<b>Calculator chips (right-tailed).</b> A good machine makes <b>not more than 4%</b> defective chips. 14 of 200 chips are defective. Does it need an adjustment? \\(\\alpha=0.05\\). \\[H_0:p\\le 0.04,\\quad H_1:p\\gt 0.04\\] \\(\\hat{p}=14/200=0.07\\); \\(np=8\\gt 5\\), \\(nq=192\\gt 5\\). Critical value 1.65 (area \\(0.5-0.05=0.4500\\)). \\[z=\\frac{0.07-0.04}{\\sqrt{(0.04)(0.96)/200}}=\\frac{0.03}{0.0139}=2.16\\] \\(2.16\\gt 1.65\\): <b>reject \\(H_0\\)</b>, the machine needs an adjustment.",
      "Two notes on the chips slide: it prints 0.096 under the root where \\(q=0.96\\) is meant, and without rounding the standard error first, z is 2.17. The result 2.16 is the course's number; both reject ‡.",
      "<b>Governor's election (book, left-tailed).</b> He needs <b>at least 80%</b> of the votes. In a survey of 2000, 1550 plan to vote for him. \\(\\alpha=0.05\\). \\[H_0:p\\ge 0.80,\\quad H_1:p\\lt 0.80\\] \\[\\hat{p}=\\frac{1550}{2000}=0.775\\] \\[z=\\frac{0.775-0.80}{\\sqrt{(0.80)(0.20)/2000}}=\\frac{-0.025}{0.00894}=-2.80\\] The critical value of a left-tailed test at 0.05 is \\(-1.645\\). \\(-2.80\\lt -1.645\\): <b>reject \\(H_0\\)</b>; the evidence does not support his return.",
      "The book prints \\(-2.79\\) and draws two tails with \\(\\pm 1.96\\). Its \\(H_1\\) is \\(\\lt\\), so only the left tail with \\(-1.645\\) is right ‡.",
      "<b>Printing mistake in the 2023 revision sheet, Question 15</b> (Crest): it prints \\(nq=400(0.988)\\). The right number is \\(q=1-0.312=0.688\\), and the result 275.2 is right ‡."
     ],
     "fig": [
      "st-steps-p"
     ],
     "figAt": {
      "st-steps-p": 6
     },
     "figH": {
      "st-steps-p": "The same five steps for a percentage"
     }
    },
    {
     "h": "The p-value (book only)",
     "pts": [
      "<b>p-value:</b> the probability of observing a sample value as extreme as, or more extreme than, the value observed, given that the null hypothesis is true.",
      "<b>Rule:</b> reject \\(H_0\\) if \\(p\\text{-value}\\lt\\alpha\\). Do not reject \\(H_0\\) if \\(p\\text{-value}\\ge\\alpha\\).",
      "<b>How to get it from the z table:</b> one-tailed: \\(0.5-\\text{area of }|z|\\). Two-tailed: \\(2(0.5-\\text{area of }|z|)\\) ‡. (One-tailed: when z is on the side of \\(H_1\\).)",
      "<b>Sweden Food Corporation.</b> New workers took 90 minutes on average to learn a job. On a new machine, 20 workers took 85 on average; times are normal with population standard deviation 7; \\(\\alpha=0.01\\). Is the mean <b>different</b>? \\[H_0:\\mu=90,\\quad H_1:\\mu\\ne 90\\] \\[z=\\frac{85-90}{7/\\sqrt{20}}=\\frac{-5}{1.5652}=-3.19\\] z is used although \\(n=20\\), because \\(\\sigma\\) is known and the population is normal.",
      "Critical values \\(\\pm 2.58\\): \\(-3.19\\) is in the rejection region, so <b>reject \\(H_0\\)</b>. The book asks for the p-value but does not print it: the area for 3.19 is 0.4993, so \\[p=2(0.5-0.4993)=0.0014\\] \\(0.0014\\lt 0.01\\): reject, the same decision ‡."
     ],
     "fig": [
      "st-pvalue"
     ],
     "figAt": {
      "st-pvalue": 2
     },
     "figH": {
      "st-pvalue": "The p-value is an area: move z"
     }
    },
    {
     "h": "Solving it in the exam: a short plan and the common mistakes",
     "pts": [
      "<b>Before calculating, write the data line:</b> \\(\\mu=\\ldots,\\ n=\\ldots,\\ \\bar{x}=\\ldots,\\ \\sigma\\) or \\(s=\\ldots,\\ \\alpha=\\ldots\\) The number that the claim gives is \\(\\mu\\) (or \\(p\\)); the number \"found in the sample\" is \\(\\bar{x}\\) (or \\(\\hat{p}\\)).",
      "<b>Then the five steps with a last sentence in words</b> that answers the question asked: \"there is enough evidence that...\", or \"there is not enough evidence that...\".",
      "<b>Mistake 1:</b> forgetting \\(\\sqrt{n}\\). The denominator is \\(\\sigma/\\sqrt{n}\\), not \\(\\sigma\\).",
      "<b>Mistake 2:</b> splitting \\(\\alpha\\) in a one-tailed test, or not splitting it in a two-tailed test.",
      "<b>Mistake 3:</b> saying \"accept \\(H_1\\)\" when z is not in the rejection region. Outside the rejection region the answer is \"do not reject \\(H_0\\)\".",
      "<b>Mistake 4:</b> putting the claim in \\(H_0\\) without looking at its sign. \"Over 22\" has no equality, so it is \\(H_1\\); \"at least 65\" has equality, so it is \\(H_0\\)."
     ]
    }
   ],
   "cards": [
    [
     "Hypothesis",
     "A statement about the value of a population parameter developed for the purpose of testing."
    ],
    [
     "Null hypothesis H0",
     "A claim about a population parameter that is assumed to be true until it is declared false. It carries the equality sign: =, ≥ or ≤."
    ],
    [
     "Alternative hypothesis H1",
     "A claim about a population parameter that will be true if the null hypothesis is false. It carries ≠, < or >."
    ],
    [
     "Type I error",
     "Rejecting a true null hypothesis. Its probability is α."
    ],
    [
     "Type II error",
     "Not rejecting a false null hypothesis. Its probability is β."
    ],
    [
     "Significance level α",
     "The probability of rejecting the null hypothesis when it is true (the probability of a Type I error). α = 1 − confidence level."
    ],
    [
     "Critical value",
     "The point where the null hypothesis gets rejected. It separates the rejection and non-rejection regions and is read from a table."
    ],
    [
     "Test statistic",
     "A value determined from sample information, used to determine whether to reject the null hypothesis."
    ],
    [
     "Two-tailed test: signs and region",
     "\\(H_0\\) has \\(=\\), \\(H_1\\) has \\(\\ne\\). Rejection region in both tails, α/2 in each. Reject if \\(|z|\\gt z_{\\alpha/2}\\)."
    ],
    [
     "Left-tailed test: signs and region",
     "\\(H_0\\) has \\(=\\) or \\(\\ge\\), \\(H_1\\) has \\(\\lt\\). Rejection region in the left tail. Reject if \\(z\\lt -z_{\\alpha}\\)."
    ],
    [
     "Right-tailed test: signs and region",
     "\\(H_0\\) has \\(=\\) or \\(\\le\\), \\(H_1\\) has \\(\\gt\\). Rejection region in the right tail. Reject if \\(z\\gt z_{\\alpha}\\)."
    ],
    [
     "The five steps of a test of hypothesis",
     "1. State H0 and H1. 2. Select the level of significance. 3. Select the test statistic. 4. Formulate the decision rule. 5. Make a decision and interpret the result."
    ],
    [
     "When do we use z for a mean?",
     "When σ is known, or when the sample is greater than 30: \\(z=\\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}}\\), with s in place of σ if σ is unknown."
    ],
    [
     "When do we use t for a mean? (3 conditions)",
     "n < 30, the population is approximately normal, and σ is unknown: \\(t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\) with df = n − 1."
    ],
    [
     "Test of a proportion: statistic and condition",
     "\\(z=\\frac{\\hat{p}-p}{\\sqrt{pq/n}}\\), used when np and nq are both greater than 5. p is the value in \\(H_0\\), q = 1 − p."
    ],
    [
     "z critical values, one-tailed",
     "α = 0.10: 1.28. α = 0.05: 1.645 (1.64 or 1.65). α = 0.02: 2.05. α = 0.01: 2.33."
    ],
    [
     "z critical values, two-tailed",
     "α = 0.10: ±1.645. α = 0.05: ±1.96. α = 0.02: ±2.33. α = 0.01: ±2.58."
    ],
    [
     "\"At least 65\": what are H0 and H1?",
     "\\(H_0:\\mu\\ge 65\\), \\(H_1:\\mu\\lt 65\\). Left-tailed test."
    ],
    [
     "\"Not more than 10\": what are H0 and H1?",
     "\\(H_0:\\mu\\le 10\\), \\(H_1:\\mu\\gt 10\\). Right-tailed test."
    ],
    [
     "p-value and its rule",
     "The probability of a sample value as extreme as, or more extreme than, the value observed, given that H0 is true. Reject H0 if p-value < α."
    ]
   ],
   "qa": [
    [
     "Define: hypothesis, null hypothesis, alternative hypothesis, Type I error, Type II error, critical value, significance level.",
     "Hypothesis: a statement about the value of a population parameter developed for the purpose of testing. Null hypothesis: a claim about a population parameter that is assumed to be true until it is declared false. Alternative hypothesis: a claim about a population parameter that will be true if the null hypothesis is false. Type I error: a true null hypothesis is rejected (probability α). Type II error: a false null hypothesis is not rejected (probability β). Critical value: the point where the null hypothesis gets rejected; it separates the rejection region from the non-rejection region. Significance level: α, the probability of rejecting the null hypothesis when it is true.",
     "Lecture revision question"
    ],
    [
     "Define two-tailed, one-tailed, left-tailed and right-tailed tests.",
     "One-tailed test: one rejection region, in the left or the right tail. Two-tailed test: rejection regions in both tails; \\(H_1\\) has \\(\\ne\\) and \\(H_0\\) has \\(=\\). Left-tailed: rejection region in the left tail; \\(H_1\\) has \\(\\lt\\) and \\(H_0\\) has \\(=\\) or \\(\\ge\\). Right-tailed: rejection region in the right tail; \\(H_1\\) has \\(\\gt\\) and \\(H_0\\) has \\(=\\) or \\(\\le\\).",
     "Lecture revision question"
    ],
    [
     "What are the five steps of a test of hypothesis?",
     "Step 1: state the null hypothesis and the alternative hypothesis. Step 2: select the level of significance. Step 3: select the test statistic. Step 4: formulate the decision rule. Step 5: make a decision and interpret the result. (The ANOVA lecture words them: state the hypotheses; select the distribution to use; determine the rejection and non-rejection regions; calculate the value of the test statistic; make a decision.)",
     "Lecture revision question"
    ],
    [
     "A brochure for a diet program states that participants are expected to lose over 22 pounds in five weeks. For 56 participants the sample mean and sample standard deviation are 23.5 and 10.2. Could the statement be substantiated? Test at α = .05 (z = 1.64).",
     "\\(H_0:\\mu\\le 22\\), \\(H_1:\\mu\\gt 22\\) (right-tailed, because \"over 22\" has no equality). n = 56 is greater than 30, so use z with s. \\[z=\\frac{23.5-22}{10.2/\\sqrt{56}}=\\frac{1.5}{1.3630}=1.10\\] Reject \\(H_0\\) if \\(z\\gt 1.64\\). \\(1.10\\lt 1.64\\), so do not reject \\(H_0\\). The statement in the brochure cannot be substantiated on the basis of these findings.",
     "Sheet 2"
    ],
    [
     "Grand Auto claims that its Never Die batteries are good, on average, for at least 65 months. 15 batteries had a mean life of 63 months with a standard deviation of 2 months. Life is approximately normal. At the 5% level, can we conclude that the claim is true?",
     "\\(H_0:\\mu\\ge 65\\), \\(H_1:\\mu\\lt 65\\) (left-tailed). n = 15 is less than 30, the population is normal and σ is unknown: use t, df = 14. Critical value: −1.761. \\[t=\\frac{63-65}{2/\\sqrt{15}}=-3.873\\] \\(-3.873\\lt -1.761\\): it falls in the rejection region, so reject \\(H_0\\). The claim of the company is not true according to this sample.",
     "Lecture example"
    ],
    [
     "The administration of a production line wishes to test whether the average number of units varies from 60, where n = 26, sample mean 56.42, S = 10.04 and α = 0.02.",
     "\\(H_0:\\mu=60\\), \\(H_1:\\mu\\ne 60\\) (two-tailed). n is less than 30 and σ is unknown: use t with df = 25 (normal population). Area in each tail 0.01, critical values ±2.485. \\[t=\\frac{56.42-60}{10.04/\\sqrt{26}}=-1.82\\] \\(-1.82\\) lies between −2.485 and 2.485, so do not reject \\(H_0\\). The average is not shown to differ from 60. (The slide gives no solution; this one is ours ‡.)",
     "Lecture example"
    ],
    [
     "A machine that makes calculator chips does not produce more than 4% defective chips when working properly. A sample of 200 chips contained 14 defective. Test at the 5% level whether the machine needs an adjustment.",
     "\\(H_0:p\\le 0.04\\), \\(H_1:p\\gt 0.04\\). \\(\\hat{p}=14/200=0.07\\). np = 8 and nq = 192, both greater than 5: use z. Critical value 1.65. \\[z=\\frac{0.07-0.04}{\\sqrt{(0.04)(0.96)/200}}=\\frac{0.03}{0.0139}=2.16\\] \\(2.16\\gt 1.65\\): reject \\(H_0\\). The machine needs an adjustment.",
     "Lecture example"
    ],
    [
     "Test H0: p = 0.82 against H1: p ≠ 0.82 at the 2% level. A sample of 600 observations gave a sample proportion of 0.86.",
     "np = 492 and nq = 108, both greater than 5: use z. Two-tailed: 0.01 in each tail, area 0.4900, critical values ±2.33. \\[z=\\frac{0.86-0.82}{\\sqrt{(0.82)(0.18)/600}}=\\frac{0.04}{0.01568}=2.55\\] \\(2.55\\gt 2.33\\): reject \\(H_0\\).",
     "Book"
    ],
    [
     "Test H0: μ = 40 against H1: μ ≠ 40 at the 1% level. n = 64, sample mean 38.4, population standard deviation 6.",
     "σ is known: use z. Critical values ±2.58. \\[z=\\frac{38.4-40}{6/\\sqrt{64}}=\\frac{-1.6}{0.75}=-2.13\\] \\(|-2.13|\\lt 2.58\\): do not reject \\(H_0\\). (At the 5% level, with ±1.96, it would be rejected.)",
     "Book"
    ],
    [
     "Explain how to choose between z and t for a test about one mean, and give an example of each.",
     "Use z if the population standard deviation is known or the sample is greater than 30. Use t if the population standard deviation is unknown, the sample is less than 30, and the population is approximately normal. Example of z: 50 weeks of desk production with \\(\\sigma=16\\). Example of t: 25 CEOs with \\(s=5\\), df = 24. Note: a sample of 20 with known σ and a normal population still uses z."
    ]
   ],
   "quiz": [
    {
     "q": "A statement made about a population for testing purpose is called",
     "o": [
      [
       "Statistic",
       "A statistic is a number calculated from a sample, such as the sample mean. It is not a statement to be tested."
      ],
      [
       "Hypothesis",
       "Correct. A hypothesis is a statement about the value of a population parameter developed for the purpose of testing."
      ],
      [
       "Level of Significance",
       "The level of significance is the probability α of rejecting a true null hypothesis, a number and not a statement."
      ],
      [
       "Test-Statistic",
       "The test statistic is the value of z or t calculated from the sample in order to take the decision."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "If the assumed hypothesis is tested for rejection considering it to be true, it is called",
     "o": [
      [
       "Null Hypothesis",
       "Correct. The null hypothesis is assumed to be true until it is declared false, and the test tries to reject it."
      ],
      [
       "Statistical Hypothesis",
       "This is a general name for any hypothesis about a population; both the null and the alternative are statistical hypotheses."
      ],
      [
       "Simple Hypothesis",
       "\"Simple\" describes a hypothesis that gives one exact value; it does not mean the one that is assumed true and tested."
      ],
      [
       "Composite Hypothesis",
       "\"Composite\" describes a hypothesis that allows a range of values; it is not the name of the assumed hypothesis."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "If the null hypothesis is false, then which of the following is accepted?",
     "o": [
      [
       "Null Hypothesis",
       "A null hypothesis that is false is the one we should reject, so it cannot be the accepted one."
      ],
      [
       "Positive Hypothesis",
       "There is no \"positive hypothesis\" in this course; the two hypotheses are the null and the alternative."
      ],
      [
       "Negative Hypothesis",
       "There is no \"negative hypothesis\" in this course; the sign of z has nothing to do with the name."
      ],
      [
       "Alternative Hypothesis",
       "Correct. The alternative hypothesis is the claim that will be true if the null hypothesis is false."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "The rejection probability of the null hypothesis when it is true is called",
     "o": [
      [
       "Level of Confidence",
       "The confidence level is 1 − α, the probability of not rejecting a true null hypothesis."
      ],
      [
       "Level of Significance",
       "Correct. The significance level α is the probability of rejecting a true null hypothesis, that is, of a Type I error."
      ],
      [
       "Level of Margin",
       "This is not a term of the course; the margin of error belongs to confidence intervals and is a distance, not this probability."
      ],
      [
       "Level of Rejection",
       "It sounds close, but the course name for this probability is the level of significance, α."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "The point where the null hypothesis gets rejected is called",
     "o": [
      [
       "Significant Value",
       "This is not the course term. \"Significance\" is the name of the level α, which is a probability and not a point on the axis."
      ],
      [
       "Rejection Value",
       "The words \"rejection region\" exist, but the point where that region starts has another name."
      ],
      [
       "Acceptance Value",
       "There is an acceptance area between or beside the critical points, but no \"acceptance value\" in the course."
      ],
      [
       "Critical Value",
       "Correct. The critical value (critical point) separates the rejection region from the non-rejection region."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "The type of test is defined by which of the following?",
     "o": [
      [
       "Null Hypothesis",
       "A null hypothesis written with = can belong to any of the three types, so it does not fix the type."
      ],
      [
       "Simple Hypothesis",
       "This only says that the hypothesis gives one exact value. It says nothing about the tails."
      ],
      [
       "Alternative Hypothesis",
       "Correct. The sign in \\(H_1\\) decides: \\(\\ne\\) both tails, \\(\\lt\\) left tail, \\(\\gt\\) right tail."
      ],
      [
       "Composite Hypothesis",
       "This only says that the hypothesis covers a range of values. Both one-tailed types can have it."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "Which of the following is defined as the rule or formula to test a null hypothesis?",
     "o": [
      [
       "Test statistic",
       "Correct. The test statistic (z or t) is calculated from sample information and decides whether to reject the null hypothesis."
      ],
      [
       "Population statistic",
       "A number that describes a population is called a parameter, and it does not test anything."
      ],
      [
       "Variance statistic",
       "The variance measures how spread the data are. It may enter the formula, but it is not the name of the test formula."
      ],
      [
       "Null statistic",
       "There is no such term; \"null\" belongs to the hypothesis, not to the formula."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Type 1 error occurs when",
     "o": [
      [
       "We reject \\(H_0\\) if it is True",
       "Correct. Rejecting a true null hypothesis is a Type I error, and its probability is α."
      ],
      [
       "We reject \\(H_0\\) if it is False",
       "Rejecting a false null hypothesis is a correct decision, not an error."
      ],
      [
       "We accept \\(H_0\\) if it is True",
       "Keeping a true null hypothesis is a correct decision, not an error."
      ],
      [
       "We accept \\(H_0\\) if it is False",
       "Not rejecting a false null hypothesis is the other error, Type II, with probability β."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "A type II error is made when a null hypothesis is not rejected when it is actually false.",
     "o": [
      [
       "True",
       "Correct. This is the definition of a Type II error; the probability of committing it is β."
      ],
      [
       "False",
       "The statement is the exact definition. The Type I error is the opposite case: a true null hypothesis is rejected."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "A sample size is considered large in which of the following cases?",
     "o": [
      [
       "\\(n\\ge 50\\)",
       "50 is larger than needed. A sample of 36 or 40 is already treated as large in the lecture examples."
      ],
      [
       "\\(n\\ge 30\\)",
       "Correct. This is the revision sheet's limit. The lecture writes it as \\(n\\gt 30\\); only n = 30 exactly is affected."
      ],
      [
       "\\(n\\le 30\\)",
       "This is the side of the small samples, where the t distribution is used if σ is unknown."
      ],
      [
       "\\(n\\le 50\\)",
       "This would call a sample of 5 large. The limit is a minimum size, not a maximum size."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "The average height of a 7th grader five years ago was 145 cm with a standard deviation of 20 cm. The school nurse thinks the average height has increased. A random sample of 200 students has an average height of 147 cm. The null hypothesis and alternative hypothesis are given by",
     "o": [
      [
       "\\(H_0:\\mu\\le 145,\\ H_1:\\mu\\gt 145\\)",
       "Correct. \"Has increased\" means greater than 145. It has no equality, so it is the alternative: right-tailed."
      ],
      [
       "\\(H_0:\\mu=145,\\ H_1:\\mu\\ne 145\\)",
       "This is for \"is different\" or \"has changed\". The nurse thinks only of an increase."
      ],
      [
       "\\(H_0:\\mu\\ge 145,\\ H_1:\\mu\\lt 145\\)",
       "This left-tailed pair would test whether the students have become shorter."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The average height of a 7th grader five years ago was 145 cm with a standard deviation of 20 cm. The school nurse thinks the average height has increased. A random sample of 200 students has an average height of 147 cm. The Z-test statistic is equal to",
     "o": [
      [
       "1.114",
       "This value does not come from the data: the standard error is \\(20/\\sqrt{200}=1.4142\\), and 2 divided by it is not 1.114."
      ],
      [
       "1.414",
       "Correct. \\(z=\\frac{147-145}{20/\\sqrt{200}}=\\frac{2}{1.4142}=1.414\\), so the sample mean is 1.414 standard errors above 145."
      ],
      [
       "0.1414",
       "This is ten times too small. \\(2/1.4142\\) is 1.414."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The average height of a 7th grader five years ago was 145 cm with a standard deviation of 20 cm. The school nurse thinks the average height has increased. A random sample of 200 students has an average height of 147 cm. The test statistic is z = 1.414. If the level of significance is 0.05 (Z = 1.645), then your conclusion will be",
     "o": [
      [
       "Reject the null hypothesis",
       "That needs a z greater than 1.645, and 1.414 is smaller, so it is not in the rejection region."
      ],
      [
       "Fail to reject the null hypothesis",
       "Correct. The test is right-tailed and \\(1.414\\lt 1.645\\), so z is in the non-rejection region."
      ],
      [
       "Neither of these conclusions",
       "A test always ends with one of the two decisions: reject or fail to reject the null hypothesis."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "We want to test whether girls, on average, score higher than 600 on the SAT verbal section. A random sample of 20 girls has a sample mean of 641; the standard deviation for girls' scores is 100. The null hypothesis and alternative hypothesis are",
     "o": [
      [
       "\\(H_0:\\mu\\le 600,\\ H_1:\\mu\\gt 600\\)",
       "Correct. \"Higher than 600\" has no equality, so it is the alternative hypothesis and the test is right-tailed."
      ],
      [
       "\\(H_0:\\mu=600,\\ H_1:\\mu\\ne 600\\)",
       "This two-tailed pair tests for a difference in any direction, but the question asks only about higher."
      ],
      [
       "\\(H_0:\\mu\\ge 600,\\ H_1:\\mu\\lt 600\\)",
       "This pair tests whether the girls score lower than 600, the opposite direction."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "We want to test whether girls, on average, score higher than 600 on the SAT verbal section. A random sample of 20 girls has a sample mean of 641; the standard deviation for girls' scores is 100. The Z-test statistic is equal to",
     "o": [
      [
       "1.338",
       "The digits are in the wrong order. \\(41/22.36\\) is 1.833."
      ],
      [
       "1.383",
       "The last two digits are swapped. The standard error is \\(100/\\sqrt{20}=22.36\\) and \\(41/22.36=1.833\\)."
      ],
      [
       "1.833",
       "Correct. \\(z=\\frac{641-600}{100/\\sqrt{20}}=\\frac{41}{22.36}=1.833\\), the difference of 41 divided by the standard error."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "We want to test whether girls, on average, score higher than 600 on the SAT verbal section. A random sample of 20 girls has a sample mean of 641; the standard deviation for girls' scores is 100. The test statistic is z = 1.833. If the level of significance is 0.05 (Z = 1.645), then your conclusion will be",
     "o": [
      [
       "girls score, on average, better than 600",
       "Correct. \\(1.833\\gt 1.645\\), so we reject \\(H_0:\\mu\\le 600\\) and accept \\(H_1:\\mu\\gt 600\\)."
      ],
      [
       "girls score, on average, less than 600",
       "The sample mean is 641, above 600, and the accepted hypothesis is \\(\\mu\\gt 600\\)."
      ],
      [
       "neither of these two conclusions",
       "The z value is in the rejection region, so the test does give a conclusion: the alternative is accepted."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "A test of hypothesis is always about",
     "o": [
      [
       "a population parameter",
       "Correct. The hypotheses are statements about \\(\\mu\\) or \\(p\\), which are unknown values of the whole population."
      ],
      [
       "a sample statistic",
       "The sample statistic, such as \\(\\bar{x}\\), is already known. It is the evidence, not the thing being tested."
      ],
      [
       "a test statistic",
       "The test statistic is the tool: a value of z or t used to take the decision about the parameter."
      ]
     ],
     "a": 0,
     "src": "Book"
    },
    {
     "q": "A critical value is the value",
     "o": [
      [
       "calculated from sample data",
       "That is the test statistic (observed value of z or t). The critical value does not change when the sample mean changes."
      ],
      [
       "determined from a table (e.g., the normal distribution table)",
       "Correct. It is read from the z or t table with α, and with the degrees of freedom for t."
      ],
      [
       "neither calculated from sample data nor determined from a table",
       "It does come from a table, for example 1.96 for a two-tailed z test at 0.05."
      ]
     ],
     "a": 1,
     "src": "Book"
    },
    {
     "q": "\\(H_0:\\mu=120\\) against \\(H_1:\\mu\\gt 120\\). A sample of 81 observations has mean 123.5, and the population standard deviation is 15. At the 5% significance level (critical value 1.645), the result is",
     "o": [
      [
       "z = 2.10, do not reject \\(H_0\\)",
       "The z value is right, but \\(2.10\\gt 1.645\\) puts it inside the rejection region of a right-tailed test."
      ],
      [
       "z = 0.23, do not reject \\(H_0\\)",
       "This divides 3.5 by 15 and forgets \\(\\sqrt{n}\\). The standard error is \\(15/\\sqrt{81}=1.6667\\)."
      ],
      [
       "z = 2.10, reject \\(H_0\\)",
       "Correct. \\(z=\\frac{123.5-120}{15/\\sqrt{81}}=\\frac{3.5}{1.6667}=2.10\\), and \\(2.10\\gt 1.645\\), so z is in the right rejection region."
      ],
      [
       "z = 18.9, reject \\(H_0\\)",
       "This divides by \\(15/81\\) instead of \\(15/\\sqrt{81}\\). The size n must be under a square root."
      ]
     ],
     "a": 2,
     "src": "Book"
    },
    {
     "q": "A two-tailed test of \\(H_0:\\mu=75\\) has \\(n=100\\), \\(\\bar{x}=77\\), \\(\\sigma=12\\) and \\(\\alpha=0.05\\). What is the decision?",
     "o": [
      [
       "Reject \\(H_0\\), because \\(1.67\\gt 1.645\\)",
       "The value 1.645 is for a one-tailed test at 0.05. A two-tailed test puts 0.025 in each tail and uses 1.96."
      ],
      [
       "Do not reject \\(H_0\\), because \\(1.67\\lt 1.96\\)",
       "Correct. \\(z=\\frac{77-75}{12/\\sqrt{100}}=\\frac{2}{1.2}=1.67\\), which lies between −1.96 and 1.96."
      ],
      [
       "Reject \\(H_0\\), because 77 is not equal to 75",
       "A sample mean almost never equals μ exactly. The difference must be large compared with the standard error."
      ],
      [
       "Reject \\(H_0\\), because \\(16.67\\gt 1.96\\)",
       "This divides by \\(12/100\\) instead of \\(12/\\sqrt{100}=1.2\\), so z came out ten times too large."
      ]
     ],
     "a": 1
    },
    {
     "q": "The standard deviation of the life for a particular brand of ultraviolet tube is known to be 500 hr, and the operating life of the tubes is normally distributed. The manufacturer claims that average tube life is at least 9000 hr. a sample of 30 tubes is chosen, if the sample mean is 8800 hr, then the null hypothesis \\(H_0\\) and alternative hypothesis \\(H_1\\) can be written as",
     "o": [
      [
       "\\(H_0:\\mu\\ge 9000,\\ H_1:\\mu\\lt 9000\\)",
       "Correct. \"At least 9000\" is \\(\\mu\\ge 9000\\). It contains equality, so it is \\(H_0\\); the opposite \\(\\mu\\lt 9000\\) is \\(H_1\\) (left-tailed). (L9, table of the signs; same form as the Never Die batteries)"
      ],
      [
       "\\(H_0:\\mu\\le 9000,\\ H_1:\\mu\\gt 9000\\)",
       "This is for a claim \"at most 9000\"; \"at least\" means 9000 or more."
      ],
      [
       "\\(H_0:\\mu\\gt 9000,\\ H_1:\\mu\\le 9000\\)",
       "\\(H_0\\) must contain the equality sign; here equality was put in \\(H_1\\)."
      ],
      [
       "\\(H_0:\\mu\\lt 9000,\\ H_1:\\mu\\ge 9000\\)",
       "Both the direction of the claim and the place of the equality sign are wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The standard deviation of the life for a particular brand of ultraviolet tube is known to be 500 hr, and the operating life of the tubes is normally distributed. The manufacturer claims that average tube life is at least 9000 hr. A sample of 30 tubes is chosen, and the sample mean is 8800 hr. The test statistics is",
     "o": [
      [
       "\\(Z=\\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}}\\)",
       "Correct. The population standard deviation is <b>known</b> (\\(\\sigma=500\\)) and the population is normal, so we use z with \\(\\sigma\\). (L9, Testing for a population mean)"
      ],
      [
       "\\(Z=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\)",
       "This form uses s, the sample standard deviation; here the 500 is the known population value."
      ],
      [
       "\\(t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\)",
       "t is used when the population standard deviation is unknown and the sample is smaller than 30."
      ],
      [
       "none of these",
       "The right formula is the first choice, so \"none of these\" is not right."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The standard deviation of the life for a particular brand of ultraviolet tube is known to be 500 hr, and the operating life of the tubes is normally distributed. The manufacturer claims that average tube life is at least 9000 hr. A sample of 30 tubes is chosen, and the sample mean is 8800 hr. The value of the test statistics is",
     "o": [
      [
       "\\(Z=0.219\\)",
       "The digits look like 2.19 but the decimal point and the sign are wrong: 8800 is below 9000, so z is negative."
      ],
      [
       "\\(Z=-9.21\\)",
       "The digits of 2.19 are in the wrong order; the calculation gives \\(-2.19\\), not \\(-9.21\\)."
      ],
      [
       "\\(t=9.12\\)",
       "The population standard deviation is known, so the statistic is z, and its value is about 2.19 in size, not 9.12."
      ],
      [
       "none of these",
       "Correct. \\(z=\\frac{8800-9000}{500/\\sqrt{30}}=\\frac{-200}{91.29}=-2.19\\), which is not listed. (L9, Step 3)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "The standard deviation of the life for a particular brand of ultraviolet tube is known to be 500 hr, and the operating life of the tubes is normally distributed. The manufacturer claims that average tube life is at least 9000 hr. A sample of 30 tubes is chosen, and the sample mean is 8800 hr. If the critical value of the test statistics at 0.05 level of significance is 1.64, your conclusion is",
     "o": [
      [
       "fail to reject the null hypothesis, and accept the alternative hypothesis.",
       "The two halves contradict each other: accepting the alternative goes with rejecting the null."
      ],
      [
       "reject the null hypothesis, and accept the alternative hypothesis.",
       "Correct. The test is left-tailed: reject \\(H_0\\) when \\(z\\lt -1.64\\). Here \\(z=-2.19\\), so it is in the rejection region. (L9, Steps 4 and 5)"
      ],
      [
       "fail to reject the null hypothesis, and reject the alternative hypothesis.",
       "This would be the decision if z were above \\(-1.64\\); but \\(-2.19\\) is beyond the critical value."
      ],
      [
       "none of these",
       "The right decision is written in the second choice, so \"none of these\" is not right."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "A sample size is considered large if n &gt; 30.",
     "o": [
      [
       "True",
       "Correct. The lecture uses z when the sample is greater than 30 and t when it is less than 30. (L9, Testing for a population mean.) The revision sheet and the course book write \"n ≥ 30\"; the two differ only at exactly 30."
      ],
      [
       "False",
       "Samples above 30 are treated as large in every source of the course, so the statement cannot be called false."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "This claim is to be investigated at 0.01 level: \"40% or more of those persons who retired from an industrial job before the age of [number missing in the paper] would return to work if a suitable job were available\". 74 persons out of the 200 sampled said they would return to work.<br>Z distribution can be used as the test statistics.",
     "o": [
      [
       "True",
       "Correct. \\(np=200\\times 0.4=80\\) and \\(nq=200\\times 0.6=120\\), both greater than 5, so the sample is large and z is used. (L9, Tests about a population proportion)"
      ],
      [
       "False",
       "For a proportion the condition is np &gt; 5 and nq &gt; 5; here they are 80 and 120, so z is allowed."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "This claim is to be investigated at 0.01 level: \"40% or more of those persons who retired from an industrial job before the age of [number missing in the paper] would return to work if a suitable job were available\". 74 persons out of the 200 sampled said they would return to work.<br>the null hypothesis and alternative hypothesis are \\(H_0:p\\ge 0.40\\) and \\(H_1:p\\lt 0.40\\).",
     "o": [
      [
       "True",
       "Correct. \"40% or more\" is \\(p\\ge 0.40\\). It has the equality sign, so it is \\(H_0\\), and the opposite is \\(H_1\\). (L9, table of the signs)"
      ],
      [
       "False",
       "\"Or more\" gives \\(\\ge\\), and the sign with equality always goes in \\(H_0\\), exactly as the statement writes."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "This claim is to be investigated at 0.01 level: \"40% or more of those persons who retired from an industrial job before the age of [number missing in the paper] would return to work if a suitable job were available\". 74 persons out of the 200 sampled said they would return to work.<br>the value of the test statistics is \\(-0.6880\\).",
     "o": [
      [
       "True",
       "The digits are changed: the calculation gives \\(-0.866\\), not \\(-0.688\\)."
      ],
      [
       "False",
       "Correct. \\(\\hat{p}=\\frac{74}{200}=0.37\\); \\(z=\\frac{0.37-0.40}{\\sqrt{(0.4)(0.6)/200}}=\\frac{-0.03}{0.03464}=-0.866\\). (L9, Test statistic for a proportion)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "This claim is to be investigated at 0.01 level: \"40% or more of those persons who retired from an industrial job before the age of [number missing in the paper] would return to work if a suitable job were available\". 74 persons out of the 200 sampled said they would return to work.<br>your decision regarding the null hypothesis is the null hypothesis cannot be rejected.",
     "o": [
      [
       "True",
       "Correct. Left-tailed at 0.01: the critical value is \\(-2.33\\) (area 0.4901). \\(-0.866\\) is not below it, so \\(H_0\\) is not rejected. (L9, Steps 4 and 5)"
      ],
      [
       "False",
       "To reject we need z below \\(-2.33\\); \\(-0.866\\) is well inside the non-rejection region."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The t distribution parameters are level of significance and degrees of freedom.",
     "o": [
      [
       "True",
       "\\(\\alpha\\) is chosen by the person who tests; it only tells us which column of the table to read and does not change the curve."
      ],
      [
       "False",
       "Correct. The t distribution has only <b>one</b> parameter, the degrees of freedom \\(df=n-1\\). (Course book 7.3; L9, Small samples.) There is no official key: the statement may have been written with the t table in mind, which is read with both \\(\\alpha\\) and df."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The point where the null hypothesis gets rejected is called critical value.",
     "o": [
      [
       "True",
       "Correct. The critical value separates the rejection region from the non-rejection region. The 2023 revision sheet asks the same question with this answer. (L9, Critical value)"
      ],
      [
       "False",
       "The test statistic is calculated from the sample; the border at which rejection starts is the critical value."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "If the assumed hypothesis is tested for rejection considering it to be true is called composite hypothesis.",
     "o": [
      [
       "True",
       "Composite hypothesis is not the term for this; the hypothesis we assume true and try to reject is the null hypothesis."
      ],
      [
       "False",
       "Correct. It is the <b>null hypothesis</b>: assumed true until it is declared false. (L9, Null hypothesis; same question in the 2023 revision sheet and Sheet 2)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "For a large [group] of juniors and seniors majoring in accounting, a random sample of 12 students has a mean grade-point average of 2.70 with a sample standard deviation of 0.40. Grade-point averages for juniors and seniors are assumed to be approximately normally distributed. The hypothesis that the overall grade-point average for all students majoring in accounting is at least 3, then (table: t for df = 11 and 0.01 in one tail is 2.718)<br>The null hypothesis is \\(\\mu\\le 3\\).",
     "o": [
      [
       "True",
       "\\(\\mu\\le 3\\) means \"at most 3\". \"At least\" always becomes \\(\\ge\\)."
      ],
      [
       "False",
       "Correct. \"At least 3\" is \\(\\mu\\ge 3\\), and it contains equality, so \\(H_0:\\mu\\ge 3\\) and \\(H_1:\\mu\\lt 3\\). (L9, table of the signs)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "For a large [group] of juniors and seniors majoring in accounting, a random sample of 12 students has a mean grade-point average of 2.70 with a sample standard deviation of 0.40. Grade-point averages for juniors and seniors are assumed to be approximately normally distributed. The hypothesis that the overall grade-point average for all students majoring in accounting is at least 3, then (table: t for df = 11 and 0.01 in one tail is 2.718)<br>The test statistics is z distribution.",
     "o": [
      [
       "True",
       "z needs a known population standard deviation or a sample above 30. Here only the sample value is known and n is 12."
      ],
      [
       "False",
       "Correct. \\(n=12\\lt 30\\), σ is unknown and the population is normal, so we use the <b>t</b> distribution with \\(df=11\\). (L9, Small samples)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "For a large [group] of juniors and seniors majoring in accounting, a random sample of 12 students has a mean grade-point average of 2.70 with a sample standard deviation of 0.40. Grade-point averages for juniors and seniors are assumed to be approximately normally distributed. The hypothesis that the overall grade-point average for all students majoring in accounting is at least 3, then (table: t for df = 11 and 0.01 in one tail is 2.718)<br>If the level of significance is 0.01, then the null hypothesis cannot be rejected.",
     "o": [
      [
       "True",
       "Correct. \\(t=\\frac{2.70-3}{0.40/\\sqrt{12}}=-2.598\\). Left-tailed with \\(df=11\\): the critical value is \\(-2.718\\). Since \\(-2.598\\gt -2.718\\), \\(H_0\\) is not rejected. (L9, Small samples)"
      ],
      [
       "False",
       "To reject, t must be below \\(-2.718\\). The calculated \\(-2.598\\) is close to it but still in the non-rejection region."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    }
   ]
  },
  {
   "n": 10,
   "title": "One-Way Analysis of Variance (ANOVA)",
   "notes": [
    {
     "h": "What one-way ANOVA tests",
     "pts": [
      "<b>ANOVA</b> (analysis of variance) is a procedure used to test the null hypothesis that the <b>means of three or more populations are equal</b>.",
      "<b>Where it fits:</b> one mean uses z or t (Lecture 9). Three or more means use ANOVA, which compares all of them <b>in a single test</b> (book).",
      "<b>Null hypothesis:</b> all the population means are the same. For three groups: \\[H_0:\\mu_1=\\mu_2=\\mu_3\\]",
      "<b>Alternative hypothesis</b> in the slides' words: \\(H_1\\): \"all three means are not equal\". The book writes it more clearly: \"<b>Not all</b> three population means are equal\". Both mean that <b>at least one</b> mean is different, not that every mean differs from every other ‡.",
      "<b>One-way</b> means that we analyze <b>only one factor or variable</b>. In the lecture example the factor is the type of machine. The groups are called samples or <b>treatments</b>."
     ]
    },
    {
     "h": "The idea: variance between samples and variance within samples",
     "pts": [
      "The ANOVA test is applied by calculating <b>two estimates of the variance</b> \\(\\sigma^2\\) of the population distributions: the variance <b>between</b> samples and the variance <b>within</b> samples.",
      "<b>Variance between samples (MSB)</b>, the mean square between samples: how far the sample means are from each other ‡.",
      "<b>Variance within samples (MSW)</b>, the mean square within samples: how spread the values are inside each sample, that is, the ordinary random variation ‡.",
      "<b>The test statistic</b> compares them: \\[F=\\frac{\\text{Variance between samples}}{\\text{Variance within samples}}=\\frac{MSB}{MSW}\\]",
      "<b>How to read F:</b> if the means are equal, F should be near 1. A large F means the differences between the groups are too large to be random, so we reject \\(H_0\\) ‡."
     ],
     "fig": [
      "st-between-within"
     ],
     "figAt": {
      "st-between-within": 4
     },
     "figH": {
      "st-between-within": "Drag the groups: between against within"
     }
    },
    {
     "h": "The F distribution, and why ANOVA is always right-tailed",
     "pts": [
      "1. The F distribution is <b>continuous</b> and <b>skewed to the right</b>. (Not discrete, not symmetric.)",
      "2. The F distribution has <b>two numbers of degrees of freedom</b>: df for the numerator and df for the denominator. These two numbers are its parameters, and they decide the shape of the curve (book).",
      "3. The units of an F distribution, denoted by F, are <b>nonnegative</b>: zero or positive, never negative. The reason: F is a ratio of two variances ‡.",
      "<b>The one-way ANOVA test is always right-tailed</b>, with the rejection region in the right tail of the F distribution curve. So \\(\\alpha\\) is never divided by 2.",
      "<b>Decision rule:</b> reject \\(H_0\\) if \\(F_{cal}\\gt F_{tab}\\); do not reject \\(H_0\\) if \\(F_{cal}\\lt F_{tab}\\).",
      "<b>The critical value</b> is written \\(F_{(\\alpha,\\,v_1,\\,v_2)}\\) with \\(v_1=k-1\\) first and \\(v_2=n-k\\) second. The course has no F table: the question gives the value, for example \\(F_{(0.01,2,12)}=6.93\\)."
     ],
     "fig": [
      "st-f-curve"
     ],
     "figAt": {
      "st-f-curve": 4
     },
     "figH": {
      "st-f-curve": "The F curve: only the right tail rejects"
     }
    },
    {
     "h": "Assumptions of one-way ANOVA (book)",
     "pts": [
      "1. The populations from which the samples are drawn are (approximately) <b>normally distributed</b>.",
      "2. The populations from which the samples are drawn have the <b>same variance</b> (or standard deviation).",
      "3. The samples drawn from different populations are <b>random and independent</b>.",
      "Do not mix the second assumption with \\(H_0\\): the <b>variances</b> are assumed equal; the <b>means</b> are what we test."
     ]
    },
    {
     "h": "Notation",
     "pts": [
      "<b>k and n are the two letters to get right.</b> k counts the groups; n counts all the values together. The lecture example has \\(k=3\\) and \\(n=5+5+5=15\\).",
      "<b>\\(\\sum x^2\\) is not \\((\\sum x)^2\\).</b> For the first one, square each value and then add. For the second one, add first and then square.",
      "The slide calls \\(\\sum x^2\\) \"the <b>number</b> of the squares of the values\"; it must be \"the <b>sum</b> of the squares\", as in the book ‡."
     ],
     "table": [
      [
       "Symbol",
       "Meaning"
      ],
      [
       "x",
       "one observed value (number of jugs filled in one hour)"
      ],
      [
       "k",
       "number of different samples or treatments (machines)"
      ],
      [
       "\\(n_i\\)",
       "size of sample i (number of hours for machine i)"
      ],
      [
       "\\(T_i\\)",
       "sum of the values in sample i"
      ],
      [
       "n",
       "number of values in all samples, \\(n=n_1+n_2+n_3+\\dots\\)"
      ],
      [
       "\\(\\sum x\\)",
       "sum of the values in all samples, \\(T_1+T_2+T_3+\\dots\\)"
      ],
      [
       "\\(\\sum x^2\\)",
       "sum of the squares of the values in all samples"
      ]
     ]
    },
    {
     "h": "Sums of squares: SSB, SSW and SST",
     "pts": [
      "<b>Between-samples sum of squares:</b> \\[SSB=\\left(\\frac{T_1^2}{n_1}+\\frac{T_2^2}{n_2}+\\frac{T_3^2}{n_3}+\\dots\\right)-\\frac{(\\sum x)^2}{n}\\]",
      "<b>Within-samples sum of squares:</b> \\[SSW=\\sum x^2-\\left(\\frac{T_1^2}{n_1}+\\frac{T_2^2}{n_2}+\\frac{T_3^2}{n_3}+\\dots\\right)\\]",
      "<b>Total sum of squares:</b> \\[SST=SSB+SSW\\] The book adds a direct form, good for checking: \\[SST=\\sum x^2-\\frac{(\\sum x)^2}{n}\\]",
      "<b>Work saver:</b> the bracket is the same in SSB and SSW. Calculate it once.",
      "<b>None of the three can be negative</b> ‡. If one comes out negative, you made a mistake, usually \\((\\sum x)^2\\) in place of \\(\\sum x^2\\)."
     ]
    },
    {
     "h": "The ANOVA table: degrees of freedom, mean squares and F",
     "pts": [
      "<b>Learn this table by heart.</b> Each mean square is the sum of squares divided by the degrees of freedom <b>in the same row</b>.",
      "<b>Degrees of freedom:</b> numerator (between) \\(k-1\\); denominator (within) \\(n-k\\); total \\(n-1\\). They add up: \\[(k-1)+(n-k)=n-1\\]",
      "<b>Two columns add, one does not:</b> sums of squares add up to SST and degrees of freedom add up to \\(n-1\\), but \\(MSB+MSW\\) is <b>not</b> a total. That is why the last row has no mean square.",
      "<b>F is always MSB over MSW</b>, never SSB over SSW and never upside down."
     ],
     "table": [
      [
       "Source of variation",
       "Sum of squares",
       "Degree of freedom",
       "Mean square",
       "F"
      ],
      [
       "Between",
       "SSB",
       "k − 1",
       "\\(MSB=\\frac{SSB}{k-1}\\)",
       "\\(F=\\frac{MSB}{MSW}\\)"
      ],
      [
       "Within",
       "SSW",
       "n − k",
       "\\(MSW=\\frac{SSW}{n-k}\\)",
       ""
      ],
      [
       "Total",
       "SST",
       "n − 1",
       "",
       ""
      ]
     ]
    },
    {
     "h": "Lecture example, part 1: three machines and their sums",
     "pts": [
      "<b>The story:</b> Abe Chemicals Company wants to buy new machines that fill 64-ounce detergent jugs. It considers three types but will buy only one. Each type was used for five hours, and the number of jugs filled in each hour was recorded. Question: at the 0.01 significance level, is there a difference between the mean numbers of jugs?",
      "<b>Totals of the samples:</b> \\(T_1=258\\), \\(T_2=276\\), \\(T_3=253\\), and \\(n=5+5+5=15\\), \\(k=3\\).",
      "<b>Sum of all values:</b> \\[\\sum x=258+276+253=787\\]",
      "<b>Sum of all squares:</b> machine 1: \\[54^2+49^2+52^2+55^2+48^2=13350\\] machine 2: \\[53^2+56^2+57^2+51^2+59^2=15276\\] machine 3: \\[49^2+53^2+47^2+50^2+54^2=12835\\] \\[\\sum x^2=13350+15276+12835=41461\\]",
      "The slide asks about \"a difference in the mean <b>scores</b>\"; in this example the means are of the number of jugs filled per hour ‡."
     ],
     "table": [
      [
       "",
       "Machine 1",
       "Machine 2",
       "Machine 3"
      ],
      [
       "hour 1",
       "54",
       "53",
       "49"
      ],
      [
       "hour 2",
       "49",
       "56",
       "53"
      ],
      [
       "hour 3",
       "52",
       "57",
       "47"
      ],
      [
       "hour 4",
       "55",
       "51",
       "50"
      ],
      [
       "hour 5",
       "48",
       "59",
       "54"
      ],
      [
       "\\(T_i\\)",
       "258",
       "276",
       "253"
      ],
      [
       "\\(n_i\\)",
       "5",
       "5",
       "5"
      ]
     ],
     "fig": [
      "st-jugs"
     ],
     "figAt": {
      "st-jugs": 3
     },
     "figH": {
      "st-jugs": "From 15 numbers to SSB and SSW"
     }
    },
    {
     "h": "Lecture example, part 2: SSB, SSW, the table and F",
     "pts": [
      "<b>SSB:</b> \\[\\frac{258^2}{5}+\\frac{276^2}{5}+\\frac{253^2}{5}=41349.8\\] \\[\\frac{787^2}{15}=41291.2667\\] \\[SSB=41349.8-41291.2667=58.5333\\]",
      "<b>SSW:</b> \\[SSW=41461-41349.8=111.2000\\]",
      "<b>SST:</b> \\[SST=58.5333+111.2000=169.7333\\] Check with the direct form: \\(41461-41291.2667=169.7333\\).",
      "<b>Degrees of freedom:</b> \\(k-1=3-1=2\\), \\(n-k=15-3=12\\), \\(n-1=14\\).",
      "<b>Mean squares and F:</b> \\[MSB=\\frac{58.5333}{2}=29.2667\\] \\[MSW=\\frac{111.2000}{12}=9.2667\\] \\[F=\\frac{29.2667}{9.2667}=3.16\\]",
      "One copy of the slides in the class Drive prints 85.5333 for SSB in one place; 58.5333 is right ‡."
     ],
     "table": [
      [
       "Source of variation",
       "Sum of squares",
       "Degree of freedom",
       "Mean square",
       "F"
      ],
      [
       "Between",
       "58.5333",
       "2",
       "29.2667",
       "3.16"
      ],
      [
       "Within",
       "111.2000",
       "12",
       "9.2667",
       ""
      ],
      [
       "Total",
       "169.7333",
       "14",
       "",
       ""
      ]
     ],
     "fig": [
      "st-anova-fill"
     ],
     "figAt": {
      "st-anova-fill": 4
     },
     "figH": {
      "st-anova-fill": "The ANOVA table, filled cell by cell"
     }
    },
    {
     "h": "Lecture example, part 3: the five steps and the decision",
     "pts": [
      "<b>Step 1, the hypotheses:</b> \\[H_0:\\mu_1=\\mu_2=\\mu_3\\] (the means of the three machines are equal). \\(H_1\\): all three means are not equal.",
      "<b>Step 2, the distribution:</b> we are comparing three means for three normally distributed populations, so we use the <b>F distribution</b>.",
      "<b>Step 3, the regions:</b> \\(\\alpha=0.01\\), \\(v_1=2\\), \\(v_2=12\\): \\(F_{tab(0.01,2,12)}=6.93\\). The rejection region is to the right of 6.93.",
      "<b>Step 4, the test statistic:</b> \\(F_{cal}=3.16\\).",
      "<b>Step 5, the decision:</b> \\(3.16\\lt 6.93\\), so F falls in the <b>non-rejection region</b>: do not reject \\(H_0\\). There is not enough evidence that the mean numbers of jugs filled per hour differ between the three machines.",
      "<b>Note:</b> the sample means are 51.6, 55.2 and 50.6. They look different, but the difference is small compared with the variation inside each machine ‡."
     ]
    },
    {
     "h": "A second full example, with different sample sizes",
     "pts": [
      "(Our own example ‡.) Scores of students taught by three methods. Test at 0.05 that the means are equal, with \\(F_{(0.05,2,6)}=5.14\\). The sizes are different, so each \\(T_i^2\\) is divided by <b>its own</b> \\(n_i\\).",
      "\\(k=3\\), \\(n=3+4+2=9\\), \\(\\sum x=18+32+22=72\\), \\(\\sum x^2=116+258+244=618\\).",
      "\\[\\frac{18^2}{3}+\\frac{32^2}{4}+\\frac{22^2}{2}=108+256+242=606\\] \\[SSB=606-\\frac{72^2}{9}=606-576=30\\] \\[SSW=618-606=12\\] \\[SST=30+12=42\\]",
      "\\[MSB=\\frac{30}{3-1}=15,\\qquad MSW=\\frac{12}{9-3}=2\\] \\[F=\\frac{15}{2}=7.5\\]",
      "\\(7.5\\gt 5.14\\): F is in the rejection region, so <b>reject \\(H_0\\)</b>. Not all three methods have the same mean. ANOVA does not say <b>which</b> mean is different ‡."
     ],
     "table": [
      [
       "",
       "Method A",
       "Method B",
       "Method C"
      ],
      [
       "values",
       "4, 6, 8",
       "7, 9, 8, 8",
       "10, 12"
      ],
      [
       "\\(T_i\\)",
       "18",
       "32",
       "22"
      ],
      [
       "\\(n_i\\)",
       "3",
       "4",
       "2"
      ]
     ],
     "fig": [
      "st-methods"
     ],
     "figAt": {
      "st-methods": 2
     },
     "figH": {
      "st-methods": "Different sizes: divide by its own nᵢ"
     }
    },
    {
     "h": "Completing a partial ANOVA table (the exam question)",
     "pts": [
      "<b>Work like a puzzle:</b> find a row or a column with one missing number, fill it, and look again. No data values are needed.",
      "<b>Revision sheet table:</b> between df 3; within SS 158.2000 and df 18; total SS 413.8182 and df 21. \\[SSB=413.8182-158.2000=255.6182\\] \\[MSB=\\frac{255.6182}{3}=85.2061\\] \\[MSW=\\frac{158.2000}{18}=8.7889\\] \\[F=\\frac{85.2061}{8.7889}=9.69\\]",
      "From the same table: treatments \\(k=3+1=4\\), total sample size \\(n=21+1=22\\), and \\(H_0:\\mu_1=\\mu_2=\\mu_3=\\mu_4\\). With critical \\(F=3.16\\): \\(9.69\\gt 3.16\\), reject \\(H_0\\).",
      "<b>The trap in every paper:</b> the number of treatments is <b>not</b> the between df, it is one more. In the same way n is one more than the total df. \\(H_0\\) must have k means in it."
     ],
     "table": [
      [
       "You have",
       "You get",
       "How"
      ],
      [
       "SST and one of SSB, SSW",
       "the other one",
       "\\(SST=SSB+SSW\\)"
      ],
      [
       "two degrees of freedom",
       "the third",
       "\\((k-1)+(n-k)=n-1\\)"
      ],
      [
       "SS and df of a row",
       "its mean square",
       "SS divided by df"
      ],
      [
       "SS and mean square of a row",
       "its df",
       "SS divided by the mean square"
      ],
      [
       "df and mean square of a row",
       "its SS",
       "df times the mean square"
      ],
      [
       "F and MSB",
       "MSW",
       "\\(MSW=MSB/F\\)"
      ],
      [
       "F and MSW",
       "MSB",
       "\\(MSB=F\\times MSW\\)"
      ],
      [
       "df between",
       "number of treatments k",
       "add 1"
      ],
      [
       "df total",
       "total sample size n",
       "add 1"
      ]
     ],
     "fig": [
      "st-anova-puzzle"
     ],
     "figAt": {
      "st-anova-puzzle": 2
     },
     "figH": {
      "st-anova-puzzle": "The partial tables of four papers: fill them"
     }
    },
    {
     "h": "Sheet 2, Question 3 solved (14 points), and working backwards from F",
     "pts": [
      "<b>Given:</b> between df = 3, MSW = 0.243, SST = 12.965, total df = 31. Critical value 3.28 at the 0.05 level. The full table is shown completed.",
      "<b>Order of the solution:</b> \\[n-k=31-3=28\\] \\[SSW=0.243\\times 28=6.804\\] \\[SSB=12.965-6.804=6.161\\] \\[MSB=\\frac{6.161}{3}=2.0537\\] \\[F=\\frac{2.0537}{0.243}=8.45\\]",
      "<b>A. Hypotheses:</b> \\(k=3+1=4\\), so \\(H_0:\\mu_1=\\mu_2=\\mu_3=\\mu_4\\), and \\(H_1\\): all four population means are not equal.",
      "<b>B. Conclusion:</b> \\(8.45\\gt 3.28\\), so F falls in the rejection region: <b>reject \\(H_0\\)</b>.",
      "<b>About 3.28:</b> the sheet gives this critical value, so use it in the solution. The exact F table value for df 3 and 28 at 0.05 is 2.95. The decision is the same, because 8.45 is greater than both ‡.",
      "<b>Backwards from F (our example ‡):</b> \\(MSB=60\\), \\(F=4\\), within df 15. \\[MSW=\\frac{MSB}{F}=\\frac{60}{4}=15\\] \\[SSW=15\\times 15=225\\]"
     ],
     "table": [
      [
       "Source",
       "Sum of squares",
       "df",
       "Mean square",
       "F"
      ],
      [
       "Between",
       "6.161",
       "3",
       "2.0537",
       "8.45"
      ],
      [
       "Within",
       "6.804",
       "28",
       "0.243",
       ""
      ],
      [
       "Total",
       "12.965",
       "31",
       "",
       ""
      ]
     ]
    },
    {
     "h": "Common mistakes, and Lecture 9 beside Lecture 10",
     "pts": [
      "<b>Mistake 1:</b> writing \\(k=\\) the between df. If the between df is 2, there are <b>3</b> treatments.",
      "<b>Mistake 2:</b> dividing SSW by \\(n-1\\) or by k. The within row uses \\(n-k\\).",
      "<b>Mistake 3:</b> turning the fraction over, \\(MSW/MSB\\). Between is always on top.",
      "<b>Mistake 4:</b> reversing the decision. A <b>large</b> F rejects \\(H_0\\); a small F does not.",
      "<b>The five steps are the same in both lectures.</b> Only the distribution, the statistic and the table change."
     ],
     "table": [
      [
       "",
       "z or t test (Lecture 9)",
       "One-way ANOVA (Lecture 10)"
      ],
      [
       "Tests",
       "one mean (or one proportion)",
       "three or more means"
      ],
      [
       "Statistic",
       "\\(\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\)",
       "\\(\\frac{MSB}{MSW}\\)"
      ],
      [
       "Can be negative?",
       "yes",
       "no"
      ],
      [
       "Tails",
       "left, right or two",
       "always right"
      ],
      [
       "Degrees of freedom",
       "t: \\(n-1\\) (one number)",
       "\\(k-1\\) and \\(n-k\\) (two numbers)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "ANOVA (analysis of variance)",
     "A procedure used to test the null hypothesis that the means of three or more populations are equal."
    ],
    [
     "Null hypothesis of a one-way ANOVA with 3 groups",
     "\\(H_0:\\mu_1=\\mu_2=\\mu_3\\) (the means are all equal)."
    ],
    [
     "Alternative hypothesis of a one-way ANOVA",
     "Not all the population means are equal (the slides: \"all three means are not equal\"). At least one is different ‡."
    ],
    [
     "What does \"one-way\" mean?",
     "We analyze only one factor or variable."
    ],
    [
     "Test statistic of ANOVA",
     "F = MSB / MSW = variance between samples / variance within samples."
    ],
    [
     "Three properties of the F distribution",
     "1. Continuous and skewed to the right. 2. Two numbers of degrees of freedom: numerator and denominator. 3. Its units are nonnegative."
    ],
    [
     "Which tail does one-way ANOVA use?",
     "Always right-tailed: the rejection region is in the right tail of the F curve. Reject H0 if F calculated > F table."
    ],
    [
     "The three assumptions of one-way ANOVA",
     "1. The populations are (approximately) normally distributed. 2. They have the same variance. 3. The samples are random and independent."
    ],
    [
     "SSB formula",
     "Between-samples sum of squares: \\[SSB=\\left(\\frac{T_1^2}{n_1}+\\frac{T_2^2}{n_2}+\\dots\\right)-\\frac{(\\sum x)^2}{n}\\]"
    ],
    [
     "SSW formula",
     "Within-samples sum of squares: \\[SSW=\\sum x^2-\\left(\\frac{T_1^2}{n_1}+\\frac{T_2^2}{n_2}+\\dots\\right)\\]"
    ],
    [
     "SST: two ways",
     "\\(SST=SSB+SSW\\), or directly \\(SST=\\sum x^2-\\frac{(\\sum x)^2}{n}\\)."
    ],
    [
     "Degrees of freedom in the ANOVA table",
     "Between (numerator): k − 1. Within (denominator): n − k. Total: n − 1."
    ],
    [
     "MSB and MSW",
     "MSB = SSB / (k − 1). MSW = SSW / (n − k)."
    ],
    [
     "k, n, n_i and T_i",
     "k = number of samples (treatments). n = number of values in all samples. n_i = size of sample i. T_i = sum of the values in sample i."
    ],
    [
     "Between df = 3 and total df = 21: find k and n",
     "k = 3 + 1 = 4 treatments. n = 21 + 1 = 22 values."
    ],
    [
     "MSW from F and MSB",
     "MSW = MSB / F. Then SSW = MSW × (n − k)."
    ],
    [
     "\\(F_{(0.01,2,12)}=6.93\\): what are the three numbers in the brackets?",
     "0.01 is the significance level, 2 is the numerator df (k − 1), and 12 is the denominator df (n − k)."
    ]
   ],
   "qa": [
    [
     "Define: analysis of variance, MSB, MSW, SSB, SSW, SST.",
     "Analysis of variance (ANOVA): a procedure used to test the null hypothesis that the means of three or more populations are equal. MSB: mean square between samples, the variance between samples, SSB/(k − 1). MSW: mean square within samples, the variance within samples, SSW/(n − k). SSB: between-samples sum of squares. SSW: within-samples sum of squares. SST: total sum of squares, SST = SSB + SSW.",
     "Lecture revision question"
    ],
    [
     "Three types of machines were each used for five hours and the jugs filled per hour were: machine 1: 54, 49, 52, 55, 48; machine 2: 53, 56, 57, 51, 59; machine 3: 49, 53, 47, 50, 54. At the 0.01 level, is there a difference between the means? (critical F = 6.93)",
     "\\(H_0:\\mu_1=\\mu_2=\\mu_3\\); \\(H_1\\): all three means are not equal. Sums: 258, 276, 253; \\(\\sum x=787\\); \\(\\sum x^2=41461\\); n = 15; k = 3. \\[SSB=41349.8-41291.2667=58.5333\\] \\[SSW=41461-41349.8=111.2\\] \\[MSB=\\frac{58.5333}{2}=29.2667\\] \\[MSW=\\frac{111.2}{12}=9.2667\\] \\[F=\\frac{29.2667}{9.2667}=3.16\\] \\(3.16\\lt 6.93\\): F is in the non-rejection region, so do not reject \\(H_0\\). There is no evidence of a difference between the machines.",
     "Lecture example"
    ],
    [
     "Partial ANOVA table: between df = 3; MSW = 0.243; SST = 12.965 with df = 31. Complete the table, write the hypotheses, and give your conclusion (critical F = 3.28 at 0.05).",
     "Within df = 31 − 3 = 28. SSW = 0.243 × 28 = 6.804. SSB = 12.965 − 6.804 = 6.161. MSB = 6.161/3 = 2.0537. F = 2.0537/0.243 = 8.45. k = 4, so \\(H_0:\\mu_1=\\mu_2=\\mu_3=\\mu_4\\) and \\(H_1\\): all four population means are not equal. \\(8.45\\gt 3.28\\): reject \\(H_0\\).",
     "Sheet 2"
    ],
    [
     "A partial ANOVA table has within SS = 158.2 with df 18 and total SS = 413.8182 with df 21. Find SSB, MSB, MSW, F, the number of treatments and the total sample size.",
     "SSB = 413.8182 − 158.2 = 255.6182. Between df = 21 − 18 = 3. MSB = 255.6182/3 = 85.2061. MSW = 158.2/18 = 8.7889. F = 85.2061/8.7889 = 9.69. Number of treatments k = 3 + 1 = 4. Total sample size n = 21 + 1 = 22.",
     "Revision sheet"
    ],
    [
     "State the properties of the F distribution.",
     "1. It is continuous and skewed to the right. 2. It has two numbers of degrees of freedom: df for the numerator and df for the denominator; they are its parameters and decide its shape. 3. The units of an F distribution, denoted by F, are nonnegative."
    ],
    [
     "State the assumptions of one-way ANOVA.",
     "1. The populations from which the samples are drawn are (approximately) normally distributed. 2. The populations from which the samples are drawn have the same variance (or standard deviation). 3. The samples drawn from different populations are random and independent."
    ],
    [
     "Why is the one-way ANOVA test always right-tailed?",
     "F = MSB/MSW. If the population means are not equal, the variance between samples becomes large, so F becomes large. Only large values of F are evidence against H0, so the rejection region is only in the right tail of the F curve. ‡"
    ],
    [
     "Scores for three teaching methods: A: 4, 6, 8; B: 7, 9, 8, 8; C: 10, 12. Test at 0.05 that the means are equal (critical F = 5.14).",
     "\\(T\\): 18, 32, 22; sizes 3, 4, 2; n = 9; \\(\\sum x=72\\); \\(\\sum x^2=618\\). \\[SSB=(108+256+242)-\\frac{72^2}{9}=606-576=30\\] \\[SSW=618-606=12\\] \\[MSB=\\frac{30}{2}=15,\\quad MSW=\\frac{12}{6}=2\\] \\[F=\\frac{15}{2}=7.5\\] \\(7.5\\gt 5.14\\): reject \\(H_0:\\mu_1=\\mu_2=\\mu_3\\). Not all the means are equal."
    ]
   ],
   "quiz": [
    {
     "q": "The F distribution is",
     "o": [
      [
       "Continuous",
       "Correct. F can take any value from zero upwards, including fractions such as 3.16."
      ],
      [
       "Discrete",
       "Discrete distributions, such as the binomial and the Poisson, count things in whole steps. F is a ratio of variances."
      ],
      [
       "None of the above",
       "One of the listed words is right: the first property of F in the lecture is that it is continuous."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "The F distribution is always",
     "o": [
      [
       "Symmetric",
       "The normal and t curves are symmetric. The F curve starts at zero and has one long tail."
      ],
      [
       "Skewed to the right",
       "Correct. The long tail of the F curve is on the right side, where the rejection region also is."
      ],
      [
       "Skewed to the left",
       "The left side of the curve stops at zero, so there is no long tail on that side."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "The units of the F distribution, denoted by F, are always",
     "o": [
      [
       "Nonpositive",
       "Nonpositive means zero or negative. A ratio of two variances can never be negative."
      ],
      [
       "Positive",
       "Very close, but F can also be exactly zero, when all the sample means are equal. The lecture word is nonnegative."
      ],
      [
       "Nonnegative",
       "Correct. The units of an F distribution are zero or positive, never negative."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "The one-way ANOVA test analyses only one",
     "o": [
      [
       "Variable",
       "Correct. In a one-way ANOVA we analyze only one factor or variable, such as the type of machine."
      ],
      [
       "Population",
       "ANOVA compares the means of three or more populations, so one population is not enough."
      ],
      [
       "Sample",
       "One sample is taken from each population, so there are at least three samples."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "The one-way ANOVA test is always",
     "o": [
      [
       "Right-tailed",
       "Correct. Only a large F is evidence against equal means, so the rejection region is in the right tail."
      ],
      [
       "Left-tailed",
       "A small F means the sample means are close to each other, which agrees with the null hypothesis."
      ],
      [
       "Two-tailed",
       "The sign \\(\\ne\\) belongs to tests of one mean. In ANOVA α is never divided between two tails."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "For a one-way ANOVA with k treatments and n observations in all samples taken together, the number of degrees of freedom for the numerator is",
     "o": [
      [
       "\\(k-1\\)",
       "Correct. The numerator of F is MSB, and SSB is divided by the number of treatments minus 1."
      ],
      [
       "\\(n-k\\)",
       "This is for the denominator, MSW: all the values minus the number of treatments."
      ],
      [
       "\\(n-1\\)",
       "This is the total degrees of freedom in the last row; it does not enter F directly."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "For a one-way ANOVA with k treatments and n observations in all samples taken together, the number of degrees of freedom for the denominator is",
     "o": [
      [
       "\\(k-1\\)",
       "This is for the numerator, MSB, the variance between samples."
      ],
      [
       "\\(n-k\\)",
       "Correct. The denominator of F is MSW, and SSW is divided by n − k."
      ],
      [
       "\\(n-1\\)",
       "This is the total. The denominator is smaller: \\((n-1)-(k-1)=n-k\\)."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "The ANOVA test can be applied to compare",
     "o": [
      [
       "three or more population means",
       "Correct. This is the definition in the lecture: the means of three or more populations."
      ],
      [
       "more than four population means",
       "This would leave out three and four groups, but the lecture example itself has three machines."
      ],
      [
       "more than three population means",
       "\"More than three\" starts at four, so it wrongly leaves out the case of exactly three means."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>The Sum of Squares between samples (SSB) is equal to",
     "o": [
      [
       "525.2682",
       "This does not agree with the total: \\(525.2682+158.2\\) is more than 413.8182."
      ],
      [
       "552.6182",
       "A part cannot be larger than the total, and SST is only 413.8182."
      ],
      [
       "255.6182",
       "Correct. \\(SSB=SST-SSW=413.8182-158.2000=255.6182\\), a simple subtraction in the SS column."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>The mean Squares between samples (MSB) is equal to",
     "o": [
      [
       "175.20",
       "This does not follow from the table: \\(SSB=255.6182\\) divided by 3 is 85.2061."
      ],
      [
       "85.2061",
       "Correct. First subtract, \\(SSB=413.8182-158.2=255.6182\\), then divide by its df: \\(MSB=255.6182/3=85.2061\\)."
      ],
      [
       "148.2061",
       "The decimals look right but the value is not: \\(3\\times 148.2061\\) is 444.6, more than SST."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>The value of the test statistic F is equal to",
     "o": [
      [
       "19.9",
       "The digits are mixed up. \\(85.2061/8.7889\\) is a little less than 10."
      ],
      [
       "9.69",
       "Correct. \\(MSB=85.2061\\), \\(MSW=158.2/18=8.7889\\), and dividing the two mean squares gives \\(F=85.2061/8.7889=9.69\\)."
      ],
      [
       "16.9",
       "With \\(MSW=8.7889\\), an F of 16.9 would need \\(MSB=148.5\\), but MSB is 85.2061."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>The number of treatments is",
     "o": [
      [
       "3",
       "3 is the between degrees of freedom, \\(k-1\\), not k itself."
      ],
      [
       "4",
       "Correct. \\(k-1=3\\), so \\(k=4\\) treatments, one more than the between df."
      ],
      [
       "18",
       "18 is the within degrees of freedom, \\(n-k\\), which counts values and not treatments."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>The total sample size is",
     "o": [
      [
       "18",
       "18 is the within degrees of freedom: \\(n-k=22-4\\)."
      ],
      [
       "21",
       "21 is the total degrees of freedom, \\(n-1\\). The sample size is one more."
      ],
      [
       "22",
       "Correct. The total degrees of freedom are \\(n-1=21\\), so there are \\(n=22\\) values."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>The null hypothesis \\(H_0\\) and the alternative hypothesis \\(H_1\\) are respectively",
     "o": [
      [
       "\\(H_0:\\mu_1=\\mu_2=\\mu_3=\\mu_4\\); \\(H_1\\): all four population means are not equal",
       "Correct. The between df is 3, so \\(k=4\\) means are in \\(H_0\\), and \\(H_1\\) says that they are not all equal."
      ],
      [
       "\\(H_0:\\mu_1=\\mu_2=\\mu_3=\\mu_4\\); \\(H_1\\): all four population means do not differ",
       "Means that \"do not differ\" are equal means, so this \\(H_1\\) says the same as \\(H_0\\)."
      ],
      [
       "\\(H_0:\\mu_1=\\mu_2=\\mu_3\\); \\(H_1\\): all means are not equal",
       "This has only three means. It mixes up the between df, 3, with the number of treatments, 4."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>If the critical value F = 3.16, then the conclusion regarding the null hypothesis is",
     "o": [
      [
       "Reject the null hypothesis",
       "Correct. \\(F_{cal}=9.69\\gt F_{tab}=3.16\\), so F is in the right-tail rejection region."
      ],
      [
       "Do not reject the null hypothesis",
       "That needs F below 3.16. Here \\(F=85.2061/8.7889=9.69\\), about three times the critical value."
      ],
      [
       "Neither of these conclusions",
       "The comparison of 9.69 with 3.16 always gives one of the two decisions."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "............ is a procedure used to test the null hypothesis that the means of three or more populations are equal.",
     "o": [
      [
       "Test of hypothesis",
       "This is the general name for any such procedure. The one for three or more means has its own name."
      ],
      [
       "ANOVA",
       "Correct. This is the definition of the analysis of variance in the lecture."
      ],
      [
       "Probability",
       "Probability measures how likely an event is. It is not a testing procedure."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Three samples of 5 values each have totals \\(T_1=20\\), \\(T_2=30\\), \\(T_3=40\\). The between-samples sum of squares SSB is",
     "o": [
      [
       "580",
       "This is only the bracket \\((400+900+1600)/5\\). The part \\((\\sum x)^2/n=540\\) must still be subtracted."
      ],
      [
       "574",
       "This is \\(580-90/15\\): the grand total 90 was not squared. The second term is \\(90^2/15=540\\)."
      ],
      [
       "40",
       "Correct. The bracket minus the correction term: \\(\\frac{400+900+1600}{5}-\\frac{90^2}{15}=580-540=40\\), with \\(\\sum x=90\\) and \\(n=15\\)."
      ],
      [
       "2360",
       "This is \\(2900-540\\): the squares of the totals were not divided by \\(n_i=5\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "An ANOVA has 4 treatments and 24 values in all. \\(SSB=90\\) and \\(SST=250\\). The value of F is",
     "o": [
      [
       "3.75",
       "Correct. Subtract to get \\(SSW=160\\), then divide by the df: \\(MSB=90/3=30\\), \\(MSW=160/20=8\\), so \\(F=30/8=3.75\\)."
      ],
      [
       "0.5625",
       "This is \\(SSB/SSW=90/160\\). The sums of squares must first be divided by their degrees of freedom."
      ],
      [
       "2.81",
       "This uses \\(MSB=90/4=22.5\\). The between degrees of freedom are \\(k-1=3\\), not 4."
      ],
      [
       "0.27",
       "This is \\(8/30\\), the fraction upside down. MSB goes on top."
      ]
     ],
     "a": 0
    },
    {
     "q": "In a partial ANOVA table, \\(MSB=60\\), \\(F=4\\) and the within degrees of freedom are 15. SSW is equal to",
     "o": [
      [
       "15",
       "15 is the MSW, \\(60/4\\). It must still be multiplied by its degrees of freedom."
      ],
      [
       "3600",
       "This multiplies \\(60\\times 4\\) to get 240 and then by 15. From \\(F=MSB/MSW\\), MSW is \\(MSB/F\\), a division."
      ],
      [
       "900",
       "This is \\(60\\times 15\\), which uses MSB in the within row. That row needs MSW."
      ],
      [
       "225",
       "Correct. First divide to get \\(MSW=60/4=15\\), then multiply: \\(SSW=MSW\\times df=15\\times 15=225\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Five groups of 6 students each are compared with a one-way ANOVA. The degrees of freedom (between, within, total) are",
     "o": [
      [
       "5, 25, 30",
       "Here the between df is k and the total is n. Both must be reduced by 1."
      ],
      [
       "4, 25, 29",
       "Correct. There are \\(k=5\\) groups and \\(n=30\\) values: \\(k-1=4\\), \\(n-k=30-5=25\\), \\(n-1=29\\), and \\(4+25=29\\)."
      ],
      [
       "4, 26, 30",
       "The total df is \\(n-1=29\\), not 30, and the within df is \\(30-5=25\\)."
      ],
      [
       "5, 24, 29",
       "The sum is right but the split is not: the between df is \\(k-1=4\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>then the Sum of Squares within samples (SSW) is equal to 600.",
     "o": [
      [
       "True",
       "The parts must add to the total: \\(266+600=866\\), not 926. The right value is 660."
      ],
      [
       "False",
       "Correct. \\(SST=SSB+SSW\\), so \\(SSW=926-266=660\\). (L10, Between and within samples sum of squares)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>the mean Squares within samples (MSW) is equal to 20.",
     "o": [
      [
       "True",
       "Correct. Between: \\(df=\\frac{266}{133}=2\\). Within: \\(df=35-2=33\\). So \\(MSW=\\frac{660}{33}=20\\). (L10, MSB and MSW)"
      ],
      [
       "False",
       "Find the missing pieces first: SSW = 660 and its degrees of freedom = 33, and \\(660\\div 33=20\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>the value of the test statistic F is equal to 6.65",
     "o": [
      [
       "True",
       "Correct. Divide the two mean squares: \\(F=\\frac{MSB}{MSW}=\\frac{133}{20}=6.65\\). (L10, Test statistic F)"
      ],
      [
       "False",
       "F is the between mean square over the within mean square, \\(133\\div 20\\), and that is exactly 6.65."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>the number of treatments is 2.",
     "o": [
      [
       "True",
       "2 is \\(k-1\\), the degrees of freedom of the numerator. The number of treatments is one more: 3."
      ],
      [
       "False",
       "Correct. The degrees of freedom between samples are \\(k-1=2\\), so the number of treatments is \\(k=3\\). (L10, ANOVA table)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>the total sample size is equal to 36.",
     "o": [
      [
       "True",
       "Correct. The total degrees of freedom in the last row are \\(n-1=35\\), so \\(n=36\\). (L10, ANOVA table)"
      ],
      [
       "False",
       "35 in the table is \\(n-1\\), not n. Adding one gives the sample size 36, as the statement says."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>the null hypothesis \\(H_0\\) and the alternative hypothesis \\(H_1\\) are given as follows respectively \\(H_0:\\mu_1=\\mu_2\\) and \\(H_1\\): all means are not equal.",
     "o": [
      [
       "True",
       "This \\(H_0\\) has two means only. The table gives \\(k-1=2\\), which means three means must appear in \\(H_0\\)."
      ],
      [
       "False",
       "Correct. There are \\(k=3\\) treatments, so \\(H_0:\\mu_1=\\mu_2=\\mu_3\\) and \\(H_1\\): all three means are not equal. (L10, Step 1)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>if the critical value F = 3.16, then we do not reject the null hypothesis.",
     "o": [
      [
       "True",
       "We keep the null hypothesis only when the calculated F is below the critical value; 6.65 is above 3.16."
      ],
      [
       "False",
       "Correct. \\(F_{cal}=6.65\\gt 3.16\\), so it falls in the rejection region (right tail) and we <b>reject</b> \\(H_0\\). (L10, Step 5)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The units of the F distribution, denoted by F, are always negative",
     "o": [
      [
       "True",
       "F is a ratio of two variances, and a variance can never be negative, so F cannot be negative."
      ],
      [
       "False",
       "Correct. The units of an F distribution are <b>nonnegative</b>: zero or positive. (L10, F distribution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The F distribution is a discrete probability distribution.",
     "o": [
      [
       "True",
       "Discrete distributions have countable values, like the binomial and the Poisson; F can take any nonnegative value."
      ],
      [
       "False",
       "Correct. The F distribution is <b>continuous</b> and skewed to the right. (L10, F distribution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "For a one-way ANOVA with k treatments and n observations in all samples taken together, the number of degrees of freedom for the numerator are k-1.",
     "o": [
      [
       "True",
       "Correct. The numerator is MSB, whose degrees of freedom are \\(k-1\\); the denominator MSW has \\(n-k\\). (L10, ANOVA table)"
      ],
      [
       "False",
       "\\(n-k\\) belongs to the denominator and \\(n-1\\) to the total; the numerator (between samples) is \\(k-1\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS    df   MS    F\nBetween   250   ..   125   3.35\nWithin    ..    12   ..\nTotal     ..    14</pre><br>The Sum of Squares within samples (SSW) is equal to 448.",
     "o": [
      [
       "True",
       "Correct. \\(MSW=\\frac{MSB}{F}=\\frac{125}{3.35}=37.31\\), then \\(SSW=37.31\\times 12=447.8\\approx 448\\). (L10, ANOVA table)"
      ],
      [
       "False",
       "Work backwards from F: first MSW = 37.3, then multiply by its 12 degrees of freedom. This gives about 448."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS    df   MS    F\nBetween   250   ..   125   3.35\nWithin    ..    12   ..\nTotal     ..    14</pre><br>The mean Squares within samples (MSW) is equal to 37.3.",
     "o": [
      [
       "True",
       "Correct. From \\(F=\\frac{MSB}{MSW}\\) we get \\(MSW=\\frac{125}{3.35}=37.31\\). (L10, Test statistic F)"
      ],
      [
       "False",
       "Divide MSB by F: \\(125\\div 3.35=37.31\\), which agrees with the stated 37.3."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "Following is a partial ANOVA table<pre>Source    SS    df   MS    F\nBetween   250   ..   125   3.35\nWithin    ..    12   ..\nTotal     ..    14</pre><br>If the critical value F = 3.88, then the null hypothesis cannot be rejected.",
     "o": [
      [
       "True",
       "Correct. \\(F_{cal}=3.35\\lt 3.88\\), so it falls in the non-rejection region. (L10, Step 5)"
      ],
      [
       "False",
       "We reject only when the calculated F is greater than the critical one; 3.35 is smaller than 3.88."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS212"
    },
    {
     "q": "The one-way ANOVA test analyses only one variable.",
     "o": [
      [
       "True",
       "Correct. By using a one-way ANOVA we analyze only one factor or variable. (L10, One-way ANOVA)"
      ],
      [
       "False",
       "\"One way\" means exactly one factor, for example the type of machine in the lecture example."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The one-way ANOVA test is always right tailed.",
     "o": [
      [
       "True",
       "Correct. The rejection region is in the right tail of the F distribution curve. (L10, One-way ANOVA)"
      ],
      [
       "False",
       "We reject only for a large F, so the whole \\(\\alpha\\) is in the right tail; there is no left or two-tailed version."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 BS110"
    },
    {
     "q": "The F distribution is always symmetric.",
     "o": [
      [
       "True",
       "Symmetric describes the normal and the t distributions; F starts at 0 and has a long right tail."
      ],
      [
       "False",
       "Correct. The F distribution is continuous and <b>skewed to the right</b>. (L10, F distribution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 BS110"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2024/2025",
   "meta": "Second term final · 2 hours · 60 marks · BS110 Statistics & Probability · Dr. Marwa Yahya, Dr. Maissa Mohamed",
   "note": "Transcribed from two clear photos of all 3 printed pages (the Drive folder is called 2025-2026, but the paper itself says 2024/2025). There is no official key. A student marked the true or false answers in pen; several of those marks are wrong, so every answer here is solved from the lectures and checked by computer. Item 2 of Question 1 is open to doubt: see its answer. Question 2 A came with a small part of the normal table.",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "20 points",
     "items": [
      {
       "type": "tf",
       "q": "The probability of an event is always less than zero and greater than 1.",
       "a": 1,
       "why": "Correct. It is the other way round: \\(0\\le P(E)\\le 1\\). A probability is never below 0 and never above 1. (L2, Calculating probability)",
       "ow": [
        "No number can be less than 0 and greater than 1 at once. The lecture property is \\(0\\le P(E)\\le 1\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A confidence interval gives the probability within which the true value of the parameter will lie.",
       "a": 1,
       "why": "Correct. By the course definitions a confidence interval is a range of <b>values</b> within which the parameter is estimated to fall; the <b>probability</b> is the confidence level (for example 95%). (L8, Estimation; course book 7.1.) Warning: this wording is common in question banks where it is counted True, and the student who sat this paper marked True. There is no official key, so we follow the course definition.",
       "ow": [
        "The sentence mixes two terms. The interval gives limits such as 84.21 to 87.79, and the probability is the confidence level.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The mean for the following sample 18, 25, 42, 44, 47, 49, 22 and 49 is equal to 37.",
       "a": 0,
       "why": "Correct. The sum is 296 and there are 8 values: \\(\\bar{x}=\\frac{296}{8}=37\\). (L6, The mean)",
       "ow": [
        null,
        "Add all eight values (49 is counted twice): 296. Then \\(296\\div 8=37\\), exactly the stated value."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 3, The median is equal to 42.",
       "a": 1,
       "why": "Correct. Order the data: 18, 22, 25, 42, 44, 47, 49, 49. With \\(n=8\\) the position is \\(\\frac{8+1}{2}=4.5\\), so the median is \\(\\frac{42+44}{2}=43\\). (L6, The median)",
       "ow": [
        "42 is only the 4th ordered value. With an even number of values you take the average of the 4th and the 5th: 43.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 3, The mode is equal to 49.",
       "a": 0,
       "why": "Correct. 49 appears twice and every other value appears once, so 49 is the most frequent value. (L6, The mode)",
       "ow": [
        null,
        "The mode exists here: 49 is repeated (two times), while each other value comes only once."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 3, The standard deviation is equal to 170.3",
       "a": 1,
       "why": "Correct. \\(\\sum(x-\\bar{x})^2=1192\\), so the <b>variance</b> is \\(s^2=\\frac{1192}{7}=170.29\\). The standard deviation is its root: \\(s=\\sqrt{170.29}=13.05\\). (L6, Variance and standard deviation)",
       "ow": [
        "170.3 is the variance. The square root was not taken: the standard deviation is about 13.05.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The following table relates the weights and heights of a group of individuals participating in an observational study.<pre>          Tall  Med. Short Total\nObese       18    28    14    60\nNormal      20    51    28    99\nUnderw.     12    25     9    46\nTotal       50   104    51   205</pre><br>The probability that a randomly chosen individual from this group is Tall is equal to 0.244",
       "a": 0,
       "why": "Correct. \\(P(\\text{Tall})=\\frac{50}{205}=0.2439\\approx 0.244\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Use the column total of Tall over the grand total: \\(50\\div 205=0.2439\\), which rounds to 0.244."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 7, the probability that a randomly chosen individual from this group is Obese and Tall is equal to 0.088",
       "a": 0,
       "why": "Correct. \"And\" is the cell where the row Obese meets the column Tall: \\(\\frac{18}{205}=0.0878\\approx 0.088\\). (L2, Intersection of events)",
       "ow": [
        null,
        "\"And\" uses the inside cell 18 over the grand total 205, which is 0.0878, so the stated value is right after rounding."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 7, the probability that a randomly chosen individual from this group is Tall given that the individual is Obese is equal to 0.36",
       "a": 1,
       "why": "Correct. \"Given Obese\" means the total is the Obese row: \\(P(\\text{Tall}|\\text{Obese})=\\frac{18}{60}=0.30\\). (L3, Conditional probability)",
       "ow": [
        "0.36 is \\(\\frac{18}{50}\\), the reversed condition P(Obese | Tall). Here the known event is Obese, so divide by 60.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Out of hundreds of people. You randomly chose 46 men with a mean of 86 inches (height) with a standard deviation of 6.2 inches. Then, the point estimation of the population mean is equal to 86.",
       "a": 0,
       "why": "Correct. The point estimate of the population mean is the sample mean, \\(\\bar{x}=86\\). (L8, Point estimate)",
       "ow": [
        null,
        "The sample statistic used to estimate μ is the sample mean itself, and it is given as 86 inches."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 10, the lower and upper bounds of 95% (Z = 1.96) confidence limits for the population mean are 84.21 and 87.79.",
       "a": 0,
       "why": "Correct. \\(86\\pm 1.96\\times\\frac{6.2}{\\sqrt{46}}=86\\pm 1.79\\), which gives 84.21 and 87.79. (L8, Confidence interval for large samples)",
       "ow": [
        null,
        "The error is \\(1.96\\times 0.914=1.79\\). Subtract it from 86 and add it to 86: 84.21 and 87.79, as stated."
       ]
      },
      {
       "type": "tf",
       "q": "Let the random variable X represent the number of correct responses on a multiple-choice test that has 15 questions. Each question has five multiple choice answers. the mean value of X if the person randomly guesses is equal to 3.",
       "a": 0,
       "why": "Correct. Binomial with \\(n=15\\) and \\(p=\\frac{1}{5}=0.2\\): \\(\\mu=np=15\\times 0.2=3\\). (L5, Mean of the binomial distribution)",
       "ow": [
        null,
        "A random guess is right with probability \\(\\frac{1}{5}\\) because there are five answers. So the mean is \\(15\\div 5=3\\)."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 12, the standard deviation of X if the person randomly guesses is equal to 2.4.",
       "a": 1,
       "why": "Correct. \\(\\sigma^2=npq=15\\times 0.2\\times 0.8=2.4\\) is the variance. The standard deviation is \\(\\sqrt{2.4}=1.549\\). (L5, Mean and variance of the binomial distribution)",
       "ow": [
        "2.4 is the variance npq. The standard deviation needs the square root: \\(\\sqrt{2.4}=1.55\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre><br>then the Sum of Squares within samples (SSW) is equal to 600.",
       "a": 1,
       "why": "Correct. \\(SST=SSB+SSW\\), so \\(SSW=926-266=660\\). (L10, Between and within samples sum of squares)",
       "ow": [
        "The parts must add to the total: \\(266+600=866\\), not 926. The right value is 660.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 14, the mean Squares within samples (MSW) is equal to 20.",
       "a": 0,
       "why": "Correct. Between: \\(df=\\frac{266}{133}=2\\). Within: \\(df=35-2=33\\). So \\(MSW=\\frac{660}{33}=20\\). (L10, MSB and MSW)",
       "ow": [
        null,
        "Find the missing pieces first: SSW = 660 and its degrees of freedom = 33, and \\(660\\div 33=20\\)."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 14, the value of the test statistic F is equal to 6.65",
       "a": 0,
       "why": "Correct. Divide the two mean squares: \\(F=\\frac{MSB}{MSW}=\\frac{133}{20}=6.65\\). (L10, Test statistic F)",
       "ow": [
        null,
        "F is the between mean square over the within mean square, \\(133\\div 20\\), and that is exactly 6.65."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 14, the number of treatments is 2.",
       "a": 1,
       "why": "Correct. The degrees of freedom between samples are \\(k-1=2\\), so the number of treatments is \\(k=3\\). (L10, ANOVA table)",
       "ow": [
        "2 is \\(k-1\\), the degrees of freedom of the numerator. The number of treatments is one more: 3.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 14, the total sample size is equal to 36.",
       "a": 0,
       "why": "Correct. The total degrees of freedom in the last row are \\(n-1=35\\), so \\(n=36\\). (L10, ANOVA table)",
       "ow": [
        null,
        "35 in the table is \\(n-1\\), not n. Adding one gives the sample size 36, as the statement says."
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 14, the null hypothesis \\(H_0\\) and the alternative hypothesis \\(H_1\\) are given as follows respectively \\(H_0:\\mu_1=\\mu_2\\) and \\(H_1\\): all means are not equal.",
       "a": 1,
       "why": "Correct. There are \\(k=3\\) treatments, so \\(H_0:\\mu_1=\\mu_2=\\mu_3\\) and \\(H_1\\): all three means are not equal. (L10, Step 1)",
       "ow": [
        "This \\(H_0\\) has two means only. The table gives \\(k-1=2\\), which means three means must appear in \\(H_0\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Referring to problem 14, if the critical value F = 3.16, then we do not reject the null hypothesis.",
       "a": 1,
       "why": "Correct. \\(F_{cal}=6.65\\gt 3.16\\), so it falls in the rejection region (right tail) and we <b>reject</b> \\(H_0\\). (L10, Step 5)",
       "ow": [
        "We keep the null hypothesis only when the calculated F is below the critical value; 6.65 is above 3.16.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 points",
     "items": [
      {
       "type": "written",
       "q": "A. Your class took a test and the mean score was 75 points and the standard deviation was 5 points. The test scores follow the normal distribution. What is the probability that the students had scores between 65 and 85? (5 points)<br>The paper gives this part of the table (areas from 0 to z): z = 1.0: .3413, z = 1.1: .3643, z = 1.2: .3849, z = 2.0: .4772.",
       "ans": "<b>Given:</b> \\(\\mu=75,\\ \\sigma=5\\). Find \\(P(65\\lt X\\lt 85)\\).\n<br><b>1) Change to z:</b> \\(z=\\frac{x-\\mu}{\\sigma}\\)\n\\[z_1=\\frac{65-75}{5}=-2\\]\\[z_2=\\frac{85-75}{5}=2\\]\n<b>2) Use the table</b> (area from 0 to 2.00 is 0.4772). The curve is symmetric, so the left part has the same area:\n\\[P(-2\\lt Z\\lt 2)=0.4772+0.4772\\]\\[=0.9544\\]\n<b>Answer:</b> 0.9544, about 95.44% of the students."
      },
      {
       "type": "written",
       "q": "B. Construct a stem and leaf plot for the following data (5 points)<pre>12   23   27\n25   15   30\n31   21   33\n17   32   10</pre>",
       "ans": "The stem is the first digit (tens) and the leaf is the second digit (units). Write each leaf beside its stem:<pre>Stem | Leaf\n  1  | 2 5 7 0\n  2  | 3 7 5 1\n  3  | 0 1 3 2</pre>Then order the leaves from smallest to largest:<pre>Stem | Leaf\n  1  | 0 2 5 7\n  2  | 1 3 5 7\n  3  | 0 1 2 3</pre>Check: 4 + 4 + 4 = 12 values, the same number as the data. (Key: 1 | 0 means 10.)"
      },
      {
       "type": "written",
       "q": "C. A population consists of the following four values: 4, 6, 10 and 12: (10 points)<br>1. List all samples of size 2, and compute the mean of each sample.<br>2. Compute the mean of the distribution of sample means and the population mean compare the two values.",
       "ans": "<b>1)</b> There are 6 samples of size 2:<pre>Sample  Values   Mean\n  1     4, 6     (4+6)/2   = 5\n  2     4, 10    (4+10)/2  = 7\n  3     4, 12    (4+12)/2  = 8\n  4     6, 10    (6+10)/2  = 8\n  5     6, 12    (6+12)/2  = 9\n  6     10, 12   (10+12)/2 = 11</pre><b>2)</b> Mean of the sample means:\n\\[\\frac{5+7+8+8+9+11}{6}=\\frac{48}{6}=8\\]\nPopulation mean:\n\\[\\mu=\\frac{4+6+10+12}{4}=\\frac{32}{4}=8\\]\n<b>Comparison:</b> the two values are equal: the mean of the distribution of sample means = the population mean = 8."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 points",
     "items": [
      {
       "type": "written",
       "q": "A. A bag contains 8 red balls and some of white balls. If the probability of drawing a white ball is half of the probability of drawing a red ball. Find the number of white balls in the bag. (10 points)",
       "ans": "Let the number of white balls be \\(w\\). The total number of balls is \\(8+w\\).\n\\[P(\\text{white})=\\frac{w}{8+w}\\]\\[P(\\text{red})=\\frac{8}{8+w}\\]\nGiven \\(P(\\text{white})=\\frac{1}{2}P(\\text{red})\\):\n\\[\\frac{w}{8+w}=\\frac{1}{2}\\cdot\\frac{8}{8+w}\\]\nMultiply both sides by \\(8+w\\): \\[w=\\frac{8}{2}=4\\]\n<b>Answer:</b> there are 4 white balls.\n<br><b>Check:</b> \\(P(\\text{white})=\\frac{4}{12}=\\frac{1}{3}\\) and \\(P(\\text{red})=\\frac{8}{12}=\\frac{2}{3}\\); the first is half of the second, and they add to 1."
      },
      {
       "type": "written",
       "q": "B. A factory has a machine that dispenses 80 ml of fluid in a bottle. An employee believes the average amount of fluid is not 80 ml. Using 40 samples, he measures the average amount dispensed by the machine to be 78 ml with a standard deviation of 2.5. State the null hypothesis and alternative hypothesis. At a 95% (Z = 1.96) confidence level, is there enough evidence to support this idea that the machine is not working properly? (10 points)",
       "ans": "<b>Given:</b> \\(\\mu=80,\\ n=40,\\ \\bar{x}=78,\\ s=2.5,\\ z=1.96\\).\n<br><b>Step 1: hypotheses.</b> \"Is not 80\" means a two-tailed test:\n\\[H_0:\\mu=80\\]\\[H_1:\\mu\\ne 80\\]\n<b>Step 2: level of significance.</b> 95% confidence, so \\(\\alpha=0.05\\) and \\(z_{tab}=\\pm1.96\\).\n<br><b>Step 3: test statistic.</b> \\(n=40\\) is greater than 30, so we use z:\n\\[z=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}=\\frac{78-80}{2.5/\\sqrt{40}}\\]\\[z=\\frac{-2}{0.3953}=-5.06\\]\n<b>Step 4: decision rule.</b> Reject \\(H_0\\) if \\(|z|\\gt 1.96\\).\n<br><b>Step 5: decision.</b> \\(5.06\\gt 1.96\\), so z falls in the rejection region. Reject \\(H_0\\) and accept \\(H_1\\).\n<br><b>Conclusion:</b> yes, there is enough evidence that the average is not 80 ml, so the machine is not working properly."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "Second term final · 2 hours · 60 marks · BS110 Statistics & Probability · Dr. Marwa Yahya, Dr. Maissa Mohamed",
   "note": "Transcribed from a clear scan of all 4 printed pages. There is no official key and no pencil marks; every answer is solved from the lectures and checked by computer. In four items of Question 1 (4, 16, 17 and 22) the true value is not among A to C, so the answer is \"none of these\"; each one says why. The table of Question 2 is called a joint probability distribution but its entries add to 100, so they are read as out of 100.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "24 points",
     "items": [
      {
       "type": "mcq",
       "q": "Suppose the midterm scores of a sample of four students are 82, 95, 67, and 92, then the mean equals",
       "o": [
        "84",
        "112",
        "211",
        "none of these"
       ],
       "a": 0,
       "why": "Correct. \\(\\bar{x}=\\frac{82+95+67+92}{4}=\\frac{336}{4}=84\\). This is the lecture example. (L6, Variance and standard deviation)",
       "ow": [
        null,
        "112 is 336 divided by 3. There are four scores, so divide by 4.",
        "211 is larger than every score; a mean always lies between the smallest and the largest value.",
        "The right value 84 is in the list, so \"none of these\" cannot be chosen."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 1, the median is equal to",
       "o": [
        "82",
        "87",
        "92",
        "none of these"
       ],
       "a": 1,
       "why": "Correct. Order them: 67, 82, 92, 95. With four values the median is the average of the 2nd and 3rd: \\(\\frac{82+92}{2}=87\\). (L6, The median)",
       "ow": [
        "82 is only the 2nd ordered value; with an even count you average the two middle values.",
        null,
        "92 is only the 3rd ordered value; it must be averaged with 82.",
        "87 is listed as a choice, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 1, the standard deviation is equal to",
       "o": [
        "159.33",
        "12.6",
        "119.5",
        "none of these"
       ],
       "a": 1,
       "why": "Correct. \\(\\sum(x-\\bar{x})^2=4+121+289+64=478\\). For a sample \\(s^2=\\frac{478}{3}=159.33\\), so \\(s=\\sqrt{159.33}=12.62\\approx 12.6\\). (L6, Variance and standard deviation)",
       "ow": [
        "159.33 is the variance; the standard deviation is its square root.",
        null,
        "119.5 is 478 divided by 4, the population variance; the data are a sample, and the root is missing too.",
        "12.6 is the right value rounded to one decimal, so it is in the list."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 1, the second Person's coefficient of skewness is equal to",
       "o": [
        "\\(-0.238\\)",
        "0.177",
        "\\(-9\\)",
        "none of these"
       ],
       "a": 3,
       "why": "Correct. \\(SK=\\frac{3(\\text{mean}-\\text{median})}{s}=\\frac{3(84-87)}{12.62}=\\frac{-9}{12.62}=-0.713\\), which is not in the list. (L6, Measures of skewness)",
       "ow": [
        "\\(-0.238\\) is \\(\\frac{84-87}{12.62}\\): the factor 3 of the formula was forgotten.",
        "The mean is less than the median, so the coefficient must be negative; a positive value is impossible.",
        "\\(-9\\) is only the numerator \\(3(84-87)\\); it was not divided by the standard deviation.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A positive skewness indicates",
       "o": [
        "The tail on both sides of the distribution is longer or fatter.",
        "The tail on the left side of the distribution is longer or fatter.",
        "The tail on the right side of the distribution is longer or fatter.",
        "none of these"
       ],
       "a": 2,
       "why": "Correct. Positive skewness is right-skewness: mean &gt; median, and the long tail is on the right. (L6, Measures of skewness)",
       "ow": [
        "Equal tails on the two sides mean a symmetric curve, whose skewness is zero.",
        "A longer left tail is negative skewness, where the mean is less than the median.",
        null,
        "The right-tail statement is listed, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "An operation which results in some well-defined outcomes is called",
       "o": [
        "Probability",
        "event",
        "random variable",
        "experiment"
       ],
       "a": 3,
       "why": "Correct. An experiment is a process that produces outcomes (the lecture: any process of observation that has an uncertain outcome). (L2, Experiment)",
       "ow": [
        "Probability is a number from 0 to 1 that measures the chance of an event, not an operation.",
        "An event is a collection of one or more of the outcomes, so it comes after the experiment.",
        "A random variable gives a number to each outcome; it is not the operation itself.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Two or more events are said to be ............ if occurrence or non-occurrence of any of them does not affect the probability of occurrence or non-occurrence of other events.",
       "o": [
        "independent",
        "dependent",
        "compound",
        "none of these"
       ],
       "a": 0,
       "why": "Correct. Independent events: the probability of one is unaffected by whether the other occurs. (Revision 2, Independent events; course book chapter V)",
       "ow": [
        null,
        "Dependent events are the opposite: the occurrence of one changes the probability of the other.",
        "Compound describes one event that has more than one outcome; it says nothing about effect between events.",
        "The exact term, independent, is the first choice, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "If two events are not mutually exclusive events, then \\(P(A\\cup B)\\) is equal to",
       "o": [
        "\\(P(A)+P(B)\\)",
        "\\(P(A)/P(B)\\)",
        "\\(P(A)\\cdot P(B)\\)",
        "\\(P(A)+P(B)-P(A\\cap B)\\)"
       ],
       "a": 3,
       "why": "Correct. This is the general rule of addition: subtract the common part once, because it was counted twice. (L2, General rule of addition)",
       "ow": [
        "This is the special rule of addition, valid only when the events are mutually exclusive.",
        "Dividing two probabilities is not a rule for the union; a ratio appears only in conditional probability.",
        "The product is the rule for \\(P(A\\cap B)\\) of independent events, not for the union.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A single die is thrown twice, the probability of getting the sum = 9 is",
       "o": [
        "4/9",
        "1/9",
        "2/9",
        "none of these"
       ],
       "a": 1,
       "why": "Correct. The pairs are (3,6), (4,5), (5,4), (6,3): \\(\\frac{4}{36}=\\frac{1}{9}\\). (L2, Example 8)",
       "ow": [
        "4/9 puts the 4 pairs over 9; the total number of outcomes is 36, not 9.",
        null,
        "2/9 is 8/36, but only four pairs add to 9.",
        "1/9 is exactly 4/36, so the right value is in the list."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 9, the probability of getting the sum = 8 is",
       "o": [
        "1/6",
        "1/18",
        "5/36",
        "none of these"
       ],
       "a": 2,
       "why": "Correct. The pairs are (2,6), (3,5), (4,4), (5,3), (6,2): five of 36, so \\(\\frac{5}{36}\\). (L2, table of the two dice)",
       "ow": [
        "1/6 is 6/36, the probability of the sum 7; the sum 8 has only five pairs.",
        "1/18 is 2/36, the probability of the sum 3 or of the sum 11.",
        null,
        "5/36 is in the list, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 9, the probability of getting the sum either 8 or 9 is",
       "o": [
        "3/4",
        "1/4",
        "1/9",
        "5/36"
       ],
       "a": 1,
       "why": "Correct. The two sums cannot happen together, so add: \\(\\frac{5}{36}+\\frac{4}{36}=\\frac{9}{36}=\\frac{1}{4}\\). (L2, Special rule of addition)",
       "ow": [
        "3/4 is the probability that the sum is neither 8 nor 9 (the complement).",
        null,
        "1/9 is the probability of the sum 9 alone.",
        "5/36 is the probability of the sum 8 alone."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of k of the following probability distribution of a random variable X is<pre>X      0    1    2\nP(X)   k    2k   3k</pre>",
       "o": [
        "3/6",
        "2/6",
        "1/6",
        "none of these"
       ],
       "a": 2,
       "why": "Correct. The probabilities must add to 1: \\(k+2k+3k=6k=1\\), so \\(k=\\frac{1}{6}\\). (L4, Conditions of a probability distribution)",
       "ow": [
        "3/6 is 3k, the probability of X = 2, not k itself.",
        "2/6 is 2k, the probability of X = 1, not k itself.",
        null,
        "1/6 makes the sum equal to 1 and it is listed."
       ]
      },
      {
       "type": "mcq",
       "q": "The expected value of a discrete random variable X is given by",
       "o": [
        "\\(\\sum xP(x)\\)",
        "\\(\\sum P(x)\\)",
        "0",
        "1"
       ],
       "a": 0,
       "why": "Correct. Multiply each value by its probability and add: \\(E(x)=\\mu=\\sum xP(x)\\). (L4, Mean and standard deviation)",
       "ow": [
        null,
        "The sum of the probabilities is always 1; it is a condition, not the mean.",
        "The expected value is 0 only for some special distributions, for example the standard normal.",
        "1 is the sum of the probabilities, not the expected value in general."
       ]
      },
      {
       "type": "mcq",
       "q": "In a binomial distribution, if n is the number of trials and p is the probability of success, then the mean value is given by",
       "o": [
        "np",
        "n",
        "p",
        "np(1 - p)"
       ],
       "a": 0,
       "why": "Correct. \\(\\mu=np\\): the number of trials times the probability of success. (L5, Mean of the binomial distribution)",
       "ow": [
        null,
        "n is only the number of trials; it would be the mean only if every trial succeeded.",
        "p is the probability of success in one trial, not the mean number of successes.",
        "np(1 - p) is npq, the variance of the binomial distribution."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(\\mu\\) is the mean of a Poisson distribution, then the variance is given by",
       "o": [
        "\\(\\mu^2\\)",
        "\\(\\sqrt{\\mu}\\)",
        "\\(\\mu\\)",
        "\\(\\frac{\\mu}{2}\\)"
       ],
       "a": 2,
       "why": "Correct. In the Poisson distribution the variance equals the mean: \\(\\sigma^2=\\mu\\). (L5, Poisson: mean and standard deviation; course book: Variance = Mean)",
       "ow": [
        "\\(\\mu^2\\) is the square of the mean; the lecture gives \\(\\sigma=\\sqrt{\\mu}\\), and squaring that gives \\(\\mu\\).",
        "The square root of the mean is the <b>standard deviation</b> of the Poisson distribution, not its variance.",
        null,
        "There is no rule that halves the mean; variance and mean are equal here."
       ]
      },
      {
       "type": "mcq",
       "q": "A sortie of 20 aeroplane is sent on an operational flight. The chance that an aeroplane fails to return is 5%. The probability that one planes does not return is",
       "o": [
        "0.95",
        "0.0362",
        "0.773",
        "none of these"
       ],
       "a": 3,
       "why": "Correct. Binomial, \\(n=20,\\ p=0.05\\): \\(P(1)=20(0.05)(0.95)^{19}=0.3774\\), which is not in the list. (L5, Binomial formula)",
       "ow": [
        "0.95 is q, the probability that one given aeroplane returns.",
        "0.0362 is not the result; \\(20\\times 0.05\\times 0.95^{19}\\) is 0.3774, about ten times larger.",
        "0.773 is more than double the true value 0.3774.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 16, the probability that at most one return is",
       "o": [
        "0.765",
        "0.333",
        "0.537",
        "none of these"
       ],
       "a": 3,
       "why": "Correct. As written, \"at most one returns\" means 19 or 20 of the planes are lost, and that probability is practically 0. If the paper meant \"at most one <b>fails</b> to return\": \\(P(0)+P(1)=0.3585+0.3774=0.7358\\). Neither value is listed, so both readings give \"none of these\". (L5, Binomial formula)",
       "ow": [
        "0.765 is close to 0.7358 but not equal to it; no rounding of 0.7358 gives 0.765.",
        "0.333 matches neither reading: they give almost 0 or 0.7358.",
        "0.537 matches neither reading: they give almost 0 or 0.7358.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The life of electronic tubes of a certain type may be assumed to be normally distributed with mean 155 hours and standard deviation 19 hours. (Table, areas from 0 to z: 1.00 gives .3413 and 2.00 gives .4772.)<br>The probability that the life of randomly chosen tube is between 136 hours and 174 hours is",
       "o": [
        "0.3413",
        "0",
        "0.6826",
        "none of these"
       ],
       "a": 2,
       "why": "Correct. \\(z_1=\\frac{136-155}{19}=-1\\) and \\(z_2=\\frac{174-155}{19}=1\\), so \\(P=0.3413+0.3413=0.6826\\). (L7, Calculating normal probabilities)",
       "ow": [
        "0.3413 is only one half, the area from 0 to 1; the area from -1 to 0 must be added.",
        "0 would come from subtracting the two equal areas; they lie on opposite sides of the mean, so add them.",
        null,
        "0.6826 is in the list, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 18, The probability that the life of randomly chosen tube less than 117 is",
       "o": [
        "0.4714",
        "0.4772",
        "0.0228",
        "none of these"
       ],
       "a": 2,
       "why": "Correct. \\(z=\\frac{117-155}{19}=-2\\), so \\(P(Z\\lt -2)=0.5-0.4772=0.0228\\). (L7, Using the normal table)",
       "ow": [
        "0.4714 is not even the table value; the table gives 0.4772 for z = 2.00, and it still has to be taken from 0.5.",
        "0.4772 is the area from -2 to 0; the question asks for the tail beyond it, 0.5 - 0.4772.",
        null,
        "0.0228 is in the list, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "The standard deviation of the life for a particular brand of ultraviolet tube is known to be 500 hr, and the operating life of the tubes is normally distributed. The manufacturer claims that average tube life is at least 9000 hr. a sample of 30 tubes is chosen, if the sample mean is 8800 hr, then the null hypothesis \\(H_0\\) and alternative hypothesis \\(H_1\\) can be written as",
       "o": [
        "\\(H_0:\\mu\\ge 9000,\\ H_1:\\mu\\lt 9000\\)",
        "\\(H_0:\\mu\\le 9000,\\ H_1:\\mu\\gt 9000\\)",
        "\\(H_0:\\mu\\gt 9000,\\ H_1:\\mu\\le 9000\\)",
        "\\(H_0:\\mu\\lt 9000,\\ H_1:\\mu\\ge 9000\\)"
       ],
       "a": 0,
       "why": "Correct. \"At least 9000\" is \\(\\mu\\ge 9000\\). It contains equality, so it is \\(H_0\\); the opposite \\(\\mu\\lt 9000\\) is \\(H_1\\) (left-tailed). (L9, table of the signs; same form as the Never Die batteries)",
       "ow": [
        null,
        "This is for a claim \"at most 9000\"; \"at least\" means 9000 or more.",
        "\\(H_0\\) must contain the equality sign; here equality was put in \\(H_1\\).",
        "Both the direction of the claim and the place of the equality sign are wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 20, the test statistics is",
       "o": [
        "\\(Z=\\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}}\\)",
        "\\(Z=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\)",
        "\\(t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\)",
        "none of these"
       ],
       "a": 0,
       "why": "Correct. The population standard deviation is <b>known</b> (\\(\\sigma=500\\)) and the population is normal, so we use z with \\(\\sigma\\). (L9, Testing for a population mean)",
       "ow": [
        null,
        "This form uses s, the sample standard deviation; here the 500 is the known population value.",
        "t is used when the population standard deviation is unknown and the sample is smaller than 30.",
        "The right formula is the first choice, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "Referring to problem 20, the value of the test statistics is",
       "o": [
        "\\(Z=0.219\\)",
        "\\(Z=-9.21\\)",
        "\\(t=9.12\\)",
        "none of these"
       ],
       "a": 3,
       "why": "Correct. \\(z=\\frac{8800-9000}{500/\\sqrt{30}}=\\frac{-200}{91.29}=-2.19\\), which is not listed. (L9, Step 3)",
       "ow": [
        "The digits look like 2.19 but the decimal point and the sign are wrong: 8800 is below 9000, so z is negative.",
        "The digits of 2.19 are in the wrong order; the calculation gives \\(-2.19\\), not \\(-9.21\\).",
        "The population standard deviation is known, so the statistic is z, and its value is about 2.19 in size, not 9.12.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If the critical value of the test statistics at 0.05 level of significance is 1.64, your conclusion is",
       "o": [
        "fail to reject the null hypothesis, and accept the alternative hypothesis.",
        "reject the null hypothesis, and accept the alternative hypothesis.",
        "fail to reject the null hypothesis, and reject the alternative hypothesis.",
        "none of these"
       ],
       "a": 1,
       "why": "Correct. The test is left-tailed: reject \\(H_0\\) when \\(z\\lt -1.64\\). Here \\(z=-2.19\\), so it is in the rejection region. (L9, Steps 4 and 5)",
       "ow": [
        "The two halves contradict each other: accepting the alternative goes with rejecting the null.",
        null,
        "This would be the decision if z were above \\(-1.64\\); but \\(-2.19\\) is beyond the critical value.",
        "The right decision is written in the second choice, so \"none of these\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "You want to rent an unfurnished one-bedroom apartment in Durham, NC next year. The mean monthly rent for a random sample of 60 apartments advertised on Craig's List (a website that lists apartments for rent) is $1000. Assume a population standard deviation of $200. 95% confidence interval (z=1.96) covers the true mean monthly rent of Durham apartments listed on Craig's List is",
       "o": [
        "($999.96, $1000.03)",
        "($974.18, $1025.81)",
        "($949.39, $1050.61)",
        "none of these"
       ],
       "a": 2,
       "why": "Correct. \\(1000\\pm 1.96\\times\\frac{200}{\\sqrt{60}}=1000\\pm 50.61\\), from 949.39 to 1050.61. (L8, Confidence interval for large samples)",
       "ow": [
        "This interval is only about 3 cents wide each side; the error is 50.61 dollars.",
        "The error here is 25.82, which is \\(\\frac{200}{\\sqrt{60}}\\) alone: it was not multiplied by 1.96.",
        null,
        "The right interval is the third choice, so \"none of these\" is not right."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "12 points",
     "items": [
      {
       "type": "written",
       "q": "The joint probability distribution for the directions of price change for two common stocks on a given trading day follows:<pre>Rows: stock A, columns: stock B\n           Incr. No ch. Decr. Total\nIncrease    20    10     5    35\nNo change   10    25    10    45\nDecrease     5     5    10    20\nTotal       35    40    25   100</pre>Find the following (3 points each):<br>A. The probability that the price of stock A and stock B is unchanged.<br>B. The probability that the price of the stock A increases.<br>C. The probability that the price of the stock B is unchanged.<br>D. The probability that the price of stock A increases, given that the price of stock B is unchanged.",
       "ans": "The total is 100, so each entry is divided by 100. Rows are stock A and columns are stock B.\n<br><b>A)</b> Both unchanged is the inside cell \"No change, No change\":\n\\[P=\\frac{25}{100}=0.25\\]\n<b>B)</b> Stock A increases is the total of the first row:\n\\[P=\\frac{35}{100}=0.35\\]\n<b>C)</b> Stock B unchanged is the total of the second column:\n\\[P=\\frac{40}{100}=0.40\\]\n<b>D)</b> Given that B is unchanged, only its column (total 40) counts:\n\\[P(A\\text{ inc}\\,|\\,B\\text{ unch})=\\frac{0.10}{0.40}\\]\\[=\\frac{10}{40}=0.25\\]"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "12 points",
     "items": [
      {
       "type": "written",
       "q": "A printer manufacturer obtained the following probabilities from a database of test results. Printer failures are associated with three types of problems: hardware, software, and other (such as connectors), with probabilities 0.01, 0.06, and 0.03, respectively. The probability of a printer failure given a hardware problem is 0.9, given a software problem is 0.2, and given any other type of problem is 0.5. If a customer enters the manufacturer's Web site to diagnose a printer failure, what is the most likely cause of the problem is the one that corresponds to the largest of note a printer failure.",
       "ans": "Let H = hardware, S = software, O = other, F = printer failure.\n<br><b>Given:</b> P(H) = 0.01, P(S) = 0.06, P(O) = 0.03 and P(F|H) = 0.9, P(F|S) = 0.2, P(F|O) = 0.5.\n<br><b>1) Total probability of a failure:</b>\n\\[P(F)=(0.9)(0.01)+(0.2)(0.06)\\]\\[\\quad+(0.5)(0.03)\\]\\[=0.009+0.012+0.015=0.036\\]\n<b>2) Bayes' theorem for each cause:</b>\n\\[P(H|F)=\\frac{0.009}{0.036}=0.25\\]\n\\[P(S|F)=\\frac{0.012}{0.036}=0.333\\]\n\\[P(O|F)=\\frac{0.015}{0.036}=0.417\\]\n<b>Check:</b> 0.25 + 0.333 + 0.417 = 1.\n<br><b>Answer:</b> the largest is P(O|F) = 0.417, so the most likely cause is an <b>other</b> type of problem (such as connectors).\n<br>(The last sentence of the question is badly printed; it means: the most likely cause is the one with the largest probability given a failure.)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "12 points",
     "items": [
      {
       "type": "written",
       "q": "Following is a partial ANOVA table<pre>Source    SS    df   MS    F\nBetween   45    ..   15    ..\nWithin    ..    ..   ..\nTotal     205   19</pre>A. Complete the table. (10 points)<br>B. Write the null hypothesis and alternative hypothesis. What is your conclusion regarding the null hypothesis? Use the 0.05 significance level with the critical value of \\(F_{(0.05,v_1,v_2)}=3.24\\) (2 points)",
       "ans": "<b>A) Complete the table</b>\n<br>Between degrees of freedom: \\(MSB=\\frac{SSB}{k-1}\\), so\n\\[k-1=\\frac{45}{15}=3\\]\nWithin degrees of freedom:\n\\[n-k=19-3=16\\]\nWithin sum of squares:\n\\[SSW=SST-SSB=205-45=160\\]\nWithin mean square:\n\\[MSW=\\frac{160}{16}=10\\]\nTest statistic:\n\\[F=\\frac{MSB}{MSW}=\\frac{15}{10}=1.5\\]<pre>Source    SS    df   MS    F\nBetween   45    3    15    1.5\nWithin    160   16   10\nTotal     205   19</pre><b>B)</b> \\(k-1=3\\), so there are \\(k=4\\) treatments (and \\(n=20\\)):\n\\[H_0:\\mu_1=\\mu_2=\\mu_3=\\mu_4\\]\n\\(H_1\\): all four population means are not equal.\n<br><b>Conclusion:</b> \\(F_{cal}=1.5\\lt F_{tab}=3.24\\), so F falls in the non-rejection region: we do <b>not reject</b> \\(H_0\\). There is no evidence of a difference between the four means."
      }
     ]
    }
   ]
  },
  {
   "title": "Summer Final Exam 2022/2023",
   "meta": "August term final · 2 hours · 60 marks · BS110 Statistics & Probability · Dr. Marwa Yahya, Dr. Maissa Mohamed",
   "note": "Transcribed from a scan of all 3 printed pages (the term is printed as \"Ang Term\", that is August). There is no official key. A student put pencil ticks and crosses beside the true or false items; several are wrong, so every answer here is solved from the lectures and checked by computer. The printed normal table has two misprints: 0.18 should be .0714 (it prints .0417) and 2.31 should be .4896 (it prints .4869); neither is needed here.",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "25 points",
     "items": [
      {
       "type": "tf",
       "q": "Two events A and B are mutually exclusive if they have no sample space outcomes in common.",
       "a": 0,
       "why": "Correct. This is the lecture definition word for word; then \\(P(A\\cap B)=0\\). (L2, Mutually exclusive events)",
       "ow": [
        null,
        "No common outcome means that A and B cannot occur together, which is exactly what mutually exclusive means."
       ]
      },
      {
       "type": "tf",
       "q": "A random variable that assumes countable values is called a continuous random variable.",
       "a": 1,
       "why": "Correct. Countable values belong to a <b>discrete</b> random variable. (L4, Discrete random variable)",
       "ow": [
        "A continuous random variable can take any value in an interval, so its values cannot be counted.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The mode for the following data 12, 20, 21, 23, 25 is 25.",
       "a": 1,
       "why": "Correct. Every value appears once, so there is no mode. (L6, The mode)",
       "ow": [
        "25 is only the largest value. The mode is the most frequent value, and here nothing is repeated.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The mean of the following data 21, 18, 9, 12 is 15.",
       "a": 0,
       "why": "Correct. Add the values and divide by their number: \\(\\bar{x}=\\frac{21+18+9+12}{4}=\\frac{60}{4}=15\\). (L6, The mean)",
       "ow": [
        null,
        "The four values add to 60, and 60 divided by 4 is exactly 15, as stated."
       ]
      },
      {
       "type": "tf",
       "q": "The median of the following data 2, 2, 4, 7, 5, 4, 2 is 2.",
       "a": 1,
       "why": "Correct. Order them: 2, 2, 2, 4, 4, 5, 7. The position is \\(\\frac{7+1}{2}=4\\), so the median is the 4th value, 4. (L6, The median)",
       "ow": [
        "2 is the mode (it appears three times), not the median. The middle ordered value is 4.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Measures of dispersion are the measures that describe the dispersion variability.",
       "a": 0,
       "why": "Correct. Measures of dispersion give the spread of a distribution: range, variance and standard deviation. (L6, Measures of dispersion)",
       "ow": [
        null,
        "Dispersion, spread and variability name the same idea, so the sentence agrees with the lecture definition."
       ]
      },
      {
       "type": "tf",
       "q": "The following table presents a classification of 150 sampled companies according to four industry groups I, II, III, and IV and according to whether return on equity is above (A) or below (B) as follows<pre>Industry   A    B   Total\nI         20   40    60\nII        10   10    20\nIII       20   10    30\nIV        25   15    40\nTotal     75   75   150</pre><br>P(IV) = 0.27",
       "a": 0,
       "why": "Correct. Row total of IV over the grand total: \\(\\frac{40}{150}=0.267\\approx 0.27\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Group IV has 40 of the 150 companies, and \\(40\\div 150=0.267\\), which rounds to 0.27."
       ]
      },
      {
       "type": "tf",
       "q": "P(I and A) = 0.31",
       "a": 1,
       "why": "Correct. The cell where row I meets column A is 20: \\(\\frac{20}{150}=0.133\\). (L2, Intersection of events)",
       "ow": [
        "0.31 does not come from this table: \"and\" takes the inside cell 20 over 150, about 0.13.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "P(II or B) = 0.95",
       "a": 1,
       "why": "Correct. \\(\\frac{20}{150}+\\frac{75}{150}-\\frac{10}{150}=\\frac{85}{150}=0.567\\). (L2, General rule of addition)",
       "ow": [
        "Even without subtracting the common cell the sum is \\(\\frac{95}{150}=0.63\\); the correct count is 85, which gives 0.57.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "P(A) = 0.50",
       "a": 0,
       "why": "Correct. Column total of A over the grand total: \\(\\frac{75}{150}=0.50\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Exactly half of the companies (75 of 150) are above, so the stated 0.50 is right."
       ]
      },
      {
       "type": "tf",
       "q": "P(I and II) = 0.53",
       "a": 1,
       "why": "Correct. A company belongs to one industry group only, so I and II are mutually exclusive and P(I and II) = 0. (L2, Mutually exclusive events)",
       "ow": [
        "0.53 is \\(\\frac{60+20}{150}\\), which is P(I <b>or</b> II), not P(I and II).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "P(A or B) = 1",
       "a": 0,
       "why": "Correct. Every company is either above or below: \\(\\frac{75+75}{150}=1\\), a sure event. (L2, Properties of probability)",
       "ow": [
        null,
        "A and B together cover all 150 companies and share none, so the union has probability 1."
       ]
      },
      {
       "type": "tf",
       "q": "P(A|I) = 0.33",
       "a": 0,
       "why": "Correct. Given I, the total is the row of I: \\(\\frac{20}{60}=0.333\\). (L3, Conditional probability)",
       "ow": [
        null,
        "Divide by the known group I (60 companies), not by 150: \\(20\\div 60=0.33\\)."
       ]
      },
      {
       "type": "tf",
       "q": "P(III|A) = 0.27",
       "a": 0,
       "why": "Correct. Given A, the total is the column of A: \\(\\frac{20}{75}=0.267\\approx 0.27\\). (L3, Conditional probability)",
       "ow": [
        null,
        "Divide by the known column A (75 companies): \\(20\\div 75=0.267\\), which rounds to 0.27."
       ]
      },
      {
       "type": "tf",
       "q": "The newsstand sales of a monthly magazine have been found to follow the probability distribution in the following table:<pre>X     15    16    17    18    19    20\nP(x)  0.05  0.10  0.25  0.30  0.20  0.10</pre><br>P(x = 16) = 0.10",
       "a": 0,
       "why": "Correct. Read it directly from the table under 16: the probability is 0.10. (L4, Probability distribution of a discrete random variable)",
       "ow": [
        null,
        "The table gives the value under 16 directly, and it is 0.10, so there is nothing to calculate."
       ]
      },
      {
       "type": "tf",
       "q": "\\(P(15\\lt x\\lt 20)=1\\)",
       "a": 1,
       "why": "Correct. The ends 15 and 20 are not included: \\(0.10+0.25+0.30+0.20=0.85\\). (L4, Example 2)",
       "ow": [
        "The answer 1 needs both ends: \\(P(15\\le x\\le 20)=1\\). Here 0.05 and 0.10 must be left out.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "\\(P(x\\le 19)=0.90\\)",
       "a": 0,
       "why": "Correct. Use the complement: \\(1-P(20)=1-0.10=0.90\\). (L4, Example 2)",
       "ow": [
        null,
        "Adding from 15 to 19 gives \\(0.05+0.10+0.25+0.30+0.20=0.90\\), the same as the statement."
       ]
      },
      {
       "type": "tf",
       "q": "\\(P(x\\gt 17)=0.60\\)",
       "a": 0,
       "why": "Correct. 17 is not included: \\(0.30+0.20+0.10=0.60\\). (L4, Example 2)",
       "ow": [
        null,
        "Only 18, 19 and 20 are greater than 17, and their probabilities add to 0.60."
       ]
      },
      {
       "type": "tf",
       "q": "The expected value is 18.70",
       "a": 1,
       "why": "Correct. \\(\\sum xP(x)=0.75+1.6+4.25+5.4+3.8+2=17.8\\). (L4, Mean of a discrete random variable)",
       "ow": [
        "18.70 is above the true mean 17.8; multiply each value by its own probability and add again.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The variance is 1.29",
       "a": 1,
       "why": "Correct. \\(\\sum x^2P(x)=318.5\\), so \\(\\sigma^2=318.5-17.8^2=318.5-316.84=1.66\\). (L4, Standard deviation of a discrete random variable)",
       "ow": [
        "1.29 is \\(\\sqrt{1.66}\\), the <b>standard deviation</b>. The variance is the number before the root.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "On average, six people per hour use an electronic teller machine during the prime shopping hours in a department store.<br>the probability that exactly six people will use the machine during a randomly selected hour is 0.1606",
       "a": 0,
       "why": "Correct. Poisson with \\(\\mu=6\\): \\(P(6)=\\frac{6^6e^{-6}}{6!}=0.1606\\). (L5, Poisson formula)",
       "ow": [
        null,
        "The period is one hour, so the mean stays 6, and the formula with \\(x=6\\) gives exactly 0.1606."
       ]
      },
      {
       "type": "tf",
       "q": "the probability that no one will use the facility during a 10-min interval is 0.0024.",
       "a": 1,
       "why": "Correct. For 10 minutes \\(\\mu=6\\times\\frac{10}{60}=1\\), so \\(P(0)=e^{-1}=0.3679\\). (L5, Changing μ with the interval)",
       "ow": [
        "0.0024 is \\(e^{-6}\\) (0.00248), the answer for a whole hour. The mean was not changed for 10 minutes.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "the probability that one person will use the facility during a 5-min interval is 0.6065.",
       "a": 1,
       "why": "Correct. For 5 minutes \\(\\mu=6\\times\\frac{5}{60}=0.5\\), so \\(P(1)=0.5e^{-0.5}=0.3033\\). (L5, Poisson formula)",
       "ow": [
        "0.6065 is \\(P(0)=e^{-0.5}\\), the probability that <b>no one</b> uses it in 5 minutes.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Suppose that the standard deviation of the tube life for a particular brand of TV picture tube is known to be 500, the operating life of the tubes is assumed to be normally distributed. For a sample of 15, the mean operating life is 8900 hr.<br>the 95% (z=1.96) confidence intervals for the estimating the population mean is 8647 to 9153.",
       "a": 0,
       "why": "Correct. \\(8900\\pm 1.96\\times\\frac{500}{\\sqrt{15}}=8900\\pm 253.03\\): from 8647 to 9153. σ is known and the population is normal, so z is right even with \\(n=15\\). (L8, Confidence interval; course book 7.2, Case I)",
       "ow": [
        null,
        "The sample is small, but σ is known and the population is normal, so z is allowed and these limits are right."
       ]
      },
      {
       "type": "tf",
       "q": "the 90% (z=1.645) confidence intervals for the estimating the population mean is 8687.6 to 9112.3.",
       "a": 0,
       "why": "Correct. \\(8900\\pm 1.645\\times\\frac{500}{\\sqrt{15}}=8900\\pm 212.37\\): from 8687.63 to 9112.37 (the paper cuts the last digit). (L8, Confidence interval)",
       "ow": [
        null,
        "The upper limit is 9112.37; the paper dropped the last digit without rounding, which does not make the interval wrong."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "35 points",
     "items": [
      {
       "type": "written",
       "q": "A. Suppose there are two urns U1 and U2, U1 contains two red balls and one green ball, while U2 contains one red ball and two green balls. An urn is randomly selected, and then two balls are randomly selected from the urn. The first ball is red and the second ball is green. What is the probability that the urn selected was U1? (13 points)",
       "ans": "Let A = \"first red, then green\". The urn is chosen at random: \\(P(U1)=P(U2)=\\frac{1}{2}\\).\n<br><b>1) From each urn</b> (two balls are taken, so the second is drawn from the 2 that remain):\n\\[P(A|U1)=\\frac{2}{3}\\times\\frac{1}{2}=\\frac{1}{3}\\]\n\\[P(A|U2)=\\frac{1}{3}\\times\\frac{2}{2}=\\frac{1}{3}\\]\n<b>2) Bayes' theorem:</b>\n\\[P(U1|A)=\\frac{P(A|U1)P(U1)}{P(A)}\\]\n\\[P(A)=\\frac{1}{3}\\times\\frac{1}{2}+\\frac{1}{3}\\times\\frac{1}{2}=\\frac{1}{3}\\]\n\\[P(U1|A)=\\frac{\\frac{1}{3}\\times\\frac{1}{2}}{\\frac{1}{3}}=\\frac{1}{2}\\]\n<b>Answer:</b> 0.5. (If the first ball were put back, both urns would give \\(\\frac{2}{9}\\) and the answer would still be 0.5.)"
      },
      {
       "type": "written",
       "q": "B. An auditor takes a random sample of size 36 from a population of accounts receivable. The mean value of the accounts receivable for the population is 260, with the population standard deviation 45. What is the probability that the sample mean will be less than $250? (10 points)<br>From the table given in the paper (areas from 0 to z): z = 1.33 gives .4082.",
       "ans": "<b>Given:</b> \\(\\mu=260,\\ \\sigma=45,\\ n=36\\). Find \\(P(\\bar{x}\\lt 250)\\).\n<br>\\(n=36\\) is more than 30, so by the central limit theorem the sample mean is approximately normal.\n<br><b>1) Standard error:</b>\n\\[\\frac{\\sigma}{\\sqrt{n}}=\\frac{45}{6}=7.5\\]\n<b>2) Change to z:</b>\n\\[z=\\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}}=\\frac{250-260}{7.5}=-1.33\\]\n<b>3) Table:</b>\n\\[P(Z\\lt -1.33)=0.5-0.4082\\]\\[=0.0918\\]\n<b>Answer:</b> 0.0918 (about 9.2%)."
      },
      {
       "type": "written",
       "q": "C. A manufacturer contemplating the purchase of new toolmaking equipment has specified that, on average, the equipment should not require more than 10 min of set-up time per hour of operation. The purchasing agent visits a company where the equipment being considered is installed; from records there the agent notes that the mean of 40 randomly selected hours of operation was 11.25 min of set up time, and a standard deviation of set-up time per hour was 3 min. Based on this sample result, can the assumption that the equipment meets set-up time specifications be rejected at the 1% level of significance? (12 points)<br>From the table given in the paper (areas from 0 to z): 2.32 gives .4898 and 2.33 gives .4901.",
       "ans": "<b>Given:</b> \\(\\mu=10,\\ n=40,\\ \\bar{x}=11.25,\\ s=3,\\ \\alpha=0.01\\).\n<br><b>Step 1: hypotheses.</b> \"Not more than 10\" is \\(\\mu\\le 10\\):\n\\[H_0:\\mu\\le 10\\]\\[H_1:\\mu\\gt 10\\]\nThis is a right-tailed test.\n<br><b>Step 2: critical value.</b> All of \\(\\alpha\\) is in the right tail:\n\\[0.5-0.01=0.4900\\]\nThe nearest area in the table is 0.4901, so \\(z_{tab}=2.33\\).\n<br><b>Step 3: test statistic</b> (\\(n\\gt 30\\), so z):\n\\[z=\\frac{11.25-10}{3/\\sqrt{40}}=\\frac{1.25}{0.4743}=2.64\\]\n<b>Step 4: decision rule.</b> Reject \\(H_0\\) if \\(z\\gt 2.33\\).\n<br><b>Step 5: decision.</b> \\(2.64\\gt 2.33\\), so z falls in the rejection region: reject \\(H_0\\).\n<br><b>Conclusion:</b> yes, the assumption that the equipment meets the specification can be rejected at the 1% level."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · BS212",
   "meta": "Second term final · 2 hours · 60 marks · BS212 Probability & Statistics (second-year students of that year, same lecturers and topics) · Dr. Marwa Yahya, Dr. Maissa Mohamed",
   "note": "Transcribed from a clear scan of all 4 printed pages. There is no official key; a student underlined some data and wrote one tick, and every answer here is solved from the lectures and checked by computer. Item 18 prints limits that look like a misprint of the right ones (see its answer). Item 2 is worded \"has the same being included\", as in the lecture slide; the full definition says \"the same <b>chance</b> of being included\". The printed normal table has one misprint: 2.31 should be .4896 (it prints .4869); it is not needed here.",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "30 points",
     "items": [
      {
       "type": "tf",
       "q": "When drawing one card out of a deck of 52 playing cards, the probability of getting heart or a face card (king, queen, or jack) is 0.4807.",
       "a": 1,
       "why": "Correct. 13 hearts + 12 face cards - 3 cards that are both = 22: \\(\\frac{22}{52}=\\frac{11}{26}=0.423\\). (L2, General rule of addition)",
       "ow": [
        "0.4807 is \\(\\frac{25}{52}\\): the 3 face cards of hearts were counted twice. Subtract them.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A simple random sample is a sample that is selected in such a way that each member of the population has the same being included in the sample.",
       "a": 0,
       "why": "Correct. This is the lecture definition as the slide prints it; the full meaning is \"the same <b>chance</b> of being included\". The same sentence is marked True in the 2023 revision sheet. (L8, Simple random sample)",
       "ow": [
        null,
        "The word \"chance\" is missing in the slide too, so the paper copied the definition and means it to be true."
       ]
      },
      {
       "type": "tf",
       "q": "The population distribution is the technique of collecting information from a portion of the population.",
       "a": 1,
       "why": "Correct. That technique is a <b>sample survey</b>. The population distribution is the probability distribution of the population data. (L8, Sampling distribution)",
       "ow": [
        "The sentence gives the definition of a sample survey to another term; a distribution is not a way to collect data.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The mean for the following data 2, 4, 6, 10, 15 is 7.4",
       "a": 0,
       "why": "Correct. The sum of the five values is 37, so \\(\\bar{x}=\\frac{37}{5}=7.4\\). (L6, The mean)",
       "ow": [
        null,
        "Adding the five values gives 37, and \\(37\\div 5\\) is exactly 7.4, as stated."
       ]
      },
      {
       "type": "tf",
       "q": "The median for the following data 7, 10, 12, 20, 9, 17, 29 is 20",
       "a": 1,
       "why": "Correct. Order them: 7, 9, 10, 12, 17, 20, 29. The 4th value is 12. (L6, The median)",
       "ow": [
        "20 is the middle value of the data <b>before</b> ordering. The data must be arranged first.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The units of the F distribution, denoted by F, are always negative",
       "a": 1,
       "why": "Correct. The units of an F distribution are <b>nonnegative</b>: zero or positive. (L10, F distribution)",
       "ow": [
        "F is a ratio of two variances, and a variance can never be negative, so F cannot be negative.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The F distribution is a discrete probability distribution.",
       "a": 1,
       "why": "Correct. The F distribution is <b>continuous</b> and skewed to the right. (L10, F distribution)",
       "ow": [
        "Discrete distributions have countable values, like the binomial and the Poisson; F can take any nonnegative value.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A sample size is considered large if n &gt; 30.",
       "a": 0,
       "why": "Correct. The lecture uses z when the sample is greater than 30 and t when it is less than 30. (L9, Testing for a population mean.) The revision sheet and the course book write \"n ≥ 30\"; the two differ only at exactly 30.",
       "ow": [
        null,
        "Samples above 30 are treated as large in every source of the course, so the statement cannot be called false."
       ]
      },
      {
       "type": "tf",
       "q": "For a one-way ANOVA with k treatments and n observations in all samples taken together, the number of degrees of freedom for the numerator are k-1.",
       "a": 0,
       "why": "Correct. The numerator is MSB, whose degrees of freedom are \\(k-1\\); the denominator MSW has \\(n-k\\). (L10, ANOVA table)",
       "ow": [
        null,
        "\\(n-k\\) belongs to the denominator and \\(n-1\\) to the total; the numerator (between samples) is \\(k-1\\)."
       ]
      },
      {
       "type": "tf",
       "q": "The following table describes 200 people who entered a clothing store according to sex and age.<pre>Age         Male Female Total\nUnder 30     60    50    110\n30 or over   80    10     90\nTotal       140    60    200</pre><br>The probability that a random chosen person is under 30 is 0.3",
       "a": 1,
       "why": "Correct. Row total over the grand total: \\(\\frac{110}{200}=0.55\\). (L2, Classical probability rule)",
       "ow": [
        "0.3 is \\(\\frac{60}{200}\\), which counts the males under 30 (or all the females), not everybody under 30.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that a random chosen person is a female and under 30 is 0.85.",
       "a": 1,
       "why": "Correct. The common cell is 50: \\(\\frac{50}{200}=0.25\\). (L2, Intersection of events)",
       "ow": [
        "\"And\" cannot be larger than P(female) = 0.30. The value 0.85 is \\(\\frac{110+60}{200}\\), a sum of two totals.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that a random chosen person is a male or \"30 or over\" is 0.95.",
       "a": 1,
       "why": "Correct. \\(\\frac{140}{200}+\\frac{90}{200}-\\frac{80}{200}=\\frac{150}{200}=0.75\\). (L2, General rule of addition)",
       "ow": [
        "Count the people directly: only the 50 females under 30 are outside, so 150 of 200 are inside, 0.75.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that a random chosen person is under 30 given that he is a male is 0.7857.",
       "a": 1,
       "why": "Correct. Given male, the total is 140: \\(\\frac{60}{140}=0.4286\\). (L3, Conditional probability)",
       "ow": [
        "0.7857 is \\(\\frac{110}{140}\\): it used all people under 30 instead of only the 60 males under 30.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Following is a partial ANOVA table<pre>Source    SS    df   MS    F\nBetween   250   ..   125   3.35\nWithin    ..    12   ..\nTotal     ..    14</pre><br>The Sum of Squares within samples (SSW) is equal to 448.",
       "a": 0,
       "why": "Correct. \\(MSW=\\frac{MSB}{F}=\\frac{125}{3.35}=37.31\\), then \\(SSW=37.31\\times 12=447.8\\approx 448\\). (L10, ANOVA table)",
       "ow": [
        null,
        "Work backwards from F: first MSW = 37.3, then multiply by its 12 degrees of freedom. This gives about 448."
       ]
      },
      {
       "type": "tf",
       "q": "The mean Squares within samples (MSW) is equal to 37.3.",
       "a": 0,
       "why": "Correct. From \\(F=\\frac{MSB}{MSW}\\) we get \\(MSW=\\frac{125}{3.35}=37.31\\). (L10, Test statistic F)",
       "ow": [
        null,
        "Divide MSB by F: \\(125\\div 3.35=37.31\\), which agrees with the stated 37.3."
       ]
      },
      {
       "type": "tf",
       "q": "If the critical value F = 3.88, then the null hypothesis cannot be rejected.",
       "a": 0,
       "why": "Correct. \\(F_{cal}=3.35\\lt 3.88\\), so it falls in the non-rejection region. (L10, Step 5)",
       "ow": [
        null,
        "We reject only when the calculated F is greater than the critical one; 3.35 is smaller than 3.88."
       ]
      },
      {
       "type": "tf",
       "q": "A consumer agency that proposes that lawyers' rates are too high wanted to estimate the mean hourly rate for all lawyers in New York City. A sample of 70 lawyers taken from New York City showed that the mean hourly rate charged by them is $203 and the standard deviation of hourly charges is $55.<br>the point estimate of the mean hourly charged for all lawyers in New York City is $203.",
       "a": 0,
       "why": "Correct. The point estimate of μ is the sample mean, $203. (L8, Point estimate)",
       "ow": [
        null,
        "The sample mean is the value used to estimate the population mean, and here it is $203."
       ]
      },
      {
       "type": "tf",
       "q": "a 90% (z=1.65) confidence interval for the mean hourly charges for all lawyers in New York City is 129.15 to 312.85",
       "a": 1,
       "why": "Correct. \\(203\\pm 1.65\\times\\frac{55}{\\sqrt{70}}=203\\pm 10.85\\): from <b>192.15 to 213.85</b>. (L8, Confidence interval.) The printed limits have the same digits in another order, so they may be a printing mistake for 192.15 to 213.85; as printed the statement is false.",
       "ow": [
        "The middle of the printed interval is 221, not 203. An interval for the mean must be centred on the sample mean.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The time taken to learn an assembly job for a new worker hired in the assembly department of a company is normally distributed with mean of 80 hours and a standard deviation of 6 hours. If a random sample of 16 new workers is drawn at random then (table: areas from 0 to z are .4082 for 1.33, .4901 for 2.33 and .4962 for 2.67)<br>the probability that the mean time taken to learn this job between 76 and 78 hours is 0.09.",
       "a": 0,
       "why": "Correct. \\(\\frac{\\sigma}{\\sqrt{n}}=\\frac{6}{4}=1.5\\); \\(z_1=-2.67,\\ z_2=-1.33\\). Both are on the left side: \\(0.4962-0.4082=0.0880\\approx 0.09\\). (L8, Sampling distribution)",
       "ow": [
        null,
        "Both limits are below the mean, so subtract the two table areas: 0.088, which rounds to 0.09."
       ]
      },
      {
       "type": "tf",
       "q": "the probability that the mean time taken to learn this job within 4 hours of the population mean is 0.4962.",
       "a": 1,
       "why": "Correct. Within 4 hours means from 76 to 84: \\(P(-2.67\\lt Z\\lt 2.67)=2\\times 0.4962=0.9924\\). (L8, same type as Question 8 b of the 2023 revision)",
       "ow": [
        "0.4962 is only the half from 80 to 84. \"Within 4 hours\" takes both sides of the mean.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "the probability that the mean time taken to learn this job more than the population mean by at least 3.5 hours is 0.01.",
       "a": 0,
       "why": "Correct. \\(P(\\bar{x}\\ge 83.5)\\): \\(z=\\frac{3.5}{1.5}=2.33\\), so \\(0.5-0.4901=0.0099\\approx 0.01\\). (L8, Sampling distribution)",
       "ow": [
        null,
        "The right tail beyond z = 2.33 is 0.0099, which is 0.01 to two decimals, so the statement is right."
       ]
      },
      {
       "type": "tf",
       "q": "An average of five calls for service per hour are received by a machine repair department. The probability that<br>exactly three calls for service will be received in a randomly selected hour is 0.4014",
       "a": 1,
       "why": "Correct. Poisson, \\(\\mu=5\\): \\(P(3)=\\frac{5^3e^{-5}}{3!}=0.1404\\). (L5, Poisson formula)",
       "ow": [
        "0.4014 has the digits of 0.1404 in another order. Even the most likely value has a probability of only 0.1755 here.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "fewer than two calls will be received in a randomly selected hour is 0.2649.",
       "a": 1,
       "why": "Correct. Fewer than two means 0 or 1: \\(P(0)+P(1)=0.0067+0.0337=0.0404\\). (L5, Poisson formula)",
       "ow": [
        "The stated value is far too big. With a mean of five calls this is rare: about 0.04, not 0.26.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "This claim is to be investigated at 0.01 level: \"40% or more of those persons who retired from an industrial job before the age of [number missing in the paper] would return to work if a suitable job were available\". 74 persons out of the 200 sampled said they would return to work.<br>Z distribution can be used as the test statistics.",
       "a": 0,
       "why": "Correct. \\(np=200\\times 0.4=80\\) and \\(nq=200\\times 0.6=120\\), both greater than 5, so the sample is large and z is used. (L9, Tests about a population proportion)",
       "ow": [
        null,
        "For a proportion the condition is np &gt; 5 and nq &gt; 5; here they are 80 and 120, so z is allowed."
       ]
      },
      {
       "type": "tf",
       "q": "the null hypothesis and alternative hypothesis are \\(H_0:p\\ge 0.40\\) and \\(H_1:p\\lt 0.40\\).",
       "a": 0,
       "why": "Correct. \"40% or more\" is \\(p\\ge 0.40\\). It has the equality sign, so it is \\(H_0\\), and the opposite is \\(H_1\\). (L9, table of the signs)",
       "ow": [
        null,
        "\"Or more\" gives \\(\\ge\\), and the sign with equality always goes in \\(H_0\\), exactly as the statement writes."
       ]
      },
      {
       "type": "tf",
       "q": "the value of the test statistics is \\(-0.6880\\).",
       "a": 1,
       "why": "Correct. \\(\\hat{p}=\\frac{74}{200}=0.37\\); \\(z=\\frac{0.37-0.40}{\\sqrt{(0.4)(0.6)/200}}=\\frac{-0.03}{0.03464}=-0.866\\). (L9, Test statistic for a proportion)",
       "ow": [
        "The digits are changed: the calculation gives \\(-0.866\\), not \\(-0.688\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "your decision regarding the null hypothesis is the null hypothesis cannot be rejected.",
       "a": 0,
       "why": "Correct. Left-tailed at 0.01: the critical value is \\(-2.33\\) (area 0.4901). \\(-0.866\\) is not below it, so \\(H_0\\) is not rejected. (L9, Steps 4 and 5)",
       "ow": [
        null,
        "To reject we need z below \\(-2.33\\); \\(-0.866\\) is well inside the non-rejection region."
       ]
      },
      {
       "type": "tf",
       "q": "Box A is known to contain one Penny (P) and one dime (D) while box B contains two dimes. A box is chosen randomly and then a coin is randomly selected from the box.<br>If box A is selected in the first step, the probability that a dime (D) will be selected in the second step is 0.50",
       "a": 0,
       "why": "Correct. Box A has two coins and one of them is a dime: \\(P(D|A)=\\frac{1}{2}=0.50\\). (L3, Conditional probability)",
       "ow": [
        null,
        "Once box A is known, only its two coins count, and one of the two is a dime."
       ]
      },
      {
       "type": "tf",
       "q": "If a dime (D) is selected in the second step, the probability that it came from box A is 0.33",
       "a": 0,
       "why": "Correct. Divide the path through A by all the ways to get a dime: \\(P(A|D)=\\frac{\\frac{1}{2}\\times\\frac{1}{2}}{\\frac{1}{2}\\times\\frac{1}{2}+\\frac{1}{2}\\times 1}=\\frac{0.25}{0.75}=\\frac{1}{3}\\). (L3, Bayes theorem)",
       "ow": [
        null,
        "There are three equally likely dimes, one in A and two in B, so the chance that it is the one from A is 1/3."
       ]
      },
      {
       "type": "tf",
       "q": "If a penny (P) is selected in the second step, the probability that it came from box A is 1.",
       "a": 0,
       "why": "Correct. Box B has no penny, so \\(P(P|B)=0\\) and \\(P(A|P)=\\frac{0.25}{0.25+0}=1\\). (L3, Bayes theorem)",
       "ow": [
        null,
        "The only penny in the two boxes is in box A, so a penny must have come from A."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "30 points",
     "items": [
      {
       "type": "written",
       "q": "A. A population consists of the following 4 values 2, 6, 8, 10. (10 points)<br>1. List all samples of size 2, and compute the mean of each sample.<br>2. Compare between the population mean and the mean of the distribution of sample means.",
       "ans": "<b>1)</b> There are 6 samples of size 2:<pre>Sample  Values  Mean\n  1     2, 6    (2+6)/2  = 4\n  2     2, 8    (2+8)/2  = 5\n  3     2, 10   (2+10)/2 = 6\n  4     6, 8    (6+8)/2  = 7\n  5     6, 10   (6+10)/2 = 8\n  6     8, 10   (8+10)/2 = 9</pre><b>2)</b> Mean of the sample means:\n\\[\\frac{4+5+6+7+8+9}{6}=\\frac{39}{6}=6.5\\]\nPopulation mean:\n\\[\\mu=\\frac{2+6+8+10}{4}=\\frac{26}{4}=6.5\\]\n<b>Comparison:</b> they are equal: both are 6.5."
      },
      {
       "type": "written",
       "q": "B. In a survey conducted for Business Week by Louis Harris &amp; Associates, 1250 adults were asked, \"Bearing in mind that they are paid out of taxes, do you think public school teachers are paid enough, too little, or too much?\" 55% of these adults said \"too little.\" Assume that this percentage is true for the population of all adults. Let x be a binomial random variable. Find the probability that in a random sample of 12 adults, exactly 9 will say \"too little\". (10 points)",
       "ans": "<b>Given:</b> \\(n=12\\) (the new sample, not 1250), \\(p=0.55\\), \\(q=1-0.55=0.45\\), \\(x=9\\).\n\\[P(x)=\\frac{n!}{x!(n-x)!}\\,p^xq^{n-x}\\]\n\\[P(9)=\\frac{12!}{9!\\,3!}(0.55)^9(0.45)^3\\]\n\\[=220\\times 0.0046054\\times 0.091125\\]\n\\[=0.0923\\]\n<b>Answer:</b> 0.0923."
      },
      {
       "type": "written",
       "q": "C. Ahmed has a box containing 18 red balls, 13 blue balls and 9 yellow balls. Ahmed puts some more red balls in the box. The probability that he will take a red ball is \\(\\frac{1}{2}\\). work out the probability that he will take a yellow ball. (10 points)",
       "ans": "Only red balls are added, so the other balls stay \\(13+9=22\\).\n<br>Let \\(x\\) be the number of added red balls:\n\\[P(\\text{red})=\\frac{18+x}{40+x}=\\frac{1}{2}\\]\n\\[2(18+x)=40+x\\]\\[36+2x=40+x\\]\\[x=4\\]\nThe box now has \\(18+4=22\\) red balls and \\(40+4=44\\) balls in total.\n\\[P(\\text{yellow})=\\frac{9}{44}=0.2045\\]\n<b>Check:</b> \\(P(\\text{red})=\\frac{22}{44}=\\frac{1}{2}\\).\n<br><b>Answer:</b> \\(\\frac{9}{44}\\approx 0.205\\)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · BS110",
   "meta": "Second term final · 2 hours · 60 marks · BS110 Statistics & Probability · Dr. Marwa Yahya, Dr. Maissa Mohamed",
   "note": "Transcribed from two very small photos (all 4 printed pages); there is no official key and no pencil marks. The text is readable, but four numbers are at the limit: item 2 is read as 1/5 and 3/5, the standard deviation before item 23 as 0.40, the value in item 28 as 0.20, and the standard deviation in Question 2 A as $6.6. Only item 2 could change its answer, and it says how. Every answer is solved from the lectures and checked by computer.",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "30 points",
     "items": [
      {
       "type": "tf",
       "q": "Mode of a data set is the most frequently value.",
       "a": 0,
       "why": "Correct. The mode is the value of the observation that appears most frequently. (L6, The mode)",
       "ow": [
        null,
        "The value that is repeated most is the definition of the mode; the mean and the median are found in other ways."
       ]
      },
      {
       "type": "tf",
       "q": "If you toss a coin once, the coin is bias for head with probability \\(\\frac{1}{5}\\), then the probability of getting a tail is \\(\\frac{3}{5}\\).",
       "a": 1,
       "why": "Correct. \\(P(H)+P(T)=1\\), so \\(P(T)=1-\\frac{1}{5}=\\frac{4}{5}\\). (L2, the sum of the probabilities is 1.) The photo is very small; if the two fractions in your copy add to 1 (such as \\(\\frac{1}{5}\\) and \\(\\frac{4}{5}\\), or \\(\\frac{1}{3}\\) and \\(\\frac{2}{3}\\)), the statement is True.",
       "ow": [
        "\\(\\frac{1}{5}+\\frac{3}{5}=\\frac{4}{5}\\), not 1, so head and tail would not cover all the outcomes.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Element or member is a specific subject or object in a sample or population.",
       "a": 0,
       "why": "Correct. This is the definition in the course book glossary: a specific subject or object included in a sample or population. (L1; course book chapter I)",
       "ow": [
        null,
        "The sentence repeats the glossary definition of an element, so there is nothing wrong in it."
       ]
      },
      {
       "type": "tf",
       "q": "The collection of the all outcomes for an experiment is called a sample space",
       "a": 0,
       "why": "Correct. This is the lecture definition word for word; it is denoted by S. (L2, Sample space)",
       "ow": [
        null,
        "An event is only a part of the outcomes; the collection of all of them is the sample space."
       ]
      },
      {
       "type": "tf",
       "q": "The mean and variance of the standard normal distribution are \\(\\infty\\) and 1 respectively.",
       "a": 1,
       "why": "Correct. The standard normal distribution has mean <b>0</b> and standard deviation 1, so its variance is 1 too. (L7, Standard normal distribution)",
       "ow": [
        "The variance 1 is right but the mean is 0. Infinity is only how far the curve extends on each side.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The one-way ANOVA test analyses only one variable.",
       "a": 0,
       "why": "Correct. By using a one-way ANOVA we analyze only one factor or variable. (L10, One-way ANOVA)",
       "ow": [
        null,
        "\"One way\" means exactly one factor, for example the type of machine in the lecture example."
       ]
      },
      {
       "type": "tf",
       "q": "The one-way ANOVA test is always right tailed.",
       "a": 0,
       "why": "Correct. The rejection region is in the right tail of the F distribution curve. (L10, One-way ANOVA)",
       "ow": [
        null,
        "We reject only for a large F, so the whole \\(\\alpha\\) is in the right tail; there is no left or two-tailed version."
       ]
      },
      {
       "type": "tf",
       "q": "The F distribution is always symmetric.",
       "a": 1,
       "why": "Correct. The F distribution is continuous and <b>skewed to the right</b>. (L10, F distribution)",
       "ow": [
        "Symmetric describes the normal and the t distributions; F starts at 0 and has a long right tail.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The t distribution parameters are level of significance and degrees of freedom.",
       "a": 1,
       "why": "Correct. The t distribution has only <b>one</b> parameter, the degrees of freedom \\(df=n-1\\). (Course book 7.3; L9, Small samples.) There is no official key: the statement may have been written with the t table in mind, which is read with both \\(\\alpha\\) and df.",
       "ow": [
        "\\(\\alpha\\) is chosen by the person who tests; it only tells us which column of the table to read and does not change the curve.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The point where the null hypothesis gets rejected is called critical value.",
       "a": 0,
       "why": "Correct. The critical value separates the rejection region from the non-rejection region. The 2023 revision sheet asks the same question with this answer. (L9, Critical value)",
       "ow": [
        null,
        "The test statistic is calculated from the sample; the border at which rejection starts is the critical value."
       ]
      },
      {
       "type": "tf",
       "q": "If the assumed hypothesis is tested for rejection considering it to be true is called composite hypothesis.",
       "a": 1,
       "why": "Correct. It is the <b>null hypothesis</b>: assumed true until it is declared false. (L9, Null hypothesis; same question in the 2023 revision sheet and Sheet 2)",
       "ow": [
        "Composite hypothesis is not the term for this; the hypothesis we assume true and try to reject is the null hypothesis.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A sampling distribution is the probability distribution of a sample statistics.",
       "a": 0,
       "why": "Correct. In general, the probability distribution of a sample statistic is called its sampling distribution. (L8, Sampling distribution)",
       "ow": [
        null,
        "The distribution of the data themselves is the population distribution; for a statistic it is the sampling distribution."
       ]
      },
      {
       "type": "tf",
       "q": "The probability of obtaining an ace, king, or a ten when one card is drawn from a well-shuffled deck of 52 playing cards is 0.2307.",
       "a": 0,
       "why": "Correct. The three events are mutually exclusive: \\(\\frac{4}{52}+\\frac{4}{52}+\\frac{4}{52}=\\frac{12}{52}=0.2308\\) (the paper cuts it to 0.2307). (L2, Special rule of addition)",
       "ow": [
        null,
        "12 cards of 52 give \\(\\frac{3}{13}=0.23077\\ldots\\); the paper only dropped the extra digits."
       ]
      },
      {
       "type": "tf",
       "q": "The number of cars sold by each of the 10 salespeople in an automobile dealership during a particular month, arranged in ascending order is: 2, 4, 7, 10, 10, 10, 12, 12, 14, 15<br>The mean of the number of cars is 9.6.",
       "a": 0,
       "why": "Correct. The sum is 96 and there are 10 values: \\(\\frac{96}{10}=9.6\\). (L6, The mean)",
       "ow": [
        null,
        "Adding the ten values gives 96, and dividing by 10 gives exactly 9.6, as stated."
       ]
      },
      {
       "type": "tf",
       "q": "The median of the number of cars is 10.",
       "a": 0,
       "why": "Correct. With \\(n=10\\) the position is 5.5: the average of the 5th and 6th values, \\(\\frac{10+10}{2}=10\\). (L6, The median)",
       "ow": [
        null,
        "The data are already ordered, and the two middle values (5th and 6th) are both 10."
       ]
      },
      {
       "type": "tf",
       "q": "The mode of the number of cars is 10 and 12.",
       "a": 1,
       "why": "Correct. 10 appears three times and 12 only twice, so the mode is 10 alone. (L6, The mode)",
       "ow": [
        "Two modes need the same highest frequency. Here 10 has frequency 3 and 12 has frequency 2.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The overall proportion of defective items in a continuous production process is 0.1. The probability that<br>Two randomly chosen items will both be non-defective is 0.81.",
       "a": 0,
       "why": "Correct. \\(P(\\text{good})=0.9\\), and the items are independent: \\(0.9\\times 0.9=0.81\\). (L3, Independent events)",
       "ow": [
        null,
        "For independent items multiply the two probabilities of being good, 0.9 each; the product is 0.81."
       ]
      },
      {
       "type": "tf",
       "q": "Two randomly chosen items will both be defective is 0.01.",
       "a": 0,
       "why": "Correct. Independent items: \\(0.1\\times 0.1=0.01\\). (L3, Independent events; the same as a binomial with \\(n=2\\))",
       "ow": [
        null,
        "Both defective means defective and defective, so multiply 0.1 by 0.1, which is 0.01."
       ]
      },
      {
       "type": "tf",
       "q": "At least one of two randomly chosen items will be non-defective is 0.18.",
       "a": 1,
       "why": "Correct. Use the complement: \\(1-P(\\text{both defective})=1-0.01=0.99\\). (L3, Independent events; L2, Complement)",
       "ow": [
        "0.18 is the probability of <b>exactly</b> one non-defective: \\(2\\times 0.9\\times 0.1\\). \"At least one\" also includes both good.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Because of economic conditions, a firm reports that 30 percent of its accounts receivable from other business firms are overdue. If an accountant takes a random sample of five such accounts, the probability of<br>None of the accounts is overdue is 0.1680.",
       "a": 0,
       "why": "Correct. Binomial, \\(n=5,\\ p=0.3\\): \\(P(0)=(0.7)^5=0.16807\\). (L5, Binomial formula)",
       "ow": [
        null,
        "None overdue means five accounts in a row that are not overdue: \\(0.7^5=0.16807\\), printed as 0.1680."
       ]
      },
      {
       "type": "tf",
       "q": "Exactly two accounts are overdue is 0.3087.",
       "a": 0,
       "why": "Correct. Two overdue and three not overdue: \\(P(2)=\\frac{5!}{2!\\,3!}(0.3)^2(0.7)^3=10\\times 0.09\\times 0.343=0.3087\\). (L5, Binomial formula)",
       "ow": [
        null,
        "There are 10 ways to choose the two overdue accounts, and each way has probability \\(0.09\\times 0.343\\): 0.3087."
       ]
      },
      {
       "type": "tf",
       "q": "Exactly 20 percent of the accounts are overdue is 0.3601.",
       "a": 0,
       "why": "Correct. 20% of 5 accounts is 1 account: \\(P(1)=5(0.3)(0.7)^4=0.36015\\). (L5, Binomial formula)",
       "ow": [
        null,
        "Change the percentage to a count first: 20% of five is one account. Then the formula gives 0.36015."
       ]
      },
      {
       "type": "tf",
       "q": "For a large [group] of juniors and seniors majoring in accounting, a random sample of 12 students has a mean grade-point average of 2.70 with a sample standard deviation of 0.40. Grade-point averages for juniors and seniors are assumed to be approximately normally distributed. The hypothesis that the overall grade-point average for all students majoring in accounting is at least 3, then (table: t for df = 11 and 0.01 in one tail is 2.718)<br>The null hypothesis is \\(\\mu\\le 3\\).",
       "a": 1,
       "why": "Correct. \"At least 3\" is \\(\\mu\\ge 3\\), and it contains equality, so \\(H_0:\\mu\\ge 3\\) and \\(H_1:\\mu\\lt 3\\). (L9, table of the signs)",
       "ow": [
        "\\(\\mu\\le 3\\) means \"at most 3\". \"At least\" always becomes \\(\\ge\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The test statistics is z distribution.",
       "a": 1,
       "why": "Correct. \\(n=12\\lt 30\\), σ is unknown and the population is normal, so we use the <b>t</b> distribution with \\(df=11\\). (L9, Small samples)",
       "ow": [
        "z needs a known population standard deviation or a sample above 30. Here only the sample value is known and n is 12.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If the level of significance is 0.01, then the null hypothesis cannot be rejected.",
       "a": 0,
       "why": "Correct. \\(t=\\frac{2.70-3}{0.40/\\sqrt{12}}=-2.598\\). Left-tailed with \\(df=11\\): the critical value is \\(-2.718\\). Since \\(-2.598\\gt -2.718\\), \\(H_0\\) is not rejected. (L9, Small samples)",
       "ow": [
        null,
        "To reject, t must be below \\(-2.718\\). The calculated \\(-2.598\\) is close to it but still in the non-rejection region."
       ]
      },
      {
       "type": "tf",
       "q": "The number of trucks arriving hourly at a warehouse facility has been found to follow the probability distribution in the following table<pre>X     0   1    2    3    4    5    6\nP(x)  C  0.05 0.15 0.25 0.30 0.10 0.05</pre><br>The value of C is 0.1.",
       "a": 0,
       "why": "Correct. The probabilities add to 1: \\(C=1-(0.05+0.15+0.25+0.30+0.10+0.05)=1-0.90=0.10\\). (L4, Conditions of a probability distribution)",
       "ow": [
        null,
        "The six known probabilities add to 0.90, so exactly 0.10 is left for X = 0."
       ]
      },
      {
       "type": "tf",
       "q": "The probability that the random variable X more than one is 0.85.",
       "a": 0,
       "why": "Correct. More than one leaves out 0 and 1: \\(P(X\\gt 1)=1-[P(0)+P(1)]=1-(0.10+0.05)=0.85\\). (L4, Example 2)",
       "ow": [
        null,
        "Adding from 2 to 6 gives \\(0.15+0.25+0.30+0.10+0.05=0.85\\), the same value."
       ]
      },
      {
       "type": "tf",
       "q": "The probability that the random variable X at most one is 0.20.",
       "a": 1,
       "why": "Correct. At most one means 0 or 1: \\(P(X\\le 1)=P(0)+P(1)=0.10+0.05=0.15\\). (L4, Example 2)",
       "ow": [
        "The two probabilities add to 0.15, not 0.20. Check with the complement: \\(P(X\\gt 1)=0.85\\) and \\(1-0.85=0.15\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that X at least 3 is 0.25.",
       "a": 1,
       "why": "Correct. At least 3 means 3 or more: \\(P(X\\ge 3)=0.25+0.30+0.10+0.05=0.70\\). (L4, Example 2)",
       "ow": [
        "0.25 is only P(X = 3). \"At least 3\" also includes 4, 5 and 6.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that X is greater than 6 equals 1.",
       "a": 1,
       "why": "Correct. 6 is the largest possible value, so X greater than 6 is an impossible event with probability <b>0</b>. (L4, Example 2; L2, Impossible event)",
       "ow": [
        "The value 1 belongs to \\(P(X\\le 6)\\), the sure event. Nothing in the table is above 6.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "30 points",
     "items": [
      {
       "type": "written",
       "q": "A. A marketing research analyst collects data for a random sample of 100 customers who purchased a particular \"coupon special\". The 100 people spent an average of $24.7 in the store with a standard deviation of $6.6. Using a 95% confidence interval (z=1.96) estimate the mean purchased amount for all customers. (10 points)",
       "ans": "<b>Given:</b> \\(n=100,\\ \\bar{x}=24.7,\\ s=6.6,\\ z=1.96\\).\n<br>\\(n\\) is large, so the interval is\n\\[\\bar{x}\\pm z\\frac{s}{\\sqrt{n}}\\]\n<b>Error:</b>\n\\[1.96\\times\\frac{6.6}{\\sqrt{100}}=1.96\\times 0.66=1.29\\]\n<b>Limits:</b>\n\\[24.7-1.29=23.41\\]\\[24.7+1.29=25.99\\]\n<b>Answer:</b> with 95% confidence the mean amount for all customers is between $23.41 and $25.99."
      },
      {
       "type": "written",
       "q": "B. The packaging process in a breakfast cereal company has been adjusted so that an average of 13 OZ of cereal is placed in each package. Of course, not all packages have precisely 13 OZ because of random sources of variability. The standard deviation of the actual net weight is 0.1 OZ and the distribution of weights is known to follow the normal probability distribution. Determine the probability that the weight of the cereal will exceed 13.24 OZ. (10 points)<br>From the table given in the paper (areas from 0 to z): z = 2.40 gives .4918.",
       "ans": "<b>Given:</b> \\(\\mu=13,\\ \\sigma=0.1\\). Find \\(P(X\\gt 13.24)\\).\n<br><b>1) Change to z:</b>\n\\[z=\\frac{x-\\mu}{\\sigma}=\\frac{13.24-13}{0.1}=2.4\\]\n<b>2) Table:</b> the area from 0 to 2.40 is 0.4918. \"Exceed\" is the right tail:\n\\[P(Z\\gt 2.4)=0.5-0.4918\\]\\[=0.0082\\]\n<b>Answer:</b> 0.0082, less than 1% of the packages."
      },
      {
       "type": "written",
       "q": "C. A probability experiment has four possible outcomes E1, E2, E3, E4. The probability of the outcome E1 is four times as likely as each of the three remaining outcomes. Find the probability of E1. (10 points)",
       "ans": "Let the probability of each of the three remaining outcomes be \\(x\\):\n\\[P(E_2)=P(E_3)=P(E_4)=x\\]\\[P(E_1)=4x\\]\nThe sum of the probabilities of all outcomes is 1:\n\\[4x+x+x+x=1\\]\\[7x=1\\]\\[x=\\frac{1}{7}\\]\nSo\n\\[P(E_1)=4x=\\frac{4}{7}=0.571\\]\n<b>Check:</b> \\(\\frac{4}{7}+\\frac{1}{7}+\\frac{1}{7}+\\frac{1}{7}=1\\)."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 · Model A",
   "meta": "Midterm · 1 hour · 20 marks · BS212 Probability & Statistics · Dr. Marwa Yahya, Dr. Maissa Mohamed (year inferred)",
   "note": "Transcribed from a clear photo of the single printed page. The top of the page is cut off, so the year is <b>not printed</b>: 2022/2023 is inferred, because the code BS212 with these two lecturers is on the final of 2022/2023, while the 2021/2022 midterm has another second lecturer. There is no official key. A student wrote answers in pen and then scribbled over them, so they cannot be read. Every answer is solved from the lectures and checked by computer. In Question 2 B the paper gives only two events whose probabilities add to 0.7; to use Bayes we must take B as coming only from these two (see the answer).",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "10 points",
     "items": [
      {
       "type": "tf",
       "q": "The mean and median of the messages received on 7 consecutive days 12, 11, 3, 1, 4, 9, 9 are 7 and 9 respectively.",
       "a": 0,
       "why": "Correct. \\(\\bar{x}=\\frac{49}{7}=7\\). Ordered: 1, 3, 4, 9, 9, 11, 12, so the 4th value, the median, is 9. (L6, The mean and The median)",
       "ow": [
        null,
        "Both numbers are right: the sum is 49 over 7 days, and the middle ordered value is the 4th one, 9."
       ]
      },
      {
       "type": "tf",
       "q": "The standard deviation for the following sample 6, 8, 1, 5, 10 is 3.00.",
       "a": 1,
       "why": "Correct. \\(\\bar{x}=6\\), \\(\\sum(x-\\bar{x})^2=0+4+25+1+16=46\\), \\(s=\\sqrt{\\frac{46}{4}}=\\sqrt{11.5}=3.39\\). (L6, Variance and standard deviation)",
       "ow": [
        "Dividing by \\(n=5\\) gives 3.03, still not 3.00; for a sample divide by \\(n-1=4\\), which gives 3.39.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If you roll two dice, the probability of getting the number 6 both times is 1/36.",
       "a": 0,
       "why": "Correct. Only one outcome of the 36 is (6,6): \\(\\frac{1}{36}\\). (L2, Example 8)",
       "ow": [
        null,
        "The pair (6,6) is one cell of the 36 in the table, and \\(\\frac{1}{6}\\times\\frac{1}{6}\\) gives the same value."
       ]
      },
      {
       "type": "tf",
       "q": "Two mutually exclusive events cannot occur together.",
       "a": 0,
       "why": "Correct. They have no common outcome, so \\(P(A\\cap B)=0\\). (L2, Mutually exclusive events)",
       "ow": [
        null,
        "The lecture says it in the same words: events A and B cannot occur together."
       ]
      },
      {
       "type": "tf",
       "q": "A card is drawn from a pack of 52 cards, the probability of getting a king of a black suit is 1/26.",
       "a": 0,
       "why": "Correct. There are two black kings (spades and clubs): \\(\\frac{2}{52}=\\frac{1}{26}\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Four kings, of which two are red and two are black, so 2 of the 52 cards: \\(\\frac{1}{26}\\)."
       ]
      },
      {
       "type": "tf",
       "q": "Measures of dispersion are the measures that describe the dispersion variability.",
       "a": 0,
       "why": "Correct. Measures of dispersion give the spread of a distribution: range, variance and standard deviation. (L6, Measures of dispersion)",
       "ow": [
        null,
        "Dispersion, spread and variability name the same idea, so the sentence agrees with the lecture definition."
       ]
      },
      {
       "type": "tf",
       "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 20 randomly selected vouchers.<br>The probability that at least one vouchers will contain an error is 0.1216.",
       "a": 1,
       "why": "Correct. \\(P(0)=(0.9)^{20}=0.1216\\), so \\(P(X\\ge 1)=1-0.1216=0.8784\\). (L5, Example 7: use the complement)",
       "ow": [
        "0.1216 is the probability that <b>no</b> voucher has an error; \"at least one\" is its complement, 0.8784.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that no more than one contains an error 0.2701.",
       "a": 1,
       "why": "Correct. No more than one is 0 or 1: \\(P(0)+P(1)=0.1216+0.2702=0.3917\\) (0.3918 if you add the rounded values). (L5, Binomial formula)",
       "ow": [
        "0.2701 is only \\(P(1)=20(0.1)(0.9)^{19}\\) (0.27017). The probability of 0 errors must be added.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The mean of the random variable X is 2.",
       "a": 0,
       "why": "Correct. \\(\\mu=np=20\\times 0.1=2\\). (L5, Mean of the binomial distribution)",
       "ow": [
        null,
        "One voucher in ten has an error, so out of 20 vouchers we expect 2, exactly as stated."
       ]
      },
      {
       "type": "tf",
       "q": "The standard deviation of the random variable X is 1.34.",
       "a": 0,
       "why": "Correct. \\(\\sigma=\\sqrt{npq}=\\sqrt{20\\times 0.1\\times 0.9}=\\sqrt{1.8}=1.34\\). (L5, Mean and variance of the binomial distribution)",
       "ow": [
        null,
        "The variance is 1.8, and its square root is 1.3416, which is 1.34 to two decimals."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 points",
     "items": [
      {
       "type": "written",
       "q": "A. a certain type of battery lasts, on average, 3.0 years with a standard deviation of 0.5 year. Assuming that battery life is normally distributed, find the probability that a given battery will last less than 2.3 years. (5 points)<br>From the table given in the paper (areas from 0 to z): z = 1.40 gives .4192.",
       "ans": "<b>Given:</b> \\(\\mu=3,\\ \\sigma=0.5\\). Find \\(P(X\\lt 2.3)\\).\n\\[z=\\frac{x-\\mu}{\\sigma}=\\frac{2.3-3}{0.5}=-1.4\\]\nThe curve is symmetric, so the area from \\(-1.4\\) to 0 equals the area from 0 to 1.4, which is 0.4192. We need the left tail:\n\\[P(Z\\lt -1.4)=0.5-0.4192\\]\\[=0.0808\\]\n<b>Answer:</b> 0.0808."
      },
      {
       "type": "written",
       "q": "B. Let \\(P(A_1)=0.2\\), \\(P(A_2)=0.5\\) and the conditional probabilities \\(P(B|A_1)=0.45\\), \\(P(B|A_2)=0.55\\). Find \\(P(A_1|B)\\). (5 points)",
       "ans": "Bayes' theorem:\n\\[P(A_1|B)=\\frac{P(B|A_1)P(A_1)}{P(B)}\\]\n\\[P(B)=(0.45)(0.2)+(0.55)(0.5)\\]\\[=0.09+0.275=0.365\\]\n\\[P(A_1|B)=\\frac{0.09}{0.365}=0.2466\\]\n<b>Answer:</b> 0.2466.\n<br><b>Note:</b> In a complete Bayes problem the probabilities of the causes add to 1; here \\(0.2+0.5=0.7\\). The question gives no third cause, so we take B as coming only from \\(A_1\\) and \\(A_2\\), the only solution the data allow. Write this assumption in one line."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 · Model B",
   "meta": "Midterm · 1 hour · 20 marks · BS212 Probability & Statistics · Dr. Marwa Yahya, Dr. Maissa Mohamed (year inferred)",
   "note": "Transcribed from a clear photo of the single printed page. The top of the page is cut off, so the year is <b>not printed</b>: 2022/2023 is inferred, because the code BS212 with these two lecturers is on the final of 2022/2023, while the 2021/2022 midterm has another second lecturer. There is no official key. Every answer is solved from the lectures and checked by computer. In Question 2 B the paper gives only two events whose probabilities add to 0.7; to use Bayes we must take B as coming only from these two (see the answer).",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "10 points",
     "items": [
      {
       "type": "tf",
       "q": "Measure of central tendency is a single value that represents a set of data.",
       "a": 0,
       "why": "Correct. A measure of central tendency gives the center of the distribution as one value: mean, median or mode. (L6, Measures of central tendency)",
       "ow": [
        null,
        "It is one number that stands for the whole data set, for example the mean 84 for four scores."
       ]
      },
      {
       "type": "tf",
       "q": "The shape of the normal distribution curve is bell shaped.",
       "a": 0,
       "why": "Correct. The normal curve is bell shaped and symmetrical around the mean. (L7, The normal distribution)",
       "ow": [
        null,
        "The lecture lists bell shaped as the first property of the normal curve, so the statement is right."
       ]
      },
      {
       "type": "tf",
       "q": "The mean and median of the messages received on 7 consecutive days 11, 9, 13, 10, 14, 19, 19 are 13.5 and 13 respectively.",
       "a": 0,
       "why": "Correct. Ordered: 9, 10, 11, 13, 14, 19, 19, so the median is 13. The mean is \\(\\frac{95}{7}=13.571\\), which the paper cuts to 13.5. (L6, The mean and The median.) There is no official key: these papers often cut digits instead of rounding, so we mark it True; with exact rounding the mean is 13.57, or 13.6.",
       "ow": [
        null,
        "The method and the median are right, and 13.5 is 13.571 with the extra digits cut. Write 13.57 if you calculate it yourself."
       ]
      },
      {
       "type": "tf",
       "q": "The standard deviation for the following sample 9, 6, 3, 7, 5 is 3.22.",
       "a": 1,
       "why": "Correct. \\(\\bar{x}=6\\), \\(\\sum(x-\\bar{x})^2=9+0+9+1+1=20\\), \\(s=\\sqrt{\\frac{20}{4}}=\\sqrt{5}=2.24\\). (L6, Variance and standard deviation)",
       "ow": [
        "Neither formula gives 3.22: dividing by \\(n-1=4\\) gives 2.24, and dividing by \\(n=5\\) gives 2.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If three unbiased coins are tossed, then the probability of getting at least one head is 6/8.",
       "a": 1,
       "why": "Correct. There are 8 outcomes and only TTT has no head: \\(1-\\frac{1}{8}=\\frac{7}{8}\\). (L2, Complement; same question in Revision 1)",
       "ow": [
        "\\(\\frac{6}{8}\\) counts the outcomes with one or two heads and forgets HHH, which also has at least one head.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If you roll two dice, the probability of getting the number 3 both times is 2/36.",
       "a": 1,
       "why": "Correct. Only one outcome of the 36 is (3,3): \\(\\frac{1}{36}\\). (L2, Example 8)",
       "ow": [
        "The pair (3,3) is a single cell in the table. A pair of two different numbers, such as 3 and 4, has two cells.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "It is estimated that one out of 10 vouchers examined by audit staff employed by a branch of the Department of Health and Human Services will contain an error. Define X to be the number of vouchers in error out of 15 randomly selected vouchers.<br>The probability that at most one vouchers will contain an error is 0.2059.",
       "a": 1,
       "why": "Correct. At most one is 0 or 1: \\(P(0)+P(1)=0.2059+0.3432=0.5490\\). (L5, Binomial formula)",
       "ow": [
        "0.2059 is only \\(P(0)=(0.9)^{15}\\). The probability of exactly one error, 0.3432, must be added.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The probability that greater than one contains an error 0.5491.",
       "a": 1,
       "why": "Correct. More than one is the complement of 0 or 1: \\(P(X\\gt 1)=1-[P(0)+P(1)]=1-0.5490=0.4510\\). (L5, use the complement)",
       "ow": [
        "About 0.549 is the probability of <b>at most</b> one error. Greater than one is what remains: 0.451.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The mean of the random variable X is 1.5.",
       "a": 0,
       "why": "Correct. \\(\\mu=np=15\\times 0.1=1.5\\). (L5, Mean of the binomial distribution)",
       "ow": [
        null,
        "Fifteen vouchers with one error in ten give an expected 1.5; a mean does not have to be a whole number."
       ]
      },
      {
       "type": "tf",
       "q": "The standard deviation of the random variable X is 1.16.",
       "a": 0,
       "why": "Correct. \\(\\sigma=\\sqrt{npq}=\\sqrt{15\\times 0.1\\times 0.9}=\\sqrt{1.35}=1.16\\). (L5, Mean and variance of the binomial distribution)",
       "ow": [
        null,
        "The variance is 1.35, and its square root is 1.1619, which is 1.16 to two decimals."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 points",
     "items": [
      {
       "type": "written",
       "q": "A. a certain type of battery lasts, on average, 3.0 years with a standard deviation of 0.5 year. Assuming that battery life is normally distributed, find the probability that a given battery will last less than 3.6 years. (5 points)<br>From the table given in the paper (areas from 0 to z): z = 1.20 gives .3849.",
       "ans": "<b>Given:</b> \\(\\mu=3,\\ \\sigma=0.5\\). Find \\(P(X\\lt 3.6)\\).\n\\[z=\\frac{x-\\mu}{\\sigma}=\\frac{3.6-3}{0.5}=1.2\\]\nThe area from 0 to 1.20 is 0.3849. \"Less than\" also takes the whole left half of the curve, 0.5:\n\\[P(Z\\lt 1.2)=0.5+0.3849\\]\\[=0.8849\\]\n<b>Answer:</b> 0.8849."
      },
      {
       "type": "written",
       "q": "B. Let \\(P(A_1)=0.2\\), \\(P(A_2)=0.5\\) and the conditional probabilities \\(P(B|A_1)=0.45\\), \\(P(B|A_2)=0.55\\). Find \\(P(A_2|B)\\). (5 points)",
       "ans": "Bayes' theorem:\n\\[P(A_2|B)=\\frac{P(B|A_2)P(A_2)}{P(B)}\\]\n\\[P(B)=(0.45)(0.2)+(0.55)(0.5)\\]\\[=0.09+0.275=0.365\\]\n\\[P(A_2|B)=\\frac{0.275}{0.365}=0.7534\\]\n<b>Answer:</b> 0.7534.\n<br><b>Note:</b> In a complete Bayes problem the probabilities of the causes add to 1; here \\(0.2+0.5=0.7\\). The question gives no third cause, so we take B as coming only from \\(A_1\\) and \\(A_2\\), the only solution the data allow. Write this assumption in one line."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2021/2022 · Model A",
   "meta": "Midterm · 1 hour · 20 marks · BS212 Probability & Statistics · Dr. Marwa Yahya, Dr. Abd-ElRheem",
   "note": "Transcribed from the printed model answer of the exam (2 pages, clear text), so the True or False answers follow an <b>official key</b>. The reasons are written from the lectures and every number was checked by computer; the computed answers agree with the key.",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "20 points",
     "items": [
      {
       "type": "tf",
       "q": "Probability of an event is a number that measures the chance that the event will occur.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Probability is a number between 0 and 1 that measures the chance of an event. (L2, Probability)",
       "ow": [
        null,
        "The sentence is the definition itself; the closer the number is to 1, the greater the chance."
       ]
      },
      {
       "type": "tf",
       "q": "An event that includes one of the final outcomes for an experiment is called a compound event.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. An event with one and only one final outcome is a <b>simple</b> event. (L2, Simple event)",
       "ow": [
        "A compound event is a collection of more than one outcome, such as getting an even number with a die.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A frequency distribution records data grouped into classes and the number of observations that fell into each group.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. A frequency distribution shows the classes with the count of values in each one. (L1, Frequency distribution)",
       "ow": [
        null,
        "The two parts of the definition are both there: the classes and the number of observations in each class."
       ]
      },
      {
       "type": "tf",
       "q": "The mean of a discrete random variable measures the spread of its probability distribution.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The spread is measured by the <b>standard deviation</b>. The mean is the expected value, the center. (L4, Mean and standard deviation)",
       "ow": [
        "The mean \\(\\sum xP(x)\\) says where the distribution is centered; two distributions can have the same mean and very different spreads.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A random variable is a function that associates a real number with each element in the sample space.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. This is one of the two definitions in the lecture, word for word. (L4, Random variable)",
       "ow": [
        null,
        "For example, in tossing coins the function gives each outcome its number of heads, which is a real number."
       ]
      },
      {
       "type": "tf",
       "q": "When drawing one card out of a deck of 52 playing cards, the probability of getting heart or a face card (king, queen, or jack) is \\(\\frac{11}{26}\\).",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. 13 hearts + 12 face cards - 3 that are both = 22: \\(\\frac{22}{52}=\\frac{11}{26}\\). (L2, General rule of addition)",
       "ow": [
        null,
        "The three face cards of hearts are subtracted once. Without that you would get \\(\\frac{25}{52}\\), which is wrong."
       ]
      },
      {
       "type": "tf",
       "q": "Suppose a card is drawn from a deck of 52 playing cards, the probability of getting a king or a queen is \\(\\frac{2}{13}\\).",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. A card cannot be both, so add: \\(\\frac{4}{52}+\\frac{4}{52}=\\frac{8}{52}=\\frac{2}{13}\\). (L2, Special rule of addition)",
       "ow": [
        null,
        "There are 4 kings and 4 queens with no card in common, so 8 of 52 cards, which reduces to \\(\\frac{2}{13}\\)."
       ]
      },
      {
       "type": "tf",
       "q": "The difference between the largest and the smallest values in a data set is called quartile.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. That difference is the <b>range</b>. (L6, The range)",
       "ow": [
        "Quartiles are three values that divide the ordered data into four equal parts; they are not a difference.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The sample is a portion of the population.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. A sample is a part of the population selected for study. (L1, Population and sample)",
       "ow": [
        null,
        "The population is all the elements of interest, and the sample is the part of it that we actually study."
       ]
      },
      {
       "type": "tf",
       "q": "If you roll two dice, the probability of getting a sum as 2 is 1/36.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Only (1,1) gives the sum 2: \\(\\frac{1}{36}\\). (L2, Example 8)",
       "ow": [
        null,
        "The smallest possible sum is 2 and it needs a 1 on both dice, which is one outcome of the 36."
       ]
      },
      {
       "type": "tf",
       "q": "Let X be a random variable giving the number of heads minus the number of tails in three tosses of a coin. The value x of X for each sample point is {HHH, HHT, HTH, HTT, TTH, HTT, THT, TTT}.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The values of a random variable are numbers. Here heads minus tails gives 3 (HHH), 1 (two heads), \\(-1\\) (one head) and \\(-3\\) (TTT), so \\(x\\) is 3, 1, \\(-1\\) or \\(-3\\). (L4, Random variable)",
       "ow": [
        "The set lists outcomes of the experiment, not the numbers that X gives to them. It also writes HTT twice and leaves out THH.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The value c so that the function \\(f(x)=c(x^2+4)\\), for \\(x=0,1,2,3\\); can serve as a probability distribution of the discrete random variable equals 1.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The sum must be 1: \\(c(4+5+8+13)=30c=1\\), so \\(c=\\frac{1}{30}\\). (L4, Conditions of a probability distribution)",
       "ow": [
        "With c = 1 the four values would be 4, 5, 8 and 13. A probability cannot be more than 1, and their sum would be 30.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>this table is called contingency table.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. It classifies the same people by two characteristics, sex and education, with the totals. (L2, Contingency tables)",
       "ow": [
        null,
        "A frequency distribution has one variable only; a table that crosses two variables is a contingency table."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person has college education is 0.195",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Row total of College over the grand total: \\(\\frac{39}{200}=0.195\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Of the 200 adults 39 have college education, and 39 divided by 200 is exactly 0.195."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person has college education or a female is 0.755",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. \\(\\frac{39}{200}+\\frac{112}{200}-\\frac{17}{200}=\\frac{134}{200}=0.67\\). (L2, General rule of addition)",
       "ow": [
        "0.755 is \\(\\frac{39+112}{200}\\): the 17 women with college education were counted twice.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person is a male is 0.44",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Column total of Male over the grand total: \\(\\frac{88}{200}=0.44\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Of the 200 adults 88 are men, and 88 divided by 200 is exactly 0.44."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person is a female and has elementary education is 0.252",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The common cell is 45: \\(\\frac{45}{200}=0.225\\). (L2, Intersection of events)",
       "ow": [
        "The digits 2 and 5 are exchanged: 45 divided by 200 is 0.225, not 0.252.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person is a female given that the person has college education is 0.463.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. Given college, the total is 39: \\(\\frac{17}{39}=0.436\\). (L3, Conditional probability)",
       "ow": [
        "The digits are exchanged: 17 divided by 39 is 0.436, not 0.463.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that The person has elementary education and college education is 0.61",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. Each person has one education level in the table, so the two events are mutually exclusive and the probability is <b>0</b>. (L2, Mutually exclusive events)",
       "ow": [
        "0.61 is \\(\\frac{83+39}{200}\\), the probability of elementary <b>or</b> college.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The event that the person is a male or a female is called mutually exclusive events.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The official key marks this False. \"The person is a male or a female\" is <b>one</b> event, the union, and it is a sure event: \\(\\frac{88+112}{200}=1\\). Be careful: male and female, taken as two events, <b>are</b> mutually exclusive, so the wording is a trap. (L2, Mutually exclusive events)",
       "ow": [
        "Mutually exclusive describes the relation between two events. Their union, which covers all 200 people, is called a sure (certain) event.",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2021/2022 · Model B",
   "meta": "Midterm · 1 hour · 20 marks · BS212 Probability & Statistics · Dr. Marwa Yahya",
   "note": "Transcribed from the printed model answer of the exam (2 pages, clear text), so the True or False answers follow an <b>official key</b>. The reasons are written from the lectures and every number was checked by computer; the computed answers agree with the key.",
   "sections": [
    {
     "title": "Question 1 · True or False",
     "marks": "20 points",
     "items": [
      {
       "type": "tf",
       "q": "The collection of the all outcomes for an experiment is called sample space.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. This is the lecture definition word for word; it is denoted by S. (L2, Sample space)",
       "ow": [
        null,
        "An event is only a part of the outcomes; the collection of all of them is the sample space."
       ]
      },
      {
       "type": "tf",
       "q": "The cumulative distribution function of a discrete random variable lists all possible values that the random variable can assume and their corresponding probabilities.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. That is the <b>probability distribution</b> of a discrete random variable. (L4, Probability distribution)",
       "ow": [
        "A cumulative function gives \\(P(X\\le x)\\), the sum of the probabilities up to a value, not the probability of each value.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A random variable that assumes countable values is called a discrete random variable.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. This is the lecture definition of a discrete random variable. (L4, Discrete random variable)",
       "ow": [
        null,
        "A continuous variable takes any value in an interval and cannot be counted, so countable values mean discrete."
       ]
      },
      {
       "type": "tf",
       "q": "An event that includes one or more of the final outcomes for an experiment is called a compound event.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. The official key marks this True. The lecture is stricter: a compound event is a collection of <b>more than one</b> outcome, and an event with exactly one outcome is a simple event. In the exam, read the wording: \"one\" alone means simple (False in Model A), \"more than one\" means compound. (L2, Simple and compound events)",
       "ow": [
        null,
        "By the strict lecture definition the words \"one or\" do not fit, but the key accepts the sentence, so True is the answer that gets the mark."
       ]
      },
      {
       "type": "tf",
       "q": "A frequency distribution records data grouped into classes and the number of observations that fell into each group.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. A frequency distribution shows the classes with the count of values in each one. (L1, Frequency distribution)",
       "ow": [
        null,
        "The two parts of the definition are both there: the classes and the number of observations in each class."
       ]
      },
      {
       "type": "tf",
       "q": "When drawing one card out of a deck of 52 playing cards, the probability of getting a Jack and a red card is \\(\\frac{1}{26}\\).",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. There are two red jacks (hearts and diamonds): \\(\\frac{2}{52}=\\frac{1}{26}\\). (L2, Intersection of events)",
       "ow": [
        null,
        "\"And\" asks for cards that are both a jack and red. Only 2 of the 52 cards are, so the value is right."
       ]
      },
      {
       "type": "tf",
       "q": "Suppose a card is drawn from a deck of 52 playing cards, the probability of getting a king or a queen is \\(\\frac{2}{13}\\).",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. A card cannot be both, so add: \\(\\frac{4}{52}+\\frac{4}{52}=\\frac{8}{52}=\\frac{2}{13}\\). (L2, Special rule of addition)",
       "ow": [
        null,
        "There are 4 kings and 4 queens with no card in common, so 8 of 52 cards, which reduces to \\(\\frac{2}{13}\\)."
       ]
      },
      {
       "type": "tf",
       "q": "To calculate the mean, you first need to arrange your data in numerical order.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The mean only needs the sum and the count. Ordering is needed for the <b>median</b>. (L6, The mean and The median)",
       "ow": [
        "The sum is the same in any order, so arranging the data does not change the mean.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Standard deviation is the square root of the variance.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. \\(s=\\sqrt{s^2}\\) for a sample, and \\(\\sigma=\\sqrt{\\sigma^2}\\) for a population. (L6, Variance and standard deviation)",
       "ow": [
        null,
        "The variance is in squared units; taking its square root gives the standard deviation in the units of the data."
       ]
      },
      {
       "type": "tf",
       "q": "Let X be a random variable giving the number of heads minus the number of tails in three tosses of a coin. The value x of X for each sample point is {HHH, HHT, HTH, HTT, TTH, HTT, THT, TTT}.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The values of a random variable are numbers. Here heads minus tails gives 3 (HHH), 1 (two heads), \\(-1\\) (one head) and \\(-3\\) (TTT), so \\(x\\) is 3, 1, \\(-1\\) or \\(-3\\). (L4, Random variable)",
       "ow": [
        "The set lists outcomes of the experiment, not the numbers that X gives to them. It also writes HTT twice and leaves out THH.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The value c so that the function \\(f(x)=c(x^2+4)\\), for \\(x=0,1,2,3\\); can serve as a probability distribution of the discrete random variable equals 1.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The sum must be 1: \\(c(4+5+8+13)=30c=1\\), so \\(c=\\frac{1}{30}\\). (L4, Conditions of a probability distribution)",
       "ow": [
        "With c = 1 the four values would be 4, 5, 8 and 13. A probability cannot be more than 1, and their sum would be 30.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If you roll two dice, the probability of getting a sum as 4 is 3/36.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. The pairs are (1,3), (2,2), (3,1): \\(\\frac{3}{36}\\). (L2, Example 8)",
       "ow": [
        null,
        "Exactly three of the 36 outcomes add to 4, so the stated probability is right (it reduces to 1/12)."
       ]
      },
      {
       "type": "tf",
       "q": "A random sample of 200 adults are classified below by sex and their level of education attained.<pre>Education   Male Female Total\nElementary   38    45     83\nSecondary    28    50     78\nCollege      22    17     39\nTotal        88   112    200</pre><br>this table is called contingency table.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. It classifies the same people by two characteristics, sex and education, with the totals. (L2, Contingency tables)",
       "ow": [
        null,
        "A frequency distribution has one variable only; a table that crosses two variables is a contingency table."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person has secondary education is 0.39.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Row total of Secondary over the grand total: \\(\\frac{78}{200}=0.39\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Of the 200 adults 78 have secondary education, and 78 divided by 200 is exactly 0.39."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person has secondary education or a female is 0.25",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. \\(\\frac{78}{200}+\\frac{112}{200}-\\frac{50}{200}=\\frac{140}{200}=0.70\\). (L2, General rule of addition)",
       "ow": [
        "0.25 is \\(\\frac{50}{200}\\), the probability of secondary <b>and</b> female, the common cell only.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person is a female is 0.56.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Column total of Female over the grand total: \\(\\frac{112}{200}=0.56\\). (L2, Classical probability rule)",
       "ow": [
        null,
        "Of the 200 adults 112 are women, and 112 divided by 200 is exactly 0.56."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person is a male and has college education is 0.22",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The common cell is 22, and it is divided by 200: \\(\\frac{22}{200}=0.11\\). (L2, Intersection of events)",
       "ow": [
        "0.22 reads the count 22 as if the total were 100. The total in this table is 200.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that the person is a female given that the person has elementary education is 0.542.",
       "key": "Printed model answer: T.",
       "a": 0,
       "why": "Correct. Given elementary, the total is 83: \\(\\frac{45}{83}=0.542\\). (L3, Conditional probability)",
       "ow": [
        null,
        "Divide by the known group, the 83 with elementary education, not by 200: 45 over 83 is 0.542."
       ]
      },
      {
       "type": "tf",
       "q": "If person is picked up from the group, the probability that The person has secondary education and college education is 0.585.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. Each person has one education level in the table, so the two events are mutually exclusive and the probability is <b>0</b>. (L2, Mutually exclusive events)",
       "ow": [
        "0.585 is \\(\\frac{78+39}{200}\\), the probability of secondary <b>or</b> college.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The event that the person is a male or a female is called mutually exclusive events.",
       "key": "Printed model answer: F.",
       "a": 1,
       "why": "Correct. The official key marks this False. \"The person is a male or a female\" is <b>one</b> event, the union, and it is a sure event: \\(\\frac{88+112}{200}=1\\). Be careful: male and female, taken as two events, <b>are</b> mutually exclusive, so the wording is a trap. (L2, Mutually exclusive events)",
       "ow": [
        "Mutually exclusive describes the relation between two events. Their union, which covers all 200 people, is called a sure (certain) event.",
        null
       ]
      }
     ]
    }
   ]
  }
 ]
};
