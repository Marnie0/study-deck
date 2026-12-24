// Physics: Electricity and Magnetism: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.phy = {
 "id": "phy",
 "name": "Physics: Electricity and Magnetism",
 "short": "Physics",
 "code": "BS121",
 "by": "Dr. Doaa Mohammed Ibrahiem, Dr. Tamer Rizk",
 "lectures": [
  {
   "n": 1,
   "title": "Electric Charge and Coulomb's Law",
   "notes": [
    {
     "h": "1.1 Introduction and the two kinds of charge (Figure 1.1)",
     "pts": [
      "A number of simple experiments show the existence of <b>electric forces and charges</b>. After you run a <b>comb</b> through your hair on a dry day, the comb attracts bits of paper. The attractive force is often strong enough to suspend the paper.",
      "Rub an inflated <b>balloon</b> with wool: the balloon then adheres to a wall, often for hours.",
      "When materials behave in this way, they are said to be <b>electrified</b>, or to have become <b>electrically charged</b>.",
      "You can electrify your own body by rubbing your shoes on a wool rug. The charge on your body is detected by lightly touching a friend: under the right conditions you see a <b>spark</b> and both of you feel a slight tingle.",
      "There are <b>two kinds of electric charges</b>, given the names <b>positive</b> and <b>negative</b> by <b>Benjamin Franklin</b> (1706 to 1790).",
      "<b>Negative</b> charges are the type possessed by <b>electrons</b>. <b>Positive</b> charges are the type possessed by <b>protons</b>.",
      "<b>The rule:</b> charges of the <b>same sign repel</b> one another and charges with <b>opposite signs attract</b> one another.",
      "<b>Figure 1.1a.</b> A hard rubber rod rubbed with fur is <b>negatively</b> charged and hangs from a thread. A glass rod rubbed with silk is <b>positively</b> charged. Bring the glass near the rubber: the two rods <b>attract</b>.",
      "<b>Figure 1.1b.</b> The second rod is also rubber and also <b>negatively</b> charged: the two rods <b>repel</b>. Two charged glass rods repel each other in the same way.",
      "This observation shows that rubber and glass have <b>two different types of charge</b> on them."
     ],
     "table": [
      [
       "Rubbed pair",
       "Electrons move",
       "Becomes negative",
       "Becomes positive"
      ],
      [
       "Glass and silk",
       "from the glass to the silk",
       "silk",
       "glass"
      ],
      [
       "Rubber and fur",
       "from the fur to the rubber",
       "rubber",
       "fur"
      ]
     ],
     "fig": [
      "ph-rods"
     ],
     "figAt": {
      "ph-rods": 8
     },
     "figH": {
      "ph-rods": "Figure 1.1: bring a second rod near"
     }
    },
    {
     "h": "Conservation of electric charge",
     "pts": [
      "<b>Electric charge is always conserved in an isolated system.</b> Charge is <b>not created</b> in the process of rubbing two objects together.",
      "The electrification is due to a <b>transfer of charge from one object to another</b>. One object gains some amount of negative charge while the other gains an <b>equal amount of positive charge</b>.",
      "<b>A glass rod is rubbed with silk</b> (slide 5): electrons are transferred from the glass to the silk. Each electron adds a negative charge to the silk. An equal positive charge is left on the rod.",
      "<b>Rubber rubbed with fur:</b> electrons are transferred from the fur to the rubber, giving the rubber a net negative charge and the fur a net positive charge.",
      "This fits the fact that <b>neutral, uncharged matter</b> contains as many positive charges (protons within atomic nuclei) as negative charges (electrons).",
      "<b>Trap:</b> it is the <b>electrons</b> that move. A body becomes positive because it <b>lost electrons</b>, not because it gained protons (the protons stay inside the nuclei)."
     ],
     "fig": [
      "ph-rubbing"
     ],
     "figAt": {
      "ph-rubbing": 3
     },
     "figH": {
      "ph-rubbing": "Rub them: electrons move, the total stays zero"
     }
    },
    {
     "h": "1.3 Quantization of electric charge",
     "pts": [
      "In <b>1909 Robert Millikan</b> (1868 to 1953) discovered that electric charge always occurs as some <b>integral multiple of a fundamental amount of charge \\(e\\)</b>.",
      "So the electric charge \\(q\\) is said to be <b>quantized</b>: it exists as discrete \"packets\", \\[q=\\pm Ne\\] where \\(q\\) is the standard symbol used for charge as a variable, \\(N\\) is an <b>integer</b>, and \\(e\\) is the <b>fundamental unit of charge</b>.",
      "\\(|e|=1.6\\times10^{-19}\\ \\mathrm C\\). Electron: \\(q=-e\\). Proton: \\(q=+e\\), equal size and opposite sign. Some particles, such as the <b>neutron</b>, have <b>no charge</b>.",
      "<b>Number of electrons</b> in a charge \\(Q\\): \\[n=\\frac{Q}{e}\\] Example (ours): \\(-3.2\\times10^{-6}\\ \\mathrm C\\) is an excess of \\[n=\\frac{3.2\\times10^{-6}}{1.6\\times10^{-19}}=2.0\\times10^{13}\\] electrons.",
      "<b>Test for a possible charge:</b> divide by \\(e\\). \\(4.8\\times10^{-19}\\ \\mathrm C\\) gives 3, allowed. \\(4.0\\times10^{-19}\\ \\mathrm C\\) gives 2.5, impossible."
     ],
     "formula": [
      "q = ± N e        N = 0, 1, 2, 3, ...",
      "e = 1.6 x 10^-19 C",
      "electron: -e    proton: +e    neutron: 0",
      "n = Q / e"
     ],
     "fig": [
      "ph-quantized"
     ],
     "figAt": {
      "ph-quantized": 4
     },
     "figH": {
      "ph-quantized": "Is this charge possible? Count the packets"
     }
    },
    {
     "h": "Charge units and current (question bank Q1 to Q5)",
     "pts": [
      "The bank opens with questions that join charge to <b>current</b>: the charge that passes a cross section in time \\(t\\) is \\[Q=It\\] (the current itself comes in Lecture 5).",
      "<b>Q1.</b> From \\(Q=It\\), a <b>coulomb is the same as an ampere·second</b>. Not ampere/second.",
      "<b>Q2.</b> A <b>kiloampere·hour</b> is current × time, so it is a unit of <b>charge</b>: \\[1000\\ \\mathrm A\\times3600\\ \\mathrm s=3.6\\times10^{6}\\ \\mathrm C\\]",
      "<b>Q4.</b> A steady current of 2 A for 2 s: \\[Q=It=2\\times2=4\\ \\mathrm C\\]",
      "<b>Q5.</b> The number of electrons in the same case: \\[n=\\frac{Q}{e}=\\frac{4}{1.6\\times10^{-19}}=2.5\\times10^{19}\\]",
      "The book's version of the bank also asks the size of the electron's charge: approximately \\(10^{-19}\\ \\mathrm C\\), with a <b>negative power</b>."
     ]
    },
    {
     "h": "1.4 Coulomb's law",
     "pts": [
      "The attractive or repulsive interaction between any two charged objects is an <b>electric force</b>. The magnitude of the electric force (also called the <b>Coulomb force</b>) between two <b>point charges</b> is \\[F_e=k_e\\frac{|q_1||q_2|}{r^2}\\quad\\text{(Eq. 1.1)}\\]",
      "<b>Statement (learn it word for word).</b> The electric force is <b>proportional to the product of the charges</b>, \\(q_1\\) and \\(q_2\\), on the two particles and <b>inversely proportional to the square of the separation \\(r\\)</b> between the charges and <b>directed along the line joining them</b>.",
      "The <b>SI unit of charge</b> is the <b>coulomb (C)</b>. The <b>Coulomb constant</b> in SI units is \\[k_e=8.99\\times10^{9}\\ \\mathrm{N\\cdot m^2/C^2}\\] Its value depends on the choice of units.",
      "The constant is also written \\[k_e=\\frac{1}{4\\pi\\varepsilon_0}\\] where \\(\\varepsilon_0\\) (Greek letter epsilon) is the <b>permittivity of free space</b>: \\[\\varepsilon_0=8.8542\\times10^{-12}\\ \\mathrm{C^2/(N\\cdot m^2)}\\]",
      "Use the <b>sizes</b> \\(|q|\\) in the formula, without signs. The signs are used only to decide <b>attraction or repulsion</b>.",
      "<b>Prefixes:</b> \\(1\\ \\mu\\mathrm C=10^{-6}\\ \\mathrm C\\), \\(1\\ \\mathrm{nC}=10^{-9}\\ \\mathrm C\\), \\(1\\ \\mathrm{cm}=10^{-2}\\ \\mathrm m\\). Convert before substituting.",
      "<b>Exam trap:</b> the law has the <b>product</b> of the charges, never their <b>sum</b>, and \\(r\\) is <b>squared</b> (bank Q10 and Q22)."
     ],
     "formula": [
      "Fe = ke |q1| |q2| / r^2",
      "ke = 8.99 x 10^9 N m^2/C^2 = 1/(4 pi eps0)",
      "eps0 = 8.8542 x 10^-12 C^2/(N m^2)"
     ],
     "fig": [
      "ph-coulomb"
     ],
     "figAt": {
      "ph-coulomb": 5
     },
     "figH": {
      "ph-coulomb": "Coulomb's law: change the charges and the distance"
     }
    },
    {
     "h": "Using Coulomb's law with numbers",
     "pts": [
      "<b>Example 1.1 (also bank Q3).</b> The electron and proton of a hydrogen atom are about \\(5.3\\times10^{-11}\\ \\mathrm m\\) apart. Find the magnitude of the electric force. \\[F_e=8.99\\times10^9\\frac{(1.6\\times10^{-19})^2}{(5.3\\times10^{-11})^2}\\] \\[F_e=8.2\\times10^{-8}\\ \\mathrm N\\]",
      "<b>Bank Q11.</b> 10 µC and 5 µC at 150 cm = 1.5 m: \\[F=\\frac{8.99\\times10^9(10\\times10^{-6})(5\\times10^{-6})}{(1.5)^2}\\] \\[F=0.2\\ \\mathrm N\\]",
      "<b>Two equal charges, charge unknown.</b> \\(F=k_eq^2/r^2\\), so \\[q=r\\sqrt{\\frac{F}{k_e}}\\]",
      "<b>Bank Q12.</b> 0.1 N at 50 cm = 0.5 m: \\[q=0.5\\sqrt{\\frac{0.1}{8.99\\times10^9}}\\] \\[q=1.7\\times10^{-6}\\ \\mathrm C\\]",
      "<b>Bank Q6.</b> 4.0 N at 2.0 m: \\[q=2.0\\sqrt{\\frac{4.0}{8.99\\times10^9}}\\] \\[q=4.2\\times10^{-5}\\ \\mathrm C\\] ‡ The printed key says \"A\" (\\(1.8\\times10^{-9}\\ \\mathrm C\\)), but the choice highlighted in the same file is C, \\(4.2\\times10^{-5}\\ \\mathrm C\\), and C is right.",
      "<b>Inverse square without numbers (bank Q9).</b> The new force is the old one × (change of \\(q_1q_2\\)) ÷ (change of \\(r\\))². Distance <b>tripled</b>: force × <b>1/9</b>. Distance doubled: × 1/4. Distance halved: × 4."
     ],
     "formula": [
      "F = ke |q1||q2| / r^2",
      "equal charges:  q = r sqrt(F / ke)",
      "r x 3  ->  F / 9",
      "r x 1/2 -> F x 4"
     ],
     "fig": [
      "ph-inverse-square"
     ],
     "figAt": {
      "ph-inverse-square": 5
     },
     "figH": {
      "ph-inverse-square": "The inverse square: three times farther, nine times weaker"
     }
    },
    {
     "h": "Vector form of the law (Figure 1.2)",
     "pts": [
      "Force is a <b>vector</b> quantity and must be treated accordingly. The force exerted <b>by \\(q_1\\) on \\(q_2\\)</b> is written \\(\\vec F_{12}\\): \\[\\vec F_{12}=k_e\\frac{q_1q_2}{r^2}\\,\\hat r_{12}\\] \\(\\hat r_{12}\\) is a <b>unit vector directed from \\(q_1\\) to \\(q_2\\)</b>. Here the charges keep their signs.",
      "<b>Reading the subscripts:</b> \\(\\vec F_{21}\\) is the force exerted by \\(q_2\\) <b>on</b> \\(q_1\\). The second number is the charge that feels the force.",
      "The force on \\(q_1\\) is <b>equal in magnitude and opposite in direction</b> to the force on \\(q_2\\): \\[\\vec F_{21}=-\\vec F_{12}\\] This holds even when the two charges have different sizes.",
      "<b>Figure 1.2a (like charges).</b> Same sign: the product \\(q_1q_2\\) is <b>positive</b> and the force is <b>repulsive</b>. Each charge is pushed away from the other: \\(\\vec F_{12}\\) points outward at \\(q_2\\), \\(\\vec F_{21}\\) outward at \\(q_1\\).",
      "<b>Figure 1.2b (unlike charges).</b> Opposite signs: the product \\(q_1q_2\\) is <b>negative</b> and the force is <b>attractive</b>. Each charge feels a force toward the other.",
      "The sign of the product gives the <b>relative</b> direction only (toward or away). The <b>absolute</b> direction depends on the location of the other charge. If the x axis lies along the two charges of Figure 1.2a, \\(q_1q_2\\) is positive, but \\(\\vec F_{12}\\) points in the +x direction and \\(\\vec F_{21}\\) in the −x direction."
     ],
     "fig": [
      "ph-force-pair"
     ],
     "figAt": {
      "ph-force-pair": 5
     },
     "figH": {
      "ph-force-pair": "Figure 1.2: two forces, equal and opposite"
     }
    },
    {
     "h": "Resultant force: several charges",
     "pts": [
      "The <b>resultant force</b> on \\(q_1\\) is the <b>vector sum of all the forces exerted on it by the other charges</b>. With four charges: \\[\\vec F_1=\\vec F_{21}+\\vec F_{31}+\\vec F_{41}\\] The force between any pair is still given by Eq. 1.1.",
      "<b>Steps for every problem:</b> (1) Mark the charge that feels the force. (2) Find each distance and convert units. (3) Find the size of each force with \\(|q|\\). (4) Draw each arrow: away from a like charge, toward an unlike charge. (5) Split into x and y with their signs. (6) Add the x parts and the y parts. (7) Write \\(F_x\\hat i+F_y\\hat j\\).",
      "Magnitude and angle of the answer: \\[F=\\sqrt{F_x^2+F_y^2}\\] \\[\\tan\\theta=\\frac{F_y}{F_x}\\] Never add the sizes directly unless the forces are on one line in the same direction.",
      "<b>Bank Q8.</b> 2 µC at the origin, 2 µC at x = 2 m and 2 µC at y = 2 m. Each force on the one at the origin: \\[F=\\frac{8.99\\times10^9(2\\times10^{-6})^2}{2^2}=9.0\\times10^{-3}\\ \\mathrm N\\] They are perpendicular (one along −x, one along −y): \\[F=\\sqrt2\\,(9.0\\times10^{-3})=1.3\\times10^{-2}\\ \\mathrm N\\]",
      "<b>Where is the net force zero? Bank Q7.</b> Particles A and B have <b>identical</b> charge \\(Q\\): a third charge has zero net force only <b>midway between A and B</b>. There the distances are equal, so the forces are equal, and they are opposite.",
      "<b>Two unequal charges of the same sign:</b> the zero point is still between them, but <b>closer to the smaller charge</b> (Example 1.3 and Sheet 1 Q3 below)."
     ]
    },
    {
     "h": "Example 1.2: three charges on a right triangle",
     "pts": [
      "<b>Given:</b> \\(q_1=q_3=5\\ \\mu\\mathrm C\\), \\(q_2=-2\\ \\mu\\mathrm C\\), \\(a=0.1\\ \\mathrm m\\). Find the resultant force on \\(q_3\\). <b>Figure 1.3:</b> \\(q_1\\) is at the origin, \\(q_2\\) on the y axis at height \\(a\\), and \\(q_3\\) at the same height, a distance \\(a\\) to the right of \\(q_2\\). So \\(q_2q_3=a\\) and \\(q_1q_3=\\sqrt2\\,a\\).",
      "‡ The text of the slide and the book prints \\(q_2=2\\ \\mu\\mathrm C\\) without a sign. The figure shows it <b>negative</b> and the solution uses attraction, so it is \\(-2\\ \\mu\\mathrm C\\) (the January 2022/23 exam prints the minus sign).",
      "<b>Force of \\(q_2\\) on \\(q_3\\)</b> (attraction, toward \\(q_2\\), so −x): \\[F_{23}=\\frac{8.99\\times10^9(2\\times10^{-6})(5\\times10^{-6})}{(0.1)^2}\\] \\[F_{23}=9\\ \\mathrm N\\]",
      "<b>Force of \\(q_1\\) on \\(q_3\\)</b> (repulsion, up and to the right at 45°): \\[F_{13}=\\frac{8.99\\times10^9(5\\times10^{-6})(5\\times10^{-6})}{(\\sqrt2\\times0.1)^2}\\] \\[F_{13}=11\\ \\mathrm N\\] ‡ The book prints \\(a^2\\) under this force; the distance is \\(\\sqrt2\\,a\\), as the slide has it, and only that gives 11 N.",
      "<b>Components of \\(F_{13}\\)</b> (from 11.24 N): \\[F_{13x}=F_{13}\\cos45^\\circ=7.9\\ \\mathrm N\\] \\[F_{13y}=F_{13}\\sin45^\\circ=7.9\\ \\mathrm N\\]",
      "<b>Resultant:</b> \\[F_{3x}=F_{13x}+F_{23x}=7.9+(-9)=-1.1\\ \\mathrm N\\] \\[F_{3y}=F_{13y}+F_{23y}=7.9+0=7.9\\ \\mathrm N\\] \\[\\vec F_3=(-1.1\\,\\hat i+7.9\\,\\hat j)\\ \\mathrm N\\]",
      "Without rounding in the middle the answer is \\((-1.04\\,\\hat i+7.95\\,\\hat j)\\ \\mathrm N\\), size 8.0 N. The −1.1 of the lecture comes only from rounding each step."
     ],
     "fig": [
      "ph-right-triangle"
     ],
     "figAt": {
      "ph-right-triangle": 5
     },
     "figH": {
      "ph-right-triangle": "Example 1.2 step by step on the figure"
     }
    },
    {
     "h": "Example and Sheet 1 Q5: force on the 5 nC charge",
     "pts": [
      "<b>Given (figure):</b> \\(q_1=5\\ \\mathrm{nC}\\) at the origin, \\(q_2=6\\ \\mathrm{nC}\\) on the +x axis at 0.300 m, \\(q_3=-3\\ \\mathrm{nC}\\) on the −y axis at 0.100 m. Find the vector force on the 5 nC charge.",
      "<b>From the 6 nC</b> (repulsion, pushed to the left, −x): \\[F_{21}=\\frac{8.99\\times10^9(5\\times10^{-9})(6\\times10^{-9})}{(0.3)^2}\\] \\[F_{21}=2.99\\times10^{-6}\\ \\mathrm N\\]",
      "<b>From the −3 nC</b> (attraction, pulled down, −y): \\[F_{31}=\\frac{8.99\\times10^9(5\\times10^{-9})(3\\times10^{-9})}{(0.1)^2}\\] \\[F_{31}=1.35\\times10^{-5}\\ \\mathrm N\\]",
      "<b>Result</b> (each force is already along one axis, nothing to split): \\[\\vec F_1=(-2.99\\times10^{-6}\\,\\hat i-1.35\\times10^{-5}\\,\\hat j)\\ \\mathrm N\\] Size \\(1.38\\times10^{-5}\\ \\mathrm N\\).",
      "‡ The slide and the solved sheet write \\(1.34\\times10^{-5}\\). The exact value is \\(1.3485\\times10^{-5}\\), which rounds to \\(1.35\\times10^{-5}\\). (Likewise 2.997 rounds to 3.00; the sheet cut it to 2.99.)",
      "<b>The same figure with another question (Exam January 2024/25):</b> the force on the <b>−3 nC</b> charge. Now the distance to the 6 nC is the hypotenuse, \\[r=\\sqrt{0.3^2+0.1^2}=0.316\\ \\mathrm m\\] and that force must be split. The answer is \\((1.54\\times10^{-6}\\,\\hat i+1.40\\times10^{-5}\\,\\hat j)\\ \\mathrm N\\). Read which charge is asked."
     ],
     "fig": [
      "ph-axes-5nc"
     ],
     "figAt": {
      "ph-axes-5nc": 5
     },
     "figH": {
      "ph-axes-5nc": "One figure, two exam questions"
     }
    },
    {
     "h": "Example 1.3: where is the resultant zero?",
     "pts": [
      "<b>Given (Figure 1.4):</b> three charges on the x axis. \\(q_1=15\\ \\mu\\mathrm C\\) is at x = 2.00 m, \\(q_2=6\\ \\mu\\mathrm C\\) is at the origin, and the resultant force on the negative charge \\(q_3\\) is zero. Find the x coordinate of \\(q_3\\).",
      "Because \\(q_3\\) is negative and \\(q_1\\), \\(q_2\\) are positive, \\(\\vec F_{13}\\) and \\(\\vec F_{23}\\) are both <b>attractive</b>. Between the two charges they pull in opposite directions, so they can cancel: \\[F_{23}=F_{13}\\]",
      "With \\(q_3\\) at distance \\(x\\) from \\(q_2\\) and \\(2-x\\) from \\(q_1\\): \\[k_e\\frac{|q_2||q_3|}{x^2}=k_e\\frac{|q_1||q_3|}{(2-x)^2}\\] \\(k_e\\) and \\(|q_3|\\) <b>cancel</b>: \\[\\frac{6}{x^2}=\\frac{15}{(2-x)^2}\\]",
      "Square root of both sides: \\[\\frac{2-x}{x}=\\sqrt{\\frac{15}{6}}=1.581\\] \\[x=\\frac{2}{2.581}=0.775\\ \\mathrm m\\] (The book writes 0.77 m.)",
      "The other root, x = −3.44 m, is <b>rejected</b>: there both forces point the same way (+x) and cannot cancel.",
      "<b>What to notice:</b> the size and the sign of \\(q_3\\) do not change the position, and the point is <b>closer to the smaller charge</b> (6 µC).",
      "‡ Misprints in the book: it calls the 6 µC charge \\(q_1\\) again (it is \\(q_2\\)), and in the last line it prints \\(|q_3|/a^2\\) where \\(|q_2|/x^2\\) is meant."
     ],
     "fig": [
      "ph-zero-point"
     ],
     "figAt": {
      "ph-zero-point": 5
     },
     "figH": {
      "ph-zero-point": "Example 1.3: slide q₃ to the zero point"
     }
    },
    {
     "h": "Sheet 1 solved: Q1 and Q2",
     "pts": [
      "<b>Q1. Given:</b> two protons, \\(r=3.80\\times10^{-10}\\ \\mathrm m\\). <b>(a)</b> Electric force: \\[F_e=\\frac{8.99\\times10^9(1.60\\times10^{-19})^2}{(3.80\\times10^{-10})^2}\\] \\[F_e=1.59\\times10^{-9}\\ \\mathrm N\\ \\text{(repulsion)}\\]",
      "<b>Q1 (b)</b> Gravitational force, with \\(m_p=1.67\\times10^{-27}\\ \\mathrm{kg}\\): \\[F_g=\\frac{Gm_1m_2}{r^2}\\] \\[F_g=\\frac{6.67\\times10^{-11}(1.67\\times10^{-27})^2}{(3.80\\times10^{-10})^2}\\] \\[F_g=1.29\\times10^{-45}\\ \\mathrm N\\] Ratio: \\[\\frac{F_e}{F_g}=1.24\\times10^{36}\\] The electric force is larger by \\(1.24\\times10^{36}\\) times.",
      "<b>Q1 (c)</b> Equal forces, \\(q_1=q_2=q\\) and \\(m_1=m_2=m\\) (\\(r^2\\) cancels): \\[k_eq^2=Gm^2\\] \\[\\frac qm=\\sqrt{\\frac{G}{k_e}}=\\sqrt{\\frac{6.67\\times10^{-11}}{8.99\\times10^9}}\\] \\[\\frac qm=8.61\\times10^{-11}\\ \\mathrm{C/kg}\\]",
      "‡ In part (b) the solved sheet prints the unit of \\(G\\) as \\(\\mathrm{N\\cdot m^2/C^2}\\). It is \\(\\mathrm{N\\cdot m^2/kg^2}\\), as part (c) has it.",
      "<b>Q2 (a) Given:</b> identical conducting spheres, 12.0 nC and −18.0 nC, centers 0.300 m apart (\\(r\\) is the distance between <b>centers</b>). Opposite signs: <b>attraction</b>. \\[F=\\frac{8.99\\times10^9(12.0\\times10^{-9})(18.0\\times10^{-9})}{(0.300)^2}\\] \\[F=2.16\\times10^{-5}\\ \\mathrm N\\]",
      "<b>Q2 (b)</b> A conducting wire lets charge flow until the identical spheres have equal charge. The total is conserved: \\[q=\\frac{12.0+(-18.0)}{2}=-3.00\\ \\mathrm{nC}\\ \\text{each}\\] Same signs: <b>repulsion</b>. \\[F=\\frac{8.99\\times10^9(3.00\\times10^{-9})^2}{(0.300)^2}\\] \\[F=8.99\\times10^{-7}\\ \\mathrm N\\]"
     ]
    },
    {
     "h": "Sheet 1 solved: Q3 and Q4",
     "pts": [
      "<b>Q3. Given:</b> beads \\(3q\\) at x = 0 and \\(q\\) at x = d, both positive, and a third bead of charge \\(Q\\) free to slide between them. For zero net force: \\[\\frac{k_e(3q)Q}{x^2}=\\frac{k_e\\,qQ}{(d-x)^2}\\] \\[\\frac{3}{x^2}=\\frac{1}{(d-x)^2}\\]",
      "Square root: \\[d-x=\\frac{x}{\\sqrt3}\\] \\[x=\\frac{\\sqrt3}{1+\\sqrt3}\\,d=0.634\\,d\\] The bead is nearer the smaller charge \\(q\\).",
      "<b>Stable?</b> Yes, <b>if the third bead has a positive charge</b>: moved toward one end, that end repels it more strongly and pushes it back. A negative bead moved toward one end is attracted there more strongly and runs away, so it is unstable ‡.",
      "<b>Q4. Given (figure):</b> equilateral triangle, side 0.50 m: 2.00 µC at the origin, −4.00 µC on the +x axis, 7.00 µC at the top. Force on the <b>7.00 µC</b>. From 2.00 µC (repulsion, up and right): \\[F_1=\\frac{8.99\\times10^9(7\\times10^{-6})(2\\times10^{-6})}{(0.5)^2}=0.503\\ \\mathrm N\\] From −4.00 µC (attraction, down and right): \\[F_2=\\frac{8.99\\times10^9(7\\times10^{-6})(4\\times10^{-6})}{(0.5)^2}=1.01\\ \\mathrm N\\]",
      "<b>Components:</b> \\[F_x=0.503\\cos60^\\circ+1.01\\cos60^\\circ\\] \\[F_x=0.755\\ \\mathrm N\\] \\[F_y=0.503\\sin60^\\circ-1.01\\sin60^\\circ\\] \\[F_y=-0.436\\ \\mathrm N\\]",
      "<b>Result:</b> \\[\\vec F=(0.755\\,\\hat i-0.436\\,\\hat j)\\ \\mathrm N\\] \\[F=\\sqrt{0.755^2+0.436^2}=0.872\\ \\mathrm N\\] at an angle of 330° (30° below the +x axis).",
      "<b>Q4 in the 2023-24 book.</b> The same triangle, but the force on the <b>−4.00 µC</b> charge. Both other charges are positive, so both <b>attract</b> it. From 2.00 µC (left): \\[F_1=\\frac{8.99\\times10^9(4\\times10^{-6})(2\\times10^{-6})}{(0.5)^2}=0.288\\ \\mathrm N\\] From 7.00 µC (up and left, 60° above the −x axis): \\[F_2=\\frac{8.99\\times10^9(4\\times10^{-6})(7\\times10^{-6})}{(0.5)^2}=1.01\\ \\mathrm N\\] \\[F_x=-0.288-1.01\\cos60^\\circ=-0.791\\ \\mathrm N\\] \\[F_y=1.01\\sin60^\\circ=0.872\\ \\mathrm N\\] \\[F=\\sqrt{0.791^2+0.872^2}=1.18\\ \\mathrm N\\] at 132° from the +x axis (47.8° above the −x axis). The book gives no solution; this one is ours."
     ],
     "fig": [
      "ph-bead"
     ],
     "figAt": {
      "ph-bead": 2
     },
     "figH": {
      "ph-bead": "Sheet 1, question 3: does the bead come back?"
     }
    },
    {
     "h": "Sheet 1 solved: Q6, Q7 and Q8",
     "pts": [
      "<b>Q6. The same triangle, force on the 2 µC</b> at the origin. From 7 µC (repulsion, down and left): \\(F_{21}=0.503\\ \\mathrm N\\). From −4 µC (attraction, to the right): \\[F_{31}=\\frac{8.99\\times10^9(2\\times10^{-6})(4\\times10^{-6})}{(0.5)^2}=0.288\\ \\mathrm N\\]",
      "<b>Q6 components:</b> \\[F_x=0.288-0.503\\cos60^\\circ=0.036\\ \\mathrm N\\] \\[F_y=-0.503\\sin60^\\circ=-0.436\\ \\mathrm N\\] \\[\\vec F=(0.036\\,\\hat i-0.436\\,\\hat j)\\ \\mathrm N\\] Size 0.437 N, about 85° below the +x axis.",
      "‡ The solved sheet uses <b>cos 60°</b> for \\(F_y\\) and gets −0.2515 N. That is wrong: the angle is measured from the x axis, so the y component takes <b>sin 60°</b>, and \\(F_y=-0.436\\ \\mathrm N\\) (the sheet itself uses sin for \\(F_y\\) in Q4). This problem came in August 2022/23.",
      "<b>Q7. Given:</b> 2.00 µC at x = 1.0 m and at x = −1.0 m; a 3.00 µC charge on the y axis at y = 0.5 m. (The sheet first asks for the field \\(E\\), Lecture 2.) \\[r^2=1.0^2+0.5^2=1.25\\ \\mathrm{m^2}\\] \\[\\sin\\theta=\\frac{0.5}{1.118}=0.447,\\quad\\theta=26.6^\\circ\\]",
      "<b>(a) Field:</b> each charge gives \\[E=\\frac{8.99\\times10^9(2.00\\times10^{-6})}{1.25}=14\\,400\\ \\mathrm{N/C}\\] The x parts cancel (symmetry) and the y parts add: \\[E_y=2(14\\,400)\\sin26.6^\\circ=1.29\\times10^4\\ \\mathrm{N/C}\\] <b>(b) Force:</b> \\[F=qE=(3.00\\times10^{-6})(1.29\\times10^4)\\] \\[\\vec F=3.86\\times10^{-2}\\,\\hat j\\ \\mathrm N\\]",
      "<b>The same Q7 (b) with Coulomb's law only:</b> each force is \\(k_e(2\\times10^{-6})(3\\times10^{-6})/1.25=0.0432\\ \\mathrm N\\), and \\[F_y=2(0.0432)(0.447)=3.86\\times10^{-2}\\ \\mathrm N\\] The same answer, a good check.",
      "<b>Q8 (question only in the sheet, solved here). Given:</b> a square of side \\(a\\): \\(2q\\) top left, \\(q\\) top right, \\(3q\\) bottom left, \\(4q\\) bottom right, all positive. Force on \\(q\\), in units of \\(k_eq^2/a^2\\): from \\(2q\\): 2 to the right; from \\(4q\\): 4 up; from \\(3q\\) (distance \\(\\sqrt2\\,a\\)): \\(3/2=1.5\\) at 45° up and right.",
      "<b>Q8 result:</b> \\[F_x=\\left(2+1.5\\cos45^\\circ\\right)\\frac{k_eq^2}{a^2}=3.06\\,\\frac{k_eq^2}{a^2}\\] \\[F_y=\\left(4+1.5\\sin45^\\circ\\right)\\frac{k_eq^2}{a^2}=5.06\\,\\frac{k_eq^2}{a^2}\\] \\[F=5.91\\,\\frac{k_eq^2}{a^2}\\ \\text{at}\\ 58.8^\\circ\\] above the +x axis."
     ],
     "fig": [
      "ph-equilateral"
     ],
     "figAt": {
      "ph-equilateral": 2
     },
     "figH": {
      "ph-equilateral": "Sheet 1, questions 4 and 6: the equilateral triangle"
     }
    }
   ],
   "cards": [
    [
     "What are the two kinds of electric charge, and who named them?",
     "Positive and negative. Benjamin Franklin gave them the names."
    ],
    [
     "Which particles carry each kind of charge?",
     "Electrons are negative, protons are positive. The neutron has no charge."
    ],
    [
     "When do two charges attract, and when do they repel?",
     "Same sign: repel. Opposite signs: attract."
    ],
    [
     "Conservation of electric charge",
     "Electric charge is always conserved in an isolated system. Charge is not created by rubbing, it is transferred from one object to another."
    ],
    [
     "Glass rubbed with silk: what moves, and what are the signs?",
     "Electrons move from the glass to the silk. The silk becomes negative and the glass equally positive."
    ],
    [
     "Rubber rubbed with fur: what moves, and what are the signs?",
     "Electrons move from the fur to the rubber. The rubber becomes negative and the fur positive."
    ],
    [
     "What does \"electric charge is quantized\" mean?",
     "It exists only as an integral multiple of the fundamental charge: \\(q=\\pm Ne\\), N an integer."
    ],
    [
     "Who discovered that charge is quantized, and when?",
     "Robert Millikan, in 1909."
    ],
    [
     "Value of the fundamental charge e",
     "\\(e=1.6\\times10^{-19}\\ \\mathrm C\\). Electron \\(-e\\), proton \\(+e\\)."
    ],
    [
     "Number of electrons in a charge Q",
     "\\(n=\\frac{Q}{e}\\). For 4 C: \\(2.5\\times10^{19}\\) electrons."
    ],
    [
     "Coulomb's law (formula)",
     "\\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\), charges in coulombs, r in metres, force in newtons."
    ],
    [
     "State Coulomb's law in words",
     "The electric force is proportional to the product of the charges on the two particles and inversely proportional to the square of the separation r between the charges, and directed along the line joining them."
    ],
    [
     "Coulomb constant",
     "\\(k_e=8.99\\times10^{9}\\ \\mathrm{N\\cdot m^2/C^2}\\), also written \\(k_e=\\frac{1}{4\\pi\\varepsilon_0}\\)."
    ],
    [
     "Permittivity of free space",
     "\\(\\varepsilon_0=8.8542\\times10^{-12}\\ \\mathrm{C^2/(N\\cdot m^2)}\\)"
    ],
    [
     "Coulomb's law in vector form",
     "\\(\\vec F_{12}=k_e\\frac{q_1q_2}{r^2}\\hat r_{12}\\), where \\(\\hat r_{12}\\) is a unit vector directed from \\(q_1\\) to \\(q_2\\)."
    ],
    [
     "Relation between \\(\\vec F_{21}\\) and \\(\\vec F_{12}\\)",
     "\\(\\vec F_{21}=-\\vec F_{12}\\): equal in magnitude, opposite in direction, whatever the sizes of the charges."
    ],
    [
     "What does the sign of \\(q_1q_2\\) tell you?",
     "Positive product: repulsive force. Negative product: attractive force."
    ],
    [
     "Resultant force on one of several charges",
     "The vector sum of the forces from all the others: \\(\\vec F_1=\\vec F_{21}+\\vec F_{31}+\\vec F_{41}\\)."
    ],
    [
     "Two identical charges: where is the net force on a third charge zero?",
     "Midway between them. If the two have the same sign but different sizes, the point is between them and closer to the smaller one."
    ],
    [
     "The distance is doubled, tripled, halved. The force becomes?",
     "1/4, 1/9, and 4 times the old force."
    ],
    [
     "Identical conducting spheres are connected by a wire. Final charge on each?",
     "Half of the total: \\(q=\\frac{q_1+q_2}{2}\\), with the signs."
    ]
   ],
   "qa": [
    [
     "Two protons in a molecule are separated by 3.80 × 10⁻¹⁰ m. (a) Find the electric force exerted by one proton on the other. (b) How does the magnitude of this force compare to the magnitude of the gravitational force between the two protons? (c) What must be the charge-to-mass ratio of a particle if the magnitude of the gravitational force between two of these particles equals the magnitude of electric force between them?",
     "(a) \\[F_e=k_e\\frac{e^2}{r^2}\\] \\[F_e=\\frac{8.99\\times10^9(1.60\\times10^{-19})^2}{(3.80\\times10^{-10})^2}\\] \\[F_e=1.59\\times10^{-9}\\ \\mathrm N\\] It is a repulsion. (b) \\[F_g=\\frac{6.67\\times10^{-11}(1.67\\times10^{-27})^2}{(3.80\\times10^{-10})^2}\\] \\[F_g=1.29\\times10^{-45}\\ \\mathrm N\\] The electric force is larger by \\(1.24\\times10^{36}\\) times. (c) Put \\(k_eq^2/r^2=Gm^2/r^2\\): \\[\\frac qm=\\sqrt{\\frac{G}{k_e}}=8.61\\times10^{-11}\\ \\mathrm{C/kg}\\]",
     "Sheet 1"
    ],
    [
     "Two identical conducting small spheres are placed with their centers 0.300 m apart. One is given a charge of 12.0 nC and the other a charge of -18.0 nC. (a) Find the electric force exerted by one sphere on the other. (b) The spheres are connected by a conducting wire. Find the electric force between the two after they have come to equilibrium.",
     "(a) Opposite signs, so attraction: \\[F=\\frac{8.99\\times10^9(12.0\\times10^{-9})(18.0\\times10^{-9})}{(0.300)^2}\\] \\[F=2.16\\times10^{-5}\\ \\mathrm N\\] (b) The net charge −6.00 nC is split equally, −3.00 nC on each, so repulsion: \\[F=\\frac{8.99\\times10^9(3.00\\times10^{-9})^2}{(0.300)^2}\\] \\[F=8.99\\times10^{-7}\\ \\mathrm N\\]",
     "Sheet 1"
    ],
    [
     "Two small beads having positive charges 3q and q are fixed at the opposite ends of a horizontal, insulating rod, extending from the origin to the point x = d. A third small charged bead is free to slide on the rod. At what position is the third bead in equilibrium? Can it be in stable equilibrium?",
     "Let the third bead have charge Q at distance x from 3q. The two forces are opposite and must be equal: \\[\\frac{k_e(3q)Q}{x^2}=\\frac{k_e\\,qQ}{(d-x)^2}\\] \\[d-x=\\frac{x}{\\sqrt3}\\] \\[x=0.634\\,d\\] The equilibrium is stable if the third bead has a positive charge: if it moves toward one end, the repulsion from that end grows and pushes it back.",
     "Sheet 1"
    ],
    [
     "Three point charges are located at the corners of an equilateral triangle of side 0.50 m: 2.00 µC at the origin, -4.00 µC on the +x axis and 7.00 µC at the top corner. Calculate the resultant electric force on the 7.00 µC charge.",
     "From 2.00 µC (repulsion, up and right): \\[F_1=\\frac{8.99\\times10^9(7\\times10^{-6})(2\\times10^{-6})}{(0.50)^2}=0.503\\ \\mathrm N\\] From −4.00 µC (attraction, down and right): \\[F_2=\\frac{8.99\\times10^9(7\\times10^{-6})(4\\times10^{-6})}{(0.50)^2}=1.01\\ \\mathrm N\\] \\[F_x=(0.503+1.01)\\cos60^\\circ=0.755\\ \\mathrm N\\] \\[F_y=(0.503-1.01)\\sin60^\\circ=-0.436\\ \\mathrm N\\] \\[\\vec F=(0.755\\,\\hat i-0.436\\,\\hat j)\\ \\mathrm N\\] Magnitude 0.872 N at an angle of 330°.",
     "Sheet 1"
    ],
    [
     "Three point charges are arranged as follows: 5 nC at the origin, 6 nC on the +x axis at 0.300 m, -3 nC on the -y axis at 0.100 m. Find the vector force on the 5 nC charge.",
     "From 6 nC (repulsion, along −x): \\[F_{21}=\\frac{8.99\\times10^9(5\\times10^{-9})(6\\times10^{-9})}{(0.3)^2}\\] \\[F_{21}=2.99\\times10^{-6}\\ \\mathrm N\\] From −3 nC (attraction, along −y): \\[F_{31}=\\frac{8.99\\times10^9(5\\times10^{-9})(3\\times10^{-9})}{(0.1)^2}\\] \\[F_{31}=1.35\\times10^{-5}\\ \\mathrm N\\] \\[\\vec F_1=(-2.99\\times10^{-6}\\,\\hat i-1.35\\times10^{-5}\\,\\hat j)\\ \\mathrm N\\] ‡ The sheet cuts the second number to 1.34; the exact value is 1.3485.",
     "Sheet 1"
    ],
    [
     "Three charges are at the corners of an equilateral triangle of side 0.50 m: 2.00 µC at the origin, -4.00 µC on the +x axis and 7.00 µC at the top corner. Calculate the electric force on the 2 µC charge.",
     "From 7 µC (repulsion, down and left): \\(F_{21}=0.503\\ \\mathrm N\\). From −4 µC (attraction, along +x): \\(F_{31}=0.288\\ \\mathrm N\\). \\[F_x=0.288-0.503\\cos60^\\circ=0.036\\ \\mathrm N\\] \\[F_y=-0.503\\sin60^\\circ=-0.436\\ \\mathrm N\\] \\[\\vec F=(0.036\\,\\hat i-0.436\\,\\hat j)\\ \\mathrm N\\] ‡ The solved sheet writes cos 60° in the y component and gets −0.2515 N. The y component needs sin 60°, so −0.436 N is right.",
     "Sheet 1"
    ],
    [
     "Two 2.00 µC point charges are located on the x axis, one at x = 1.0 m and the other at x = -1.0 m. (a) Determine the electric field on the y axis at y = 0.5 m. (b) Calculate the electric force on a 3.00 µC charge placed on the y axis at y = 0.5 m.",
     "(a) \\(r^2=1.0^2+0.5^2=1.25\\ \\mathrm{m^2}\\) and \\(\\sin\\theta=0.5/1.118=0.447\\). \\[E=\\frac{8.99\\times10^9(2.00\\times10^{-6})}{1.25}=14\\,400\\ \\mathrm{N/C}\\] The x components cancel. \\[E_y=2(14\\,400)(0.447)=1.29\\times10^4\\ \\mathrm{N/C}\\] (b) \\[\\vec F=q\\vec E=(3.00\\times10^{-6})(1.29\\times10^4)\\,\\hat j\\] \\[\\vec F=3.86\\times10^{-2}\\,\\hat j\\ \\mathrm N\\]",
     "Sheet 1"
    ],
    [
     "Four point charges are at the corners of a square of side a: 2q top left, q top right, 3q bottom left, 4q bottom right. What is the resultant force on q?",
     "All are repulsions. From 2q: \\(2k_eq^2/a^2\\) along +x. From 4q: \\(4k_eq^2/a^2\\) along +y. From 3q at distance \\(\\sqrt2a\\): \\(1.5k_eq^2/a^2\\) at 45°. \\[F_x=(2+1.5\\cos45^\\circ)\\frac{k_eq^2}{a^2}=3.06\\frac{k_eq^2}{a^2}\\] \\[F_y=(4+1.5\\sin45^\\circ)\\frac{k_eq^2}{a^2}=5.06\\frac{k_eq^2}{a^2}\\] \\[F=5.91\\frac{k_eq^2}{a^2}\\] at 58.8° above the +x axis.",
     "Sheet 1"
    ],
    [
     "State Coulomb's law, write its formula and give the constant with its unit.",
     "The electric force is proportional to the product of the charges on the two particles and inversely proportional to the square of the separation r between the charges, and directed along the line joining them. \\[F_e=k_e\\frac{|q_1||q_2|}{r^2}\\] \\[k_e=\\frac{1}{4\\pi\\varepsilon_0}=8.99\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}\\] \\[\\varepsilon_0=8.8542\\times10^{-12}\\ \\mathrm{C^2/(N\\cdot m^2)}\\]"
    ],
    [
     "Explain, with an example each, that electric charge is conserved and that it is quantized.",
     "Conserved: in an isolated system charge is not created, it is transferred. Rubbing glass with silk moves electrons from the glass to the silk, so the silk gains a negative charge equal in size to the positive charge left on the glass. Quantized: charge exists only as an integral multiple of the fundamental charge, \\(q=\\pm Ne\\) with \\(e=1.6\\times10^{-19}\\ \\mathrm C\\) (Millikan, 1909). For example \\(4.8\\times10^{-19}\\ \\mathrm C\\) is 3e and is allowed, but \\(4.0\\times10^{-19}\\ \\mathrm C\\) is 2.5e and is impossible."
    ]
   ],
   "quiz": [
    {
     "q": "A coulomb is the same as:",
     "o": [
      [
       "an ampere/second",
       "Dividing current by time is not charge. From \\(Q=It\\) the two must be multiplied."
      ],
      [
       "a newton·meter²",
       "Newton and metre belong to mechanics. No current or time appears here, so it cannot be a charge."
      ],
      [
       "an ampere/meter²",
       "Current divided by area is the unit of current density, not of charge."
      ],
      [
       "an ampere·second",
       "Correct. \\(Q=It\\), so one coulomb is one ampere flowing for one second."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank)"
    },
    {
     "q": "A kiloampere·hour is a unit of:",
     "o": [
      [
       "current",
       "The kiloampere alone is a unit of current. Here it is multiplied by a time, the hour."
      ],
      [
       "charge per time",
       "Charge per time is the ampere itself. Multiplying by the hour removes the \"per time\"."
      ],
      [
       "power",
       "Power is measured in watts, energy per second. No voltage or energy appears in this unit."
      ],
      [
       "charge",
       "Correct. Current × time is charge: 1000 A × 3600 s = \\(3.6\\times10^6\\ \\mathrm C\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank)"
    },
    {
     "q": "The electron and proton of a hydrogen atom are separated by a distance of 5.3 × 10⁻¹¹ m. The magnitude of the electric force between the two particles is:",
     "o": [
      [
       "\\(2.8\\times10^{-11}\\ \\mathrm N\\)",
       "Both the digits and the power are wrong: \\(8.99\\times10^9e^2/r^2\\) does not give 2.8."
      ],
      [
       "\\(8.2\\times10^{-11}\\ \\mathrm N\\)",
       "The digits are right but the power is not: \\(0.82\\times10^{9-38+22}=0.82\\times10^{-7}=8.2\\times10^{-8}\\)."
      ],
      [
       "\\(2.8\\times10^{-8}\\ \\mathrm N\\)",
       "The power is right but the digits are swapped: \\(8.99\\times2.56/28.09=0.82\\), not 0.28."
      ],
      [
       "\\(8.2\\times10^{-8}\\ \\mathrm N\\)",
       "Correct. \\(8.99\\times10^9(1.6\\times10^{-19})^2/(5.3\\times10^{-11})^2=8.2\\times10^{-8}\\ \\mathrm N\\), Example 1.1, with both charges of size e."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank)"
    },
    {
     "q": "A wire carries a steady current of 2 A. The charge that passes a cross section in 2 s is:",
     "o": [
      [
       "\\(3.2\\times10^{-19}\\ \\mathrm C\\)",
       "This is the charge of two electrons, 2e. The current of 2 A is 2 coulombs per second, not 2 electrons."
      ],
      [
       "4 C",
       "Correct. The charge is current times time: \\(Q=It=2\\times2=4\\ \\mathrm C\\)."
      ],
      [
       "\\(6.4\\times10^{-19}\\ \\mathrm C\\)",
       "This is 4e. The product 4 is already in coulombs and must not be multiplied by e."
      ],
      [
       "2 C",
       "This is the charge that passes in one second. The question gives 2 s, so it doubles."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank)"
    },
    {
     "q": "A wire contains a steady current of 2 A. The number of electrons that pass a cross section in 2 s is:",
     "o": [
      [
       "\\(2.5\\times10^{19}\\)",
       "Correct. First the charge, \\(Q=It=4\\ \\mathrm C\\), then divide by the electron charge: \\(n=Q/e=4/(1.6\\times10^{-19})=2.5\\times10^{19}\\)."
      ],
      [
       "4",
       "This is the charge in coulombs, 4 C. One coulomb contains a huge number of electrons."
      ],
      [
       "\\(6.3\\times10^{18}\\)",
       "This is \\(1/e\\), the number of electrons in one coulomb only. Here the charge is 4 C."
      ],
      [
       "\\(1.3\\times10^{19}\\)",
       "This is \\(2/e\\), the electrons that pass in one second. The time is 2 s."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank)"
    },
    {
     "q": "Two identical charges, 2.0 m apart, exert forces of magnitude 4.0 N on each other. The value of either charge is:",
     "o": [
      [
       "\\(1.8\\times10^{-9}\\ \\mathrm C\\)",
       "This is \\(Fr^2/k_e\\) without the square root, so it is \\(q^2\\), not \\(q\\). (The printed key letter A is a misprint ‡.)"
      ],
      [
       "\\(2.1\\times10^{-5}\\ \\mathrm C\\)",
       "This is \\(\\sqrt{F/k_e}\\) without multiplying by the distance 2.0 m."
      ],
      [
       "\\(4.2\\times10^{-5}\\ \\mathrm C\\)",
       "Correct. Solve the law for two equal charges, then take the root: \\(q=r\\sqrt{F/k_e}=2.0\\sqrt{4.0/(8.99\\times10^9)}=4.2\\times10^{-5}\\ \\mathrm C\\)."
      ],
      [
       "\\(1.9\\times10^{5}\\ \\mathrm C\\)",
       "This is \\(\\sqrt{F\\,k_e}\\): the force was multiplied by the constant instead of divided, and the distance was left out."
      ],
      [
       "\\(3.8\\times10^{5}\\ \\mathrm C\\)",
       "This is \\(r\\sqrt{F\\,k_e}\\): the distance is there, but \\(k_e\\) is multiplied where it should divide."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank)"
    },
    {
     "q": "A particle with a charge of 2 µC is placed at the origin, an identical particle, with the same charge, is placed 2 m from the origin on the x axis, and a third identical particle, with the same charge, is placed 2 m from the origin on the y axis. The magnitude of the force on the particle at the origin is:",
     "o": [
      [
       "\\(9.0\\times10^{-3}\\ \\mathrm N\\)",
       "This is the force from one of the two particles only. The other one pushes as well."
      ],
      [
       "\\(6.4\\times10^{-3}\\ \\mathrm N\\)",
       "This is one force divided by \\(\\sqrt2\\). The resultant of two perpendicular equal forces is multiplied by \\(\\sqrt2\\)."
      ],
      [
       "\\(1.3\\times10^{-2}\\ \\mathrm N\\)",
       "Correct. Two perpendicular forces of \\(9.0\\times10^{-3}\\ \\mathrm N\\) give \\(\\sqrt2\\times9.0\\times10^{-3}=1.3\\times10^{-2}\\ \\mathrm N\\)."
      ],
      [
       "\\(1.8\\times10^{-2}\\ \\mathrm N\\)",
       "This adds the two sizes directly, which is allowed only for forces in the same direction."
      ],
      [
       "\\(3.6\\times10^{-2}\\ \\mathrm N\\)",
       "Two mistakes: r was not squared (0.018 N for each force) and the two forces were then added directly."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank)"
    },
    {
     "q": "If the distance between two point charges is tripled, the mutual force between them will be changed by what factor?",
     "o": [
      [
       "9.0",
       "The square is right but the direction is not: a larger distance makes the force weaker, so it is divided by 9."
      ],
      [
       "3.0",
       "This would mean the force grows in direct proportion to the distance, the opposite of the law."
      ],
      [
       "0.33",
       "This divides by 3 and forgets the square. The law has \\(r^2\\), so divide by \\(3^2\\)."
      ],
      [
       "1/9",
       "Correct. \\(F\\propto1/r^2\\), so three times the distance gives \\(1/3^2=1/9\\) of the old force."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank)"
    },
    {
     "q": "Coulomb's force between 2 point charges 10 µC and 5 µC placed at a distance of 150 cm is:",
     "o": [
      [
       "0.2 N",
       "Correct. With r = 1.5 m, squared in the denominator: \\(8.99\\times10^9(10^{-5})(5\\times10^{-6})/(1.5)^2=0.2\\ \\mathrm N\\)."
      ],
      [
       "0.5 N",
       "The product \\(8.99\\times10^9q_1q_2\\) is 0.45, close to 0.5, but it still has to be divided by \\(1.5^2\\)."
      ],
      [
       "2 N",
       "A power of ten was lost: the digits are right, but the result is ten times too large."
      ],
      [
       "10 N",
       "This is only the number of the first charge. No substitution in the law gives 10 N here."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank)"
    },
    {
     "q": "The value of two equal charges if they repel one another with a force of 0.1 N when situated 50 cm apart in a vacuum is:",
     "o": [
      [
       "\\(1.7\\times10^{-6}\\ \\mathrm C\\)",
       "Correct. The charges are equal, so solve the law for q with r = 0.5 m: \\(q=0.5\\sqrt{0.1/(8.99\\times10^9)}=1.67\\times10^{-6}\\ \\mathrm C\\)."
      ],
      [
       "\\(2.7\\times10^{-6}\\ \\mathrm C\\)",
       "Put it back in the law: \\(q=2.7\\ \\mu\\mathrm C\\) at 0.5 m gives about 0.26 N, not 0.1 N."
      ],
      [
       "\\(1.7\\times10^{-9}\\ \\mathrm C\\)",
       "The digits are right but the unit slipped to nano. Such charges would repel a million times more weakly."
      ],
      [
       "\\(7.1\\times10^{-6}\\ \\mathrm C\\)",
       "The digits 1 and 7 are swapped. This charge would give a force of about 1.8 N."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank)"
    },
    {
     "q": "The magnitude of the charge on an electron is approximately:",
     "o": [
      [
       "\\(10^{23}\\ \\mathrm C\\)",
       "This is close to the size of Avogadro's number, a count of particles, and it is a huge positive power."
      ],
      [
       "\\(10^{-23}\\ \\mathrm C\\)",
       "The sign of the power is right, but this is ten thousand times smaller than e."
      ],
      [
       "\\(10^{19}\\ \\mathrm C\\)",
       "The minus sign of the power is missing. A single electron cannot carry ten million million million coulombs."
      ],
      [
       "\\(10^{-19}\\ \\mathrm C\\)",
       "Correct. \\(e=1.6\\times10^{-19}\\ \\mathrm C\\), which is of the order of \\(10^{-19}\\ \\mathrm C\\)."
      ]
     ],
     "a": 3,
     "src": "Book sheet 1"
    },
    {
     "q": "A rubber rod is rubbed with fur. Which statement describes what happens?",
     "o": [
      [
       "Protons move from the fur to the rubber, so the rubber becomes positive.",
       "Protons stay inside the atomic nuclei. Only electrons are transferred by rubbing."
      ],
      [
       "Electrons move from the fur to the rubber, so the rubber becomes negative.",
       "Correct. The rubber gains electrons and becomes negative, and the fur is left with an equal positive charge."
      ],
      [
       "Electrons move from the rubber to the fur, so the rubber becomes positive.",
       "The direction is reversed. In Figure 1.1 the rubber rod rubbed with fur is the negative one."
      ],
      [
       "Negative charge is created on the rubber by friction, and the fur stays neutral.",
       "Charge is conserved: it is not created, and what the rubber gains the fur must lose."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these <b>cannot</b> be the net charge of a free object?",
     "o": [
      [
       "\\(+3.2\\times10^{-19}\\ \\mathrm C\\)",
       "This is \\(+2e\\), a whole number of fundamental charges, so it is possible."
      ],
      [
       "\\(-8.0\\times10^{-19}\\ \\mathrm C\\)",
       "This is \\(-5e\\): an object with five extra electrons, so it is possible."
      ],
      [
       "\\(+2.4\\times10^{-19}\\ \\mathrm C\\)",
       "Correct. Dividing by \\(1.6\\times10^{-19}\\) gives 1.5, not an integer, and \\(q=\\pm Ne\\) needs an integer N."
      ],
      [
       "\\(-1.6\\times10^{-19}\\ \\mathrm C\\)",
       "This is \\(-e\\), the charge of one electron, the smallest charge of all."
      ]
     ],
     "a": 2
    },
    {
     "q": "Point charges of 3 µC and 8 µC are 30 cm apart. The electric force between them is about:",
     "o": [
      [
       "0.72 N",
       "The distance was not squared: this is the product divided by 0.30 instead of 0.09."
      ],
      [
       "2.4 N",
       "Correct. The distance is 0.30 m and it is squared: \\(8.99\\times10^9(3\\times10^{-6})(8\\times10^{-6})/(0.30)^2=2.4\\ \\mathrm N\\)."
      ],
      [
       "\\(2.4\\times10^{-4}\\ \\mathrm N\\)",
       "The distance was left as 30 cm. The constant needs metres, so r = 0.30 m."
      ],
      [
       "0.019 N",
       "Here the product was multiplied by \\(r^2\\). The distance belongs in the denominator."
      ]
     ],
     "a": 1
    },
    {
     "q": "Both charges are doubled and the distance between them is halved. The force becomes:",
     "o": [
      [
       "4 times as large",
       "This counts only one of the two changes. Doubling both charges gives × 4 and halving r gives another × 4."
      ],
      [
       "the same as before",
       "The two changes do not cancel: both of them make the force larger."
      ],
      [
       "8 times as large",
       "The square of the distance was forgotten: 4 from the charges times 2 instead of times 4."
      ],
      [
       "16 times as large",
       "Correct. The product gives \\(2\\times2=4\\) and the distance gives \\(1/(1/2)^2=4\\), so \\(4\\times4=16\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "A 1 µC charge and a 10 µC charge act on each other. The force on the 1 µC charge is ten times the force on the 10 µC charge.",
     "o": [
      [
       "True",
       "The two charges appear together as a product, so there is one size for both forces: \\(\\vec F_{21}=-\\vec F_{12}\\)."
      ],
      [
       "False",
       "Correct. The forces are equal in magnitude and opposite in direction, whatever the sizes of the charges."
      ]
     ],
     "a": 1
    },
    {
     "q": "In Example 1.3 (15 µC at x = 2.00 m, 6 µC at the origin), the negative charge is replaced by one twice as large. The position of zero net force:",
     "o": [
      [
       "does not move",
       "Correct. \\(|q_3|\\) appears on both sides of \\(F_{23}=F_{13}\\) and cancels, so x stays 0.775 m."
      ],
      [
       "moves closer to the 15 µC charge",
       "Both pulls are doubled together, so neither side wins and nothing shifts."
      ],
      [
       "moves closer to the 6 µC charge",
       "The point is already nearer the 6 µC, but its place depends only on the two fixed charges."
      ],
      [
       "moves outside the two charges",
       "Outside, both attractions point the same way, so they add and can never give zero."
      ]
     ],
     "a": 0
    },
    {
     "q": "In \\(\\vec F_{12}=k_e\\frac{q_1q_2}{r^2}\\hat r_{12}\\), the product \\(q_1q_2\\) is negative. This means that:",
     "o": [
      [
       "the force is zero",
       "The force is zero only if one of the charges is zero or they are infinitely far apart."
      ],
      [
       "both charges are negative",
       "Two negative charges give a positive product, and they repel."
      ],
      [
       "the charges attract each other",
       "Correct. A negative product means opposite signs, so each charge is pulled toward the other."
      ],
      [
       "\\(\\vec F_{12}\\) points along \\(+\\hat r_{12}\\)",
       "A negative number times \\(\\hat r_{12}\\) points along \\(-\\hat r_{12}\\), from \\(q_2\\) back toward \\(q_1\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "As per Coulomb's law, force of attraction or repulsion between two point charges is directly proportional to:",
     "o": [
      [
       "sum of the magnitude of charges",
       "The law multiplies the two charges. Charges 1 and 3 have the same sum as 2 and 2, but the forces are in the ratio 3 : 4."
      ],
      [
       "square of the distance between them",
       "The square of the distance is in the denominator, so the force is inversely proportional to it."
      ],
      [
       "product of the magnitude of charges",
       "Correct. In \\(F_e=k_e|q_1||q_2|/r^2\\) the product of the two magnitudes is in the numerator."
      ],
      [
       "cube of the distance",
       "No cube appears in Coulomb's law. The distance has the power 2, and it is in the denominator."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank)"
    },
    {
     "q": "Three point charges are at the corners of an equilateral triangle of side 0.50 m: 2.00 µC at the origin, 7.00 µC at the top corner and −4.00 µC on the +x axis. The magnitude of the resultant electric force on the −4.00 µC charge is:",
     "o": [
      [
       "\\(0.872\\ \\mathrm N\\)",
       "This is the resultant on the 7.00 µC charge (Sheet 1, Q4 in the 2022-23 book). Here it is only the y component, \\(F_y=1.01\\sin60^\\circ\\)."
      ],
      [
       "\\(1.29\\ \\mathrm N\\)",
       "This adds the two sizes, 0.288 + 1.01. The forces are 60° apart, so they must be added as vectors."
      ],
      [
       "\\(0.719\\ \\mathrm N\\)",
       "This subtracts the two sizes, 1.01 − 0.288. Both charges attract the −4.00 µC charge, so nothing cancels in x."
      ],
      [
       "\\(1.18\\ \\mathrm N\\)",
       "Correct. \\(F_x=-0.288-1.01\\cos60^\\circ=-0.791\\) and \\(F_y=1.01\\sin60^\\circ=0.872\\), so \\(F=1.18\\ \\mathrm N\\), up and to the left."
      ]
     ],
     "a": 3,
     "src": "Book sheet 1"
    },
    {
     "q": "Electrical force exerted by two-point charges on each other is inversely proportional to:",
     "o": [
      [
       "sum of their charges",
       "The sum of the charges does not appear in Coulomb's law at all. The law uses the product of the two magnitudes."
      ],
      [
       "product of their charge",
       "The product of the charges is in the numerator, so the force is directly proportional to it, not inversely."
      ],
      [
       "distance between them",
       "The power is missing: doubling \\(r\\) divides the force by 4, not by 2, so it is not inverse to \\(r\\) itself."
      ],
      [
       "square of distance between them",
       "Correct. Coulomb's law: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\). The distance is in the denominator and it is squared (L1, Coulomb's law)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "As per Coulomb's law, the force of attraction or repulsion between two point charges is directly proportional to the sum of the magnitude of charges.",
     "o": [
      [
       "True",
       "Test it: with charges 1 and 3 the sum is 4 and the product 3, with 2 and 2 the sum is still 4 but the product 4. The force follows the product."
      ],
      [
       "False",
       "Correct. The force is proportional to the <b>product</b> of the charges, \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\), not to their sum (L1, Coulomb's law)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Electrical force exerted by two point charges on each other is directly proportional to:",
     "o": [
      [
       "sum of their charges",
       "Coulomb's law multiplies the two charges. Their sum does not appear in the law."
      ],
      [
       "product of their charge",
       "Correct. \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\): the product of the charges is in the numerator (L1, Coulomb's law)."
      ],
      [
       "distance between them",
       "A larger distance makes the force weaker, so the relation with distance cannot be direct."
      ],
      [
       "square of distance between them",
       "The force is <b>inversely</b> proportional to \\(r^2\\), because it is in the denominator."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Electrical force exerted by two point charges on each other is inversely proportional to:",
     "o": [
      [
       "the sum of their charges",
       "The sum of the charges does not appear in Coulomb's law at all. The law uses the product of the two magnitudes."
      ],
      [
       "square of the distance between them",
       "Correct. Coulomb's law: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\). The distance is in the denominator and it is squared (L1, Coulomb's law)."
      ],
      [
       "distance between them",
       "The power is missing: doubling \\(r\\) divides the force by 4, not by 2, so it is not inverse to \\(r\\) itself."
      ],
      [
       "the product of their charge",
       "The product of the charges is in the numerator, so the force is directly proportional to it, not inversely."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "Two Particles A and B have identical charge Q. For a net force of zero to be exerted on a third charged particle it must be placed midway between A and B.",
     "o": [
      [
       "True",
       "Correct. Equal charges give equal forces only at equal distances, and the two forces are opposite only on the line between them, so the point is the midpoint (L1, resultant force; question bank)."
      ],
      [
       "False",
       "At any other point on the line the nearer charge wins, and off the line the two forces do not lie along one line, so they cannot cancel."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Two Particles A and B have identical charge Q. For a net force of zero to be exerted on a third charged particle it must be placed:",
     "o": [
      [
       "midway between A and B",
       "Correct. The two forces are equal only at equal distances and opposite only between the charges, so the point is midway between A and B (L1, resultant force; question bank)."
      ],
      [
       "on the perpendicular bisector of the line joining A and B but away from the line",
       "There the distances are equal, but the two forces are tilted and their parts away from the line add up instead of cancelling."
      ],
      [
       "on the line joining A and B, not between the particles",
       "Outside the segment both forces point the same way (both push or both pull), so they can only add."
      ],
      [
       "on the line joining A and B, closer to one of them than the other",
       "The closer charge gives the larger force. This would be right only if the two charges were different."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "Coulomb's Law state that the electric force is proportional to the product of the charges, q1 and q2, on the two particles and inversely proportional to the square of the separation r between the charges.",
     "o": [
      [
       "True",
       "Correct. This is the law as the lecture writes it: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\), along the line joining the charges (L1, Coulomb's law)."
      ],
      [
       "False",
       "Both parts are right: product of the charges on top, square of the distance below. The false versions say \"sum\" or drop the square."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 2,
   "title": "Electric Field and Field Lines",
   "notes": [
    {
     "h": "2.1 What an electric field is",
     "pts": [
      "The <b>electric field is said to exist in the region of space around a charged object</b>, the <b>source charge</b>. When another charged object, the <b>test charge</b>, enters this electric field, an <b>electric force acts on it</b>.",
      "<b>Definition:</b> the electric field vector \\(\\vec E\\) at a point in space is the <b>electric force \\(\\vec F_e\\) acting on a positive test charge \\(q_0\\) placed at that point, divided by the test charge</b>: \\[\\vec E=\\frac{\\vec F_e}{q_0}\\quad\\text{(Eq. 2.1)}\\] In words: the electric force on the test charge <b>per unit charge</b>.",
      "<b>Figure 2.1</b> shows a small positive test charge \\(q_0\\) beside an object carrying a much larger positive charge \\(Q\\). The arrow \\(\\vec E\\) at \\(q_0\\) points <b>away from \\(Q\\)</b>, because \\(Q\\) repels the positive test charge.",
      "\\(\\vec E\\) is the field produced by some charge or charge distribution <b>separate from the test charge</b>. It is <b>not</b> the field produced by the test charge itself.",
      "The existence of an electric field is a <b>property of its source</b>. The presence of the test charge is <b>not necessary</b> for the field to exist. The test charge only serves as a <b>detector</b> of the electric field.",
      "<b>Exam trap:</b> the definition gives the test charge <b>no fixed size</b>. It is not zero, not 1 C, not \\(1.6\\times10^{-19}\\ \\mathrm C\\), and it does not have to be an electron. It is just small and positive, so small that it does not move the source charges ‡.",
      "The field is <b>most directly related to the force acting on a test charge</b> (question bank Q13), not to its charge, its potential energy or its kinetic energy. If you double \\(q_0\\), the force doubles too, and \\(\\vec E\\) stays the same."
     ],
     "fig": [
      "ph-field-detector"
     ],
     "figAt": {
      "ph-field-detector": 5
     },
     "figH": {
      "ph-field-detector": "Change the test charge: does the field change?"
     }
    },
    {
     "h": "Force on a charge, direction and units",
     "pts": [
      "From the definition, the electric force on a point charge \\(q\\) placed in a field \\(\\vec E\\) is \\[\\vec F=q\\vec E\\quad\\text{(Eq. 2.2)}\\]",
      "<b>Direction of \\(\\vec E\\)</b> at a point: the direction of the force that a <b>positive</b> test charge experiences when it is placed there.",
      "<b>If \\(q\\) is positive, the force is in the same direction as the field. If \\(q\\) is negative, the force and the field are in opposite directions.</b>",
      "<b>Unit of \\(E\\): N/C</b> (newton per coulomb), force divided by charge. The bank also accepts \\(\\mathrm{J/(C\\cdot m)}\\): one joule is one \\(\\mathrm{N\\cdot m}\\), so \\[\\frac{\\mathrm J}{\\mathrm{C\\cdot m}}=\\frac{\\mathrm{N\\cdot m}}{\\mathrm{C\\cdot m}}=\\frac{\\mathrm N}{\\mathrm C}\\] The unit V/m is the same thing (an exam paper used it) ‡.",
      "<b>Example 2.1.</b> Find the force acting on a charge \\(q=4\\ \\mu\\mathrm C\\) placed in an electric field of intensity \\(5\\times10^4\\ \\mathrm{N/C}\\).<br><b>Solution:</b> \\[F=qE=(4\\times10^{-6})(5\\times10^4)\\] \\[F=0.2\\ \\mathrm N\\]",
      "<b>Bank Q20.</b> The force of a 400 N/C field on a 0.02 C point charge: \\[F=0.02\\times400=8\\ \\mathrm N\\] The charge is already in coulombs, so no power of ten is needed.",
      "<b>Turning it round:</b> if the force and the charge are given, \\(E=F/q\\). A force of 15 N on 5 C means \\[E=\\frac{15}{5}=3\\ \\mathrm{N/C}\\]"
     ],
     "formula": [
      "E = F / q0      unit: N/C",
      "F = q E         unit: N",
      "q > 0 : F along E",
      "q < 0 : F opposite to E"
     ],
     "fig": [
      "ph-field-force"
     ],
     "figAt": {
      "ph-field-force": 4
     },
     "figH": {
      "ph-field-force": "F = qE: with the field or against it"
     }
    },
    {
     "h": "Field of a point charge",
     "pts": [
      "Coulomb's law gives the force between the source \\(q\\) and a test charge \\(q_0\\). Divide it by \\(q_0\\) and the test charge cancels: \\[E=\\frac{F_e}{q_0}=\\frac{1}{q_0}\\,k_e\\frac{|q||q_0|}{r^2}\\] \\[E=k_e\\frac{|q|}{r^2}\\quad\\text{(Eq. 2.3)}\\]",
      "Here \\(k_e=8.99\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}\\), \\(|q|\\) is the size of the source charge in <b>coulombs</b>, and \\(r\\) is the distance from the charge to the point in <b>metres</b>.",
      "<b>Direction:</b> use the sign of the source. The field points <b>outward (away) from a positive charge</b> and <b>inward (toward) a negative charge</b>. So the sign of the charge tells you the direction of the field.",
      "<b>Inverse square:</b> double the distance and \\(E\\) becomes \\(1/4\\); triple it and \\(E\\) becomes \\(1/9\\). Double the charge and \\(E\\) doubles.",
      "<b>Bank Q17.</b> Field 10 cm from an isolated charge of \\(2\\times10^{-9}\\ \\mathrm C\\). Change 10 cm to 0.1 m: \\[E=\\frac{(8.99\\times10^9)(2\\times10^{-9})}{(0.1)^2}\\] \\[E=1798\\approx1800\\ \\mathrm{N/C}\\] The common mistakes are forgetting to square \\(r\\) (180) or leaving \\(r\\) in centimetres."
     ],
     "formula": [
      "E = ke |q| / r^2",
      "ke = 8.99 x 10^9  N m^2/C^2",
      "from + : outward     to - : inward"
     ],
     "fig": [
      "ph-field-distance"
     ],
     "figAt": {
      "ph-field-distance": 4
     },
     "figH": {
      "ph-field-distance": "Move away from the charge and watch E fall"
     }
    },
    {
     "h": "Superposition: the field of several charges",
     "pts": [
      "The resultant field at a point is the <b>superposition</b> (vector sum) of the fields of the separate charges: \\[\\vec E=\\vec E_1+\\vec E_2+\\vec E_3+\\dots\\]",
      "<b>Method for every sheet problem:</b><br>(1) Mark the point and find the distance \\(r\\) from each charge to it.<br>(2) Find each size with \\(E=k_e|q|/r^2\\), <b>without the sign</b>.<br>(3) Draw each arrow at the point: away from +, toward −.<br>(4) Split each arrow into x and y components with \\(\\cos\\) and \\(\\sin\\).<br>(5) Add the x parts and the y parts, with their signs.<br>(6) \\(E=\\sqrt{E_x^2+E_y^2}\\) and \\(\\tan\\theta=E_y/E_x\\).",
      "<b>Use the sign of the charge once only</b>, to draw the arrow. If you also put the minus sign inside the formula you will reverse the direction twice.",
      "<b>All charges on one line</b> need no angles: choose right as positive, give each field a + or − sign, and add.",
      "<b>Bank Q19.</b> Charges \\(+8\\times10^{-9}\\ \\mathrm C\\) and \\(-2\\times10^{-9}\\ \\mathrm C\\) are 4 m apart. Midway, \\(r=2\\ \\mathrm m\\) for both: \\[E_1=\\frac{8.99\\times10^9\\times8\\times10^{-9}}{2^2}=17.98\\] \\[E_2=\\frac{8.99\\times10^9\\times2\\times10^{-9}}{2^2}=4.495\\] Both arrows point from the + charge toward the − charge, so they <b>add</b>: \\[E=22.475\\approx22.5\\ \\mathrm{N/C}\\]"
     ]
    },
    {
     "h": "Example 2.2: field of two charges at P(0, 0.4)",
     "pts": [
      "<b>Given.</b> \\(q_1=7\\ \\mu\\mathrm C\\) at the origin, \\(q_2=-5\\ \\mu\\mathrm C\\) on the x axis 0.30 m from the origin. Find \\(\\vec E\\) at \\(P(0,\\,0.4)\\ \\mathrm m\\). (The 2022-23 book prints \\(q_2=5\\ \\mu\\mathrm C\\) in the question; the slides and the 2023-24 book print \\(-5\\ \\mu\\mathrm C\\), as the figure and the solution do.)",
      "<b>Distances.</b> \\(r_1=0.4\\ \\mathrm m\\). \\(r_2\\) is the hypotenuse: \\[r_2=\\sqrt{0.3^2+0.4^2}=0.5\\ \\mathrm m\\] so \\(\\cos\\theta=\\frac35\\) and \\(\\sin\\theta=\\frac45\\).",
      "<b>Sizes.</b> \\[E_1=\\frac{8.99\\times10^9\\times7\\times10^{-6}}{(0.4)^2}\\] \\[E_1=3.9\\times10^5\\ \\mathrm{N/C}\\] \\[E_2=\\frac{8.99\\times10^9\\times5\\times10^{-6}}{(0.5)^2}\\] \\[E_2=1.8\\times10^5\\ \\mathrm{N/C}\\]",
      "<b>Components.</b> \\(\\vec E_1\\) has only a y component, upward (away from +7 µC). \\(\\vec E_2\\) points toward the −5 µC charge: x component \\(+\\frac35E_2\\), y component \\(-\\frac45E_2\\). \\[\\vec E_1=3.9\\times10^5\\,\\hat j\\] \\[\\vec E_2=1.1\\times10^5\\,\\hat i-1.4\\times10^5\\,\\hat j\\]",
      "<b>Resultant.</b> \\[\\vec E=(1.1\\,\\hat i+2.5\\,\\hat j)\\times10^5\\ \\mathrm{N/C}\\] \\[E=\\sqrt{1.1^2+2.5^2}\\times10^5\\] \\[E=2.7\\times10^5\\ \\mathrm{N/C}\\] \\[\\tan\\varphi=\\frac{2.5}{1.1}\\ \\Rightarrow\\ \\varphi=66^\\circ\\] above the positive x axis. (Without rounding on the way the angle is 66.6° ‡.)"
     ],
     "fig": [
      "ph-field-two"
     ],
     "figAt": {
      "ph-field-two": 4
     },
     "figH": {
      "ph-field-two": "Example 2.2: two arrows, one answer"
     }
    },
    {
     "h": "Where is the field zero?",
     "pts": [
      "The field of two charges is zero only where the two fields are <b>equal in size and opposite in direction</b>.",
      "<b>Same signs:</b> the point is <b>between</b> the charges, closer to the smaller one. <b>Opposite signs:</b> between them the fields add, so the point is <b>outside</b>, on the line joining them, on the side of the <b>smaller</b> charge ‡.",
      "<b>Bank Q18.</b> The field is zero at a point P <b>between</b> \\(q_1\\) and \\(q_2\\). Conclusion: they <b>must have the same sign but may have different magnitudes</b>. P is midway only if the charges are equal.",
      "<b>Sheet 2, Q2.</b> −2.50 µC and +6.00 µC are 1.00 m apart, the negative one on the left. Find the point (other than infinity) where \\(E=0\\).<br>The signs are opposite, so take P at a distance \\(d\\) to the <b>left of the −2.50 µC</b>; it is \\(d+1.00\\) from the 6.00 µC. Equal sizes: \\[\\frac{k_e(2.50)}{d^2}=\\frac{k_e(6.00)}{(d+1.00)^2}\\] \\[(d+1.00)^2=2.40\\,d^2\\] \\[d+1.00=\\pm1.55\\,d\\]",
      "The + sign gives \\(d=1.82\\ \\mathrm m\\). The − sign gives \\(d=-0.392\\ \\mathrm m\\), a point between the charges, where both fields have the same direction, so it is rejected. \\[\\boxed{d=1.82\\ \\mathrm m}\\] to the left of the −2.50 µC charge."
     ],
     "fig": [
      "ph-field-zero"
     ],
     "figAt": {
      "ph-field-zero": 4
     },
     "figH": {
      "ph-field-zero": "Slide P until the field is zero"
     }
    },
    {
     "h": "Example 2.3: electric field of a dipole",
     "pts": [
      "<b>Definition:</b> an <b>electric dipole</b> is a positive charge \\(q\\) and a negative charge \\(-q\\) separated by a distance \\(2a\\).",
      "<b>Figure:</b> \\(+q\\) is at \\(x=-a\\), \\(-q\\) at \\(x=+a\\), and P is on the y axis at height \\(y\\). \\(\\vec E_1\\) points up and to the right (away from +q), \\(\\vec E_2\\) points down and to the right (toward −q). Both make the angle \\(\\theta\\) with the x direction.",
      "<b>Step 1, equal sizes.</b> P is equidistant from the charges, \\(r^2=y^2+a^2\\): \\[E_1=E_2=k_e\\frac{q}{r^2}=k_e\\frac{q}{y^2+a^2}\\]",
      "<b>Step 2, components.</b> The y parts cancel and the x parts add: \\[E_y=E_1\\sin\\theta-E_2\\sin\\theta=0\\] \\[E_x=2k_e\\frac{q}{y^2+a^2}\\cos\\theta\\]",
      "<b>Step 3, the angle.</b> From the triangle: \\[\\cos\\theta=\\frac ar=\\frac{a}{(y^2+a^2)^{1/2}}\\]",
      "<b>Step 4, the exact field.</b> \\[E=k_e\\frac{2qa}{(y^2+a^2)^{3/2}}\\]",
      "<b>Step 5, far away.</b> Because \\(y\\gg a\\) we can neglect \\(a^2\\) compared to \\(y^2\\), and \\((y^2)^{3/2}=y^3\\): \\[\\boxed{E=k_e\\frac{2qa}{y^3}}\\] Direction: along +x, parallel to the line from +q to −q.",
      "Far from a dipole the field falls as \\(1/y^3\\), <b>faster</b> than the \\(1/r^2\\) of a single charge, because the two opposite charges nearly cancel ‡. If the positions are swapped (+q on the right), only the direction is reversed ‡.",
      "<b>Same idea, other axis (slide example, and True/False in January 2025/26).</b> +q at (0, 1), −q at (0, −1), point (1, 0): the x parts cancel and the y parts add, so the field is along the <b>negative y axis</b>, again from the + side toward the − side. The slide's choices are \\(\\hat i+\\hat j\\), \\(\\hat i-\\hat j\\), \\(-\\hat j\\) and \\(-\\hat i\\): the answer is \\(-\\hat j\\)."
     ],
     "fig": [
      "ph-dipole-proof"
     ],
     "figAt": {
      "ph-dipole-proof": 6
     },
     "figH": {
      "ph-dipole-proof": "The dipole proof in five steps"
     }
    },
    {
     "h": "2.2 Electric field lines: the rules",
     "pts": [
      "A convenient way of visualizing electric field patterns is to draw curved lines parallel to the electric field vector at any point. They are called <b>electric field lines</b> and were <b>first introduced by Faraday</b>.",
      "<b>Rule 1 (direction).</b> The electric field vector \\(\\vec E\\) is <b>tangent</b> to the electric field line at each point. The line has a direction, shown by an arrowhead, the same as that of the electric field vector.",
      "<b>Rule 2 (strength).</b> The <b>number of lines per unit area</b> through a surface perpendicular to the lines is <b>proportional to the magnitude</b> of the field in that region. So the lines are <b>close together where the field is strong</b> and <b>far apart where it is weak</b>.",
      "<b>Figure 2.3, one point charge.</b> (a) For a <b>positive</b> point charge the lines are directed <b>radially outward</b>. (b) For a <b>negative</b> point charge they are directed <b>radially inward</b>. The figure shows only the lines that lie in the plane of the page.",
      "<b>Two rules needed to read the figures of the sheet and the bank (slides):</b><br>(1) The lines must <b>begin on positive charges and end on negative charges</b> (or at infinity).<br>(2) The <b>number of lines</b> leaving a positive charge, or approaching a negative charge, is <b>proportional to the magnitude of the charge</b>.",
      "Electric field lines <b>cannot cross</b> (slides and 2023-24 book): only one line can pass through a single point. At a crossing point the field would have two directions.",
      "<b>Slide figure, two charges.</b> <b>Like charges (+ +):</b> the lines of the two charges bend away from each other and none joins them. <b>Opposite charges (+ −):</b> the lines leave the + charge and end on the − charge; this pair is called an <b>electric dipole</b>. In both, \\(\\vec E\\) at any point is the tangent to the line there. As we move away from a charge, the <b>density of the lines decreases</b>, so the field gets weaker."
     ],
     "fig": [
      "ph-field-lines"
     ],
     "figAt": {
      "ph-field-lines": 5
     },
     "figH": {
      "ph-field-lines": "Walk along a field line: E is the tangent"
     }
    },
    {
     "h": "Reading field-line figures (bank Q21, Sheet 2 Q7)",
     "pts": [
      "<b>Bank Q21.</b> Two small spheres Y (left) and Z (right). The arrows leave Y, go across to Z, and the outer lines of Z point into it. So <b>Y is positive and Z is negative</b>. The field is <b>not</b> strongest midway: the lines are closest beside the spheres.",
      "<b>Sheet 2, Q7 and bank Q28.</b> The upper charge \\(q_2\\) has 18 lines leaving it. Only 6 of them bend round and end on the lower charge \\(q_1\\); the other 12 go away. <b>(a)</b> The ratio is the ratio of the lines: \\[\\frac{q_1}{q_2}=\\frac{-6}{18}=-\\frac13\\] <b>(b)</b> \\(q_1\\) is <b>negative</b> (lines end on it) and \\(q_2\\) is <b>positive</b> (lines leave it).",
      "In the bank and in the exam the choices print only the size, so choose <b>1/3</b>. If the question is written, give \\(-\\frac13\\) and explain the signs."
     ],
     "table": [
      [
       "Figure",
       "What you see",
       "What it means"
      ],
      [
       "One + charge",
       "straight lines, arrows out",
       "field away from the charge"
      ],
      [
       "One − charge",
       "straight lines, arrows in",
       "field toward the charge"
      ],
      [
       "Y and Z (bank Q21)",
       "arrows leave Y, enter Z",
       "Y is +, Z is −"
      ],
      [
       "Two unequal charges (Sheet 2 Q7)",
       "18 lines leave q2, 6 enter q1",
       "q1/q2 = −1/3"
      ],
      [
       "Three equal + charges (Sheet 2 Q6)",
       "lines leave each charge and bend apart",
       "field zero at the centre"
      ]
     ],
     "fig": [
      "ph-read-lines"
     ],
     "figAt": {
      "ph-read-lines": 2
     },
     "figH": {
      "ph-read-lines": "Three figures of the sheet and the bank"
     }
    },
    {
     "h": "2.3 Motion of a charged particle in a uniform field",
     "pts": [
      "A particle of charge \\(q\\) and mass \\(m\\) in a field \\(\\vec E\\) feels the force \\(q\\vec E\\). If this is the <b>only force</b> on it, it is the net force, and Newton's second law gives \\[\\vec F=m\\vec a\\quad\\text{(Eq. 2.4)}\\] \\[m\\vec a=q\\vec E\\] \\[\\vec a=\\frac{q\\vec E}{m}\\quad\\text{(Eq. 2.5)}\\] (The book says \"equating equations 2.3 and 2.4\"; it means 2.2 and 2.4 ‡.)",
      "A <b>uniform</b> field is constant in magnitude and direction. Then the <b>acceleration is constant</b>, so the equations of motion with constant acceleration can be used ‡.",
      "<b>Positive charge:</b> the acceleration is in the direction of the field. <b>Negative charge:</b> the acceleration is in the direction <b>opposite</b> to the field.",
      "<b>Example 2.4.</b> An electron enters a uniform field with \\(v_i=3\\times10^6\\ \\mathrm{m/s}\\) and \\(E=200\\ \\mathrm{N/C}\\). The horizontal length of the plate is \\(L=0.1\\ \\mathrm m\\). Find its acceleration while it is in the field.<br><b>Solution:</b> \\[a=\\frac{qE}{m}=\\frac{(-1.6\\times10^{-19})(200)}{9.11\\times10^{-31}}\\] \\[a=-3.51\\times10^{13}\\ \\mathrm{m/s^2}\\] The minus sign means opposite to \\(\\vec E\\). The speed and \\(L\\) are not needed for this part.",
      "<b>Choose the right mass:</b> electron \\(9.11\\times10^{-31}\\ \\mathrm{kg}\\), proton \\(1.67\\times10^{-27}\\ \\mathrm{kg}\\). In the same field both feel the same size of force, but the electron's acceleration is about 1830 times larger ‡."
     ],
     "formula": [
      "a = q E / m",
      "+q : a along E",
      "-q : a opposite to E"
     ],
     "fig": [
      "ph-field-plates"
     ],
     "figAt": {
      "ph-field-plates": 4
     },
     "figH": {
      "ph-field-plates": "Example 2.4: an electron between two plates"
     }
    },
    {
     "h": "Sheet 2 solved: Q1 and Q3",
     "pts": [
      "<b>Q1. Given:</b> 5.00 nC at the origin, 6.00 nC on the x axis at 0.300 m, −3.00 nC on the y axis 0.100 m below the origin. (a) Find the vector field that the 6.00 nC and −3.00 nC charges create at the origin.<br><b>Law:</b> \\(E=k_e|q|/r^2\\). The field of −3.00 nC points toward it (down); the field of 6.00 nC points away from it (left).",
      "\\[E_1=\\frac{(8.99\\times10^9)(3.00\\times10^{-9})}{(0.100)^2}\\] \\[\\vec E_1=-2.70\\times10^3\\,\\hat j\\ \\mathrm{N/C}\\] \\[E_2=\\frac{(8.99\\times10^9)(6.00\\times10^{-9})}{(0.300)^2}\\] \\[\\vec E_2=-5.99\\times10^2\\,\\hat i\\ \\mathrm{N/C}\\] <b>Result:</b> \\[\\vec E=(-599\\,\\hat i-2700\\,\\hat j)\\ \\mathrm{N/C}\\]",
      "<b>(b) in the printed solution:</b> the force on the 5.00 nC charge at the origin. \\[\\vec F=q\\vec E\\] \\[\\vec F=(5.00\\times10^{-9})(-599\\,\\hat i-2700\\,\\hat j)\\] \\[\\vec F=(-3.00\\,\\hat i-13.5\\,\\hat j)\\ \\mu\\mathrm N\\]",
      "<b>Q3. Given:</b> two 2.00 µC charges at \\(x=1.0\\ \\mathrm m\\) and \\(x=-1.0\\ \\mathrm m\\). Find \\(\\vec E\\) on the y axis at \\(y=0.5\\ \\mathrm m\\). \\[r^2=1.0^2+0.5^2=1.25\\ \\mathrm{m^2}\\] \\[r=1.12\\ \\mathrm m\\] Each field has the same size: \\[E=\\frac{(8.99\\times10^9)(2.00\\times10^{-6})}{1.25}\\] \\[E=1.44\\times10^4\\ \\mathrm{N/C}\\]",
      "Both arrows point up and outward, so the x parts cancel (\\(E_x=0\\)) and the y parts add. \\(\\tan\\theta=0.5/1.0\\), \\(\\theta=26.6^\\circ\\): \\[E_y=2(1.44\\times10^4)\\sin26.6^\\circ\\] \\[\\vec E=1.29\\times10^4\\,\\hat j\\ \\mathrm{N/C}\\] (upward)."
     ]
    },
    {
     "h": "Sheet 2 solved: Q4 and Q5",
     "pts": [
      "<b>Q4. Given:</b> an equilateral triangle of side 0.500 m: 2.00 µC at the origin, 7.00 µC at the top, −4.00 µC on the x axis. Find the field at the 2.00 µC charge due to the other two. \\[E_1=\\frac{(8.99\\times10^9)(7.00\\times10^{-6})}{(0.500)^2}\\] \\[E_1=2.52\\times10^5\\ \\mathrm{N/C}\\] \\[E_2=\\frac{(8.99\\times10^9)(4.00\\times10^{-6})}{(0.500)^2}\\] \\[E_2=1.44\\times10^5\\ \\mathrm{N/C}\\]",
      "\\(\\vec E_1\\) points away from the 7.00 µC: <b>left and down</b>, at 60° to the x axis. \\(\\vec E_2\\) points toward the −4.00 µC: <b>right</b>. \\[E_x=E_2-E_1\\cos60^\\circ\\] \\[E_x=18.0\\times10^3\\ \\mathrm{N/C}\\] \\[E_y=-E_1\\sin60^\\circ\\] \\[E_y=-218\\times10^3\\ \\mathrm{N/C}\\] \\[\\vec E=(18.0\\,\\hat i-218\\,\\hat j)\\ \\mathrm{kN/C}\\]",
      "<b>Q5 (no solution is printed in the sheet; solved here).</b> A square of side \\(a\\): \\(2q\\) top left, \\(q\\) top right, \\(3q\\) bottom left, \\(4q\\) bottom right. Find \\(\\vec E\\) at the location of \\(q\\). All charges are positive, so every arrow points away from its charge:<br>(1) \\(2q\\), distance \\(a\\): \\(2\\,k_eq/a^2\\) to the right.<br>(2) \\(4q\\), distance \\(a\\): \\(4\\,k_eq/a^2\\) upward.<br>(3) \\(3q\\), distance the diagonal \\(a\\sqrt2\\), so \\(r^2=2a^2\\): \\(1.5\\,k_eq/a^2\\) at 45°, right and up.",
      "<b>Components</b>, in units of \\(k_eq/a^2\\): \\[E_x=2+1.5\\cos45^\\circ=3.06\\] \\[E_y=4+1.5\\sin45^\\circ=5.06\\] <b>Result:</b> \\[E=\\sqrt{3.06^2+5.06^2}\\,\\frac{k_eq}{a^2}\\] \\[\\boxed{E=5.91\\,\\frac{k_eq}{a^2}}\\] \\[\\tan\\theta=\\frac{5.06}{3.06}\\ \\Rightarrow\\ \\theta=58.8^\\circ\\] above the +x direction (up and to the right)."
     ],
     "fig": [
      "ph-field-square"
     ],
     "figAt": {
      "ph-field-square": 3
     },
     "figH": {
      "ph-field-square": "Sheet 2, question 5: three arrows at the corner"
     }
    },
    {
     "h": "Sheet 2 solved: Q6 and Q8",
     "pts": [
      "<b>Q6 (a).</b> Three equal positive charges \\(q\\) at the corners of an equilateral triangle of side \\(a\\). <b>Sketch:</b> the lines leave each charge and bend away from the lines of the other two; none of them joins two charges. The field is <b>zero at the centre</b> of the triangle, where by symmetry the three fields cancel. (The book's version asks for this point and prints \"other than 4\"; it means other than infinity ‡.)",
      "<b>Q6 (b).</b> Field at the top corner P due to the two base charges. Each is at distance \\(a\\): \\(E_1=E_2=k_eq/a^2\\), one right and up at 60°, the other left and up at 60°. The x parts cancel: \\[\\vec E=2\\,\\frac{k_eq}{a^2}\\sin60^\\circ\\,\\hat j\\] \\[\\boxed{\\vec E=1.73\\,\\frac{k_eq}{a^2}\\,\\hat j}\\] straight up.",
      "<b>Q8. Given:</b> a proton is projected in the +x direction into a uniform field \\(\\vec E=-6\\times10^5\\,\\hat i\\ \\mathrm{N/C}\\) at \\(t=0\\). The book adds: it travels 7 cm before coming to rest. Find (a) its acceleration, (b) its initial speed, (c) the time to stop.<br><b>Sheet error ‡:</b> the sheet prints \\(10^{-5}\\), uses the electron's mass \\(9.11\\times10^{-31}\\) for the proton, and writes −5.67 instead of −5.75.",
      "<b>(a)</b> With the proton's mass: \\[a=\\frac{qE}{m}=\\frac{(1.6\\times10^{-19})(-6\\times10^5)}{1.67\\times10^{-27}}\\] \\[a=-5.75\\times10^{13}\\ \\mathrm{m/s^2}\\] It is opposite to the motion, so the proton slows down.",
      "<b>(b)</b> It stops, so \\(v=0\\) after \\(x=0.07\\ \\mathrm m\\): \\[0=v_i^2+2ax\\] \\[v_i=\\sqrt{2(5.75\\times10^{13})(0.07)}\\] \\[v_i=2.84\\times10^6\\ \\mathrm{m/s}\\] <b>(c)</b> \\[t=\\frac{v_i}{|a|}=\\frac{2.837\\times10^6}{5.749\\times10^{13}}\\] \\[t=4.93\\times10^{-8}\\ \\mathrm s\\] (Parts b and c have no printed solution; solved here.)"
     ],
     "fig": [
      "ph-proton-stop"
     ],
     "figAt": {
      "ph-proton-stop": 4
     },
     "figH": {
      "ph-proton-stop": "Sheet 2, question 8: the proton that stops"
     }
    },
    {
     "h": "Sheet 2 solved: Q9 (three charges on a line)",
     "pts": [
      "<b>Given:</b> on the x axis: −4.00 nC at \\(x=-0.500\\ \\mathrm m\\), 5.00 nC at the origin, 3.00 nC at \\(x=0.800\\ \\mathrm m\\). Find the field at (a) (2, 0) and (b) (0, 2).",
      "<b>(a) Point (2, 0).</b> Distances 2.50, 2.00 and 1.20 m. \\[E_1=\\frac{(8.99\\times10^9)(4.00\\times10^{-9})}{(2.50)^2}=5.75\\] to the left (toward the − charge), \\[E_2=\\frac{(8.99\\times10^9)(5.00\\times10^{-9})}{(2.00)^2}=11.2\\] to the right, \\[E_3=\\frac{(8.99\\times10^9)(3.00\\times10^{-9})}{(1.20)^2}=18.7\\] to the right. \\[E=-5.75+11.2+18.7\\] \\[E=24.2\\ \\mathrm{N/C}\\] in the +x direction.",
      "<b>(b) Point (0, 2), sizes.</b> \\[r_1^2=0.5^2+2^2=4.25\\] \\[r_2^2=4.00\\] \\[r_3^2=0.8^2+2^2=4.64\\] so \\(E_1=8.46\\), \\(E_2=11.2\\), \\(E_3=5.81\\ \\mathrm{N/C}\\).",
      "<b>(b) components.</b> \\(\\vec E_1\\) points toward the −4.00 nC (left and down), \\(\\vec E_2\\) up, \\(\\vec E_3\\) away from the 3.00 nC (left and up): \\[\\vec E_1=-8.46(0.243\\,\\hat i+0.970\\,\\hat j)\\] \\[\\vec E_2=11.24\\,\\hat j\\] \\[\\vec E_3=5.81(-0.371\\,\\hat i+0.928\\,\\hat j)\\] \\[E_x=-4.21\\ \\mathrm{N/C}\\] \\[E_y=8.43\\ \\mathrm{N/C}\\]",
      "<b>(b) result.</b> \\[E=\\sqrt{4.21^2+8.43^2}=9.42\\ \\mathrm{N/C}\\] \\[\\theta=\\tan^{-1}\\frac{8.43}{4.21}=63.4^\\circ\\] above the <b>negative</b> x axis (up and to the left)."
     ]
    }
   ],
   "cards": [
    [
     "Define the electric field \\(\\vec E\\) at a point",
     "The electric force acting on a positive test charge placed at that point, divided by the test charge: \\(\\vec E=\\vec F_e/q_0\\)."
    ],
    [
     "What is a source charge?",
     "The charged object that produces the electric field in the region of space around it."
    ],
    [
     "What is a test charge?",
     "A small positive charge \\(q_0\\) that serves as a detector of the field. It has no fixed value, and the field exists without it."
    ],
    [
     "Unit of the electric field",
     "N/C (newton per coulomb). The same as J/(C·m), and as V/m ‡."
    ],
    [
     "Force on a charge q in a field",
     "\\(\\vec F=q\\vec E\\) (Eq. 2.2)"
    ],
    [
     "Direction of the force on + and on −",
     "Positive charge: in the direction of the field. Negative charge: opposite to the field."
    ],
    [
     "Field of a point charge",
     "\\(E=k_e|q|/r^2\\) (Eq. 2.3), with \\(k_e=8.99\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}\\)."
    ],
    [
     "Direction of the field of a point charge",
     "Outward from a positive charge, inward to a negative charge."
    ],
    [
     "Superposition of fields",
     "The resultant field is the vector sum of the fields of all the charges: \\(\\vec E=\\vec E_1+\\vec E_2+\\dots\\)"
    ],
    [
     "Where can the field of two charges be zero?",
     "Same signs: between them, nearer the smaller charge. Opposite signs: outside, on the side of the smaller charge ‡."
    ],
    [
     "Define an electric dipole",
     "A positive charge \\(q\\) and a negative charge \\(-q\\) separated by a distance \\(2a\\)."
    ],
    [
     "Dipole field on the perpendicular axis, exact",
     "\\(E=k_e\\dfrac{2qa}{(y^2+a^2)^{3/2}}\\)"
    ],
    [
     "Dipole field far away (y ≫ a)",
     "\\(E=k_e\\dfrac{2qa}{y^3}\\)"
    ],
    [
     "Who first introduced electric field lines?",
     "Faraday."
    ],
    [
     "Field lines: direction rule",
     "The electric field vector is tangent to the field line at each point, in the direction of the arrowhead."
    ],
    [
     "Field lines: strength rule",
     "The number of lines per unit area through a surface perpendicular to the lines is proportional to the magnitude of the field. Close lines: strong field. Far apart: weak field."
    ],
    [
     "How do you find a charge ratio from field lines?",
     "Count the lines leaving or entering each charge: the number is proportional to the charge. Lines leave + and enter −."
    ],
    [
     "What is a uniform electric field?",
     "A field that is constant in magnitude and direction."
    ],
    [
     "Acceleration of a charged particle in a field",
     "\\(\\vec a=q\\vec E/m\\) (Eq. 2.5), when the electric force is the only force."
    ],
    [
     "Masses and charge used in this lecture",
     "Electron \\(9.11\\times10^{-31}\\ \\mathrm{kg}\\), proton \\(1.67\\times10^{-27}\\ \\mathrm{kg}\\), \\(e=1.6\\times10^{-19}\\ \\mathrm C\\)."
    ]
   ],
   "qa": [
    [
     "Three point charges are arranged as shown in Figure below. (a) Find the vector electric field that the 6.00-nC and -3.00-nC charges together create at the origin. (Figure: 5.00 nC at the origin, 6.00 nC on the x axis at 0.300 m, -3.00 nC on the y axis 0.100 m below the origin.)",
     "Given: r = 0.100 m for the −3.00 nC, r = 0.300 m for the 6.00 nC. Law: \\(E=k_e|q|/r^2\\). \\[E_1=\\frac{8.99\\times10^9\\times3.00\\times10^{-9}}{(0.100)^2}\\] \\[\\vec E_1=-2.70\\times10^3\\,\\hat j\\ \\mathrm{N/C}\\] It points down, toward the negative charge. \\[E_2=\\frac{8.99\\times10^9\\times6.00\\times10^{-9}}{(0.300)^2}\\] \\[\\vec E_2=-5.99\\times10^2\\,\\hat i\\ \\mathrm{N/C}\\] It points left, away from the positive charge. Result: \\[\\vec E=(-599\\,\\hat i-2700\\,\\hat j)\\ \\mathrm{N/C}\\] The force on the 5.00 nC charge is then \\((-3.00\\,\\hat i-13.5\\,\\hat j)\\ \\mu\\mathrm N\\).",
     "Sheet 2"
    ],
    [
     "In opposite figure determine the point (other than infinity) at which the electric field is zero. (Figure: -2.50 µC on the left and 6.00 µC on the right, 1.00 m apart.)",
     "The signs are opposite, so between the charges the two fields add. The point is outside, on the side of the smaller charge: a distance d to the left of the −2.50 µC. Equal magnitudes: \\[\\frac{k_e(2.50)}{d^2}=\\frac{k_e(6.00)}{(d+1.00)^2}\\] \\[(d+1.00)^2=2.40\\,d^2\\] \\[d+1.00=\\pm1.55\\,d\\] d = 1.82 m or d = −0.392 m. The negative value is a point between the charges, where both fields have the same direction, so it is rejected. The point is 1.82 m to the left of the −2.50 µC charge.",
     "Sheet 2"
    ],
    [
     "Three charges are at the corners of an equilateral triangle as shown in Figure below. (a) Calculate the electric field at the position of the 2 µC charge due to the 7 µC and −4 µC charges. (Figure: side 0.50 m, 2 µC at the origin, 7 µC at the top, −4 µC on the x axis.)",
     "Law: \\(E=k_e|q|/r^2\\) with r = 0.500 m for both. \\[E_1=2.52\\times10^5\\ \\mathrm{N/C}\\] away from the 7 µC (left and down at 60°). \\[E_2=1.44\\times10^5\\ \\mathrm{N/C}\\] toward the −4 µC (right). Components: \\[E_x=E_2-E_1\\cos60^\\circ=18.0\\times10^3\\] \\[E_y=-E_1\\sin60^\\circ=-218\\times10^3\\] Result: \\[\\vec E=(18.0\\,\\hat i-218\\,\\hat j)\\ \\mathrm{kN/C}\\]",
     "Sheet 2"
    ],
    [
     "Four point charges are at the corners of a square of side a as shown in Figure below. (a) Determine the magnitude and direction of the electric field at the location of charge q. (Figure: 2q top left, q top right, 3q bottom left, 4q bottom right.)",
     "The sheet prints no solution; this one is worked out from the lecture. All charges are positive, so each field points away from its charge. From 2q (distance a): \\(2k_eq/a^2\\) to the right. From 4q (distance a): \\(4k_eq/a^2\\) up. From 3q (distance \\(a\\sqrt2\\)): \\(3k_eq/2a^2=1.5\\,k_eq/a^2\\) at 45°, right and up. In units of \\(k_eq/a^2\\): \\[E_x=2+1.5\\cos45^\\circ=3.06\\] \\[E_y=4+1.5\\sin45^\\circ=5.06\\] \\[E=\\sqrt{3.06^2+5.06^2}=5.91\\] Result: \\(E=5.91\\,k_eq/a^2\\) at \\(\\tan^{-1}(5.06/3.06)=58.8^\\circ\\) above the +x direction.",
     "Sheet 2"
    ],
    [
     "Three equal positive charges q are at the corners of an equilateral triangle of side a. (a) Sketch the field lines in the plane of the charges. (b) What are the magnitude and direction of the electric field at P (the top corner) due to the two charges at the base?",
     "(a) Lines leave every charge and bend away from the lines of the other two charges. No line joins two charges. The field is zero at the centre of the triangle, where by symmetry the three fields cancel. (b) Each base charge gives \\(k_eq/a^2\\), at 60° above the horizontal, one to the right and one to the left. The horizontal parts cancel: \\[E=2\\,\\frac{k_eq}{a^2}\\sin60^\\circ=1.73\\,\\frac{k_eq}{a^2}\\] directed straight up (+y).",
     "Sheet 2"
    ],
    [
     "A proton is projected in the positive x direction into a region of a uniform electric field \\(E=-6\\times10^5\\ \\mathrm{N/C}\\) at t = 0. The proton travels 7 cm before coming to rest. Determine (a) the acceleration of the proton, (b) its initial speed, and (c) the time at which the proton comes to rest. (The sheet misprints the field as \\(-6\\times10^{-5}\\) ‡.)",
     "(a) \\[a=\\frac{qE}{m}=\\frac{(1.6\\times10^{-19})(-6\\times10^5)}{1.67\\times10^{-27}}\\] \\[a=-5.75\\times10^{13}\\ \\mathrm{m/s^2}\\] (b) \\(0=v_i^2+2ax\\) with x = 0.07 m: \\[v_i=\\sqrt{2(5.75\\times10^{13})(0.07)}\\] \\[v_i=2.84\\times10^6\\ \\mathrm{m/s}\\] (c) \\[t=\\frac{v_i}{|a|}=4.93\\times10^{-8}\\ \\mathrm s\\] The sheet puts the electron's mass in the formula and prints −5.67; the proton's mass gives −5.75 ‡.",
     "Sheet 2"
    ],
    [
     "Three point charges are aligned along the x axis: −4.00 nC at x = −0.500 m, 5.00 nC at the origin and 3.00 nC at x = 0.800 m. Find the electric field at (a) the position (2, 0) and (b) the position (0, 2).",
     "(a) Distances 2.50, 2.00 and 1.20 m give 5.75 (left), 11.2 (right) and 18.7 N/C (right). \\[E=-5.75+11.2+18.7=24.2\\ \\mathrm{N/C}\\] in the +x direction. (b) Squared distances 4.25, 4.00 and 4.64 m² give 8.46, 11.2 and 5.81 N/C. The first points left and down, the second up, the third left and up. \\[E_x=-8.46(0.243)-5.81(0.371)\\] \\[E_x=-4.21\\ \\mathrm{N/C}\\] \\[E_y=-8.46(0.970)+11.24+5.81(0.928)\\] \\[E_y=8.43\\ \\mathrm{N/C}\\] \\[E=\\sqrt{4.21^2+8.43^2}=9.42\\ \\mathrm{N/C}\\] at 63.4° above the negative x axis.",
     "Sheet 2"
    ],
    [
     "Two 2.00 µC point charges are located on the x axis. One is at x = 1.0 m and the other is at x = −1.0 m. (a) Determine the electric field on the y axis at y = 0.5 m.",
     "Distance: \\(r=\\sqrt{1.0^2+0.5^2}=1.12\\ \\mathrm m\\). Each charge gives \\[E=\\frac{(8.99\\times10^9)(2.00\\times10^{-6})}{1.25}\\] \\[E=1.44\\times10^4\\ \\mathrm{N/C}\\] The x components cancel. The y components add, with \\(\\sin\\theta=0.5/1.12\\), \\(\\theta=26.6^\\circ\\): \\[E_y=2(1.44\\times10^4)\\sin26.6^\\circ\\] \\[\\vec E=1.29\\times10^4\\,\\hat j\\ \\mathrm{N/C}\\]",
     "Sheet 2"
    ],
    [
     "Define the electric field and explain why it does not depend on the test charge.",
     "The electric field at a point is the electric force acting on a positive test charge placed at that point divided by the test charge, \\(\\vec E=\\vec F_e/q_0\\), in N/C. By Coulomb's law the force is proportional to \\(q_0\\), so dividing by \\(q_0\\) cancels it: \\(E=k_e|q|/r^2\\) contains only the source charge and the distance. The field is a property of its source; the test charge is only a detector and is not necessary for the field to exist."
    ],
    [
     "State the rules that relate electric field lines to the electric field, and describe the lines of a single positive and a single negative charge.",
     "(1) The electric field vector is tangent to the field line at each point, and the arrowhead of the line gives the direction of the field. (2) The number of lines per unit area through a surface perpendicular to the lines is proportional to the magnitude of the field: close lines mean a strong field, lines far apart a weak field. For a positive point charge the lines are directed radially outward; for a negative point charge they are directed radially inward."
    ]
   ],
   "quiz": [
    {
     "q": "The units of the electric field are:",
     "o": [
      [
       "J/(C·m)",
       "Correct. One joule is one N·m, so J/(C·m) = N·m/(C·m) = N/C, force per unit charge."
      ],
      [
       "J/C",
       "Joule per coulomb is energy per charge, the volt. It still needs to be divided by a distance to become a field."
      ],
      [
       "J·C",
       "This multiplies energy by charge. The field is something divided by charge, so C must be in the denominator."
      ],
      [
       "J/m",
       "Joule per metre is N·m/m = N, the unit of force. The division by charge is missing."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank)"
    },
    {
     "q": "Two point particles, with charges of \\(q_1\\) and \\(q_2\\), are placed a distance r apart. The electric field is zero at a point P between the particles on the line segment connecting them. We conclude that:",
     "o": [
      [
       "\\(q_1\\) and \\(q_2\\) must have the same magnitude and sign",
       "The same sign is needed, but the same magnitude is not: with unequal charges P simply lies nearer the smaller one."
      ],
      [
       "P must be midway between the particles",
       "P is midway only when the two charges are equal, and the question does not say that they are."
      ],
      [
       "\\(q_1\\) and \\(q_2\\) must have the same sign but may have different magnitudes",
       "Correct. Between two charges of the same sign the fields are opposite, and P sits where the sizes are equal."
      ],
      [
       "\\(q_1\\) and \\(q_2\\) must have equal magnitudes and opposite signs",
       "With opposite signs both fields between the charges point the same way, so they add and can never be zero there."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank)"
    },
    {
     "q": "Two point particles, one with charge \\(+8\\times10^{-9}\\ \\mathrm C\\) and the other with charge \\(-2\\times10^{-9}\\ \\mathrm C\\), are separated by 4 m. The electric field in N/C midway between them is:",
     "o": [
      [
       "\\(9\\times10^9\\)",
       "This is only the constant \\(k_e\\). It must still be multiplied by the charges and divided by the squared distance."
      ],
      [
       "22.5",
       "Correct. At r = 2 m the fields are 18 and 4.5 N/C, both toward the negative charge, so they add to 22.5."
      ],
      [
       "135,000",
       "This is thousands of times too large. The charges are in nanocoulombs and each field is only a few N/C at 2 m."
      ],
      [
       "\\(36\\times10^{-9}\\)",
       "A number with \\(10^{-9}\\) left in it means the constant \\(k_e\\) (about \\(9\\times10^9\\)) was forgotten."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank)"
    },
    {
     "q": "The electric force acting on a charge \\(q=4\\ \\mu\\mathrm C\\) placed in an electric field of intensity \\(5\\times10^4\\ \\mathrm{N/C}\\) is",
     "o": [
      [
       "0.2 N",
       "Correct. Micro is \\(10^{-6}\\), so \\(F=qE=(4\\times10^{-6})(5\\times10^4)=0.2\\ \\mathrm N\\), as in Example 2.1."
      ],
      [
       "200 N",
       "This treats micro as \\(10^{-3}\\). Micro is \\(10^{-6}\\), so the result is a thousand times smaller."
      ],
      [
       "\\(2\\times10^4\\ \\mathrm N\\)",
       "This force would need a charge of 0.4 C. The change from microcoulombs to coulombs is wrong."
      ],
      [
       "\\(2\\times10^{-6}\\ \\mathrm N\\)",
       "The powers are added wrongly: \\(10^{-6}\\times10^4=10^{-2}\\), and 20 times that is 0.2, not \\(2\\times10^{-6}\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank)"
    },
    {
     "q": "Three point charges: 5.00 nC at the origin, 6.00 nC on the x axis at 0.300 m, and −3.00 nC on the y axis 0.100 m below the origin. Find the vector electric field that the 6.00-nC and −3.00-nC charges together create at the origin.",
     "o": [
      [
       "\\((599\\,\\hat i-2700\\,\\hat j)\\ \\mathrm{N/C}\\)",
       "The x part has the wrong sign. The 6.00 nC charge is positive and lies on the right, so it pushes the field to the left."
      ],
      [
       "\\((-599\\,\\hat i+2700\\,\\hat j)\\ \\mathrm{N/C}\\)",
       "The y part has the wrong sign. The −3.00 nC charge is below the origin and its field points toward it, down."
      ],
      [
       "\\((-180\\,\\hat i-270\\,\\hat j)\\ \\mathrm{N/C}\\)",
       "These sizes come from dividing by r instead of \\(r^2\\). The distance must be squared."
      ],
      [
       "\\((-599\\,\\hat i-2700\\,\\hat j)\\ \\mathrm{N/C}\\)",
       "Correct. 599 N/C to the left (away from +6.00 nC) and 2700 N/C down (toward −3.00 nC)."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "A −2.50 µC charge is on the left and a 6.00 µC charge is 1.00 m to its right. Determine the point (other than infinity) at which the electric field is zero.",
     "o": [
      [
       "Between the charges, 0.392 m from the −2.50 µC",
       "This is the rejected root d = −0.392 m. Between opposite charges both fields point the same way, so they add."
      ],
      [
       "1.82 m to the left of the −2.50 µC",
       "Correct. \\((d+1)^2=2.40d^2\\) gives d = 1.82 m, outside the pair on the side of the smaller charge."
      ],
      [
       "0.714 m to the left of the −2.50 µC",
       "This solves d + 1 = 2.40d, which forgets that the field depends on the square of the distance."
      ],
      [
       "1.82 m to the right of the 6.00 µC",
       "On that side the larger charge is also the nearer one, so its field always wins and the sum is never zero."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Two 2.00 µC point charges are located on the x axis. One is at x = 1.0 m and the other is at x = −1.0 m. Determine the electric field on the y axis at y = 0.5 m.",
     "o": [
      [
       "Zero",
       "The field of two equal like charges is zero only at the midpoint (0, 0). At y = 0.5 m the y components add."
      ],
      [
       "\\(2.88\\times10^4\\,\\hat j\\ \\mathrm{N/C}\\)",
       "This adds the two magnitudes directly. Fields are vectors, and only the y components survive."
      ],
      [
       "\\(1.29\\times10^4\\,\\hat j\\ \\mathrm{N/C}\\)",
       "Correct. Each field is \\(1.44\\times10^4\\) and \\(E_y=2E\\sin26.6^\\circ=1.29\\times10^4\\ \\mathrm{N/C}\\); the x parts cancel."
      ],
      [
       "\\(2.57\\times10^4\\,\\hat j\\ \\mathrm{N/C}\\)",
       "This uses \\(\\cos26.6^\\circ\\) for the y component. The angle is measured from the x axis, so y needs the sine."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Three charges are at the corners of an equilateral triangle of side 0.500 m: 2.00 µC at the origin, 7.00 µC at the top, −4.00 µC on the x axis. Calculate the electric field at the position of the 2 µC charge due to the 7 µC and −4 µC charges.",
     "o": [
      [
       "\\((18.0\\,\\hat i-218\\,\\hat j)\\ \\mathrm{kN/C}\\)",
       "Correct. The x parts subtract, \\(144-252\\cos60^\\circ=18.0\\), and the y part is down, \\(-252\\sin60^\\circ=-218\\)."
      ],
      [
       "\\((270\\,\\hat i-218\\,\\hat j)\\ \\mathrm{kN/C}\\)",
       "This adds the two x parts. The 7 µC field points left at the origin and the −4 µC field points right, so they subtract."
      ],
      [
       "\\((18.0\\,\\hat i+218\\,\\hat j)\\ \\mathrm{kN/C}\\)",
       "The y part has the wrong sign: the 7 µC charge is above the origin and pushes the field down, away from itself."
      ],
      [
       "\\((-270\\,\\hat i-218\\,\\hat j)\\ \\mathrm{kN/C}\\)",
       "This takes the field of the −4 µC charge as pointing away from it. A field points toward a negative charge."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Four point charges are at the corners of a square of side a: 2q top left, q top right, 3q bottom left, 4q bottom right. Determine the magnitude and direction of the electric field at the location of charge q (angle above +x).",
     "o": [
      [
       "\\(7.38\\,k_eq/a^2\\) at 56.0°",
       "This uses distance a for the 3q charge. It is on the diagonal, so \\(r^2=2a^2\\) and its field is only \\(1.5\\,k_eq/a^2\\)."
      ],
      [
       "\\(7.50\\,k_eq/a^2\\) at 45.0°",
       "This adds the three sizes 2 + 4 + 1.5 as plain numbers. They point in three different directions."
      ],
      [
       "\\(5.91\\,k_eq/a^2\\) at 31.2°",
       "The size is right but the angle uses \\(E_x/E_y\\). The tangent of the angle above +x is \\(E_y/E_x\\)."
      ],
      [
       "\\(5.91\\,k_eq/a^2\\) at 58.8°",
       "Correct. \\(E_x=2+1.06=3.06\\) and \\(E_y=4+1.06=5.06\\), so E = 5.91 and tan θ = 5.06/3.06."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Three equal positive charges q are at the corners of an equilateral triangle of side a. What are the magnitude and direction of the electric field at P (the top corner) due to the two charges at the base?",
     "o": [
      [
       "\\(2\\,k_eq/a^2\\), up",
       "This adds the two sizes without components. Each field is tilted 60°, so only its sine part points up."
      ],
      [
       "\\(1.73\\,k_eq/a^2\\), up",
       "Correct. The x parts cancel and \\(2\\sin60^\\circ=1.73\\), so the field points straight up."
      ],
      [
       "\\(1.00\\,k_eq/a^2\\), up",
       "This is \\(2\\cos60^\\circ\\). The cosine gives the horizontal parts, and those cancel each other."
      ],
      [
       "Zero, by symmetry",
       "The field is zero at the centre of the triangle with all three charges, not at a corner with two of them."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "A proton is projected in the positive x direction into a region of a uniform electric field \\(E=-6\\times10^5\\ \\mathrm{N/C}\\) at t = 0. Determine the acceleration of the proton. (The sheet misprints the power as −5.)",
     "o": [
      [
       "\\(+5.75\\times10^{13}\\ \\mathrm{m/s^2}\\)",
       "The sign is lost. The proton is positive, so its acceleration has the direction of the field, which is −x."
      ],
      [
       "\\(-1.05\\times10^{17}\\ \\mathrm{m/s^2}\\)",
       "This divides by the electron's mass \\(9.11\\times10^{-31}\\ \\mathrm{kg}\\). A proton has \\(1.67\\times10^{-27}\\ \\mathrm{kg}\\)."
      ],
      [
       "\\(-5.75\\times10^{13}\\ \\mathrm{m/s^2}\\)",
       "Correct. \\(a=qE/m=(1.6\\times10^{-19})(-6\\times10^5)/(1.67\\times10^{-27})\\). The sheet prints −5.67, a slip."
      ],
      [
       "\\(-9.6\\times10^{-14}\\ \\mathrm{m/s^2}\\)",
       "This is the force qE in newtons. It still has to be divided by the mass to give the acceleration."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Three point charges are aligned along the x axis: −4.00 nC at x = −0.500 m, 5.00 nC at the origin, 3.00 nC at x = 0.800 m. Find the electric field at the position (2, 0).",
     "o": [
      [
       "24.2 N/C in the +x direction",
       "Correct. −5.75 + 11.2 + 18.7 = 24.2 N/C: only the negative charge pulls the field to the left."
      ],
      [
       "35.7 N/C in the +x direction",
       "This adds all three sizes. The −4.00 nC field points left, toward that charge, so it must be subtracted."
      ],
      [
       "5.48 N/C in the +x direction",
       "This is 11.2 − 5.75 and leaves out the 3.00 nC charge, which is the nearest and gives the largest field."
      ],
      [
       "30.6 N/C in the +x direction",
       "This divides by r and not by \\(r^2\\). The distances 2.50, 2.00 and 1.20 m must be squared."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "At a point near a charged sphere a test charge \\(q_0\\) feels a force F. The test charge is replaced by \\(2q_0\\) at the same point. What happens to the force and to the field?",
     "o": [
      [
       "F doubles and E doubles",
       "The force does double, but E is F divided by the charge, and both of them doubled."
      ],
      [
       "F stays the same and E is halved",
       "F = qE, so the force cannot stay the same when the charge doubles in the same field."
      ],
      [
       "F is halved and E stays the same",
       "The force is directly proportional to the charge in the field, so it grows and does not shrink."
      ],
      [
       "F doubles and E stays the same",
       "Correct. F = qE doubles with the charge, while E is a property of the source and does not change."
      ]
     ],
     "a": 3
    },
    {
     "q": "The field at a distance r from a point charge is 900 N/C. What is it at a distance 3r?",
     "o": [
      [
       "300 N/C",
       "This divides by 3. The field falls with the square of the distance, so divide by 9."
      ],
      [
       "100 N/C",
       "Correct. \\(E\\propto1/r^2\\), so tripling the distance divides the field by 9: 900/9 = 100."
      ],
      [
       "2700 N/C",
       "This multiplies by 3. The field gets weaker, not stronger, when you move away."
      ],
      [
       "33.3 N/C",
       "This divides by 27, the cube of 3. The cube law is for a dipole far away, not for one point charge."
      ]
     ],
     "a": 1
    },
    {
     "q": "A charge of −3 µC is placed in a uniform field of \\(2\\times10^4\\ \\mathrm{N/C}\\) directed to the east. The force on it is:",
     "o": [
      [
       "0.06 N to the east",
       "The size is right, but a negative charge is pushed opposite to the field, so not to the east."
      ],
      [
       "0.6 N to the west",
       "The direction is right but the power of ten is wrong: \\(3\\times10^{-6}\\times2\\times10^4=6\\times10^{-2}\\)."
      ],
      [
       "0.06 N to the west",
       "Correct. \\(F=|q|E=0.06\\ \\mathrm N\\), and the force on a negative charge is opposite to the field."
      ],
      [
       "\\(1.5\\times10^{-10}\\ \\mathrm N\\) to the west",
       "This divides q by E. The law is F = qE, a product."
      ]
     ],
     "a": 2
    },
    {
     "q": "Very far from an electric dipole, on the line perpendicular to its axis, the distance y is doubled. The field becomes:",
     "o": [
      [
       "1/8 of its value",
       "Correct. Far away \\(E=2k_eqa/y^3\\), and \\(2^3=8\\), so the field is eight times smaller."
      ],
      [
       "1/4 of its value",
       "One quarter is the inverse square law of a single point charge. A far dipole falls faster."
      ],
      [
       "1/2 of its value",
       "The field is not proportional to 1/y. The formula for the far dipole has \\(y^3\\) in the denominator."
      ],
      [
       "the same, since the charges cancel",
       "The charges cancel only partly. The field of a dipole is small far away, but it is not constant."
      ]
     ],
     "a": 0
    },
    {
     "q": "The electric field vector at a point is perpendicular to the electric field line that passes through the point.",
     "o": [
      [
       "True",
       "Perpendicular is wrong: a line drawn at right angles to the field would not show its direction at all."
      ],
      [
       "False",
       "Correct. The vector is tangent to the field line at each point, in the direction of the arrowhead."
      ]
     ],
     "a": 1
    },
    {
     "q": "The presence of a test charge is necessary for an electric field to exist at a point.",
     "o": [
      [
       "True",
       "The test charge is only a detector. Removing it takes away the force, not the field of the source."
      ],
      [
       "False",
       "Correct. The field is a property of its source and exists whether or not a test charge is there."
      ]
     ],
     "a": 1
    },
    {
     "q": "The units of the electric field are:",
     "o": [
      [
       "N/C",
       "Correct. \\(\\vec E=\\vec F/q_0\\): force divided by charge, so the unit is N/C (it is also V/m) (L2, definition of the electric field; question bank)."
      ],
      [
       "C/N",
       "This is upside down: it is charge divided by force. The field is the force on each coulomb."
      ],
      [
       "N·C²",
       "Newton times coulomb squared multiplies the units. The definition divides the force by the charge once."
      ],
      [
       "N",
       "The newton is the unit of the force \\(F=qE\\) itself, before dividing by the charge."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The magnitude of the force of a 300-N/C electric field on a 0.03-C point charge is:",
     "o": [
      [
       "0.09N",
       "This is 100 times too small, a slip of the decimal point in \\(0.03\\times300\\)."
      ],
      [
       "\\(9\\times10^{-5}\\ \\mathrm{N}\\)",
       "This is what \\(F=qE\\) gives for \\(q=0.3\\,\\mu\\mathrm{C}\\). The charge here is 0.03 C."
      ],
      [
       "\\(9\\times10^{-3}\\ \\mathrm{N}\\)",
       "This treats the charge as \\(0.03\\ \\mathrm{mC}\\). The question gives 0.03 C, so there is no \\(10^{-3}\\)."
      ],
      [
       "9",
       "Correct. \\(F=qE=0.03\\times300=9\\ \\mathrm{N}\\) (L2, force in an electric field). The paper prints this choice as 9, without its unit N."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "An electric field is most directly related to the charge carried by a test charge.",
     "o": [
      [
       "True",
       "The value of the test charge cancels in the ratio F/q, so the field is not decided by it. The words that make it true are \"the force acting on a test charge\"."
      ],
      [
       "False",
       "Correct. The field is defined by the force acting on the test charge, \\(\\vec E=\\vec F/q_0\\). It exists because of the source charge and does not depend on the size of \\(q_0\\) (L2, definition of the electric field; question bank Q13, key B: the force)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "The diagram shows the electric field lines in a region of space containing two small charged spheres (Y and Z). Then: Y is positive and Z is negative. (Figure: Y is on the left and Z on the right. The lines between them carry arrows that go from Y to Z; the outer lines at Z point into Z.)",
     "o": [
      [
       "True",
       "Correct. Field lines begin on positive charge and end on negative charge. The lines leave Y and arrive at Z, so Y is positive and Z is negative (L2, electric field lines)."
      ],
      [
       "False",
       "For False the arrows would have to run from Z to Y. In the figure the lines between the spheres go from Y into Z."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "A charge +q is placed at (0,1) and a charge −q is placed at (0,−1) the direction of the field at (1,0) is in the negative y axis.",
     "o": [
      [
       "True",
       "Correct. The field of +q points away from it (right and down) and the field of −q points toward it (left and down). The magnitudes are equal, so the x parts cancel and the y parts add downward (L2, superposition; electric dipole)."
      ],
      [
       "False",
       "The horizontal parts are equal and opposite, so no x direction is left, and both vertical parts point down. No other direction is possible."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The direction of the flow of the electric field can be determined by the sign of the charge.",
     "o": [
      [
       "True",
       "Correct. The field points outward from a positive charge and inward to a negative charge, so the sign of the charge gives its direction (L2, electric field lines)."
      ],
      [
       "False",
       "If the sign did not matter, the lines of + and − charges would look the same. In fact they leave the positive and enter the negative."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "The force applied to a conductor is 15N if the charge in the conductor is 5C, what is the magnitude of the electric field?",
     "o": [
      [
       "10V/m",
       "This is \\(15-5\\). The field is the force divided by the charge, not the difference between them."
      ],
      [
       "3V/m",
       "Correct. \\(E=F/q=15/5=3\\ \\mathrm{N/C}=3\\ \\mathrm{V/m}\\) (L2, definition of the electric field)."
      ],
      [
       "2V/m",
       "A field of 2 V/m would push a 5 C charge with only \\(qE=10\\ \\mathrm{N}\\), but the force is 15 N."
      ],
      [
       "15V/m",
       "15 is the force itself in newtons. It must still be divided by the 5 C."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "As used in the definition of electric field, a \"test charge\":",
     "o": [
      [
       "has zero charge",
       "With \\(q_0=0\\) there would be no force to measure and \\(E=F/q_0\\) would divide by zero."
      ],
      [
       "has charge of magnitude 1C",
       "One coulomb is enormous and would push the source charges out of place. The test charge has to be small."
      ],
      [
       "has charge of magnitude \\(1.6\\times10^{-19}\\ \\mathrm{C}\\)",
       "This is the charge of a proton. It may be used as a test charge, but the definition does not demand this value."
      ],
      [
       "none of the above",
       "Correct. The test charge \\(q_0\\) is a very small positive charge, so small that it does not disturb the charges that make the field. No fixed value is given for it, so none of the first three fits (L2, definition of the electric field; question bank)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "The Opposite figure shows the electric field lines for two point charges separated by a small distance, the ratio q1/q2 is: (Figure: q2 is on top with 18 lines leaving it; 12 of them go away outward and 6 curve down into q1. The lower charge q1 receives only these 6 lines.)",
     "o": [
      [
       "1/3",
       "Correct. The number of lines is proportional to the size of the charge: \\(\\frac{|q_1|}{|q_2|}=\\frac{6}{18}=\\frac13\\) (L2, rules for field lines; Sheet 2, Q7). With the signs it is \\(-\\frac13\\), since the lines leave \\(q_2\\) (+) and end on \\(q_1\\) (−). The choices give the size only."
      ],
      [
       "1/2",
       "This would need 9 lines on the lower charge for 18 on the upper one, but only 6 lines end there."
      ],
      [
       "2",
       "This would make the lower charge the larger one, but it has fewer lines than the upper charge."
      ],
      [
       "1/4",
       "This would need 24 lines on the upper charge for the 6 on the lower one. The figure shows 18."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The magnitude of the force of a 300-N/C electric field on a 0.03-C point charge is:",
     "o": [
      [
       "\\(9\\times10^{-3}\\ \\mathrm{N}\\)",
       "This treats the charge as \\(0.03\\ \\mathrm{mC}\\). The question gives 0.03 C, so there is no \\(10^{-3}\\)."
      ],
      [
       "\\(9\\times10^{-5}\\ \\mathrm{N}\\)",
       "This is what \\(F=qE\\) gives for \\(q=0.3\\,\\mu\\mathrm{C}\\). The charge here is 0.03 C."
      ],
      [
       "9 N",
       "Correct. \\(F=qE=0.03\\times300=9\\ \\mathrm{N}\\) (L2, force in an electric field). The charge is already in coulombs, so no change of unit is needed."
      ],
      [
       "0.09N",
       "This is 100 times too small, a slip of the decimal point in \\(0.03\\times300\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The magnitude of the force of a 400-N/C electric field on a 0.02-C point charge is:",
     "o": [
      [
       "\\(8\\times10^{-3}\\ \\mathrm{N}\\)",
       "This treats the charge as \\(0.02\\ \\mathrm{mC}\\). It is given in coulombs, so no \\(10^{-3}\\) appears."
      ],
      [
       "\\(8\\times10^{-5}\\ \\mathrm{N}\\)",
       "This would be the force on \\(0.2\\,\\mu\\mathrm{C}\\). The charge here is a hundred thousand times larger."
      ],
      [
       "8 N",
       "Correct. \\(F=qE=0.02\\times400=8\\ \\mathrm{N}\\) (L2, force in an electric field). The charge is already in coulombs, so no change of unit is needed."
      ],
      [
       "0.08N",
       "A slip of the decimal point: \\(0.02\\times400\\) is 8, a hundred times this value."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "The diagram shows the electric field lines in a region of space containing two small charged spheres (Y and Z). Then: (Figure: the lines leave Y, the arrows go from Y to Z, and the lines end on Z.)",
     "o": [
      [
       "Y is negative and Z is positive",
       "This reverses the rule. The arrows would then have to leave Z and enter Y."
      ],
      [
       "the electric field is strongest midway between Y and Z",
       "The field is strongest where the lines are closest together, which is near each sphere and not in the middle."
      ],
      [
       "Y and Z must have the same sign",
       "Lines of two like charges bend away from each other and never run from one to the other."
      ],
      [
       "Y is positive and Z is negative",
       "Correct. Lines begin on positive and end on negative charge. They leave Y and enter Z, so Y is positive and Z is negative (L2, electric field lines)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "An electric field is most directly related to:",
     "o": [
      [
       "the charge carried by a test charge",
       "The test charge only measures the field. If it is doubled, the force doubles too and E stays the same."
      ],
      [
       "the force acting on a test charge",
       "Correct. \\(\\vec E=\\frac{\\vec F}{q_0}\\): the field is defined by the force on a test charge (L2, definition of the electric field; question bank Q13, key B)."
      ],
      [
       "the potential energy of a test charge",
       "Potential energy per charge gives the electric potential ‡, a different quantity from the field."
      ],
      [
       "the kinetic energy of a test charge",
       "The field exists even for a test charge at rest, whose kinetic energy is zero."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The electric field at a distance of 10 cm from an isolated point particle with a charge of 2×10⁻⁹ C is:",
     "o": [
      [
       "1.8N/C",
       "This is \\(18/10\\): the distance was put in the numerator, or used as 10 without changing cm to m."
      ],
      [
       "180N/C",
       "This is \\(18/0.1\\): the distance was not squared."
      ],
      [
       "18N/C",
       "18 is only \\(k_eq\\). It must still be divided by \\(r^2=0.01\\ \\mathrm{m^2}\\)."
      ],
      [
       "1800N/C",
       "Correct. \\(E=k_e\\frac q{r^2}=\\frac{8.99\\times10^9\\times2\\times10^{-9}}{(0.1)^2}=1798\\approx1800\\ \\mathrm{N/C}\\) (L2, field of a point charge). The distance must be put in metres and squared."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 3,
   "title": "Electric Flux and Gauss's Law",
   "notes": [
    {
     "h": "Electric flux: the idea and the first formula",
     "pts": [
      "Take an electric field that is <b>uniform</b> in both magnitude and direction. Its lines penetrate a rectangular surface of area \\(A\\) whose plane is <b>perpendicular</b> to the field (Figure 2.4).",
      "The number of lines per unit area (the line density) is proportional to the magnitude of the field. So the total number of lines through the surface is proportional to the product \\(EA\\).",
      "<b>Definition:</b> the product of the magnitude of the electric field \\(E\\) and the surface area \\(A\\) perpendicular to the field is called the <b>electric flux</b> \\(\\Phi_E\\): \\[\\Phi_E=EA\\]",
      "<b>Unit:</b> newton-metre squared per coulomb, \\(\\mathrm{N\\cdot m^2/C}\\).",
      "<b>Electric flux is a measure of the number of electric field lines penetrating some surface of area A.</b> (The slides and the 2023-24 book print this sentence; the 2022-23 book writes \"is proportional to the number\".)",
      "<b>Line of force</b> (another name for a field line): an <b>imaginary line</b> drawn so that its direction at any point is the same as the direction of the field at that point."
     ],
     "fig": [
      "ph-flux-lines"
     ],
     "figAt": {
      "ph-flux-lines": 4
     },
     "figH": {
      "ph-flux-lines": "Flux counts the lines: change E, change A"
     }
    },
    {
     "h": "Flux through a tilted surface, the general definition and the sign",
     "pts": [
      "If the surface is not perpendicular to the field, the flux through it must be <b>less</b> than \\(EA\\). Let the <b>normal</b> (the line perpendicular to the surface) make an angle \\(\\theta\\) with the field.",
      "The number of lines that cross \\(A\\) equals the number that cross \\(A_\\perp\\), the projection of \\(A\\) onto a plane perpendicular to the field, and \\(A_\\perp=A\\cos\\theta\\). Therefore \\[\\Phi_E=EA\\cos\\theta\\]",
      "<b>Trap:</b> \\(\\theta\\) is measured from the <b>normal</b>, not from the surface. If a problem gives the angle between the field and the surface itself, use \\(90^\\circ\\) minus that angle ‡",
      "<b>General definition.</b> For a small element of area \\(dA\\): \\[d\\Phi_E=E\\,dA\\cos\\theta\\] For a <b>closed surface</b> the number of elements approaches infinity and the sum becomes an integral: \\[\\Phi_E=\\oint d\\Phi_E=\\oint E\\,dA\\cos\\theta\\]",
      "The scalar product of two vectors is \\(\\vec A\\cdot\\vec B=AB\\cos\\theta\\), so the same definition is written \\[\\Phi_E=\\oint\\vec E\\cdot d\\vec A\\] The vector \\(d\\vec A\\) is perpendicular to the surface, and on a closed surface it points <b>outward</b>, as the arrows of Figure 2.5 show.",
      "<b>Sign of the flux:</b> <b>positive</b> when \\(\\theta=0^\\circ\\) (lines leave the closed surface), <b>negative</b> when \\(\\theta=180^\\circ\\) (lines enter it), <b>zero</b> when \\(\\theta=90^\\circ\\) (lines slide along the surface).",
      "<b>The slides sort the flux into three cases.</b> Case one: a plane surface <b>perpendicular</b> to a uniform field, \\(\\Phi_E=EA\\). Case two: a plane surface whose normal makes an angle \\(\\theta\\) with a uniform field, \\(\\Phi_E=EA\\cos\\theta\\). Case three: the field is <b>nonuniform</b> over the surface, so integrate the normal component of the field, \\(\\Phi_E=\\oint E\\,dA\\cos\\theta\\)."
     ],
     "formula": [
      "flux = E A cos(theta)",
      "theta = 0   -> +EA  (greatest)",
      "theta = 90  -> 0",
      "theta = 180 -> -EA"
     ],
     "fig": [
      "ph-flux-tilt"
     ],
     "figAt": {
      "ph-flux-tilt": 2
     },
     "figH": {
      "ph-flux-tilt": "Tilt the surface and watch the flux"
     }
    },
    {
     "h": "Net flux in a uniform field: the cube (Example 2.5) and the closed cylinder",
     "pts": [
      "<b>Question:</b> a uniform electric field \\(E\\) is oriented in the \\(x\\) direction. Find the net electric flux through the surface of a cube of edge length \\(\\ell\\) (Figure 2.5).",
      "<b>Idea:</b> the net flux is the <b>sum of the fluxes through all six faces</b>. The field is uniform, so \\(E\\) comes out of each integral and \\(\\int dA=A\\), where \\(A=\\ell^2\\).",
      "<b>Face 1</b> (the field enters): \\(\\vec E\\) is anti-parallel to \\(d\\vec A\\), \\(\\theta=180^\\circ\\), \\(\\cos180^\\circ=-1\\), so the flux is \\(-EA\\).",
      "<b>Face 2</b> (the field leaves): \\(\\vec E\\) is parallel to \\(d\\vec A\\), \\(\\theta=0^\\circ\\), \\(\\cos0^\\circ=1\\), so the flux is \\(+EA\\).",
      "<b>Faces 3, 4, 5 and 6:</b> \\(\\vec E\\) is perpendicular to \\(d\\vec A\\), \\(\\theta=90^\\circ\\), \\(\\cos90^\\circ=0\\), so each flux is 0.",
      "<b>Total over the six faces:</b> \\[\\Phi_E=-EA+EA+0+0+0+0=0\\] Every line that enters the cube also leaves it, because there is no charge inside.",
      "<b>Slide example, closed cylinder.</b> What is the electric flux for a closed cylinder of radius \\(R\\) immersed in a uniform electric field that is parallel to its axis? Add three parts, each flat end having area \\(A=\\pi R^2\\):<br>(1) the end where the field enters, \\(\\theta=180^\\circ\\): \\(-EA\\)<br>(2) the curved side, \\(\\theta=90^\\circ\\): 0<br>(3) the end where the field leaves, \\(\\theta=0^\\circ\\): \\(+EA\\) \\[\\Phi_E=-EA+0+EA=0\\] Any closed surface in a uniform field gives zero when no charge is inside it."
     ],
     "fig": [
      "ph-flux-cube"
     ],
     "figAt": {
      "ph-flux-cube": 5
     },
     "figH": {
      "ph-flux-cube": "Example 2.5: the cube, face by face"
     }
    },
    {
     "h": "Gauss's law: statement and proof",
     "pts": [
      "<b>For a point charge:</b> the net flux through any closed surface surrounding a point charge \\(q\\) is given by \\(q/\\varepsilon_0\\) and is <b>independent of the shape of that surface</b>.",
      "<b>Gauss's law (the wording of the exams):</b> the total electric flux through any closed surface is equal to the net charge inside the surface divided by the permittivity: \\[\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{\\sum q_{in}}{\\varepsilon_0}\\]",
      "<b>The symbols:</b> \\(q_{in}\\) is the <b>net charge inside</b> the surface. \\(E\\) is the electric field at any point <b>on</b> the surface. \\(\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/N\\cdot m^2}\\). The closed surface we choose is called a <b>gaussian surface</b>.",
      "<b>Proof, step 1.</b> Put a positive point charge \\(q\\) at the centre of a sphere of radius \\(r\\) (Figure 2.6). Everywhere on the sphere \\(E=k_eq/r^2\\).",
      "<b>Step 2.</b> The field lines are directed radially outward, so they are perpendicular to the surface at every point: \\(\\vec E\\) is parallel to \\(d\\vec A\\) and \\(\\cos\\theta=1\\).",
      "<b>Step 3.</b> Multiply by the area of the sphere, \\(4\\pi r^2\\), and use \\(k_e=\\frac1{4\\pi\\varepsilon_0}\\): \\[\\Phi_E=EA=\\frac{k_eq}{r^2}\\,(4\\pi r^2)\\] \\[\\Phi_E=\\frac{q}{4\\pi\\varepsilon_0r^2}\\,(4\\pi r^2)=\\frac q{\\varepsilon_0}\\] The radius cancels, so the size of the sphere does not matter.",
      "<b>Many charges:</b> the field is the vector sum \\(\\vec E_1+\\vec E_2+\\vec E_3+\\dots\\), so the fluxes add: \\[\\Phi_E=\\oint(\\vec E_1+\\vec E_2+\\dots)\\cdot d\\vec A\\] \\[\\Phi_E=\\frac{q_1}{\\varepsilon_0}+\\frac{q_2}{\\varepsilon_0}+\\frac{q_3}{\\varepsilon_0}+\\dots=\\frac{\\sum q_{in}}{\\varepsilon_0}\\]",
      "<b>Add the charges with their signs.</b> A charge <b>outside</b> the closed surface gives <b>zero net flux</b>: the number of field lines entering the surface equals the number leaving it, because the surface surrounds no electric charge (slide). It still changes the field \\(E\\) at points on the surface ‡"
     ],
     "fig": [
      "ph-gauss-radius"
     ],
     "figAt": {
      "ph-gauss-radius": 5
     },
     "figH": {
      "ph-gauss-radius": "Change the radius: the flux stays the same"
     }
    },
    {
     "h": "Examples 2.6 and 2.7: what changes the flux",
     "pts": [
      "<b>Example 2.6.</b> A spherical gaussian surface surrounds a point charge \\(q\\). What happens to the total flux through the surface in each case? (It was a 10-mark question in January 2025/26, with part (e) added.)",
      "<b>(a) The charge is tripled:</b> the flux is <b>tripled</b>, because flux is proportional to the amount of charge inside the surface.",
      "<b>(b) The radius of the sphere is doubled:</b> the flux <b>does not change</b>, because all the field lines from the charge pass through the sphere, regardless of its radius.",
      "<b>(c) The surface is changed to a cube:</b> the flux <b>does not change</b>, because all the field lines pass through the surface, regardless of its shape.",
      "<b>(d) The charge is moved to another location inside the surface:</b> the flux <b>does not change</b>, because Gauss's law refers to the total charge enclosed, regardless of where it is inside.",
      "<b>(e) The charge is moved outside the surface</b> (exam only): the flux becomes <b>zero</b>, because \\(q_{in}=0\\).",
      "<b>Example 2.7.</b> Find the flux through a sphere of radius 2 m with a charge of \\(+1\\ \\mathrm{\\mu C}\\) at its centre.<br><b>Given:</b> \\(q_{in}=1\\times10^{-6}\\ \\mathrm C\\). <b>Law:</b> \\(\\Phi_E=\\sum q_{in}/\\varepsilon_0\\). \\[\\Phi_E=\\frac{1\\times10^{-6}}{8.85\\times10^{-12}}\\] \\[\\Phi_E=1.13\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\]",
      "The radius 2 m is <b>not used</b>: it is extra information. The book prints \\(113.4\\times10^3\\); the division gives \\(113.0\\times10^3\\) ‡"
     ],
     "fig": [
      "ph-gauss-change"
     ],
     "figAt": {
      "ph-gauss-change": 5
     },
     "figH": {
      "ph-gauss-change": "Example 2.6: five changes, count the lines"
     }
    },
    {
     "h": "Using Gauss's law to find E: the solid sphere, outside and inside",
     "pts": [
      "<b>The method in four steps:</b> (1) choose a gaussian surface with the symmetry of the charge, so that \\(E\\) is constant on it; (2) write the flux as \\(E\\) times the area where \\(\\theta=0\\); (3) find the charge inside, \\(q_{in}\\); (4) put flux \\(=q_{in}/\\varepsilon_0\\) and solve for \\(E\\).",
      "<b>The problem (\"volume charge distribution\"):</b> an <b>insulating solid sphere</b> of radius \\(a\\) carries a total positive charge \\(Q\\), spread uniformly in its volume. The section title in the book says \"spherical conductors\", but the text, the figures and the results are for an insulating sphere ‡",
      "<b>(A) Outside, \\(r\\gt a\\).</b> The charge is spherically symmetric, so take a gaussian sphere of radius \\(r\\) around it (Figure 2.6a). \\(E\\) is constant on it, and all of \\(Q\\) is inside: \\[E\\,(4\\pi r^2)=\\frac Q{\\varepsilon_0}\\] \\[E=\\frac Q{4\\pi\\varepsilon_0r^2}=\\frac{k_eQ}{r^2}\\quad(r\\gt a)\\] It is the same as the field of a point charge \\(Q\\) at the centre.",
      "<b>(B) Inside, \\(r\\lt a\\).</b> Take a smaller gaussian sphere of radius \\(r\\), concentric with the charged one (Figure 2.6b). Its volume is \\(V^*\\), and the charge inside it is <b>less than \\(Q\\)</b>. With \\(\\rho\\) the charge per unit volume: \\[q_{in}=\\rho V^*=\\rho\\,\\tfrac43\\pi r^3\\]",
      "Gauss's law then gives \\[E\\,(4\\pi r^2)=\\frac{\\rho\\,\\frac43\\pi r^3}{\\varepsilon_0}\\] \\[E=\\frac{\\rho r}{3\\varepsilon_0}\\] The book prints this middle line as \\(4\\rho r/3\\varepsilon_0\\); the 4 cancels with the 4 of \\(4\\pi r^2\\). The slide has it right, \\(\\rho r/3\\varepsilon_0\\), and the final equation is the same in both.",
      "Now put \\(\\rho=\\frac{Q}{\\frac43\\pi a^3}\\) and \\(k_e=\\frac1{4\\pi\\varepsilon_0}\\): \\[E=\\frac{Qr}{4\\pi\\varepsilon_0a^3}=k_e\\frac Q{a^3}\\,r\\quad(r\\lt a)\\] The field inside is <b>proportional to \\(r\\)</b>, and \\(E\\to0\\) as \\(r\\to0\\).",
      "<b>(C) At the surface, \\(r=a\\).</b> Coming from the outside or from the inside gives the same value: \\[E=\\lim_{r\\to a}\\frac{k_eQ}{r^2}=\\frac{k_eQ}{a^2}\\] \\[E=\\lim_{r\\to a}k_e\\frac Q{a^3}r=\\frac{k_eQ}{a^2}\\]",
      "<b>Graph of \\(E\\) against \\(r\\)</b> (it follows from the two formulas ‡): a straight line from 0 at the centre up to the greatest value \\(k_eQ/a^2\\) at the surface, then a curve that falls as \\(1/r^2\\)."
     ],
     "formula": [
      "outside r > a : E = k Q / r^2",
      "surface r = a : E = k Q / a^2  (max)",
      "inside  r < a : E = k Q r / a^3",
      "centre  r = 0 : E = 0"
     ],
     "fig": [
      "ph-gauss-sphere"
     ],
     "figAt": {
      "ph-gauss-sphere": 7
     },
     "figH": {
      "ph-gauss-sphere": "Walk from the centre of the sphere to the outside"
     }
    },
    {
     "h": "Example 2.8 (also Sheet 2, Q15): solid sphere with numbers",
     "pts": [
      "<b>Question:</b> a solid sphere of radius 40.0 cm has a total positive charge of \\(26.0\\ \\mathrm{\\mu C}\\) uniformly distributed throughout its volume. Calculate the magnitude of the electric field (a) 0 cm, (b) 10.0 cm, (c) 40.0 cm and (d) 60.0 cm from the centre.",
      "<b>Given:</b> \\(a=0.4\\ \\mathrm m\\), \\(Q=26\\times10^{-6}\\ \\mathrm C\\), \\(k_e=8.99\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}\\). <b>First compare \\(r\\) with \\(a\\)</b> to choose the law.",
      "<b>(a)</b> \\(r=0\\), inside: \\[E=\\frac{k_eQ}{a^3}\\,(0)=0\\]",
      "<b>(b)</b> \\(r=0.1\\lt 0.4\\), inside: \\[E=\\frac{k_eQ\\,r}{a^3}\\] \\[E=\\frac{(8.99\\times10^9)(26\\times10^{-6})(0.1)}{(0.4)^3}\\] \\[E=3.65\\times10^5\\ \\mathrm{N/C}=365\\ \\mathrm{kN/C}\\] The book prints \\((0.1)^2\\) in this line; it must be 0.1, as in the slide and the solved sheet, and 365 is right only with 0.1.",
      "<b>(c)</b> \\(r=a=0.4\\), at the surface: \\[E=\\frac{k_eQ}{r^2}=\\frac{(8.99\\times10^9)(26\\times10^{-6})}{(0.4)^2}\\] \\[E=1.46\\times10^6\\ \\mathrm{N/C}=1.46\\ \\mathrm{MN/C}\\]",
      "<b>(d)</b> \\(r=0.6\\gt 0.4\\), outside: \\[E=\\frac{k_eQ}{r^2}=\\frac{(8.99\\times10^9)(26\\times10^{-6})}{(0.6)^2}\\] \\[E=6.49\\times10^5\\ \\mathrm{N/C}=649\\ \\mathrm{kN/C}\\]",
      "<b>649, not 469.</b> The book's example and the question bank (Q27, key C) print <b>469</b>: two digits are swapped. The slides, the solved Sheet 2 and the exam papers print <b>649</b>, and the calculation gives 649. If a paper shows only 469, that is the choice they mean.",
      "<b>Direction</b> of the field in every part where it is not zero: <b>radially outward</b>, because \\(Q\\) is positive.",
      "<b>The version in the book's own sheet (Q15):</b> \\(a=50\\ \\mathrm{cm}\\), same \\(Q\\), at 0, 20, 50 and 60 cm.<br>(a) 0. (b) inside: \\[E=\\frac{(8.99\\times10^9)(26\\times10^{-6})(0.2)}{(0.5)^3}=374\\ \\mathrm{kN/C}\\] (c) surface: \\[E=\\frac{(8.99\\times10^9)(26\\times10^{-6})}{(0.5)^2}=935\\ \\mathrm{kN/C}\\] (d) outside: \\(E=649\\ \\mathrm{kN/C}\\) again, because outside only \\(Q\\) and \\(r\\) matter, not \\(a\\)."
     ]
    },
    {
     "h": "Infinite rod (line of charge) and the filament example",
     "pts": [
      "<b>The problem (2.6.2, \"linear charge distribution\"):</b> a rod of infinite length is uniformly charged, with charge per unit length \\(\\lambda\\). Find the field at distance \\(r\\) from it.",
      "<b>Gaussian surface:</b> a <b>cylinder</b> of radius \\(r\\) and length \\(\\ell\\) around the rod (Figure 2.7). The charge inside it is \\(\\sum q_{in}=\\lambda\\ell\\).",
      "<b>Flux:</b> on the curved surface \\(\\vec E\\) has the same direction as \\(d\\vec A\\), so \\(\\theta=0\\), \\(\\cos0=1\\), and \\(E\\) is constant. The area of the curved surface is \\(A=2\\pi r\\ell\\). The two flat ends give no flux, because \\(\\vec E\\) is parallel to those surfaces, so it is perpendicular to their \\(d\\vec A\\).",
      "<b>Result:</b> \\[E\\,(2\\pi r\\ell)=\\frac{\\lambda\\ell}{\\varepsilon_0}\\] \\[E=\\frac{\\lambda}{2\\pi\\varepsilon_0r}=2k_e\\frac\\lambda r\\] The length \\(\\ell\\) cancels, and the field falls as \\(1/r\\), not \\(1/r^2\\).",
      "<b>Worked example (ours):</b> \\(\\lambda=6\\times10^{-9}\\ \\mathrm{C/m}\\), \\(r=0.3\\ \\mathrm m\\): \\[E=\\frac{2(8.99\\times10^9)(6\\times10^{-9})}{0.3}=360\\ \\mathrm{N/C}\\]",
      "<b>Slide example.</b> The charge per unit length on a long, straight filament is \\(90\\ \\mathrm{\\mu C/m}\\). Find the electric field (a) 10.0 cm, (b) 20.0 cm and (c) 100 cm from the filament, where distances are measured perpendicular to the length of the filament.<br><b>Law:</b> \\(E=2k_e\\lambda/r\\), with \\(r\\) in metres.<br><b>(a)</b> \\[E=\\frac{2(8.99\\times10^9)(90\\times10^{-6})}{0.100}\\] \\[E=1.62\\times10^7\\ \\mathrm{N/C}=16.2\\ \\mathrm{MN/C}\\] <b>(b)</b> \\[E=\\frac{2(8.99\\times10^9)(90\\times10^{-6})}{0.200}=8.09\\ \\mathrm{MN/C}\\] <b>(c)</b> \\[E=\\frac{2(8.99\\times10^9)(90\\times10^{-6})}{1.00}=1.62\\ \\mathrm{MN/C}\\] Twice the distance gives half the field, and ten times the distance gives one tenth."
     ],
     "formula": [
      "q_in = lambda * L",
      "A (curved) = 2 pi r L",
      "E = 2 k lambda / r"
     ],
     "fig": [
      "ph-gauss-rod"
     ],
     "figAt": {
      "ph-gauss-rod": 3
     },
     "figH": {
      "ph-gauss-rod": "The infinite rod in six steps"
     }
    },
    {
     "h": "Infinite sheets and plates",
     "pts": [
      "<b>Thin infinite insulating sheet (2.6.3, \"surface charge distribution\"),</b> uniform surface charge density \\(\\sigma\\) (charge per unit area). The gaussian surface is a <b>cylinder</b> of base area \\(A\\) that passes through the sheet (Figure 2.8).",
      "The field is perpendicular to the sheet and points outward, so the flux through the <b>curved surface is zero</b>. The field is parallel to \\(d\\vec A\\) at the bases, so each end gives \\(EA\\). Two ends: \\[\\Phi_E=2EA=\\frac{\\sigma A}{\\varepsilon_0}\\] \\[E=\\frac{\\sigma}{2\\varepsilon_0}\\]",
      "The distance does not appear in the formula: the field of an infinite sheet is <b>the same at every distance</b> ‡",
      "<b>Thin infinite conducting plate, charged uniformly (2.6.4,</b> Figure 2.9): \\[\\Phi_E=EA=\\frac{\\sigma A}{\\varepsilon_0}\\] \\[E=\\frac{\\sigma}{\\varepsilon_0}\\] Only one end counts: the other end of the cylinder lies inside the conductor, where the field is zero. Here \\(\\sigma\\) is the charge per unit area of <b>one face</b> ‡",
      "<b>Between two conducting plates with opposite charge (2.6.5,</b> Figure 2.10): the charges sit on the two <b>inner faces</b>, because the plates attract each other. \\[EA=\\frac{\\sigma A}{\\varepsilon_0}\\] \\[E=\\frac{\\sigma}{\\varepsilon_0}\\] The field goes from the positive plate to the negative plate.",
      "<b>Example 2.9.</b> Two parallel plates, each of surface area \\(100\\ \\mathrm{cm^2}\\), carry equal and opposite charges of \\(8.85\\times10^{-10}\\ \\mathrm C\\). Find the field between them.<br><b>Given:</b> \\(A=100\\times10^{-4}=10^{-2}\\ \\mathrm{m^2}\\). <b>Law:</b> \\(E=\\frac\\sigma{\\varepsilon_0}\\), with \\(\\sigma=\\frac qA\\). \\[\\sigma=\\frac{8.85\\times10^{-10}}{10^{-2}}=8.85\\times10^{-8}\\ \\mathrm{C/m^2}\\] \\[E=\\frac{8.85\\times10^{-8}}{8.85\\times10^{-12}}=10^4\\ \\mathrm{N/C}\\]",
      "<b>Area trap:</b> \\(1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}\\), not \\(10^{-2}\\)."
     ],
     "fig": [
      "ph-gauss-sheets"
     ],
     "figAt": {
      "ph-gauss-sheets": 4
     },
     "figH": {
      "ph-gauss-sheets": "Sheet, plate, two plates: how many ends count?"
     }
    },
    {
     "h": "All the results in one table",
     "pts": [
      "Choose the row by the <b>shape of the charge</b>, then check whether the point is inside or outside.",
      "<b>How \\(E\\) changes with distance:</b> outside a sphere as \\(1/r^2\\), near an infinite rod as \\(1/r\\), near an infinite sheet or plate it does not change, and inside the solid sphere it grows with \\(r\\).",
      "<b>Constants:</b> \\(k_e=8.99\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}\\), \\(\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/N\\cdot m^2}\\). <b>Densities:</b> \\(\\lambda\\) in C/m, \\(\\sigma\\) in \\(\\mathrm{C/m^2}\\), \\(\\rho\\) in \\(\\mathrm{C/m^3}\\)."
     ],
     "table": [
      [
       "Charge",
       "Gaussian surface",
       "\\(q_{in}\\)",
       "\\(E\\)"
      ],
      [
       "Solid insulating sphere, outside",
       "sphere, \\(4\\pi r^2\\)",
       "\\(Q\\)",
       "\\(k_eQ/r^2\\)"
      ],
      [
       "Solid insulating sphere, surface",
       "sphere, \\(4\\pi a^2\\)",
       "\\(Q\\)",
       "\\(k_eQ/a^2\\)"
      ],
      [
       "Solid insulating sphere, inside",
       "sphere, \\(4\\pi r^2\\)",
       "\\(Qr^3/a^3\\)",
       "\\(k_eQr/a^3\\)"
      ],
      [
       "Infinite rod",
       "cylinder, \\(2\\pi r\\ell\\)",
       "\\(\\lambda\\ell\\)",
       "\\(2k_e\\lambda/r\\)"
      ],
      [
       "Infinite insulating sheet",
       "cylinder, two ends \\(2A\\)",
       "\\(\\sigma A\\)",
       "\\(\\sigma/2\\varepsilon_0\\)"
      ],
      [
       "Infinite conducting plate",
       "cylinder, one end \\(A\\)",
       "\\(\\sigma A\\)",
       "\\(\\sigma/\\varepsilon_0\\)"
      ],
      [
       "Between two plates, opposite charge",
       "cylinder, one end \\(A\\)",
       "\\(\\sigma A\\)",
       "\\(\\sigma/\\varepsilon_0\\)"
      ]
     ],
     "fig": [
      "ph-gauss-distance"
     ],
     "figAt": {
      "ph-gauss-distance": 1
     },
     "figH": {
      "ph-gauss-distance": "Move away: which field falls fastest?"
     }
    },
    {
     "h": "Sheet 2 solved: Q10, Q11 and Q12 (flux)",
     "pts": [
      "<b>Q10.</b> A vertical electric field of magnitude \\(2\\times10^4\\ \\mathrm{N/C}\\) exists above the Earth's surface. A car with a rectangular size of 6.0 m by 3.0 m travels along a roadway sloping downward at \\(10.0^\\circ\\). Determine the electric flux through the bottom of the car.",
      "<b>Given:</b> \\(E=2\\times10^4\\ \\mathrm{N/C}\\), \\(A=6.0\\times3.0=18.0\\ \\mathrm{m^2}\\). The road is tilted by \\(10^\\circ\\), so the normal to the bottom is \\(10^\\circ\\) from the vertical field: \\(\\theta=10^\\circ\\).<br><b>Law:</b> \\(\\Phi_E=EA\\cos\\theta\\). \\[\\Phi_E=(2\\times10^4)(18.0)\\cos10^\\circ\\] \\[\\Phi_E=3.55\\times10^5=355\\ \\mathrm{kN\\cdot m^2/C}\\]",
      "<b>Q11.</b> A 40.0-cm-<b>diameter</b> loop is rotated in a uniform electric field until the position of maximum electric flux is found. The flux in this position is \\(5.2\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\). What is the magnitude of the electric field?",
      "<b>Given:</b> the radius is half the diameter, \\(r=0.200\\ \\mathrm m\\). Maximum flux means \\(\\theta=0^\\circ\\), \\(\\cos\\theta=1\\).<br><b>Law:</b> \\(\\Phi_E=EA\\cos\\theta\\). \\[A=\\pi r^2=\\pi(0.200)^2=0.126\\ \\mathrm{m^2}\\] \\[E=\\frac{\\Phi_E}{A}=\\frac{5.2\\times10^5}{0.1257}\\] \\[E=4.14\\times10^6\\ \\mathrm{N/C}=4.14\\ \\mathrm{MN/C}\\]",
      "<b>Q12.</b> A point charge of \\(12\\ \\mathrm{\\mu C}\\) is placed at the centre of a spherical shell of radius 22 cm. What is the total electric flux through (a) the surface of the shell and (b) any hemispherical surface of the shell?",
      "<b>(a) Law:</b> \\(\\Phi_E=q_{in}/\\varepsilon_0\\); the radius is not needed. \\[\\Phi_E=\\frac{12\\times10^{-6}}{8.85\\times10^{-12}}=1.36\\times10^6\\ \\mathrm{N\\cdot m^2/C}\\] This is \\(1.36\\ \\mathrm{MN\\cdot m^2/C}\\).<br><b>(b)</b> The charge is at the centre, so half of the lines pass through each half: \\[\\Phi_{half}=\\tfrac12(1.356\\times10^6)=6.78\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\] This is \\(678\\ \\mathrm{kN\\cdot m^2/C}\\)."
     ]
    },
    {
     "h": "Sheet 2 solved: Q13 and Q14 (Gauss's law)",
     "pts": [
      "<b>Q13.</b> Four closed surfaces \\(S_1\\) to \\(S_4\\) are sketched with the charges \\(-2Q\\), \\(+Q\\) and \\(-Q\\). Find the electric flux through each surface.<br><b>Figure:</b> \\(S_1\\) surrounds \\(-2Q\\) and \\(+Q\\). \\(S_2\\) surrounds \\(+Q\\) and \\(-Q\\). \\(S_3\\) surrounds all three. \\(S_4\\) crosses the other surfaces but has <b>no charge</b> inside.",
      "<b>Law:</b> \\(\\Phi_E=q_{in}/\\varepsilon_0\\), adding the charges inside with their signs. \\[S_1:\\ \\Phi_E=\\frac{-2Q+Q}{\\varepsilon_0}=-\\frac Q{\\varepsilon_0}\\] \\[S_2:\\ \\Phi_E=\\frac{+Q-Q}{\\varepsilon_0}=0\\] \\[S_3:\\ \\Phi_E=\\frac{-2Q+Q-Q}{\\varepsilon_0}=-\\frac{2Q}{\\varepsilon_0}\\] \\[S_4:\\ \\Phi_E=0\\]",
      "\\(S_2\\) and \\(S_4\\) both give zero for different reasons: in \\(S_2\\) the charges <b>cancel</b>, and in \\(S_4\\) there is <b>no charge</b>. Zero net flux does not mean that \\(E=0\\) on the surface ‡",
      "<b>Q14.</b> A point charge \\(Q=5\\ \\mathrm{\\mu C}\\) is located at the centre of a cube of edge \\(L=0.1\\ \\mathrm m\\). In addition, six other identical point charges of \\(q=-1.00\\ \\mathrm{\\mu C}\\) are positioned symmetrically around \\(Q\\), all inside the cube. Determine the electric flux through <b>one face</b> of the cube.",
      "<b>Step 1, net charge inside:</b> \\[q_{in}=5\\ \\mathrm{\\mu C}+6(-1.00\\ \\mathrm{\\mu C})=-1.00\\ \\mathrm{\\mu C}\\] <b>Step 2, whole cube:</b> \\[\\Phi_E=\\frac{-1.00\\times10^{-6}}{8.85\\times10^{-12}}=-1.13\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\] <b>Step 3, one face:</b> by symmetry one-sixth goes through each face. \\[\\Phi_{face}=\\frac{-1.13\\times10^5}6=-1.88\\times10^4\\ \\mathrm{N\\cdot m^2/C}\\] So \\(\\Phi_{face}=-18.8\\ \\mathrm{kN\\cdot m^2/C}\\). The minus sign means that the net flux is <b>into</b> the cube. The edge \\(L\\) is not used."
     ],
     "fig": [
      "ph-four-surfaces"
     ],
     "figAt": {
      "ph-four-surfaces": 1
     },
     "figH": {
      "ph-four-surfaces": "Sheet 2 Q13: four surfaces, three charges"
     }
    },
    {
     "h": "Sheet 2 solved: Q16 (cylindrical shell) and Q17 (flat sheet)",
     "pts": [
      "<b>Q15</b> is Example 2.8, solved above. Q17, Q18 and Q19 are printed only in the book's sheet, without a solution, so the solutions here are ours, checked by calculation.",
      "<b>Q16.</b> A cylindrical shell of radius 7.0 cm and length 240 cm has its charge uniformly distributed on its curved surface. The magnitude of the electric field at a point 19.0 cm radially outward from its axis (measured from the midpoint of the shell) is 36 kN/C. Find (a) the net charge on the shell and (b) the electric field at a point 4.0 cm from the axis, measured radially outward from the midpoint of the shell.",
      "<b>(a) Given:</b> \\(E=3.6\\times10^4\\ \\mathrm{N/C}\\), \\(r=0.190\\ \\mathrm m\\), \\(L=2.40\\ \\mathrm m\\). The shell is long compared with \\(r\\), and the point is outside it, so use the infinite-rod law \\(E=2k_e\\lambda/r\\). \\[\\lambda=\\frac{E\\,r}{2k_e}=\\frac{(3.6\\times10^4)(0.190)}{2(8.99\\times10^9)}\\] \\[\\lambda=3.80\\times10^{-7}\\ \\mathrm{C/m}\\] \\[Q=\\lambda L=(3.804\\times10^{-7})(2.40)\\] \\[Q=9.13\\times10^{-7}\\ \\mathrm C=913\\ \\mathrm{nC}\\]",
      "<b>(b)</b> 4.0 cm is less than 7.0 cm, so the point is <b>inside</b> the shell. All the charge is on the curved surface, so a gaussian cylinder of radius 4.0 cm has \\(q_{in}=0\\): \\[E\\,(2\\pi r\\ell)=0\\ \\Rightarrow\\ E=0\\]",
      "<b>Q17 (book sheet).</b> A large flat horizontal sheet of charge has a charge per unit area of \\(9.00\\ \\mathrm{\\mu C/m^2}\\). Find the electric field just above the middle of the sheet.<br><b>Given:</b> \\(\\sigma=9.00\\times10^{-6}\\ \\mathrm{C/m^2}\\). <b>Law:</b> a sheet of charge, \\(E=\\frac{\\sigma}{2\\varepsilon_0}\\). \\[E=\\frac{9.00\\times10^{-6}}{2(8.85\\times10^{-12})}\\] \\[E=5.08\\times10^5\\ \\mathrm{N/C}=508\\ \\mathrm{kN/C}\\] The direction is <b>upward</b>, away from the positive sheet."
     ]
    },
    {
     "h": "Sheet 2 solved: Q18 and Q19, and the question bank",
     "pts": [
      "<b>Q18 (book sheet).</b> A 10.0-g piece of Styrofoam carries a net charge of \\(-0.700\\ \\mathrm{\\mu C}\\) and floats above the centre of a large horizontal sheet of plastic that has a uniform charge density on its surface. What is the charge per unit area on the plastic sheet?",
      "<b>Idea:</b> it floats, so the electric force upward balances the weight: \\(|q|E=mg\\), with \\(E=\\frac{|\\sigma|}{2\\varepsilon_0}\\) (plastic is an insulator) and \\(g=9.8\\ \\mathrm{m/s^2}\\). \\[E=\\frac{mg}{|q|}=\\frac{(0.010)(9.8)}{0.700\\times10^{-6}}=1.40\\times10^5\\ \\mathrm{N/C}\\] \\[|\\sigma|=2\\varepsilon_0E=2(8.85\\times10^{-12})(1.40\\times10^5)\\] \\[|\\sigma|=2.48\\times10^{-6}\\ \\mathrm{C/m^2}\\]",
      "<b>Sign:</b> the sheet must <b>repel</b> the negative Styrofoam, so the sheet is negative too: \\(\\sigma=-2.48\\ \\mathrm{\\mu C/m^2}\\).",
      "<b>Q19 (book sheet).</b> Determine the magnitude of the electric field at the surface of a lead-208 nucleus, which contains 82 protons and 126 neutrons. Assume the lead nucleus has a volume 208 times that of one proton, and consider a proton to be a sphere of radius \\(1.2\\times10^{-15}\\ \\mathrm m\\). (The book prints \\(10^{15}\\), without the minus sign ‡)",
      "<b>Step 1, radius of the nucleus.</b> The volume goes with the cube of the radius, so \\(a=\\sqrt[3]{208}\\) times the proton radius: \\[a=5.92\\,(1.2\\times10^{-15})=7.11\\times10^{-15}\\ \\mathrm m\\] <b>Step 2, charge.</b> Only the protons are charged: \\[Q=82(1.6\\times10^{-19})=1.31\\times10^{-17}\\ \\mathrm C\\] <b>Step 3, field at the surface:</b> \\[E=\\frac{k_eQ}{a^2}=\\frac{(8.99\\times10^9)(1.312\\times10^{-17})}{(7.11\\times10^{-15})^2}\\] \\[E=2.33\\times10^{21}\\ \\mathrm{N/C}\\] It points away from the nucleus.",
      "<b>Question bank for this lecture:</b> Q23 names Gauss's law (B). Q25, Q26 and Q27 are the sphere of Example 2.8 at 10 cm (\\(365\\times10^3\\), A), 40 cm (\\(1.46\\times10^6\\), B) and 60 cm (key C, printed 469; the right value is \\(649\\times10^3\\ \\mathrm{N/C}\\) ‡)."
     ]
    }
   ],
   "cards": [
    [
     "Electric flux (definition)",
     "The product of the magnitude of the electric field E and the surface area A perpendicular to the field: \\(\\Phi_E=EA\\). It is proportional to the number of field lines penetrating the surface."
    ],
    [
     "Unit of electric flux",
     "\\(\\mathrm{N\\cdot m^2/C}\\) (newton-metre squared per coulomb)."
    ],
    [
     "Flux through a tilted surface",
     "\\(\\Phi_E=EA\\cos\\theta\\), where \\(\\theta\\) is the angle between the field and the normal to the surface."
    ],
    [
     "General definition of flux through a closed surface",
     "\\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\oint E\\,dA\\cos\\theta\\)"
    ],
    [
     "Sign of the flux: 0, 90 and 180 degrees",
     "Positive at \\(\\theta=0^\\circ\\), zero at \\(\\theta=90^\\circ\\), negative at \\(\\theta=180^\\circ\\)."
    ],
    [
     "Net flux through a cube in a uniform field",
     "Zero: \\(-EA+EA+0+0+0+0=0\\)."
    ],
    [
     "Gauss's law (statement)",
     "The total electric flux through any closed surface is equal to the net charge inside the surface divided by the permittivity: \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\sum q_{in}/\\varepsilon_0\\)."
    ],
    [
     "What does the net flux through a closed surface depend on?",
     "Only on the net charge inside. It is independent of the shape and size of the surface and of where the charge is inside it."
    ],
    [
     "Flux due to a charge outside the closed surface",
     "Zero net flux: every line that enters the surface also leaves it."
    ],
    [
     "Gaussian surface",
     "The closed surface we choose to apply Gauss's law. Choose it with the symmetry of the charge, so that E is constant on it: a sphere for a sphere, a cylinder for a rod or a sheet."
    ],
    [
     "Solid insulating sphere, outside (r > a)",
     "\\(E=k_eQ/r^2\\), the same as a point charge at the centre."
    ],
    [
     "Solid insulating sphere, inside (r < a)",
     "\\(E=k_e\\frac{Q}{a^3}r\\), proportional to r. It is zero at the centre."
    ],
    [
     "Solid insulating sphere, at the surface (r = a)",
     "\\(E=k_eQ/a^2\\), the greatest value."
    ],
    [
     "Charge inside a gaussian sphere of radius r < a",
     "\\(q_{in}=\\rho\\,\\frac43\\pi r^3=Q\\,r^3/a^3\\), which is less than Q."
    ],
    [
     "Field of an infinite charged rod",
     "\\(E=\\frac{\\lambda}{2\\pi\\varepsilon_0r}=2k_e\\frac{\\lambda}{r}\\), where \\(\\lambda\\) is the charge per unit length."
    ],
    [
     "Field of a thin infinite insulating sheet",
     "\\(E=\\frac{\\sigma}{2\\varepsilon_0}\\), because the flux leaves through two ends: \\(2EA=\\sigma A/\\varepsilon_0\\)."
    ],
    [
     "Field of an infinite conducting plate",
     "\\(E=\\frac{\\sigma}{\\varepsilon_0}\\)"
    ],
    [
     "Field between two conducting plates with opposite charges",
     "\\(E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{q}{A\\varepsilon_0}\\). The charges sit on the two inner faces."
    ],
    [
     "Three charge densities and their units",
     "Linear \\(\\lambda=Q/L\\) in C/m, surface \\(\\sigma=Q/A\\) in \\(\\mathrm{C/m^2}\\), volume \\(\\rho=Q/V\\) in \\(\\mathrm{C/m^3}\\)."
    ]
   ],
   "qa": [
    [
     "State Gauss's law and prove it for a point charge at the centre of a sphere.",
     "Statement: the total electric flux through any closed surface is equal to the net charge inside the surface divided by the permittivity, \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=q_{in}/\\varepsilon_0\\). Proof: put a charge q at the centre of a sphere of radius r. On the sphere \\(E=k_eq/r^2\\) is constant, and the field is radial, so it is parallel to \\(d\\vec A\\) and \\(\\cos\\theta=1\\). Then \\[\\Phi_E=EA=\\frac{k_eq}{r^2}(4\\pi r^2)\\] With \\(k_e=\\frac1{4\\pi\\varepsilon_0}\\) this becomes \\[\\Phi_E=\\frac q{\\varepsilon_0}\\] The radius cancels, so the flux does not depend on the size of the surface."
    ],
    [
     "A vertical electric field of magnitude \\(2\\times10^4\\) N/C exists above the Earth's surface on a day when a thunderstorm is brewing. A car with a rectangular size of 6.0 m by 3.0 m is traveling along a roadway sloping downward at 10.0°. Determine the electric flux through the bottom of the car.",
     "Given: \\(E=2\\times10^4\\ \\mathrm{N/C}\\), \\(A=6.0\\times3.0=18.0\\ \\mathrm{m^2}\\), and the normal to the bottom is 10° from the vertical field, so \\(\\theta=10^\\circ\\). Law: \\(\\Phi_E=EA\\cos\\theta\\). \\[\\Phi_E=(2\\times10^4)(18.0)\\cos10^\\circ\\] \\[\\Phi_E=3.55\\times10^5\\ \\mathrm{N\\cdot m^2/C}=355\\ \\mathrm{kN\\cdot m^2/C}\\]",
     "Sheet 2, Q10"
    ],
    [
     "A 40.0-cm-diameter loop is rotated in a uniform electric field until the position of maximum electric flux is found. The flux in this position is measured to be \\(5.2\\times10^5\\) N·m²/C. What is the magnitude of the electric field?",
     "Given: diameter 0.40 m, so \\(r=0.200\\ \\mathrm m\\); maximum flux means \\(\\theta=0^\\circ\\). Law: \\(\\Phi_E=EA\\cos\\theta\\) with \\(A=\\pi r^2\\). \\[A=\\pi(0.200)^2=0.126\\ \\mathrm{m^2}\\] \\[E=\\frac{\\Phi_E}{A}=\\frac{5.2\\times10^5}{0.1257}=4.14\\times10^6\\ \\mathrm{N/C}\\] So E = 4.14 MN/C.",
     "Sheet 2, Q11"
    ],
    [
     "A point charge of 12 µC is placed at the center of a spherical shell of radius 22 cm. What is the total electric flux through (a) the surface of the shell and (b) any hemispherical surface of the shell?",
     "(a) Law: \\(\\Phi_E=q_{in}/\\varepsilon_0\\). The radius is not needed. \\[\\Phi_E=\\frac{12\\times10^{-6}}{8.85\\times10^{-12}}=1.36\\times10^6\\ \\mathrm{N\\cdot m^2/C}\\] (b) The charge is at the centre, so by symmetry half of the flux passes through each hemisphere: \\[\\Phi_{half}=\\tfrac12(1.356\\times10^6)=6.78\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\]",
     "Sheet 2, Q12"
    ],
    [
     "Four closed surfaces, S1 through S4, are drawn with the charges -2Q, Q and -Q. S1 surrounds -2Q and Q, S2 surrounds Q and -Q, S3 surrounds all three, and S4 surrounds none. Find the electric flux through each surface.",
     "Law: \\(\\Phi_E=q_{in}/\\varepsilon_0\\), with the net charge inside each surface. \\[S_1:\\ \\frac{-2Q+Q}{\\varepsilon_0}=-\\frac Q{\\varepsilon_0}\\] \\[S_2:\\ \\frac{+Q-Q}{\\varepsilon_0}=0\\] \\[S_3:\\ \\frac{-2Q+Q-Q}{\\varepsilon_0}=-\\frac{2Q}{\\varepsilon_0}\\] \\[S_4:\\ 0\\ \\text{(no charge inside)}\\]",
     "Sheet 2, Q13"
    ],
    [
     "A point charge Q = 5 µC is located at the center of a cube of edge L = 0.1 m. In addition, six other identical point charges having q = -1.00 µC are positioned symmetrically around Q, inside the cube. Determine the electric flux through one face of the cube.",
     "Net charge inside: \\(q_{in}=5-6(1.00)=-1.00\\ \\mathrm{\\mu C}\\). Total flux: \\[\\Phi_E=\\frac{-1.00\\times10^{-6}}{8.85\\times10^{-12}}=-1.13\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\] The arrangement is symmetric, so each of the six faces takes one-sixth: \\[\\Phi_{face}=\\frac{-1.13\\times10^5}{6}=-1.88\\times10^4\\ \\mathrm{N\\cdot m^2/C}\\] That is -18.8 kN·m²/C. The minus sign means the net flux enters the cube.",
     "Sheet 2, Q14"
    ],
    [
     "A solid sphere of radius 40.0 cm has a total positive charge of 26.0 µC uniformly distributed throughout its volume. Calculate the magnitude of the electric field (a) 0 cm, (b) 10.0 cm, (c) 40.0 cm, and (d) 60.0 cm from the center of the sphere.",
     "(a) At the centre r = 0, so E = 0. (b) r < a, inside: \\[E=\\frac{k_eQr}{a^3}=\\frac{(8.99\\times10^9)(26\\times10^{-6})(0.1)}{(0.4)^3}\\] \\[E=3.65\\times10^5\\ \\mathrm{N/C}=365\\ \\mathrm{kN/C}\\] (c) r = a, surface: \\[E=\\frac{k_eQ}{a^2}=\\frac{(8.99\\times10^9)(26\\times10^{-6})}{(0.4)^2}\\] \\[E=1.46\\times10^6\\ \\mathrm{N/C}=1.46\\ \\mathrm{MN/C}\\] (d) r > a, outside: \\[E=\\frac{k_eQ}{r^2}=\\frac{(8.99\\times10^9)(26\\times10^{-6})}{(0.6)^2}\\] \\[E=6.49\\times10^5\\ \\mathrm{N/C}=649\\ \\mathrm{kN/C}\\] The direction is radially outward.",
     "Sheet 2, Q15"
    ],
    [
     "A cylindrical shell of radius 7.0 cm and length 240 cm has its charge uniformly distributed on its curved surface. The magnitude of the electric field at a point 19.0 cm radially outward from its axis (measured from the midpoint of the shell) is 36 kN/C. Find (a) the net charge on the shell and (b) the electric field at a point 4.0 cm from the axis.",
     "(a) Outside a long cylinder \\(E=2k_e\\lambda/r\\), so \\[\\lambda=\\frac{Er}{2k_e}=\\frac{(3.6\\times10^4)(0.190)}{2(8.99\\times10^9)}\\] \\[\\lambda=3.80\\times10^{-7}\\ \\mathrm{C/m}\\] \\[Q=\\lambda L=(3.804\\times10^{-7})(2.40)=9.13\\times10^{-7}\\ \\mathrm C\\] So Q = +913 nC (positive if the field points outward, as the solved sheet takes it). (b) 4.0 cm is inside the shell. A gaussian cylinder of that radius encloses no charge, so E = 0.",
     "Sheet 2, Q16"
    ],
    [
     "A 10.0-g piece of Styrofoam carries a net charge of -0.700 µC and floats above the center of a large horizontal sheet of plastic that has a uniform charge density on its surface. What is the charge per unit area on the plastic sheet?",
     "It floats, so the electric force balances the weight: \\(|q|E=mg\\). \\[E=\\frac{(0.010)(9.8)}{0.700\\times10^{-6}}=1.40\\times10^5\\ \\mathrm{N/C}\\] For a sheet of charge \\(E=|\\sigma|/2\\varepsilon_0\\), so \\[|\\sigma|=2(8.85\\times10^{-12})(1.40\\times10^5)\\] \\[|\\sigma|=2.48\\times10^{-6}\\ \\mathrm{C/m^2}\\] The force must push the negative piece away from the sheet, so the sheet is negative: \\(\\sigma=-2.48\\ \\mathrm{\\mu C/m^2}\\).",
     "Book Sheet 2, Q18"
    ],
    [
     "Determine the magnitude of the electric field at the surface of a lead-208 nucleus, which contains 82 protons and 126 neutrons. Assume the lead nucleus has a volume 208 times that of one proton, and consider a proton to be a sphere of radius \\(1.2\\times10^{-15}\\) m.",
     "Radius of the nucleus (volume goes with the cube of the radius): \\[a=\\sqrt[3]{208}\\,(1.2\\times10^{-15})=7.11\\times10^{-15}\\ \\mathrm m\\] Charge (protons only): \\[Q=82(1.6\\times10^{-19})=1.31\\times10^{-17}\\ \\mathrm C\\] Field at the surface of a uniformly charged sphere: \\[E=\\frac{k_eQ}{a^2}=\\frac{(8.99\\times10^9)(1.312\\times10^{-17})}{(7.11\\times10^{-15})^2}\\] \\[E=2.33\\times10^{21}\\ \\mathrm{N/C}\\]",
     "Book Sheet 2, Q19"
    ],
    [
     "The charge per unit length on a long, straight filament is 90 µC/m. Find the electric field (a) 10.0 cm, (b) 20.0 cm, and (c) 100 cm from the filament, where distances are measured perpendicular to the length of the filament.",
     "Infinite line of charge: \\(E=2k_e\\lambda/r\\), r in metres. (a) \\[E=\\frac{2(8.99\\times10^9)(90\\times10^{-6})}{0.100}\\] \\[E=1.62\\times10^7\\ \\mathrm{N/C}=16.2\\ \\mathrm{MN/C}\\] (b) \\[E=\\frac{2(8.99\\times10^9)(90\\times10^{-6})}{0.200}=8.09\\ \\mathrm{MN/C}\\] (c) \\[E=\\frac{2(8.99\\times10^9)(90\\times10^{-6})}{1.00}=1.62\\ \\mathrm{MN/C}\\] The field is directed outward from the filament, because the charge is positive.",
     "Lecture example"
    ]
   ],
   "quiz": [
    {
     "q": "A vertical electric field of magnitude \\(2\\times10^4\\) N/C exists above the Earth's surface on a day when a thunderstorm is brewing. A car with a rectangular size of 6.0 m by 3.0 m is traveling along a roadway sloping downward at 10.0°. Determine the electric flux through the bottom of the car.",
     "o": [
      [
       "\\(360\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This is \\(EA\\) without \\(\\cos10^\\circ\\). It would be right only on a level road."
      ],
      [
       "\\(355\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "Correct. \\(\\Phi_E=EA\\cos\\theta=(2\\times10^4)(18)\\cos10^\\circ=3.55\\times10^5\\), with \\(\\theta\\) between the normal and the vertical field."
      ],
      [
       "\\(62.5\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This uses \\(\\sin10^\\circ\\) in place of \\(\\cos10^\\circ\\), as if the angle were measured from the surface itself."
      ],
      [
       "\\(118\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This uses 6.0 as the area. The area is \\(6.0\\times3.0=18.0\\ \\mathrm{m^2}\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 2, Q10"
    },
    {
     "q": "A 40.0-cm-diameter loop is rotated in a uniform electric field until the position of maximum electric flux is found. The flux in this position is measured to be \\(5.2\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\). What is the magnitude of the electric field?",
     "o": [
      [
       "\\(1.03\\ \\mathrm{MN/C}\\)",
       "This takes 40 cm as the radius. It is the diameter, so the area used here is four times too large."
      ],
      [
       "\\(0.414\\ \\mathrm{MN/C}\\)",
       "This divides by the circumference \\(2\\pi r\\) and not by the area \\(\\pi r^2\\) of the loop."
      ],
      [
       "\\(65.3\\ \\mathrm{kN/C}\\)",
       "This multiplies the flux by the area. From \\(\\Phi_E=EA\\) the field is the flux divided by the area."
      ],
      [
       "\\(4.14\\ \\mathrm{MN/C}\\)",
       "Correct. At maximum flux \\(\\cos\\theta=1\\), so \\(E=\\Phi_E/\\pi r^2=5.2\\times10^5/0.1257\\) with \\(r=0.20\\ \\mathrm m\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 2, Q11"
    },
    {
     "q": "A point charge of \\(12\\ \\mathrm{\\mu C}\\) is placed at the center of a spherical shell of radius 22 cm. What is the total electric flux through the surface of the shell?",
     "o": [
      [
       "\\(1.36\\ \\mathrm{MN\\cdot m^2/C}\\)",
       "Correct. \\(\\Phi_E=q_{in}/\\varepsilon_0=12\\times10^{-6}/8.85\\times10^{-12}=1.36\\times10^6\\). The radius is extra information and is not needed."
      ],
      [
       "\\(678\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This is the flux through half of the shell, which is part (b) of the same problem."
      ],
      [
       "\\(108\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This is \\(k_eq\\). It forgets the factor \\(4\\pi\\) that comes from the area of the sphere."
      ],
      [
       "\\(2.23\\ \\mathrm{MN\\cdot m^2/C}\\)",
       "This number is the field at the shell, \\(k_eq/r^2=2.23\\times10^6\\ \\mathrm{N/C}\\), and not the flux."
      ]
     ],
     "a": 0,
     "src": "Sheet 2, Q12 (a)"
    },
    {
     "q": "A point charge of \\(12\\ \\mathrm{\\mu C}\\) is placed at the center of a spherical shell of radius 22 cm. What is the total electric flux through any hemispherical surface of the shell?",
     "o": [
      [
       "\\(1.36\\ \\mathrm{MN\\cdot m^2/C}\\)",
       "This is the flux through the whole shell. A hemisphere receives only half of the lines."
      ],
      [
       "\\(339\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This is one quarter of the total flux. A hemisphere is one half of the sphere."
      ],
      [
       "\\(678\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "Correct. The charge is at the centre, so half of \\(1.356\\times10^6\\) passes through each hemisphere."
      ],
      [
       "Zero",
       "Zero is for a closed surface with no charge inside. The hemisphere is open, and lines do pass through it."
      ]
     ],
     "a": 2,
     "src": "Sheet 2, Q12 (b)"
    },
    {
     "q": "Four closed surfaces, \\(S_1\\) through \\(S_4\\), are sketched together with the charges \\(-2Q\\), \\(Q\\) and \\(-Q\\). \\(S_3\\) surrounds all three charges. Find the electric flux through \\(S_3\\).",
     "o": [
      [
       "\\(+4Q/\\varepsilon_0\\)",
       "This adds the sizes 2Q + Q + Q and ignores the signs. Gauss's law uses the net charge."
      ],
      [
       "\\(-2Q/\\varepsilon_0\\)",
       "Correct. The net charge inside is \\(-2Q+Q-Q=-2Q\\), so \\(\\Phi_E=-2Q/\\varepsilon_0\\)."
      ],
      [
       "\\(-Q/\\varepsilon_0\\)",
       "This is the flux through \\(S_1\\), which surrounds only \\(-2Q\\) and \\(+Q\\)."
      ],
      [
       "Zero",
       "Zero is the flux through \\(S_2\\) (where +Q and -Q cancel) and \\(S_4\\) (no charge inside), not \\(S_3\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 2, Q13"
    },
    {
     "q": "A point charge \\(Q=5\\ \\mathrm{\\mu C}\\) is located at the center of a cube of edge \\(L=0.1\\ \\mathrm m\\). In addition, six other identical point charges having \\(q=-1.00\\ \\mathrm{\\mu C}\\) are positioned symmetrically around \\(Q\\) inside the cube. Determine the electric flux through one face of the cube.",
     "o": [
      [
       "\\(-113\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This is the flux through the whole cube. It still has to be divided by the six faces."
      ],
      [
       "\\(+94.2\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This counts only the central \\(5\\ \\mathrm{\\mu C}\\). The six negative charges are also inside the cube."
      ],
      [
       "\\(-18.8\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "Correct. \\(q_{in}=5-6=-1\\ \\mathrm{\\mu C}\\), and by symmetry one face takes one-sixth: \\(q_{in}/6\\varepsilon_0=-1.88\\times10^4\\)."
      ],
      [
       "\\(+207\\ \\mathrm{kN\\cdot m^2/C}\\)",
       "This adds the charges as 5 + 6 = 11 µC. The six charges are negative, so they are subtracted."
      ]
     ],
     "a": 2,
     "src": "Sheet 2, Q14"
    },
    {
     "q": "A solid sphere of radius 40 cm has a total positive charge of 26 µC uniformly distributed throughout its volume. the magnitude of the electric field at 10 cm",
     "o": [
      [
       "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
       "Correct. 10 cm is less than 40 cm, so the point is inside: \\(E=k_eQr/a^3=(8.99\\times10^9)(26\\times10^{-6})(0.1)/(0.4)^3\\)."
      ],
      [
       "\\(1.46\\times10^6\\ \\mathrm{N/C}\\)",
       "This is the field at the surface, r = 40 cm. Inside the sphere the field is smaller."
      ],
      [
       "\\(469\\times10^3\\ \\mathrm{N/C}\\)",
       "This is the misprint of 649, the field at 60 cm outside the sphere. It does not belong to 10 cm."
      ],
      [
       "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
       "This is larger than the surface value \\(1.46\\times10^6\\), which is the greatest field of this sphere."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q25)"
    },
    {
     "q": "A solid sphere of radius 40 cm has a total positive charge of 26 µC uniformly distributed throughout its volume. the magnitude of the electric field at 40 cm",
     "o": [
      [
       "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
       "This is the field at 10 cm, inside the sphere. At 40 cm the point is on the surface."
      ],
      [
       "\\(1.46\\times10^6\\ \\mathrm{N/C}\\)",
       "Correct. r = a, so \\(E=k_eQ/a^2=(8.99\\times10^9)(26\\times10^{-6})/(0.4)^2\\), the greatest value."
      ],
      [
       "\\(469\\times10^3\\ \\mathrm{N/C}\\)",
       "This is a misprint of 649, the field at 60 cm. Outside, the field is weaker than at the surface."
      ],
      [
       "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
       "The substitution gives 1.46, not 2. The value 2 belongs to a sphere of 20 µC and radius 0.3 m."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q26)"
    },
    {
     "q": "A cylindrical shell of radius 7.0 cm and length 240 cm has its charge uniformly distributed on its curved surface. The magnitude of the electric field at a point 19.0 cm radially outward from its axis (measured from the midpoint of the shell) is 36 kN/C. Find the net charge on the shell.",
     "o": [
      [
       "\\(1.83\\ \\mathrm{\\mu C}\\)",
       "This forgets the 2 in \\(E=2k_e\\lambda/r\\), so the charge comes out twice as large."
      ],
      [
       "\\(380\\ \\mathrm{nC}\\)",
       "This is the charge on one metre, \\(\\lambda=3.80\\times10^{-7}\\ \\mathrm{C/m}\\). It still has to be multiplied by 2.40 m."
      ],
      [
       "\\(336\\ \\mathrm{nC}\\)",
       "This uses r = 7.0 cm. The distance in the law is that of the point from the axis, 19.0 cm."
      ],
      [
       "\\(913\\ \\mathrm{nC}\\)",
       "Correct. \\(\\lambda=Er/2k_e=3.804\\times10^{-7}\\ \\mathrm{C/m}\\) on each metre, and over the whole length \\(Q=\\lambda L=9.13\\times10^{-7}\\ \\mathrm C\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 2, Q16 (a)"
    },
    {
     "q": "A cylindrical shell of radius 7.0 cm and length 240 cm has its charge uniformly distributed on its curved surface. The field 19.0 cm from its axis is 36 kN/C. Find the electric field at a point 4.0 cm from the axis, measured radially outward from the midpoint of the shell.",
     "o": [
      [
       "Zero",
       "Correct. 4.0 cm is inside the shell, where a gaussian cylinder encloses no charge, so E = 0."
      ],
      [
       "\\(171\\ \\mathrm{kN/C}\\)",
       "This is 36 × 19/4. The law \\(1/r\\) is valid only outside the shell, for r greater than 7.0 cm."
      ],
      [
       "\\(97.7\\ \\mathrm{kN/C}\\)",
       "This is the field just outside the surface, 36 × 19/7. The point at 4.0 cm is inside."
      ],
      [
       "\\(7.58\\ \\mathrm{kN/C}\\)",
       "This is 36 × 4/19, as if the field grew with r from the axis. No charge lies inside the shell."
      ]
     ],
     "a": 0,
     "src": "Sheet 2, Q16 (b)"
    },
    {
     "q": "A large flat horizontal sheet of charge has a charge per unit area of \\(9.00\\ \\mathrm{\\mu C/m^2}\\). Find the electric field just above the middle of the sheet.",
     "o": [
      [
       "\\(1017\\ \\mathrm{kN/C}\\)",
       "This is \\(\\sigma/\\varepsilon_0\\), the law of a conducting plate. A sheet of charge needs the 2 in the denominator."
      ],
      [
       "\\(254\\ \\mathrm{kN/C}\\)",
       "This divides by \\(4\\varepsilon_0\\). The two ends of the gaussian cylinder give only a factor 2."
      ],
      [
       "\\(508\\ \\mathrm{kN/C}\\)",
       "Correct. \\(E=\\sigma/2\\varepsilon_0=9.00\\times10^{-6}/(2\\times8.85\\times10^{-12})=5.08\\times10^5\\), directed upward, away from the positive sheet."
      ],
      [
       "\\(80.9\\ \\mathrm{kN/C}\\)",
       "This is \\(k_e\\sigma\\). The constant for a sheet is \\(1/2\\varepsilon_0=2\\pi k_e\\), not \\(k_e\\)."
      ]
     ],
     "a": 2,
     "src": "Book Sheet 2, Q17"
    },
    {
     "q": "A 10.0-g piece of Styrofoam carries a net charge of \\(-0.700\\ \\mathrm{\\mu C}\\) and floats above the center of a large horizontal sheet of plastic that has a uniform charge density on its surface. What is the charge per unit area on the plastic sheet?",
     "o": [
      [
       "\\(+2.48\\ \\mathrm{\\mu C/m^2}\\)",
       "The size is right, but a positive sheet would attract the negative piece downward, and it could not float."
      ],
      [
       "\\(-2.48\\ \\mathrm{\\mu C/m^2}\\)",
       "Correct. \\(E=mg/|q|=1.40\\times10^5\\) and \\(|\\sigma|=2\\varepsilon_0E\\). The sheet repels a negative charge, so it is negative."
      ],
      [
       "\\(-1.24\\ \\mathrm{\\mu C/m^2}\\)",
       "This uses \\(E=\\sigma/\\varepsilon_0\\), the conducting plate. Plastic is an insulator, so \\(E=\\sigma/2\\varepsilon_0\\)."
      ],
      [
       "\\(-0.253\\ \\mathrm{\\mu C/m^2}\\)",
       "This puts the mass in place of the weight. The weight is \\(mg\\), so g = 9.8 is missing."
      ]
     ],
     "a": 1,
     "src": "Book Sheet 2, Q18"
    },
    {
     "q": "Determine the magnitude of the electric field at the surface of a lead-208 nucleus, which contains 82 protons and 126 neutrons. Assume the lead nucleus has a volume 208 times that of one proton, and consider a proton to be a sphere of radius \\(1.2\\times10^{-15}\\ \\mathrm m\\).",
     "o": [
      [
       "\\(5.92\\times10^{21}\\ \\mathrm{N/C}\\)",
       "This charges all 208 particles. The 126 neutrons have no charge, so Q comes from 82 protons."
      ],
      [
       "\\(8.19\\times10^{22}\\ \\mathrm{N/C}\\)",
       "This uses the radius of one proton. The nucleus is larger: \\(a=\\sqrt[3]{208}\\times1.2\\times10^{-15}\\ \\mathrm m\\)."
      ],
      [
       "\\(1.66\\times10^7\\ \\mathrm{N/C}\\)",
       "This divides by \\(a\\) and not by \\(a^2\\). The field of a sphere needs the square of the radius."
      ],
      [
       "\\(2.33\\times10^{21}\\ \\mathrm{N/C}\\)",
       "Correct. The radius is \\(a=7.11\\times10^{-15}\\ \\mathrm m\\), the 82 protons give \\(Q=1.312\\times10^{-17}\\ \\mathrm C\\), and \\(E=k_eQ/a^2\\)."
      ]
     ],
     "a": 3,
     "src": "Book Sheet 2, Q19"
    },
    {
     "q": "What is the electric flux through a sphere that has a radius of 2 m and a charge \\(+1\\ \\mathrm{\\mu C}\\) is placed at its center?",
     "o": [
      [
       "\\(2.83\\times10^4\\ \\mathrm{N\\cdot m^2/C}\\)",
       "This divides the right flux by \\(r^2=4\\). The flux does not depend on the radius."
      ],
      [
       "\\(8.99\\times10^3\\ \\mathrm{N\\cdot m^2/C}\\)",
       "This is \\(k_eq\\). The flux is \\(4\\pi k_eq\\), which is equal to \\(q/\\varepsilon_0\\), so the factor \\(4\\pi\\) is missing here."
      ],
      [
       "\\(1.13\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\)",
       "Correct. \\(\\Phi_E=10^{-6}/8.85\\times10^{-12}=1.13\\times10^5\\). The radius is extra information."
      ],
      [
       "\\(2.26\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\)",
       "This multiplies the right flux by the radius 2. Only the enclosed charge counts."
      ]
     ],
     "a": 2,
     "src": "Book, Example 2.7"
    },
    {
     "q": "Two parallel plates each of \\(100\\ \\mathrm{cm^2}\\) surface area. What will be the electric field intensity at point between them if they have opposite equal charges \\(8.85\\times10^{-10}\\ \\mathrm C\\)?",
     "o": [
      [
       "\\(10^4\\ \\mathrm{N/C}\\)",
       "Correct. The area is one hundredth of a square metre, so \\(\\sigma=8.85\\times10^{-10}/10^{-2}=8.85\\times10^{-8}\\ \\mathrm{C/m^2}\\) and \\(E=\\sigma/\\varepsilon_0=10^4\\)."
      ],
      [
       "\\(5\\times10^3\\ \\mathrm{N/C}\\)",
       "This uses \\(\\sigma/2\\varepsilon_0\\), a single insulating sheet. Between two opposite conducting plates it is \\(\\sigma/\\varepsilon_0\\)."
      ],
      [
       "\\(10^2\\ \\mathrm{N/C}\\)",
       "This divides q by \\(\\varepsilon_0\\) and forgets the area. The charge must first become \\(\\sigma=q/A\\)."
      ],
      [
       "\\(1\\ \\mathrm{N/C}\\)",
       "This puts the area as 100 without changing \\(\\mathrm{cm^2}\\) to \\(\\mathrm{m^2}\\): \\(100\\ \\mathrm{cm^2}=10^{-2}\\ \\mathrm{m^2}\\)."
      ]
     ],
     "a": 0,
     "src": "Book, Example 2.9"
    },
    {
     "q": "Consider a uniform electric field E oriented in the x direction. Find the net electric flux through the surface of a cube of face area A whose edges are along the axes.",
     "o": [
      [
       "\\(EA\\)",
       "This is the flux through the face where the field leaves. The opposite face gives \\(-EA\\)."
      ],
      [
       "\\(6EA\\)",
       "This gives every face the flux \\(+EA\\). Four faces are parallel to the field and give zero."
      ],
      [
       "\\(2EA\\)",
       "This adds the two faces with the same sign. On the face where the field enters, \\(\\cos180^\\circ=-1\\)."
      ],
      [
       "\\(0\\)",
       "Correct. \\(-EA+EA+0+0+0+0=0\\): every line that enters the cube also leaves it."
      ]
     ],
     "a": 3,
     "src": "Book, Example 2.5"
    },
    {
     "q": "A flat plate of area \\(0.20\\ \\mathrm{m^2}\\) is in a uniform field of 500 N/C. The field makes an angle of \\(30^\\circ\\) with the <b>plane of the plate</b>. What is the flux through the plate?",
     "o": [
      [
       "\\(86.6\\ \\mathrm{N\\cdot m^2/C}\\)",
       "This uses \\(\\cos30^\\circ\\). The given angle is with the plate, and the law needs the angle with the normal."
      ],
      [
       "\\(50\\ \\mathrm{N\\cdot m^2/C}\\)",
       "Correct. The angle with the normal is \\(90^\\circ-30^\\circ=60^\\circ\\), so \\(500(0.20)\\cos60^\\circ=50\\)."
      ],
      [
       "\\(100\\ \\mathrm{N\\cdot m^2/C}\\)",
       "This is \\(EA\\), the flux when the plate is perpendicular to the field. Here it is tilted."
      ],
      [
       "\\(2500\\ \\mathrm{N\\cdot m^2/C}\\)",
       "This divides 500 by 0.20. Flux is the field multiplied by the area, not divided by it."
      ]
     ],
     "a": 1
    },
    {
     "q": "If the net electric flux through a closed surface is zero, the electric field must be zero at every point of the surface.",
     "o": [
      [
       "True",
       "The cube of Example 2.5 is a counterexample: E is not zero on its faces, but the entering and leaving flux cancel."
      ],
      [
       "False",
       "Correct. Zero net flux only says that the net charge inside is zero. The field on the surface can come from other charges."
      ]
     ],
     "a": 1
    },
    {
     "q": "The electric field inside a uniformly charged insulating solid sphere is directly proportional to the distance from its centre.",
     "o": [
      [
       "True",
       "Correct. \\(E=k_eQr/a^3\\) for \\(r\\lt a\\): Q and a are constant, so E grows in a straight line with r."
      ],
      [
       "False",
       "Falling with distance is the rule outside, \\(1/r^2\\). Inside, the enclosed charge grows as \\(r^3\\) and the area only as \\(r^2\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "For which value of the angle between the field and the outward vector \\(d\\vec A\\) is the flux through a surface element <b>negative</b>?",
     "o": [
      [
       "\\(0^\\circ\\)",
       "Here \\(\\cos0^\\circ=1\\), so the flux is positive and greatest: the lines leave the surface."
      ],
      [
       "\\(60^\\circ\\)",
       "Here \\(\\cos60^\\circ=0.5\\), so the flux is positive but half of its greatest value."
      ],
      [
       "\\(180^\\circ\\)",
       "Correct. \\(\\cos180^\\circ=-1\\): the field is anti-parallel to the outward vector, so the lines enter the surface."
      ],
      [
       "\\(90^\\circ\\)",
       "Here \\(\\cos90^\\circ=0\\): the lines are along the surface and none passes through, so the flux is zero."
      ]
     ],
     "a": 2
    },
    {
     "q": "The charge per unit length on a long, straight filament is \\(90\\ \\mathrm{\\mu C/m}\\). The electric field 10.0 cm from the filament, measured perpendicular to its length, is:",
     "o": [
      [
       "\\(8.09\\ \\mathrm{MN/C}\\)",
       "This leaves out the 2 of \\(2k_e\\lambda/r\\). It is also the field at 20.0 cm, twice the distance asked for."
      ],
      [
       "\\(16.2\\ \\mathrm{MN/C}\\)",
       "Correct. This is an infinite line of charge, with r in metres: \\(E=2k_e\\lambda/r=2(8.99\\times10^9)(90\\times10^{-6})/0.100=1.62\\times10^7\\ \\mathrm{N/C}\\)."
      ],
      [
       "\\(162\\ \\mathrm{MN/C}\\)",
       "This divides by \\(r^2\\), the law of a point charge. The field of a line of charge falls as \\(1/r\\)."
      ],
      [
       "\\(0.162\\ \\mathrm{MN/C}\\)",
       "This puts r = 10 in centimetres. The distance must be in metres, 0.100 m."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "What is the electric flux for a closed cylinder of radius R immersed in a uniform electric field E parallel to its axis?",
     "o": [
      [
       "\\(2\\pi R^2E\\)",
       "This adds the two ends with the same sign. The field enters one end, so that end gives \\(-E\\pi R^2\\)."
      ],
      [
       "\\(\\pi R^2E\\)",
       "This is the flux through one end only. The surface is closed, so the other end must be added with its sign."
      ],
      [
       "Zero",
       "Correct. The ends give \\(-EA\\) and \\(+EA\\), and the curved side gives 0 because the field runs along it. No charge is inside."
      ],
      [
       "\\(-\\pi R^2E\\)",
       "This is only the end where the field enters, \\(\\theta=180^\\circ\\). The same lines leave through the other end."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "\"The Total electric flux through any closed surface is equal to the charge inside the surface divided by permittivity\". This is:",
     "o": [
      [
       "Lenz's law",
       "Lenz's law is about the direction of an induced current that opposes a change in magnetic flux, not electric flux."
      ],
      [
       "Gauss's law",
       "Correct. This is the statement of Gauss's law, \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law)."
      ],
      [
       "Coulomb's law",
       "Coulomb's law gives the force between two point charges, \\(k_e|q_1||q_2|/r^2\\). It has no closed surface in it."
      ],
      [
       "Faraday's law",
       "Faraday's law relates an induced emf to the rate of change of magnetic flux through a loop."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2024/25"
    },
    {
     "q": "The net electric flux through a closed surface depends on the shape or size of the surface and is independent on the net charge inside the surface.",
     "o": [
      [
       "True",
       "The statement swaps the two halves of the rule. A sphere and a cube around the same charge have exactly the same flux."
      ],
      [
       "False",
       "Correct. It is the other way round: \\(\\Phi_E=q_{in}/\\varepsilon_0\\) depends only on the net charge inside, and not on the shape or size of the surface (L3, Gauss's law)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "A solid sphere of radius 0.4 m has a total positive charge of 26µC uniformly distributed throughout its volume. the magnitude of the electric field at 0.6 m is:",
     "o": [
      [
       "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
       "This is the field inside, at \\(r=0.1\\ \\mathrm{m}\\), from \\(E=k_eQr/a^3\\) (part b of the example)."
      ],
      [
       "\\(1.46\\times10^6\\ \\mathrm{N/C}\\)",
       "This is the field at the surface, \\(r=a=0.4\\ \\mathrm{m}\\), where it has its greatest value."
      ],
      [
       "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
       "This is larger than the surface field \\(1.46\\times10^6\\). Outside the sphere the field can only be weaker."
      ],
      [
       "\\(649\\times10^3\\ \\mathrm{N/C}\\)",
       "Correct. 0.6 m is outside the sphere (\\(r>a\\)), so \\(E=k_e\\frac Q{r^2}=\\frac{8.99\\times10^9\\times26\\times10^{-6}}{0.6^2}=649\\times10^3\\ \\mathrm{N/C}\\) (L3, Example 2.8 d; the book and the bank print 469, with the digits swapped ‡)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "The net electric flux through a closed surface depends on the net charge inside the surface and is independent of the shape or size of the surface.",
     "o": [
      [
       "True",
       "Correct. \\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) contains the inside charge only, no radius and no shape (L3, Gauss's law, Example 2.6)."
      ],
      [
       "False",
       "A larger or differently shaped surface around the same charge is crossed by the same number of field lines, so the flux does not change."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "A solid sphere of radius 0.3m has a total positive charge of 20 µC uniformly distributed throughout its volume. The magnitude of the electric field at 0.3 m:",
     "o": [
      [
       "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
       "This is a number from the book example (26 µC, a = 0.4 m, at 0.1 m). It does not belong to these data."
      ],
      [
       "\\(1.46\\times10^5\\ \\mathrm{N/C}\\)",
       "The book example gives \\(1.46\\times10^6\\) at the surface of its sphere. Here the digits and the power of ten are both different."
      ],
      [
       "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
       "Correct. \\(r=a\\), the surface: \\(E=k_e\\frac{Q}{a^2}=\\frac{8.99\\times10^9\\times20\\times10^{-6}}{0.3^2}=2.0\\times10^6\\ \\mathrm{N/C}\\) (L3, field at the surface of the sphere)."
      ],
      [
       "\\(649\\times10^3\\ \\mathrm{N/C}\\)",
       "This is the book example's field outside its sphere, at 0.6 m from 26 µC, not the present case."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "Gauss's law states that the total electric flux through any closed surface is equal to the net electric charge inside the surface divided by the permittivity.",
     "o": [
      [
       "True",
       "Correct. This is the law: \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law). The flux depends on the enclosed charge only."
      ],
      [
       "False",
       "All its parts are right: closed surface, net charge inside, and division by \\(\\varepsilon_0\\) and not by \\(4\\pi\\varepsilon_0\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The Total electric flux through any closed surface is equal to the charge enclosed by that surface divided by permittivity\". This is:",
     "o": [
      [
       "Lenz's law",
       "Lenz's law is about the direction of an induced current that opposes a change in magnetic flux, not electric flux."
      ],
      [
       "Maxwell's law",
       "Maxwell collected the laws of electricity and magnetism into one set, but this single statement carries the name of Gauss."
      ],
      [
       "Gauss's law",
       "Correct. This is the statement of Gauss's law, \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law)."
      ],
      [
       "Faraday's law",
       "Faraday's law relates an induced emf to the rate of change of magnetic flux through a loop."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "Gauss's law states that the net electric flux ϕ_E through any closed Gaussian surface is equal to the net charge inside the surface divided by 4πε.",
     "o": [
      [
       "True",
       "The \\(4\\pi\\) belongs to \\(k_e=\\frac1{4\\pi\\varepsilon_0}\\) in Coulomb's law. In the flux it cancels with the area \\(4\\pi r^2\\)."
      ],
      [
       "False",
       "Correct. The division is by \\(\\varepsilon_0\\) only: \\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The net electric flux through a closed surface depends on the net charge enclosed by the surface and is independent of the shape or size of the surface.",
     "o": [
      [
       "True",
       "Correct. \\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) contains the inside charge only, no radius and no shape (L3, Gauss's law, Example 2.6)."
      ],
      [
       "False",
       "A larger or differently shaped surface around the same charge is crossed by the same number of field lines, so the flux does not change."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "A solid sphere of radius 40 cm has a total positive charge of 26µC uniformly distributed throughout its volume. the magnitude of the electric field at 60 cm:",
     "o": [
      [
       "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
       "This is the field inside, at \\(r=0.1\\ \\mathrm{m}\\), from \\(E=k_eQr/a^3\\) (part b of the example)."
      ],
      [
       "\\(1.46\\times10^6\\ \\mathrm{N/C}\\)",
       "This is the field at the surface, \\(r=a=0.4\\ \\mathrm{m}\\), where it has its greatest value."
      ],
      [
       "\\(649\\times10^3\\ \\mathrm{N/C}\\)",
       "Correct. 0.6 m is outside the sphere (\\(r>a\\)), so \\(E=k_e\\frac Q{r^2}=\\frac{8.99\\times10^9\\times26\\times10^{-6}}{0.6^2}=649\\times10^3\\ \\mathrm{N/C}\\) (L3, Example 2.8 d; the book and the bank print 469, with the digits swapped ‡)."
      ],
      [
       "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
       "This is larger than the surface field \\(1.46\\times10^6\\). Outside the sphere the field can only be weaker."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 4,
   "title": "Capacitors",
   "notes": [
    {
     "h": "What a capacitor is and what it is used for",
     "pts": [
      "<b>Definition:</b> a <b>capacitor</b> consists of <b>two conducting plates separated by an insulator (or dielectric)</b>. It is a device that <b>stores electric charge</b>.",
      "The plates carry charges of <b>equal magnitude and opposite sign</b>: \\(+Q\\) on one and \\(-Q\\) on the other. When we say a capacitor \"has a charge \\(Q\\)\", the actual charges on its plates are \\(Q\\) and \\(-Q\\).",
      "<b>Materials:</b> in many practical applications the plates may be <b>aluminum foil</b>, while the dielectric may be <b>air, ceramic, paper, or mica</b>.",
      "<b>Uses (book list):</b> (1) to tune the frequency of radio receivers, (2) as filters in power supplies, (3) to eliminate sparking in automobile ignition systems, (4) as energy-storing devices in electronic flash units.",
      "The capacitance of a given capacitor <b>depends on its geometry and on the material (the dielectric) that separates the conductors</b>.",
      "<b>Figures:</b> Figure 3.1 shows two conductors of any shape, \\(+Q\\) and \\(-Q\\), with field lines going from the positive to the negative one. The first slide shows two flat metal plates, each of area \\(A\\), a distance \\(d\\) apart, with a dielectric of permittivity \\(\\varepsilon\\) between them."
     ]
    },
    {
     "h": "How a battery charges a capacitor",
     "pts": [
      "Each plate is connected to one terminal of a battery, which acts as a source of potential difference. If the capacitor is uncharged, the battery sets up an <b>electric field in the connecting wires</b>.",
      "<b>Plate on the negative terminal:</b> the field pushes electrons from the wire <b>onto</b> this plate, so it becomes <b>negative</b>. This goes on until the plate, the wire and the terminal are all at the <b>same electric potential</b>.",
      "At this equilibrium there is no potential difference between the terminal and the plate, so there is no electric field in the wire and the movement of electrons <b>stops</b>.",
      "<b>Plate on the positive terminal:</b> the similar process moves electrons <b>from</b> the plate to the wire, leaving this plate <b>positive</b>.",
      "<b>Final state:</b> the potential difference across the capacitor plates is <b>the same as that between the terminals of the battery</b>. (Printed page 57 has the lines of this sentence in a mixed order; this is the correct reading ‡)",
      "<b>In a charged capacitor</b> the electric field points from the positive plate to the negative plate."
     ],
     "fig": [
      "ph-cap-charge"
     ],
     "figAt": {
      "ph-cap-charge": 5
     },
     "figH": {
      "ph-cap-charge": "Watch the battery charge the plates"
     }
    },
    {
     "h": "Definition of capacitance and the farad",
     "pts": [
      "The amount of charge stored is <b>directly proportional to the applied voltage</b>: \\[q=Cv\\] The constant of proportionality \\(C\\) is the <b>capacitance</b>.",
      "<b>Definition (exam wording):</b> capacitance is the <b>ratio of the charge on one plate of a capacitor to the voltage difference between the two plates</b>, measured in farads (F): \\[C=\\frac{Q}{\\Delta V}\\]",
      "The book says the same with magnitudes: the ratio of the magnitude of the charge on <b>either</b> conductor to the magnitude of the potential difference between the conductors. So capacitance is <b>always a positive quantity</b>.",
      "In words: capacitance is a measure of the capacitor's ability to store charge, the amount of charge it can store <b>per unit of potential difference</b>.",
      "<b>The capacitance of a given capacitor is constant.</b> If the charge is doubled, the voltage doubles too, and the ratio \\(Q/\\Delta V\\) stays the same.",
      "<b>Unit:</b> the farad: \\[1\\ \\mathrm F=1\\ \\mathrm{C/V}\\] Because \\(1\\ \\mathrm V=1\\ \\mathrm{J/C}\\), the same unit is also \\(\\mathrm{C^2/J}\\) (book MCQ 1).",
      "The farad is a <b>large unit</b>, so typical values are in microfarads and picofarads: \\[1\\,\\mu\\mathrm F=10^{-6}\\ \\mathrm F\\] \\[1\\ \\mathrm{nF}=10^{-9}\\ \\mathrm F\\] \\[1\\ \\mathrm{pF}=10^{-12}\\ \\mathrm F\\]",
      "<b>Three uses of one law:</b> \\(Q=C\\Delta V\\), \\(\\Delta V=Q/C\\), \\(C=Q/\\Delta V\\). Bank Q32: 1 mC at 100 V: \\[C=\\frac{1\\times10^{-3}}{100}=10^{-5}\\ \\mathrm F=10\\,\\mu\\mathrm F\\] Bank Q33: 2 C on 1 F needs \\(\\Delta V=2/1=2\\ \\mathrm V\\).",
      "<b>Handy:</b> with \\(C\\) in µF and \\(\\Delta V\\) in volts, \\(Q\\) comes out directly in µC."
     ],
     "fig": [
      "ph-cap-ratio"
     ],
     "figAt": {
      "ph-cap-ratio": 4
     },
     "figH": {
      "ph-cap-ratio": "Q against ΔV: the slope is C"
     }
    },
    {
     "h": "Capacitance of a parallel-plate capacitor: the derivation",
     "pts": [
      "<b>Figure 3.2:</b> two parallel conducting plates, each of area \\(A\\), separated by a distance \\(d\\), joined to the terminals of a battery. One plate carries \\(+Q\\), the other \\(-Q\\).",
      "<b>Step 1.</b> The charge density on the plates is \\[\\sigma=\\frac QA\\]",
      "<b>Step 2.</b> We assume that the electric field is <b>uniform between the plates and zero elsewhere</b>. Its value is \\[E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0A}\\]",
      "<b>Step 3.</b> The field is uniform, so the potential difference between the plates is \\[\\Delta V=Ed=\\frac{Qd}{\\varepsilon_0A}\\]",
      "<b>Step 4.</b> Substitute in the definition: \\[C=\\frac{Q}{\\Delta V}=\\frac{Q}{Qd/\\varepsilon_0A}\\] \\[C=\\frac{\\varepsilon_0A}{d}\\] The charge \\(Q\\) cancels, so \\(C\\) does not depend on the charge.",
      "<b>In words:</b> the capacitance of a parallel-plate capacitor is <b>proportional to the area of its plates and inversely proportional to the plate separation</b>.",
      "With a dielectric material in the gap the slide writes \\(\\varepsilon\\) (permittivity of the material) in place of \\(\\varepsilon_0\\) (used for air): \\[C=\\frac{\\varepsilon A}{d}\\]",
      "<b>Constant:</b> \\(\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/(N\\cdot m^2)}\\). The slide, the book, the sheet and the bank print this unit as \"C² N/m²\", which is a misprint ‡"
     ]
    },
    {
     "h": "What changes the capacitance, and what does not",
     "pts": [
      "<b>The capacitance depends on three things (slide list):</b> (1) the <b>surface area</b> of the plates: the larger the area, the greater the capacitance; (2) the <b>spacing</b> between the plates: the smaller the spacing, the greater the capacitance; (3) the <b>permittivity</b> of the material: the higher the permittivity, the greater the capacitance.",
      "<b>Doubling questions:</b> \\(2A\\) gives \\(2C\\). \\(2d\\) gives \\(C/2\\). \\(2\\varepsilon\\) gives \\(2C\\). Both \\(2A\\) and \\(2d\\) together leave \\(C\\) <b>unchanged</b>: \\[\\frac{\\varepsilon_0(2A)}{2d}=\\frac{\\varepsilon_0A}{d}\\]",
      "<b>Changing \\(Q\\) or \\(\\Delta V\\) never changes \\(C\\).</b> If the charge is doubled, \\(C\\) is the same, while \\(E=Q/\\varepsilon_0A\\) and \\(\\Delta V=Q/C\\) are both doubled (bank Q40).",
      "<b>Isolated charged capacitor</b> (no battery): \\(Q\\) is <b>fixed</b>. Area doubled: \\(C\\) doubles, so \\(\\Delta V=Q/C\\) is <b>halved</b> (bank Q39), and \\(E\\) is halved too. Separation doubled: \\(C\\) is halved, so \\(\\Delta V\\) is <b>doubled</b>, while \\(E=Q/\\varepsilon_0A\\) does not change (book MCQ 11: \"none of the above\").",
      "<b>Battery still connected:</b> now \\(\\Delta V\\) is fixed and \\(Q=C\\Delta V\\) follows \\(C\\). The last two rows of the table follow from the same formulas ‡"
     ],
     "table": [
      [
       "Change",
       "C",
       "Q",
       "ΔV",
       "E"
      ],
      [
       "Charge doubled, same plates",
       "same",
       "×2",
       "×2",
       "×2"
      ],
      [
       "Isolated, area A doubled",
       "×2",
       "same",
       "÷2",
       "÷2"
      ],
      [
       "Isolated, separation d doubled",
       "÷2",
       "same",
       "×2",
       "same"
      ],
      [
       "On a battery, area A doubled ‡",
       "×2",
       "×2",
       "same",
       "same"
      ],
      [
       "On a battery, separation d doubled ‡",
       "÷2",
       "÷2",
       "same",
       "÷2"
      ]
     ],
     "fig": [
      "ph-cap-plates",
      "ph-cap-isolated"
     ],
     "figAt": {
      "ph-cap-plates": 1,
      "ph-cap-isolated": 4
     },
     "figH": {
      "ph-cap-plates": "Change the area, the gap or the material",
      "ph-cap-isolated": "Isolated, or still on the battery?"
     }
    },
    {
     "h": "Worked examples on the parallel-plate capacitor",
     "pts": [
      "<b>Example 3.1.</b> A parallel-plate capacitor with air between the plates has an area \\(A=2\\times10^{-4}\\ \\mathrm{m^2}\\) and a plate separation \\(d=1\\ \\mathrm{mm}\\). Find its capacitance.<br><b>Given:</b> \\(d=1\\times10^{-3}\\ \\mathrm m\\). <b>Law:</b> \\(C=\\varepsilon_0A/d\\). \\[C=\\frac{(8.85\\times10^{-12})(2\\times10^{-4})}{1\\times10^{-3}}\\] \\[C=1.77\\times10^{-12}\\ \\mathrm F=1.77\\ \\mathrm{pF}\\]",
      "<b>Slip in the material:</b> the slide, the book and bank Q36 print the area as \\(2\\times10^{4}\\ \\mathrm{m^2}\\). With that number the answer would be \\(1.77\\times10^{-4}\\ \\mathrm F\\). The answer 1.77 pF needs \\(2\\times10^{-4}\\ \\mathrm{m^2}\\) ‡. In the exam choose \\(1.77\\times10^{-12}\\ \\mathrm F\\).",
      "<b>Finding the separation (Sheet 3, Q8, memory chip).</b> \\(C=60.0\\times10^{-15}\\ \\mathrm F\\), \\(A=21.0\\times10^{-12}\\ \\mathrm{m^2}\\). Turn the law around: \\[d=\\frac{\\varepsilon_0A}{C}\\] \\[d=\\frac{(8.85\\times10^{-12})(21.0\\times10^{-12})}{60.0\\times10^{-15}}\\] \\[d=3.10\\times10^{-9}\\ \\mathrm m=3.10\\ \\mathrm{nm}\\]",
      "<b>Finding the voltage (bank Q41).</b> \\(A=0.2\\ \\mathrm{m^2}\\), \\(d=0.1\\ \\mathrm{mm}\\), \\(Q=4\\times10^{-6}\\ \\mathrm C\\). \\[C=\\frac{(8.85\\times10^{-12})(0.2)}{1\\times10^{-4}}=1.77\\times10^{-8}\\ \\mathrm F\\] \\[\\Delta V=\\frac QC=\\frac{4\\times10^{-6}}{1.77\\times10^{-8}}=226\\ \\mathrm V\\] The nearest choice is \\(2\\times10^2\\ \\mathrm V\\).",
      "<b>Finding the charge (bank Q42).</b> The same plates, wanted \\(\\Delta V=200\\ \\mathrm V\\): \\[Q=C\\Delta V=(1.77\\times10^{-8})(200)\\] \\[Q=3.54\\times10^{-6}\\ \\mathrm C\\approx3.5\\times10^{-6}\\ \\mathrm C\\] Book MCQ 14 gives the field \\(2.0\\times10^6\\ \\mathrm{V/m}\\) instead; \\(\\Delta V=Ed=200\\ \\mathrm V\\), so the answer is the same."
     ]
    },
    {
     "h": "3.4 Circuit symbols",
     "pts": [
      "A <b>circuit diagram</b> is a simplified representation of an actual circuit. <b>Circuit symbols</b> represent the various elements, and <b>lines represent wires</b>.",
      "<b>The battery's positive terminal is indicated by the longer line.</b>",
      "All points on the same wire, with no element between them, are at the <b>same potential</b>. This is how you recognise a parallel connection in a strange drawing: look at which two points each capacitor touches."
     ],
     "table": [
      [
       "Symbol (Figure 3.3)",
       "How it is drawn"
      ],
      [
       "Capacitor",
       "two parallel lines of equal length across the wire"
      ],
      [
       "Battery",
       "two parallel lines of different length: longer = positive (+), shorter = negative (−)"
      ],
      [
       "Switch",
       "a break in the wire with a tilted arm"
      ]
     ]
    },
    {
     "h": "3.5 Capacitors in parallel",
     "pts": [
      "<b>Figure 3.4:</b> \\(C_1\\) and \\(C_2\\) are drawn one above the other. Both left plates are joined to the positive terminal of the battery and both right plates to the negative terminal. The last drawing replaces them with one capacitor \\(C_{eq}\\).",
      "When the circuit is first connected, electrons are transferred from the left plates through the battery to the right plates: the left plates become positive and the right plates negative. The flow of charge <b>ceases when the voltage across the capacitors equals that of the battery</b>, and then the charge is maximum.",
      "<b>Same voltage:</b> the potential difference across each capacitor is the same and equals the battery voltage: \\[\\Delta V_1=\\Delta V_2=\\Delta V\\]",
      "<b>Charges add:</b> \\(Q_1=C_1\\Delta V\\), \\(Q_2=C_2\\Delta V\\), \\(Q_3=C_3\\Delta V\\), so \\[Q=Q_1+Q_2+Q_3\\] \\[Q=(C_1+C_2+C_3)\\,\\Delta V\\]",
      "The equivalent capacitor must have exactly the same external effect on the circuit, \\(Q=C_{eq}\\Delta V\\), therefore \\[C_{eq}=C_1+C_2+C_3+\\dots\\]",
      "<b>Learn this sentence:</b> the equivalent capacitance of a parallel combination of capacitors is the <b>algebraic sum of the individual capacitances and is greater than any of the individual capacitances</b>.",
      "<b>Example 3.5.</b> \\(C_1=5\\,\\mu\\mathrm F\\) and \\(C_2=12\\,\\mu\\mathrm F\\) in parallel on a 9.00 V battery.<br>(a) \\[C_{eq}=5.00+12.0=17.0\\,\\mu\\mathrm F\\] (b) The voltage across each is \\(9.00\\ \\mathrm V\\).<br>(c) \\[Q_5=(5.00)(9.00)=45.0\\,\\mu\\mathrm C\\] \\[Q_{12}=(12.0)(9.00)=108\\,\\mu\\mathrm C\\] Total: \\(45+108=153\\,\\mu\\mathrm C\\), the same as \\(17\\times9\\)."
     ]
    },
    {
     "h": "3.6 Capacitors in series",
     "pts": [
      "<b>Figure 3.5:</b> \\(C_1\\) and \\(C_2\\) follow each other on one wire, so there is a single path from the positive terminal, through \\(C_1\\), then \\(C_2\\), to the negative terminal.",
      "Electrons are transferred from the left plate of \\(C_1\\) to the right plate of \\(C_2\\) through the battery. As this negative charge accumulates on the right plate of \\(C_2\\), an equivalent amount of negative charge is removed from the left plate of \\(C_2\\), leaving it positive. All the right plates get \\(-Q\\) and all the left plates \\(+Q\\).",
      "<b>Same charge:</b> \\[Q_1=Q_2=Q\\]",
      "<b>Voltages add:</b> the battery voltage is split between the capacitors: \\[\\Delta V=\\Delta V_1+\\Delta V_2\\] \\[\\Delta V_1=\\frac Q{C_1},\\quad\\Delta V_2=\\frac Q{C_2}\\]",
      "With \\(\\Delta V=Q/C_{eq}\\) the charge cancels: \\[\\frac Q{C_{eq}}=\\frac Q{C_1}+\\frac Q{C_2}\\] \\[\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}+\\frac1{C_3}+\\dots\\]",
      "<b>Learn this sentence:</b> the inverse of the equivalent capacitance is the algebraic sum of the inverses of the individual capacitances, and the equivalent capacitance of a series combination is <b>always less than any individual capacitance</b> in the combination.",
      "<b>Example 3.6 (What If?).</b> The same 5 µF and 12 µF, now in series on 9.00 V.<br>(a) \\[\\frac1{C_{eq}}=\\frac1{5.00}+\\frac1{12.0}\\] \\[C_{eq}=\\frac{5\\times12}{5+12}=3.53\\,\\mu\\mathrm F\\] (c) \\[Q_1=Q_2=(3.53)(9.00)=31.8\\,\\mu\\mathrm C\\] (b) \\[\\Delta V_1=\\frac{31.8}{5.00}=6.35\\ \\mathrm V\\] \\[\\Delta V_2=\\frac{31.8}{12.0}=2.65\\ \\mathrm V\\] <b>Check:</b> \\(6.35+2.65=9.00\\ \\mathrm V\\)."
     ],
     "fig": [
      "ph-cap-two"
     ],
     "figAt": {
      "ph-cap-two": 6
     },
     "figH": {
      "ph-cap-two": "The same 5 and 12 µF: parallel, then series"
     }
    },
    {
     "h": "Series and parallel side by side, and Example 3.2",
     "pts": [
      "<b>Shortcut for two capacitors in series:</b> \\[C_{eq}=\\frac{C_1C_2}{C_1+C_2}\\] It works for <b>two only</b>. For three or more, add the inverses, then invert the result.",
      "<b>Identical capacitors:</b> \\(n\\) equal ones in series give \\(C/n\\); in parallel they give \\(nC\\).",
      "<b>In series the smallest capacitor takes the largest voltage</b>, because \\(Q\\) is the same and \\(\\Delta V=Q/C\\). <b>In parallel the largest capacitor takes the largest charge</b>, because \\(Q=C\\Delta V\\).",
      "<b>Trap:</b> resistors do the opposite (Lecture 5): resistors add in series, capacitors add in <b>parallel</b>.",
      "<b>Example 3.2.</b> Four capacitors, 3.0, 6.0, 12 and 24 µF, one after the other in a single loop with an 18 V battery. (a) Find the equivalent capacitance. \\[\\frac1{C_{eq}}=\\frac13+\\frac16+\\frac1{12}+\\frac1{24}=\\frac{15}{24}\\] \\[C_{eq}=\\frac{24}{15}=1.6\\,\\mu\\mathrm F\\]",
      "(b) The charge on the 12 µF capacitor equals the charge on the equivalent capacitor: \\[Q=(1.6)(18)=28.8\\,\\mu\\mathrm C\\approx29\\,\\mu\\mathrm C\\] (c) The voltage drop across it: \\[\\Delta V=\\frac QC=\\frac{28.8}{12}=2.4\\ \\mathrm V\\] <b>Check:</b> the four drops are 9.6, 4.8, 2.4 and 1.2 V, and they add up to 18 V."
     ],
     "table": [
      [
       "",
       "Parallel",
       "Series"
      ],
      [
       "Same for all",
       "voltage ΔV",
       "charge Q"
      ],
      [
       "Adds up",
       "charge: Q = Q₁ + Q₂ + …",
       "voltage: ΔV = ΔV₁ + ΔV₂ + …"
      ],
      [
       "Equivalent",
       "\\(C_{eq}=C_1+C_2+\\dots\\)",
       "\\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}+\\dots\\)"
      ],
      [
       "Size of the result",
       "greater than any of them",
       "less than any of them"
      ],
      [
       "5 µF and 12 µF",
       "17.0 µF",
       "3.53 µF"
      ]
     ],
     "fig": [
      "ph-cap-stairs"
     ],
     "figAt": {
      "ph-cap-stairs": 5
     },
     "figH": {
      "ph-cap-stairs": "Example 3.2: 18 V come down in four stairs"
     }
    },
    {
     "h": "Reducing a network step by step: Examples 3.3 and 3.4",
     "pts": [
      "<b>Method:</b> (1) start from the innermost group, a pair that is clearly in series or clearly in parallel; (2) replace it with its equivalent; (3) redraw the circuit; (4) repeat until one capacitor is left between a and b.",
      "<b>How to decide:</b> two capacitors are in <b>series</b> if the wire between them has <b>no branch</b>; they are in <b>parallel</b> if both ends of one are joined by wires to both ends of the other.",
      "<b>Example 3.3, the circuit</b> (all in µF): from a the wire splits into two branches that meet again at b. <b>Upper branch:</b> 4.0, then in series the parallel pair (1.0 and 3.0). <b>Lower branch:</b> the parallel pair (6.0 and 2.0), then in series 8.0.",
      "<b>Solution.</b> Parallel pairs: \\(1+3=4\\,\\mu\\mathrm F\\) and \\(2+6=8\\,\\mu\\mathrm F\\).<br>Upper branch, 4 and 4 in series: \\[\\frac1{C}=\\frac14+\\frac14=\\frac12\\quad\\Rightarrow\\quad C=2\\,\\mu\\mathrm F\\] Lower branch, 8 and 8 in series: \\[\\frac1{C}=\\frac18+\\frac18=\\frac14\\quad\\Rightarrow\\quad C=4\\,\\mu\\mathrm F\\] The two branches are in parallel: \\[C_{eq}=2+4=6\\,\\mu\\mathrm F\\]",
      "<b>Example 3.4, the circuit:</b> three parallel branches between the two ends. Top branch: one capacitor \\(C\\). Middle branch: two capacitors \\(C\\) in series. Bottom branch: three capacitors \\(C\\) in series. All are identical.",
      "<b>Solution.</b> First the series rule: the branches become \\(C\\), \\(C/2\\) and \\(C/3\\). Then the parallel rule: \\[C_{eq}=C\\left(1+\\frac12+\\frac13\\right)\\] \\[C_{eq}=\\frac{11}6C=1.83\\,C\\]"
     ],
     "fig": [
      "ph-cap-ex33"
     ],
     "figAt": {
      "ph-cap-ex33": 3
     },
     "figH": {
      "ph-cap-ex33": "Example 3.3: redraw after every step"
     }
    },
    {
     "h": "The six-capacitor network of the slides",
     "pts": [
      "<b>Question:</b> find the equivalent capacitance between points a and b. \\(C_1=1\\), \\(C_2=2\\), \\(C_3=3\\), \\(C_4=4\\), \\(C_5=5\\) and \\(C_6=6\\,\\mu\\mathrm F\\).",
      "<b>The circuit:</b> two branches from a to b. <b>Upper branch</b> (points m, g, h): \\(C_4\\) between m and g, then between g and h a parallel group: \\(C_2\\) on top, and under it \\(C_6\\) and \\(C_3\\) in series (between d and e). <b>Lower branch</b> (points k, l): \\(C_1\\) in parallel with \\(C_5\\).",
      "<b>Step 1.</b> \\(C_3\\) and \\(C_6\\) in series: \\[\\frac1{C_{de}}=\\frac16+\\frac13=\\frac12\\] \\[C_{de}=2\\,\\mu\\mathrm F\\]",
      "<b>Step 2.</b> \\(C_1\\) and \\(C_5\\) in parallel: \\[C_{kl}=1+5=6\\,\\mu\\mathrm F\\]",
      "<b>Step 3.</b> \\(C_2\\) and \\(C_{de}\\) in parallel: \\[C_{gh}=2+2=4\\,\\mu\\mathrm F\\]",
      "<b>Step 4.</b> \\(C_4\\) (called \\(C_{mg}\\)) and \\(C_{gh}\\) in series: \\[C_{mh}=\\frac{4\\times4}{4+4}=2\\,\\mu\\mathrm F\\]",
      "<b>Step 5.</b> \\(C_{mh}\\) and \\(C_{kl}\\) in parallel: \\[C_{eq}=2+6=8\\,\\mu\\mathrm F\\]"
     ],
     "fig": [
      "ph-cap-six"
     ],
     "figAt": {
      "ph-cap-six": 6
     },
     "figH": {
      "ph-cap-six": "Six capacitors, five steps"
     }
    },
    {
     "h": "Example 3.7: finding two unknown capacitors",
     "pts": [
      "<b>Question:</b> two capacitors give an equivalent capacitance of 9.00 pF when connected in parallel and 2.00 pF when connected in series. What is the capacitance of each?",
      "<b>Two equations.</b> Parallel: \\[C_1+C_2=9.00\\quad\\Rightarrow\\quad C_1=9.00-C_2\\] Series: \\[\\frac{C_1C_2}{C_1+C_2}=2.00\\]",
      "<b>Substitute</b> the first in the second: \\[\\frac{(9.00-C_2)\\,C_2}{9.00}=2.00\\] \\[C_2^2-9.00\\,C_2+18.0=0\\] \\[(C_2-6.00)(C_2-3.00)=0\\]",
      "So \\(C_2=6.00\\) and \\(C_1=3.00\\), or the other way round. <b>The two capacitances are 3.00 pF and 6.00 pF.</b> Check: \\(3+6=9\\) and \\(18/9=2\\).",
      "<b>Fast way:</b> you need two numbers whose <b>sum</b> is the parallel value and whose <b>product</b> is parallel times series: sum 9, product \\(9\\times2=18\\)."
     ]
    },
    {
     "h": "Charge on every capacitor in a network (the long exam question)",
     "pts": [
      "<b>Method:</b> (1) reduce the network to \\(C_{eq}\\); (2) find the total charge \\(Q=C_{eq}\\Delta V\\); (3) go back one step at a time: a <b>series</b> group passes on the <b>same charge</b>, a <b>parallel</b> group has the <b>same voltage</b>, \\(\\Delta V_p=Q/C_p\\), and each member takes \\(Q_i=C_i\\Delta V_p\\); (4) check that charges in parallel add up to the total, and voltages in series add up to the battery.",
      "<b>Sheet 3, Q3 (January 2023/24), the circuit:</b> from a the wire splits into two branches. Upper: 15.0 µF in series with 3.00 µF. Lower: 6.00 µF. The branches join again, then 20.0 µF in series leads to b. \\(\\Delta V_{ab}=15.0\\ \\mathrm V\\).",
      "<b>(a) Capacitance.</b> \\[C_s=\\frac{15.0\\times3.00}{15.0+3.00}=2.50\\,\\mu\\mathrm F\\] \\[C_p=2.50+6.00=8.50\\,\\mu\\mathrm F\\] \\[C_{eq}=\\frac{8.50\\times20.0}{8.50+20.0}=5.96\\,\\mu\\mathrm F\\]",
      "<b>(b) Charges.</b> Total charge, which is also the charge on the 20.0 µF: \\[Q=(5.965)(15.0)=89.5\\,\\mu\\mathrm C\\] Voltage across the parallel part: \\[\\Delta V_p=\\frac{89.5}{8.50}=10.5\\ \\mathrm V\\] \\[Q_6=(6.00)(10.53)=63.2\\,\\mu\\mathrm C\\] \\[Q_{15}=Q_3=(2.50)(10.53)=26.3\\,\\mu\\mathrm C\\] <b>Check:</b> \\(63.2+26.3=89.5\\,\\mu\\mathrm C\\).",
      "<b>Sheet 3, Q7 (August 2022/23), the circuit:</b> one loop with a 9.00 V battery at the bottom: 17.40 µF on the left side, at the top 6.00 µF in parallel with 11.40 µF, and 17.40 µF on the right side.",
      "<b>Solution.</b> \\[C_p=6.00+11.40=17.40\\,\\mu\\mathrm F\\] Three equal capacitors in series: \\[C_{eq}=\\frac{17.40}3=5.80\\,\\mu\\mathrm F\\] \\[Q=(5.80)(9.00)=52.2\\,\\mu\\mathrm C\\] This is the charge on each 17.40 µF. Across the pair: \\[\\Delta V_p=\\frac{52.2}{17.40}=3.00\\ \\mathrm V\\] \\[Q_6=(6.00)(3.00)=18.0\\,\\mu\\mathrm C\\] \\[Q_{11.4}=(11.40)(3.00)=34.2\\,\\mu\\mathrm C\\]",
      "<b>Book sheet Q7 (January 2025/26)</b> is the same circuit with 8.00, 6.00 parallel 2.00, and 8.00 µF on 9.00 V: \\[C_{eq}=\\frac{8.00}3=2.67\\,\\mu\\mathrm F\\] \\[Q=\\tfrac83(9.00)=24.0\\,\\mu\\mathrm C\\] Each 8.00 µF has 24.0 µC, the 6.00 µF has 18.0 µC and the 2.00 µF has 6.00 µC."
     ],
     "fig": [
      "ph-cap-q3",
      "ph-cap-q7"
     ],
     "figAt": {
      "ph-cap-q3": 3,
      "ph-cap-q7": 6
     },
     "figH": {
      "ph-cap-q3": "Sheet 3, Q3: in to the equivalent, back out with the charges",
      "ph-cap-q7": "Sheet 3, Q7 and its January 2025/26 twin"
     }
    },
    {
     "h": "The other sheet and bank networks",
     "pts": [
      "The table gives the reduction of every other network in the sheets and the question bank. The full solutions with each step are in the Q&amp;A of this lecture.",
      "<b>Drawing trap in Q5:</b> the diamond has plain wires on two sides. The lower left side joins a to the bottom corner, and the upper right side joins the top corner to b. So all three branches (4.0, then 7.0 with 5.0, then 6.0) lie between a and b, and they are in <b>parallel</b>.",
      "<b>Rounding in Q4:</b> the sheet prints 8.66 and 6.04 µF. Without early rounding the values are \\(8.67\\) and \\(6.05\\,\\mu\\mathrm F\\) ‡. Keep extra digits until the last step."
     ],
     "table": [
      [
       "Problem",
       "Reduction",
       "Result"
      ],
      [
       "Sheet 3, Q4",
       "top: (5 series 10) twice, in parallel with 2 → 8.67; bottom: 10 + 10 = 20; then series",
       "6.05 µF"
      ],
      [
       "Sheet 3, Q5",
       "5 series 7 → 2.92; then 2.92 + 4 + 6",
       "12.9 µF"
      ],
      [
       "Sheet 3, Q6",
       "C + 5C = 6C; then in series with 3C",
       "2C"
      ],
      [
       "Book sheet, Q8",
       "3 series 6 → 2; 2 series 4 → 1.33; then parallel",
       "3.33 µF"
      ],
      [
       "Bank Q46",
       "two branches, each 6 series 6 → 3; then 3 + 3",
       "6 µF"
      ],
      [
       "Bank Q47",
       "C + C = 2C; then in series with C",
       "2C/3"
      ]
     ],
     "fig": [
      "ph-cap-diamond"
     ],
     "figAt": {
      "ph-cap-diamond": 1
     },
     "figH": {
      "ph-cap-diamond": "Sheet 3, Q5: the diamond is only three parallel branches"
     }
    }
   ],
   "cards": [
    [
     "Capacitor (definition)",
     "Two conducting plates separated by an insulator (or dielectric). It stores electric charge; the plates carry +Q and −Q."
    ],
    [
     "Capacitance (definition)",
     "The ratio of the charge on one plate of a capacitor to the voltage difference between the two plates, measured in farads: \\(C=\\frac{Q}{\\Delta V}\\)."
    ],
    [
     "The farad",
     "The SI unit of capacitance: \\(1\\ \\mathrm F=1\\ \\mathrm{C/V}\\) (the same as \\(\\mathrm{C^2/J}\\)). It is a large unit."
    ],
    [
     "Prefixes: µF, nF, pF",
     "\\(1\\,\\mu\\mathrm F=10^{-6}\\ \\mathrm F\\), \\(1\\ \\mathrm{nF}=10^{-9}\\ \\mathrm F\\), \\(1\\ \\mathrm{pF}=10^{-12}\\ \\mathrm F\\)."
    ],
    [
     "Capacitance of a parallel-plate capacitor",
     "\\(C=\\frac{\\varepsilon_0A}{d}\\) with air, \\(C=\\frac{\\varepsilon A}{d}\\) with a dielectric of permittivity ε."
    ],
    [
     "The three things capacitance depends on",
     "(1) Surface area of the plates: larger area, greater C. (2) Spacing between the plates: smaller spacing, greater C. (3) Permittivity of the material: higher permittivity, greater C."
    ],
    [
     "Value and unit of ε₀",
     "\\(\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/(N\\cdot m^2)}\\)."
    ],
    [
     "Field and voltage between parallel plates",
     "\\(E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0A}\\) and \\(\\Delta V=Ed\\). The field is uniform between the plates and zero elsewhere."
    ],
    [
     "Capacitors in parallel: what is the same, what adds?",
     "Same voltage; the charges add. \\(C_{eq}=C_1+C_2+C_3+\\dots\\), greater than any individual capacitance."
    ],
    [
     "Capacitors in series: what is the same, what adds?",
     "Same charge; the voltages add. \\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}+\\dots\\), less than any individual capacitance."
    ],
    [
     "Two capacitors in series, one formula",
     "\\(C_{eq}=\\frac{C_1C_2}{C_1+C_2}\\) (product over sum, for two only)."
    ],
    [
     "n identical capacitors C",
     "In series: C/n. In parallel: nC."
    ],
    [
     "Both A and d are doubled",
     "C is unchanged: \\(\\frac{\\varepsilon_0(2A)}{2d}=\\frac{\\varepsilon_0A}{d}\\)."
    ],
    [
     "The charge on a parallel-plate capacitor is doubled",
     "C does not change. The electric field and the potential difference are both doubled."
    ],
    [
     "Isolated charged capacitor, plate area doubled",
     "Q is fixed, C doubles, so the potential difference is halved."
    ],
    [
     "Battery symbol: which line is positive?",
     "The longer line is the positive terminal, the shorter one is the negative terminal."
    ],
    [
     "Which capacitor gets the largest voltage in series?",
     "The smallest one, because Q is the same and \\(\\Delta V=Q/C\\)."
    ],
    [
     "Charges in a network: the order of work",
     "Reduce to \\(C_{eq}\\), find \\(Q=C_{eq}\\Delta V\\), then go back: series keeps the same Q, parallel keeps the same voltage \\(\\Delta V_p=Q/C_p\\)."
    ],
    [
     "Uses of capacitors (book list)",
     "Tuning the frequency of radio receivers; filters in power supplies; eliminating sparking in automobile ignition systems; energy-storing devices in electronic flash units."
    ]
   ],
   "qa": [
    [
     "Sheet 3, Q1. (a) How much charge is on each plate of a 4.00 µF capacitor when it is connected to a 12.0-V battery? (b) If this same capacitor is connected to a 1.50-V battery, what charge is stored?",
     "Given: \\(C=4.00\\times10^{-6}\\ \\mathrm F\\). Law: \\(Q=C\\Delta V\\). (a) \\[Q=(4.00\\times10^{-6})(12.0)\\] \\[Q=4.80\\times10^{-5}\\ \\mathrm C=48.0\\,\\mu\\mathrm C\\] One plate has +48.0 µC and the other −48.0 µC. (b) The capacitance is the same: \\[Q=(4.00\\times10^{-6})(1.50)\\] \\[Q=6.00\\times10^{-6}\\ \\mathrm C=6.00\\,\\mu\\mathrm C\\]",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q2. Two conductors having net charges of +10.0 µC and −10.0 µC have a potential difference of 10.0 V between them. (a) Determine the capacitance of the system. (b) What is the potential difference between the two conductors if the charges on each are increased to +100 µC and −100 µC?",
     "(a) Law: \\(C=Q/\\Delta V\\), with the charge on one conductor only. \\[C=\\frac{10.0\\times10^{-6}}{10.0}\\] \\[C=1.00\\times10^{-6}\\ \\mathrm F=1.00\\,\\mu\\mathrm F\\] (b) The capacitance is a constant of the system, so \\[\\Delta V=\\frac QC=\\frac{100\\times10^{-6}}{1.00\\times10^{-6}}=100\\ \\mathrm V\\] The charge became 10 times larger, so the voltage did too.",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q3. Four capacitors are connected as shown in the figure. (a) Find the equivalent capacitance between points a and b. (b) Calculate the charge on each capacitor if ΔVab = 15.0 V. (Figure: from a the wire splits into two parallel branches. Upper branch: 15.0 µF in series with 3.00 µF. Lower branch: 6.00 µF. The branches join again, then 20.0 µF in series leads to b.)",
     "(a) Upper branch, series: \\[C_s=\\frac{15.0\\times3.00}{18.0}=2.50\\,\\mu\\mathrm F\\] In parallel with 6.00: \\[C_p=2.50+6.00=8.50\\,\\mu\\mathrm F\\] In series with 20.0: \\[C_{eq}=\\frac{8.50\\times20.0}{28.5}=5.96\\,\\mu\\mathrm F\\] (b) Total charge: \\[Q=(5.965)(15.0)=89.5\\,\\mu\\mathrm C\\] This is the charge on the 20.0 µF. Parallel part: \\[\\Delta V_p=\\frac{89.5}{8.50}=10.53\\ \\mathrm V\\] \\[Q_6=(6.00)(10.53)=63.2\\,\\mu\\mathrm C\\] \\[Q_{15}=Q_3=(2.50)(10.53)=26.3\\,\\mu\\mathrm C\\] The sheet reaches the same numbers with \\(Q_1/2.5=(89.5-Q_1)/6\\). Check: 63.2 + 26.3 = 89.5 µC.",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q4. Find the equivalent capacitance between points a and b for the group of capacitors connected as shown in the figure. Take C₁ = 5.00 µF, C₂ = 10.0 µF, and C₃ = 2.00 µF. (Figure: a is at the top on a vertical wire. Between the top junction and the middle junction there are three parallel paths: on the left C₁ then C₂ in series, in the centre C₃, on the right C₁ then C₂ in series. From the middle junction down to b there are two C₂ capacitors in parallel.)",
     "Each side path, series: \\[C_s=\\frac{5.00\\times10.0}{15.0}=3.33\\,\\mu\\mathrm F\\] Upper group, three paths in parallel: \\[C_{p1}=2(3.33)+2.00=8.67\\,\\mu\\mathrm F\\] Lower group, two in parallel: \\[C_{p2}=2(10.0)=20.0\\,\\mu\\mathrm F\\] The two groups are in series: \\[C_{eq}=\\frac{8.67\\times20.0}{28.67}=6.05\\,\\mu\\mathrm F\\] The sheet prints 8.66 and 6.04 because it rounded 3.33 early ‡",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q5. Find the equivalent capacitance between points a and b in the combination of capacitors shown in the figure. (Figure: a diamond. a is the left corner and b the right corner. Upper left side: 4.0 µF. Lower left side: plain wire. Upper right side: plain wire. Lower right side: 6.0 µF. The vertical diagonal from the top corner to the bottom corner has 7.0 µF and 5.0 µF in series.)",
     "The bottom corner is joined to a by a plain wire, so it is the same point as a. The top corner is joined to b by a plain wire, so it is the same point as b. So all three branches lie between a and b. Diagonal, series: \\[C_s=\\frac{5.0\\times7.0}{12.0}=2.92\\,\\mu\\mathrm F\\] Three branches in parallel: \\[C_p=2.92+4.00+6.00=12.9\\,\\mu\\mathrm F\\]",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q6. Three capacitors are connected to a battery as shown in the figure. Their capacitances are C₁ = 3C, C₂ = C, and C₃ = 5C. What is the equivalent capacitance of this set of capacitors? (Figure: C₁ is on the top wire next to the battery. After it, C₂ and C₃ are two vertical branches side by side, both between the top wire and the bottom wire.)",
     "C₂ and C₃ touch the same two wires, so they are in parallel: \\[C_{23}=C+5C=6C\\] This group is in series with C₁: \\[\\frac1{C_{eq}}=\\frac1{3C}+\\frac1{6C}=\\frac{3}{6C}=\\frac1{2C}\\] \\[C_{eq}=2C\\] (The book's copy of this problem writes C₁ = 5C where it means C₃ = 5C ‡)",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q7. Find (a) the equivalent capacitance of the capacitors in the figure, (b) the charge on each capacitor. (Figure: one loop with a 9.00 V battery at the bottom. 17.40 µF on the left side, at the top 6.00 µF in parallel with 11.40 µF, 17.40 µF on the right side.)",
     "(a) Parallel pair: \\[C_p=6.00+11.40=17.40\\,\\mu\\mathrm F\\] Three capacitors in series: \\[\\frac1{C_{eq}}=\\frac3{17.40}\\] \\[C_{eq}=5.80\\,\\mu\\mathrm F\\] (b) Total charge: \\[Q=(5.80)(9.00)=52.2\\,\\mu\\mathrm C\\] Each 17.40 µF capacitor has 52.2 µC. The pair shares 52.2 µC: \\[Q_6=\\frac{52.2\\times6.00}{17.40}=18.0\\,\\mu\\mathrm C\\] \\[Q_{11.4}=\\frac{52.2\\times11.40}{17.40}=34.2\\,\\mu\\mathrm C\\] Check: 18.0 + 34.2 = 52.2 µC, and each of the three groups has 3.00 V, which adds up to 9.00 V.",
     "Sheet 3"
    ],
    [
     "Sheet 3, Q8. A 1-megabit computer memory chip contains many 60.0 × 10⁻¹⁵ F capacitors. Each capacitor has a plate area of 21.0 × 10⁻¹² m². Determine the plate separation of such a capacitor. (Assume a parallel-plate configuration.)",
     "Given: \\(C=60.0\\times10^{-15}\\ \\mathrm F\\), \\(A=21.0\\times10^{-12}\\ \\mathrm{m^2}\\). Law: \\(C=\\varepsilon_0A/d\\), so \\(d=\\varepsilon_0A/C\\). \\[d=\\frac{(8.85\\times10^{-12})(21.0\\times10^{-12})}{60.0\\times10^{-15}}\\] \\[d=3.10\\times10^{-9}\\ \\mathrm m=3.10\\ \\mathrm{nm}\\]",
     "Sheet 3"
    ],
    [
     "Book sheet, Q8. For the system of capacitors shown in the figure, find (a) the equivalent capacitance of the system, (b) the charge on each capacitor, and (c) the potential difference across each capacitor. (Figure: a 90.0 V battery feeds two parallel branches. Upper branch: 3.00 µF in series with 6.00 µF. Lower branch: 2.00 µF in series with 4.00 µF.)",
     "(a) Upper branch: \\[C_u=\\frac{3\\times6}{9}=2.00\\,\\mu\\mathrm F\\] Lower branch: \\[C_l=\\frac{2\\times4}{6}=1.33\\,\\mu\\mathrm F\\] In parallel: \\[C_{eq}=2.00+1.33=3.33\\,\\mu\\mathrm F\\] (b) Each branch has the full 90.0 V: \\[Q_3=Q_6=(2.00)(90.0)=180\\,\\mu\\mathrm C\\] \\[Q_2=Q_4=(1.333)(90.0)=120\\,\\mu\\mathrm C\\] (c) \\[\\Delta V_3=\\frac{180}3=60.0\\ \\mathrm V\\] \\[\\Delta V_6=\\frac{180}6=30.0\\ \\mathrm V\\] \\[\\Delta V_2=\\frac{120}2=60.0\\ \\mathrm V\\] \\[\\Delta V_4=\\frac{120}4=30.0\\ \\mathrm V\\] Check: 60 + 30 = 90 V in each branch. The book gives no solution for this one; this one is worked out from the rules of the lecture.",
     "Book sheet, Q8"
    ],
    [
     "Derive the capacitance of a parallel-plate capacitor with air between its plates.",
     "Let each plate have area A, let the separation be d and the charge Q. The charge density is \\[\\sigma=\\frac QA\\] The field is uniform between the plates and zero elsewhere: \\[E=\\frac{\\sigma}{\\varepsilon_0}=\\frac Q{\\varepsilon_0A}\\] The potential difference is \\[\\Delta V=Ed=\\frac{Qd}{\\varepsilon_0A}\\] From the definition: \\[C=\\frac Q{\\Delta V}=\\frac{Q}{Qd/\\varepsilon_0A}=\\frac{\\varepsilon_0A}d\\] So C is proportional to the area of the plates and inversely proportional to the plate separation, and it does not depend on Q."
    ]
   ],
   "quiz": [
    {
     "q": "The units of capacitance are equivalent to:",
     "o": [
      [
       "J/C",
       "This is the volt, the unit of potential difference: \\(1\\ \\mathrm V=1\\ \\mathrm{J/C}\\)."
      ],
      [
       "V/C",
       "This is the farad turned upside down. Capacitance is charge over voltage, C/V."
      ],
      [
       "J²/C",
       "The square is on the wrong unit. From \\(\\mathrm{C/V}\\) with \\(\\mathrm V=\\mathrm{J/C}\\) the coulomb is squared, not the joule."
      ],
      [
       "C/J",
       "This is \\(1/\\mathrm V\\). One more coulomb is needed in the numerator to get C/V."
      ],
      [
       "C²/J",
       "Correct. \\(1\\ \\mathrm F=1\\ \\mathrm{C/V}\\) and \\(1\\ \\mathrm V=1\\ \\mathrm{J/C}\\), so dividing by J/C brings a second coulomb to the numerator: \\(\\mathrm{C^2/J}\\)."
      ]
     ],
     "a": 4,
     "src": "Book sheet, MCQ 1"
    },
    {
     "q": "A capacitor C \"has a charge Q\". The actual charges on its plates are:",
     "o": [
      [
       "Q, Q",
       "Two equal charges of the same sign are not what a battery does: it takes electrons from one plate and puts them on the other."
      ],
      [
       "Q/2, Q/2",
       "The charge is not shared between the plates, and the signs must be opposite."
      ],
      [
       "Q, −Q",
       "Correct. The plates carry equal magnitudes and opposite signs, and Q is the magnitude on either plate."
      ],
      [
       "Q/2, −Q/2",
       "The signs are right but the size is not: each plate has the full magnitude Q, not a half."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q31)"
    },
    {
     "q": "The capacitance of a parallel-plate capacitor is:",
     "o": [
      [
       "proportional to the plate area",
       "Correct. In \\(C=\\varepsilon_0A/d\\) the area is in the numerator."
      ],
      [
       "proportional to the charge stored",
       "\\(Q\\) and \\(\\Delta V\\) grow together, so their ratio C stays constant for a given capacitor."
      ],
      [
       "independent of any material inserted between the plates",
       "The material enters through its permittivity in \\(C=\\varepsilon A/d\\): higher permittivity, greater capacitance."
      ],
      [
       "proportional to the plate separation",
       "The separation d is in the denominator, so the capacitance is inversely proportional to it."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q35)"
    },
    {
     "q": "The capacitance of a parallel-plate capacitor with air between the plates has an area \\(A=2\\times10^{-4}\\ \\mathrm{m^2}\\) and a plate separation d = 1 mm is (note that \\(\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/(N\\cdot m^2)}\\)). [The paper prints the area as \\(2\\times10^{4}\\), a misprint ‡]",
     "o": [
      [
       "\\(1.77\\times10^{-12}\\ \\mathrm F\\)",
       "Correct. Substitute the area of one plate and d in metres: \\(C=\\frac{(8.85\\times10^{-12})(2\\times10^{-4})}{10^{-3}}=1.77\\times10^{-12}\\ \\mathrm F=1.77\\ \\mathrm{pF}\\)."
      ],
      [
       "\\(3.54\\times10^{-12}\\ \\mathrm F\\)",
       "This is twice the right value, as if both plates were counted in the area. A is the area of one plate."
      ],
      [
       "\\(1.77\\times10^{-9}\\ \\mathrm F\\)",
       "The digits are right but the power is wrong by 1000, a slip in changing 1 mm to \\(10^{-3}\\) m."
      ],
      [
       "\\(3.54\\times10^{-9}\\ \\mathrm F\\)",
       "Two mistakes together: the area is doubled and the power of ten is wrong by 1000."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q36)"
    },
    {
     "q": "If the plate area of an isolated charged parallel-plate capacitor is doubled:",
     "o": [
      [
       "the electric field is doubled",
       "\\(E=Q/\\varepsilon_0A\\) with Q fixed: doubling the area halves the field."
      ],
      [
       "the potential difference is halved",
       "Correct. Isolated means Q is fixed, C doubles, and \\(\\Delta V=Q/C\\) becomes half."
      ],
      [
       "the charge on each plate is halved",
       "An isolated capacitor has no path for charge to leave, so the charge on each plate stays the same."
      ],
      [
       "none of the above",
       "One statement in the list is true: the potential difference is halved."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q39)"
    },
    {
     "q": "If the plate separation of an isolated charged parallel-plate capacitor is doubled:",
     "o": [
      [
       "the electric field is doubled",
       "\\(E=Q/\\varepsilon_0A\\) does not contain d, so the field stays the same."
      ],
      [
       "the potential difference is halved",
       "It is doubled: \\(\\Delta V=Ed\\) with the same field and twice the distance."
      ],
      [
       "the charge on each plate is halved",
       "The capacitor is isolated, so its charge cannot change."
      ],
      [
       "the surface charge density on each plate is doubled",
       "\\(\\sigma=Q/A\\), and neither the charge nor the area has changed."
      ],
      [
       "none of the above",
       "Correct. Q, σ and E stay the same, C is halved and the potential difference is doubled, and no choice says that."
      ]
     ],
     "a": 4,
     "src": "Book sheet, MCQ 11"
    },
    {
     "q": "A parallel-plate capacitor has a plate area of 0.2 m² and a plate separation of 0.1 mm. If the charge on each plate has a magnitude of \\(4\\times10^{-6}\\) C the potential difference across the plates is approximately:",
     "o": [
      [
       "0",
       "The plates have opposite charges, so there is a field and a potential difference between them."
      ],
      [
       "\\(4\\times10^{-2}\\ \\mathrm V\\)",
       "This is far too small. With \\(C=1.77\\times10^{-8}\\) F the charge needs hundreds of volts, so a power of ten was lost."
      ],
      [
       "\\(1\\times10^{2}\\ \\mathrm V\\)",
       "This is about half of 226 V. It comes from an extra factor 2, for example adding the areas of the two plates."
      ],
      [
       "\\(2\\times10^{2}\\ \\mathrm V\\)",
       "Correct. First find the capacitance, then divide: \\(C=\\varepsilon_0A/d=1.77\\times10^{-8}\\) F, and \\(\\Delta V=Q/C=226\\) V, about \\(2\\times10^2\\) V."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q41)"
    },
    {
     "q": "A parallel-plate capacitor has a plate area of 0.2 m² and a plate separation of 0.1 mm. To obtain the potential difference 200 V between the plates, the magnitude of the charge on each plate should be:",
     "o": [
      [
       "\\(8.9\\times10^{-7}\\ \\mathrm C\\)",
       "This is a quarter of the right charge. It gives only about 50 V on these plates."
      ],
      [
       "\\(1.8\\times10^{-6}\\ \\mathrm C\\)",
       "This is half of the right charge: it would give 100 V, not 200 V."
      ],
      [
       "\\(3.5\\times10^{-6}\\ \\mathrm C\\)",
       "Correct. The capacitance of these plates is \\(C=1.77\\times10^{-8}\\) F, and \\(Q=C\\Delta V=(1.77\\times10^{-8})(200)=3.54\\times10^{-6}\\) C."
      ],
      [
       "\\(1.4\\times10^{-5}\\ \\mathrm C\\)",
       "This is four times the right charge and would give about 800 V."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q42)"
    },
    {
     "q": "Capacitors C₁ and C₂ are connected in series. The equivalent capacitance is given by:",
     "o": [
      [
       "\\(C_1C_2/(C_1+C_2)\\)",
       "Correct. \\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}=\\frac{C_1+C_2}{C_1C_2}\\), and turning both sides over gives product over sum."
      ],
      [
       "\\((C_1+C_2)/C_1C_2\\)",
       "This is \\(1/C_{eq}\\). The last step, turning it over, was forgotten."
      ],
      [
       "\\(1/(C_1+C_2)\\)",
       "This adds the capacitances and inverts the sum. The inverses must be added, not the values."
      ],
      [
       "\\(C_1/C_2\\)",
       "A ratio of two capacitances has no unit, so it cannot be a capacitance."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q43)"
    },
    {
     "q": "Capacitors C₁ and C₂ are connected in parallel. The equivalent capacitance is given by:",
     "o": [
      [
       "\\(C_1C_2/(C_1+C_2)\\)",
       "This is the formula for two capacitors in series."
      ],
      [
       "\\((C_1+C_2)/C_1C_2\\)",
       "This is \\(1/C_{eq}\\) of the series connection, and its unit is 1/F."
      ],
      [
       "\\(1/(C_1+C_2)\\)",
       "The sum is right for parallel, but there is no reason to invert it."
      ],
      [
       "\\(C_1+C_2\\)",
       "Correct. The voltage is common and the charges add, so \\(C_{eq}\\Delta V=C_1\\Delta V+C_2\\Delta V\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q44)"
    },
    {
     "q": "The diagram shows four 6-µF capacitors. The capacitance between points a and b is: (Figure: two parallel branches between a and b; each branch has two 6-µF capacitors in series.)",
     "o": [
      [
       "3 µF",
       "This is only one branch, 6 in series with 6. The second branch in parallel still has to be added."
      ],
      [
       "4 µF",
       "This value comes from no correct reduction: each branch is 3 µF, and two of them in parallel give 6 µF."
      ],
      [
       "6 µF",
       "Correct. Each branch: \\(6\\times6/12=3\\) µF. In parallel: \\(3+3=6\\) µF."
      ],
      [
       "9 µF",
       "This adds a third group of 3 µF that is not in the diagram. There are two branches only."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q46)"
    },
    {
     "q": "Two identical capacitors, each with capacitance C, are connected in parallel and the combination is connected in series to a third identical capacitor. The equivalent capacitance of this arrangement is:",
     "o": [
      [
       "2C/3",
       "Correct. The parallel pair gives 2C, and in series with the third \\(\\frac{2C\\cdot C}{2C+C}=\\frac{2C}3\\)."
      ],
      [
       "C",
       "The series capacitor C must make the result less than C, so C itself is impossible."
      ],
      [
       "3C/2",
       "This is \\(C/2+C\\), the reverse arrangement: two in series, then the third in parallel."
      ],
      [
       "2C",
       "This is the parallel pair alone. The third capacitor in series was left out."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q47)"
    },
    {
     "q": "Two conductors having net charges of +10.0 µC and −10.0 µC have a potential difference of 10.0 V between them. What is the potential difference between the two conductors if the charges on each are increased to +100 µC and −100 µC?",
     "o": [
      [
       "10.0 V",
       "The voltage does not stay fixed here. The capacitance is what stays constant, so more charge means more voltage."
      ],
      [
       "100 V",
       "Correct. The capacitance is constant: \\(C=10.0/10.0=1.00\\) µF, then \\(\\Delta V=100/1.00=100\\) V."
      ],
      [
       "200 V",
       "This uses \\(Q=200\\) µC, the two charges added. Q is the magnitude on one conductor only."
      ],
      [
       "1.00 V",
       "This divides by 10 where it should multiply: \\(\\Delta V=Q/C\\) grows with Q."
      ]
     ],
     "a": 1,
     "src": "Sheet 3, Q2 (b)"
    },
    {
     "q": "Find the equivalent capacitance between points a and b in the combination of capacitors shown in the figure. (Figure: a diamond with a at the left corner and b at the right corner. Upper left side 4.0 µF, lower left side plain wire, upper right side plain wire, lower right side 6.0 µF; the vertical diagonal has 7.0 µF and 5.0 µF in series.)",
     "o": [
      [
       "22.0 µF",
       "This adds all four values. The 7.0 and 5.0 µF are in series, so they must be combined to 2.92 µF first."
      ],
      [
       "1.32 µF",
       "This treats all four as one series chain. The plain wires put the three branches in parallel."
      ],
      [
       "12.9 µF",
       "Correct. \\(5\\times7/12=2.92\\) µF for the diagonal, then \\(2.92+4.00+6.00=12.9\\) µF."
      ],
      [
       "10.0 µF",
       "This is only \\(4.0+6.0\\). The branch with 7.0 and 5.0 µF was ignored."
      ]
     ],
     "a": 2,
     "src": "Sheet 3, Q5"
    },
    {
     "q": "Three capacitors are connected to a battery as shown in the figure. Their capacitances are C₁ = 3C, C₂ = C, and C₃ = 5C. What is the equivalent capacitance of this set of capacitors? (Figure: C₁ is in series with the battery; C₂ and C₃ are in parallel with each other after it.)",
     "o": [
      [
       "9C",
       "This is the result if all three were in parallel: \\(3C+C+5C\\). C₁ is in series with the pair."
      ],
      [
       "2C",
       "Correct. The parallel pair is \\(C+5C=6C\\), and in series with C₁ it gives \\(\\frac{3C\\cdot6C}{9C}=2C\\)."
      ],
      [
       "6C",
       "This is only the parallel pair C₂ and C₃. C₁ in series still has to be included."
      ],
      [
       "C/2",
       "This is \\(\\frac13+\\frac16=\\frac12\\) without the final inversion of the sum."
      ]
     ],
     "a": 1,
     "src": "Sheet 3, Q6"
    },
    {
     "q": "A 1-megabit computer memory chip contains many \\(60.0\\times10^{-15}\\) F capacitors. Each capacitor has a plate area of \\(21.0\\times10^{-12}\\ \\mathrm{m^2}\\). Determine the plate separation of such a capacitor. (Assume a parallel-plate configuration.)",
     "o": [
      [
       "\\(3.10\\times10^{-6}\\ \\mathrm m\\)",
       "The digits are right but the power is wrong: \\(-12-12+15=-9\\), not −6."
      ],
      [
       "\\(3.23\\times10^{8}\\ \\mathrm m\\)",
       "This is \\(C/(\\varepsilon_0A)\\), the inverse of the right expression. It is hundreds of thousands of kilometres."
      ],
      [
       "\\(2.53\\times10^{-14}\\ \\mathrm m\\)",
       "This is \\(\\varepsilon_0C/A\\): the capacitance and the area changed places."
      ],
      [
       "\\(3.10\\times10^{-9}\\ \\mathrm m\\)",
       "Correct. Solve the parallel-plate law for the separation: \\(d=\\varepsilon_0A/C=\\frac{(8.85\\times10^{-12})(21.0\\times10^{-12})}{60.0\\times10^{-15}}=3.10\\) nm."
      ]
     ],
     "a": 3,
     "src": "Sheet 3, Q8"
    },
    {
     "q": "A capacitor holds 36.0 µC when it is connected to a 12.0 V battery. It is then connected to a 20.0 V battery instead. The charge on it becomes:",
     "o": [
      [
       "36.0 µC",
       "The charge is not a fixed property. What stays fixed is the capacitance, 3.00 µF."
      ],
      [
       "21.6 µC",
       "This uses the ratio upside down, \\(36\\times12/20\\). A larger voltage must give a larger charge."
      ],
      [
       "720 µC",
       "This multiplies the old charge by the new voltage. The capacitance, not the charge, is multiplied by \\(\\Delta V\\)."
      ],
      [
       "60.0 µC",
       "Correct. The capacitance does not change: \\(C=36.0/12.0=3.00\\) µF, then \\(Q=(3.00)(20.0)=60.0\\) µC."
      ]
     ],
     "a": 3
    },
    {
     "q": "Capacitors of 2.0, 3.0 and 6.0 µF are connected in series to a 12 V battery. The charge on the 3.0 µF capacitor is:",
     "o": [
      [
       "36 µC",
       "This is \\(3.0\\times12\\), as if the 3.0 µF had the full battery voltage. In series the voltage is split."
      ],
      [
       "12 µC",
       "Correct. \\(\\frac12+\\frac13+\\frac16=1\\), so \\(C_{eq}=1.0\\) µF and \\(Q=(1.0)(12)=12\\) µC on each capacitor."
      ],
      [
       "132 µC",
       "This uses \\(2+3+6=11\\) µF, the parallel rule, on a series circuit."
      ],
      [
       "4.0 µC",
       "This divides the 12 µC by three. In series the charge is the same on every capacitor, it is not shared."
      ]
     ],
     "a": 1
    },
    {
     "q": "Capacitors of 4.0 µF and 6.0 µF are connected in series to a 20 V battery. The potential difference across the 4.0 µF capacitor is:",
     "o": [
      [
       "12 V",
       "Correct. \\(C_{eq}=24/10=2.4\\) µF, the charge on each is \\(Q=48\\) µC, and \\(\\Delta V=48/4.0=12\\) V."
      ],
      [
       "8.0 V",
       "This is the voltage across the 6.0 µF capacitor, \\(48/6.0\\). The smaller capacitor takes the larger share."
      ],
      [
       "10 V",
       "An equal split is right only when the two capacitances are equal."
      ],
      [
       "20 V",
       "The full battery voltage would be across each capacitor only in a parallel connection."
      ]
     ],
     "a": 0
    },
    {
     "q": "A parallel-plate capacitor has capacitance C. Which change gives the greatest new capacitance?",
     "o": [
      [
       "Plate area three times larger and separation doubled",
       "\\(C\\) becomes \\(\\frac32C=1.5C\\). The larger gap takes back part of the gain."
      ],
      [
       "Separation reduced to one third, same area",
       "\\(C\\) becomes \\(3C\\). It is good, but another choice gives \\(4C\\)."
      ],
      [
       "Plate area doubled and separation halved",
       "Correct. Each change gives a factor of 2: \\(\\frac{\\varepsilon_0(2A)}{d/2}=4\\frac{\\varepsilon_0A}d=4C\\), the largest of the four."
      ],
      [
       "Plate area halved and a dielectric of four times the permittivity",
       "\\(C\\) becomes \\(\\frac42C=2C\\). Halving the area cancels half of the gain from the dielectric."
      ]
     ],
     "a": 2
    },
    {
     "q": "A farad is the same as a:",
     "o": [
      [
       "J/V",
       "Joule per volt is a coulomb, because \\(1\\ \\mathrm V=1\\ \\mathrm{J/C}\\). It is a unit of charge, not of capacitance."
      ],
      [
       "V/J",
       "Volt per joule is the inverse of a coulomb. The farad needs charge in the numerator and voltage in the denominator."
      ],
      [
       "C/V",
       "Correct. Capacitance is \\(C=Q/\\Delta V\\), so its unit is coulomb per volt, which is called the farad."
      ],
      [
       "V/C",
       "This is the farad turned upside down: voltage over charge instead of charge over voltage."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q30)"
    },
    {
     "q": "To charge a 1F capacitor with 2C requires a potential difference of:",
     "o": [
      [
       "5V",
       "5 V would put \\(Q=C\\Delta V=5\\ \\mathrm{C}\\) on a 1 F capacitor, more than the 2 C that the question gives."
      ],
      [
       "0.2V",
       "0.2 V stores only \\(0.2\\ \\mathrm{C}\\) on 1 F. It comes from a slip of the decimal point in \\(Q/C\\)."
      ],
      [
       "2V",
       "Correct. \\(C=Q/\\Delta V\\), so \\(\\Delta V=Q/C=2/1=2\\ \\mathrm{V}\\) (L4, definition of capacitance)."
      ],
      [
       "none of these",
       "The value 2 V is printed in the list, so there is no need for \"none of these\"."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Let Q denote charge, V denote potential difference, and U denote stored energy. Of these quantities, capacitors in parallel must have the same:",
     "o": [
      [
       "Q only",
       "Equal charge is the property of capacitors in series. In parallel \\(Q_i=C_i\\Delta V\\), so a larger \\(C\\) takes more charge."
      ],
      [
       "U only",
       "The stored energy depends on \\(C\\) as well as on \\(V\\) (\\(U=\\tfrac12CV^2\\) ‡), so it differs when the capacitances differ."
      ],
      [
       "V only",
       "Correct. Capacitors in parallel are joined to the same two points, so \\(\\Delta V_1=\\Delta V_2=\\Delta V\\). The charges add: \\(Q=Q_1+Q_2\\) (L4, parallel combination; question bank Q45)."
      ],
      [
       "Q and U only",
       "Both Q and U change with the capacitance of each branch. Only the voltage is forced to be common."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "If both the plate area and the plate separation of a parallel-plate capacitor are doubled, the capacitance is:",
     "o": [
      [
       "doubled",
       "It would double if only the area were doubled. Doubling the separation cancels that gain."
      ],
      [
       "halved",
       "It would halve if only the separation were doubled. The doubled area makes up for it."
      ],
      [
       "unchanged",
       "Correct. \\(C=\\varepsilon_0\\frac{A}{d}\\). The new value is \\(\\varepsilon_0\\frac{2A}{2d}=\\varepsilon_0\\frac{A}{d}\\), so nothing changes (L4, parallel-plate capacitor; question bank Q38)."
      ],
      [
       "tripled",
       "No combination of factors of 2 in \\(A/d\\) can give a factor of 3."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Two capacitors, C1=5µF and C2=12µF, are connected in parallel, and the resulting combination is connected to a 9.00-V battery, the total charge is:",
     "o": [
      [
       "\\(17\\times10^{-6}\\ \\mathrm{C}\\)",
       "17 is the equivalent capacitance in microfarads. It still has to be multiplied by the 9 V."
      ],
      [
       "\\(3.52\\times10^{-6}\\ \\mathrm{C}\\)",
       "3.53 is the series equivalent \\(\\frac{5\\times12}{17}\\) in microfarads. The capacitors are in parallel, and it is not a charge."
      ],
      [
       "\\(153\\times10^{-6}\\ \\mathrm{C}\\)",
       "Correct. Parallel: \\(C_{eq}=5+12=17\\,\\mu\\mathrm{F}\\). Then \\(Q=C_{eq}\\Delta V=17\\times10^{-6}\\times9=153\\times10^{-6}\\ \\mathrm{C}\\), that is 45 µC + 108 µC (L4, Example 3.5)."
      ],
      [
       "\\(531\\times10^{-6}\\ \\mathrm{C}\\)",
       "This has the digits of 153 in another order. It would need 59 V across the 17 µF."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2024/25"
    },
    {
     "q": "If the permittivity of the material of a parallel-plate capacitor is doubled, the capacitance is doubled.",
     "o": [
      [
       "True",
       "Correct. \\(C=\\varepsilon\\frac{A}{d}\\): the capacitance is directly proportional to the permittivity, so doubling one doubles the other (L4, parallel-plate capacitor)."
      ],
      [
       "False",
       "False would mean that \\(C\\) does not follow \\(\\varepsilon\\). In \\(C=\\varepsilon A/d\\) the permittivity multiplies the whole expression."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The equivalent unit of Farad is (C/V).",
     "o": [
      [
       "True",
       "Correct. \\(C=\\frac{Q}{\\Delta V}\\), so \\(1\\ \\mathrm{F}=1\\ \\mathrm{C/V}\\) (L4, definition of capacitance; question bank Q29, Q30)."
      ],
      [
       "False",
       "Capacitance is charge divided by voltage, so its unit must be coulomb per volt. V/C would be the inverse of a farad."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The equivalent capacitance of two capacitors in a parallel combination is always less than the capacitance of either capacitor by itself.",
     "o": [
      [
       "True",
       "\"Always less than either\" is the property of the series combination, where the inverses are added."
      ],
      [
       "False",
       "Correct. In parallel \\(C_{eq}=C_1+C_2\\), which is always <b>greater</b> than either one (L4, parallel combination)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "To charge a 2-F capacitor with 10C requires a potential difference of:",
     "o": [
      [
       "2V",
       "2 V would store only \\(Q=C\\Delta V=4\\ \\mathrm{C}\\) on the 2 F capacitor, not the 10 C that is asked for."
      ],
      [
       "0.2V",
       "This is \\(2/10\\): the capacitance was divided by the charge, so the fraction is upside down."
      ],
      [
       "5V",
       "Correct. \\(C=Q/\\Delta V\\), so \\(\\Delta V=Q/C=10/2=5\\ \\mathrm{V}\\) (L4, definition of capacitance)."
      ],
      [
       "none of these",
       "The value 5 V is printed in the list, so \"none of these\" cannot be the answer."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Capacitance is the ratio of the charge on one plate of a capacitor to the voltage difference between the two plates, measured in farads.",
     "o": [
      [
       "True",
       "Correct. This is the definition: \\(C=\\frac Q{\\Delta V}\\) in farads, \\(1\\ \\mathrm{F}=1\\ \\mathrm{C/V}\\) (L4, definition of capacitance)."
      ],
      [
       "False",
       "Every part agrees with the definition: the charge of one plate, the voltage between the plates, and the farad as unit."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The equivalent capacitance of two capacitors in a series combination is always greater than the capacitance of either capacitor by itself.",
     "o": [
      [
       "True",
       "\"Always greater\" is true for the parallel combination, where the capacitances are added directly."
      ],
      [
       "False",
       "Correct. In series \\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}\\), and the result is always <b>less</b> than any individual capacitance (L4, series combination)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2022/23"
    },
    {
     "q": "If the plate area of a parallel-plate capacitor is doubled, the capacitance is doubled.",
     "o": [
      [
       "True",
       "Correct. \\(C=\\varepsilon_0\\frac Ad\\) is directly proportional to the area, so \\(2A\\) gives \\(2C\\) (L4, parallel-plate capacitor)."
      ],
      [
       "False",
       "Nothing else changes in \\(C=\\varepsilon_0A/d\\), so the factor 2 of the area passes straight to the capacitance."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "If the charge on a parallel-plate capacitor is doubled:",
     "o": [
      [
       "the capacitance is halved",
       "\\(C=\\varepsilon_0A/d\\) has no charge in it. When \\(Q\\) doubles, \\(\\Delta V\\) doubles too and their ratio is unchanged."
      ],
      [
       "the capacitance is doubled",
       "The capacitance is fixed by area, separation and material. Adding charge does not change any of them."
      ],
      [
       "the electric field is halved",
       "The field is directly proportional to the charge on the plates, so it cannot become smaller."
      ],
      [
       "the electric field is doubled",
       "Correct. \\(E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0A}\\), so doubling \\(Q\\) doubles the electric field. \\(C\\) depends only on the geometry and stays the same (L4, parallel-plate capacitor; question bank Q40)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "The capacitance of a parallel-plate capacitor can be increased by decreasing the plate separation.",
     "o": [
      [
       "True",
       "Correct. \\(C=\\varepsilon_0\\frac Ad\\): \\(d\\) is in the denominator, so a smaller \\(d\\) gives a larger \\(C\\) (L4, parallel-plate capacitor; question bank Q37)."
      ],
      [
       "False",
       "The capacitance falls only when the separation is increased or the area is made smaller."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The equivalent capacitance of a parallel combination of capacitors is always less than any individual capacitance.",
     "o": [
      [
       "True",
       "The sentence belongs to the series combination. The book gives the two properties one after the other, and the exam swaps them."
      ],
      [
       "False",
       "Correct. In parallel \\(C_{eq}=C_1+C_2+\\dots\\), which is <b>greater</b> than any individual capacitance (L4, parallel combination)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The capacitance of a parallel-plate capacitor with plate area A and plate separation d is given by:",
     "o": [
      [
       "\\(\\varepsilon_0d/A\\)",
       "The fraction is upside down. It says that larger plates store less charge, which is the opposite of the truth."
      ],
      [
       "\\(\\varepsilon_0d/2A\\)",
       "It is upside down and also has a factor 2 that does not appear in \\(C=Q/\\Delta V\\) for two plates."
      ],
      [
       "\\(\\varepsilon_0A/d\\)",
       "Correct. \\(C=\\varepsilon_0\\frac Ad\\): larger plates store more, and a larger gap lowers the capacitance (L4, parallel-plate capacitor; question bank Q34)."
      ],
      [
       "\\(\\varepsilon_0A/2d\\)",
       "The factor 2 belongs to the field of one sheet, \\(\\sigma/2\\varepsilon_0\\). Between two plates the field is \\(\\sigma/\\varepsilon_0\\), so there is no 2."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "Let Q denote charge, V denote potential difference, and U denote stored energy. Of these quantities, capacitors in series must have the same:",
     "o": [
      [
       "Q only",
       "Correct. In series the charge leaving one plate arrives at the next, so \\(Q_1=Q_2=Q\\). The voltages add: \\(\\Delta V=\\Delta V_1+\\Delta V_2\\) (L4, series combination)."
      ],
      [
       "V only",
       "The same voltage belongs to capacitors in parallel. In series the battery voltage is shared between them."
      ],
      [
       "U only",
       "The energies \\(Q^2/2C\\) ‡ are equal only when the capacitances are equal, so it is not a must."
      ],
      [
       "Q and U only",
       "Q is common, but the energy still depends on each capacitance, so U differs from one to the other."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The capacitance of a parallel-plate capacitor is proportional to the plate area.",
     "o": [
      [
       "True",
       "Correct. \\(C=\\varepsilon_0\\frac Ad\\): the area is in the numerator to the first power (L4, parallel-plate capacitor; question bank Q35)."
      ],
      [
       "False",
       "It would be false for the plate separation, because the capacitance is inversely proportional to the separation."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "Each plate of a capacitor stores a charge of magnitude 1mC when a 100-V potential difference is applied. The capacitance is:",
     "o": [
      [
       "5 µF",
       "This takes half of the charge. Each plate carries 1 mC, and the charge of one plate is what goes into the formula."
      ],
      [
       "10 µF",
       "Correct. \\(C=\\frac Q{\\Delta V}=\\frac{1\\times10^{-3}}{100}=1\\times10^{-5}\\ \\mathrm{F}=10\\,\\mu\\mathrm F\\) (L4, definition of capacitance; question bank Q32)."
      ],
      [
       "50 µF",
       "With 100 V this capacitor would hold \\(5\\ \\mathrm{mC}\\), five times the given charge."
      ],
      [
       "none of these",
       "The value 10 µF is one of the choices, so this option is not needed."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The capacitance of a parallel-plate capacitor can be increased by:",
     "o": [
      [
       "increasing the charge",
       "More charge raises \\(\\Delta V\\) in the same ratio, so \\(C=Q/\\Delta V\\) does not change."
      ],
      [
       "decreasing the plate area",
       "The area is in the numerator, so smaller plates give a smaller capacitance."
      ],
      [
       "increasing the plate separation",
       "The separation is in the denominator, so moving the plates apart lowers the capacitance."
      ],
      [
       "decreasing the plate separation",
       "Correct. \\(C=\\varepsilon_0\\frac Ad\\): a smaller separation \\(d\\) gives a larger capacitance (L4, parallel-plate capacitor; question bank Q37)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "If both the plate area and the plate separation of a parallel-plate capacitor are doubled, the capacitance is unchanged.",
     "o": [
      [
       "True",
       "Correct. \\(C=\\varepsilon_0\\frac{2A}{2d}=\\varepsilon_0\\frac Ad\\): the two factors of 2 cancel (L4, parallel-plate capacitor; question bank Q38)."
      ],
      [
       "False",
       "Doubling only one of them would change the capacitance. Doubling both leaves the ratio A/d as it was."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 5,
   "title": "Current, Resistance, Power and EMF",
   "notes": [
    {
     "h": "Electric current",
     "pts": [
      "<b>Electric current</b> (or simply current) describes the <b>rate of flow of charge</b> through some region of space. Whenever there is a net flow of charge through some region, an electric current is said to exist. Example from the book: the battery in a flashlight produces a current in the filament of the bulb when the switch is turned on.",
      "The amount of flow depends on <b>the material</b> through which the charges are passing and on <b>the potential difference</b> across the material.",
      "<b>Figure:</b> positive charges move <b>perpendicular</b> to a surface of area A (for example the cross-sectional area of a wire), and the arrow of I points the same way as the charges. The <b>average current</b> equals the charge that passes through A per unit time: \\[I_{av}=\\frac{\\Delta q}{\\Delta t}\\]",
      "If the rate varies in time, the current varies in time. The <b>instantaneous current</b> is the differential limit of the average current: \\[i=\\frac{dq}{dt}\\] So <b>electric current is the time rate of change of charge</b>. (The slide and the book print \\(I_{av}\\) on the left of this line too. It should be the instantaneous \\(I\\) ‡.)",
      "The SI unit of current is the <b>ampere (A)</b>: \\(1\\ \\mathrm{A}=1\\ \\mathrm{C/s}\\). Turned around, \\(1\\ \\mathrm{C}=1\\ \\mathrm{A\\cdot s}\\), so a coulomb is an ampere <b>times</b> a second.",
      "<b>Ampere-hour is a unit of charge</b>, because current × time = charge: \\(1\\ \\mathrm{A\\cdot h}=1\\ \\mathrm{A}\\times3600\\ \\mathrm{s}=3600\\ \\mathrm{C}\\). A car battery rated at 80 A·h can move \\(80\\times3600=2.88\\times10^5\\ \\mathrm{C}\\). A kiloampere-hour is also a unit of charge."
     ],
     "formula": [
      "I_av = Δq / Δt",
      "i = dq / dt",
      "1 A = 1 C/s     1 A·h = 3600 C"
     ],
     "fig": [
      "ph-current"
     ],
     "figAt": {
      "ph-current": 5
     },
     "figH": {
      "ph-current": "Count the charge that passes: Q = I t"
     }
    },
    {
     "h": "DC and AC, charge from current, direction of current",
     "pts": [
      "<b>Direct current (DC)</b> is a current that <b>remains constant with time</b>. Its graph of i against t is a horizontal straight line. The book adds: when the current in a circuit has a <b>constant direction</b>, it is called direct current; a battery produces direct current because the potential difference between its terminals is constant.",
      "<b>Alternating current (AC)</b> is a current that <b>varies sinusoidally with time</b> (it reverses direction). Its graph is a sine wave that goes above and below the time axis.",
      "<b>Circuit analysis (book 4.3):</b> simple circuits may contain batteries, resistors and capacitors in various combinations, and some need only the combining of resistors. For more complex circuits we use <b>Kirchhoff's rules</b> (Lecture 6), which are based on the <b>conservation of energy</b> and the <b>conservation of electric charge</b> for isolated systems. Most circuits here are assumed to be in <b>steady state</b>: constant magnitude and direction.",
      "<b>The charge transferred</b> between time \\(t_0\\) and \\(t\\) comes from integrating the current: \\[dq=i\\,dt\\] \\[Q=\\int_{t_0}^{t} i\\,dt\\] For a constant current this is just \\(Q=It\\).",
      "<b>Direction:</b> the direction of current flow is <b>conventionally</b> taken as the direction of <b>positive</b> charge movement. The moving charges can be positive, negative, or both.",
      "In conductors such as copper or aluminum the current is due to the motion of negatively charged <b>electrons</b>, so the current is <b>opposite</b> to the direction of flow of the electrons. <b>Figure 4.2:</b> a conductor in a loop with a battery; I leaves the + terminal and enters the conductor from the left, while the electrons inside it move to the left.",
      "<b>Sign:</b> a current of 5 A may be represented positively or negatively. A negative current of −5 A flowing in one direction is <b>the same</b> as a current of +5 A flowing in the opposite direction.",
      "<b>Lecture example 1.</b> The total charge entering a terminal is \\(q=5t\\sin4\\pi t\\) (mC). Find the current at \\(t=0.5\\) s.<br>Law: \\(i=\\dfrac{dq}{dt}\\), with the product rule: \\[i=5\\sin4\\pi t+20\\pi t\\cos4\\pi t\\] At \\(t=0.5\\): \\[i=5\\sin2\\pi+10\\pi\\cos2\\pi\\] \\[i=0+10\\pi=31.42\\ \\mathrm{mA}\\] (Calculator in radians. The answer is in mA because q is in mC.)",
      "<b>Lecture example 2.</b> Find the total charge entering a terminal between \\(t=1\\) s and \\(t=2\\) s if \\(i=(3t^2-t)\\) A. \\[Q=\\int_1^2(3t^2-t)\\,dt\\] \\[Q=\\left[t^3-\\frac{t^2}{2}\\right]_1^2\\] \\[Q=(8-2)-(1-0.5)=5.5\\ \\mathrm{C}\\]"
     ],
     "fig": [
      "ph-direction",
      "ph-charge-area"
     ],
     "figAt": {
      "ph-direction": 6,
      "ph-charge-area": 8
     },
     "figH": {
      "ph-direction": "Which way does the current go? DC, AC and the minus sign",
      "ph-charge-area": "The charge is the area under the current"
     }
    },
    {
     "h": "Resistance and resistivity",
     "pts": [
      "Materials in general have a characteristic behavior of resisting the flow of electric charge. The <b>ability to resist the flow of current</b> is known as <b>resistance</b> and is represented by the symbol <b>R</b>.",
      "The resistance of any material with a <b>uniform</b> cross-sectional area A depends on A and its length l. <b>Figure 4.4</b> shows a cylinder of length l and cross-section A with the current I along its axis. \\[R=\\rho\\,\\frac{l}{A}\\] Longer means more resistance; thicker means less.",
      "\\(\\rho\\) is called the <b>resistivity</b> of the material. Its unit is \\(\\Omega\\cdot\\mathrm m\\) (ohm times meter, not ohm per meter).",
      "<b>Resistivity is the inverse of conductivity</b>: \\[\\rho=\\frac1\\sigma\\] So conductivity \\(\\sigma\\) is expressed in \\((\\Omega\\cdot\\mathrm m)^{-1}\\). It is <b>not</b> the same as resistivity, and it is <b>not</b> 1/resistance.",
      "<b>Good conductors</b>, such as copper and aluminum, have <b>low</b> resistivities. <b>Insulators</b>, such as mica and paper, have <b>high</b> resistivities.",
      "<b>Example 4.3, aluminum.</b> Length 10 cm = 0.1 m, \\(\\rho=2.82\\times10^{-8}\\ \\mathrm{\\Omega\\cdot m}\\), \\(A=2\\times10^{-4}\\ \\mathrm{m^2}\\). \\[R=\\frac{2.82\\times10^{-8}\\times0.1}{2\\times10^{-4}}\\] \\[R=1.41\\times10^{-5}\\ \\mathrm{\\Omega}\\]",
      "<b>Same dimensions, glass</b>, \\(\\rho=3\\times10^{10}\\ \\mathrm{\\Omega\\cdot m}\\): \\[R=\\frac{3\\times10^{10}\\times0.1}{2\\times10^{-4}}\\] \\[R=1.5\\times10^{13}\\ \\mathrm{\\Omega}\\] <b>Comment:</b> the resistances of identically shaped cylinders of aluminum and glass differ widely. The resistance of the glass cylinder is <b>18 orders of magnitude</b> greater than that of the aluminum cylinder."
     ],
     "formula": [
      "R = ρ l / A",
      "ρ = 1 / σ",
      "ρ in Ω·m     σ in (Ω·m)^-1     R in Ω"
     ],
     "fig": [
      "ph-cylinder"
     ],
     "figAt": {
      "ph-cylinder": 6
     },
     "figH": {
      "ph-cylinder": "Longer, thicker, or glass: watch R"
     }
    },
    {
     "h": "Ohm's law and the sign of ΔV",
     "pts": [
      "<b>Ohm's law</b> states that the potential difference \\(\\Delta V\\) across a resistor is <b>directly proportional</b> to the current \\(i\\) flowing through the resistor. \\[\\Delta V\\propto i\\] \\[\\Delta V=iR\\] The second line is the mathematical form of the law.",
      "We determine the resistance between any two points of a conductor by applying a potential difference between those points and measuring the current that results: \\(R=\\dfrac{\\Delta V}{i}\\).",
      "The SI unit of resistance is the volt per ampere, called the <b>ohm</b>: \\(1\\ \\mathrm{\\Omega}=1\\ \\mathrm{V/A}\\).",
      "<b>Ohmic material, graph:</b> the resistance is constant over a wide range of voltages. The relationship between current and voltage is <b>linear</b>: with I on the vertical axis and \\(\\Delta V\\) on the horizontal axis it is a straight line through the origin, and its <b>slope equals the inverse of the resistance</b>, \\(1/R\\).",
      "<b>Lecture example.</b> An electric iron has 2 A at 120 V. Find the resistance. \\[R=\\frac{\\Delta V}{i}=\\frac{120}{2}=60\\ \\mathrm{\\Omega}\\]",
      "<b>Sign convention (slide):</b> when the current flows from a higher potential to a lower potential (in the direction of voltage <b>drop</b>), \\(\\Delta V=-iR\\). When it flows from a lower potential to a higher potential (in the direction of voltage <b>rise</b>), \\(\\Delta V=+iR\\).",
      "<b>How to use it:</b> inside a resistor the real current always goes from high to low potential. So the sign depends on the way <b>you</b> walk: cross the resistor <b>with</b> the current and write \\(-iR\\); cross it <b>against</b> the current and write \\(+iR\\) ‡. You need this for Kirchhoff's rules in Lecture 6."
     ],
     "formula": [
      "ΔV = i R",
      "R = ΔV / i     1 Ω = 1 V/A",
      "slope of the I-ΔV graph = 1/R"
     ],
     "fig": [
      "ph-ohm",
      "ph-sign"
     ],
     "figAt": {
      "ph-ohm": 4,
      "ph-sign": 6
     },
     "figH": {
      "ph-ohm": "Ohm's law as a line: the slope is 1/R",
      "ph-sign": "Minus iR or plus iR? It depends on the way you walk"
     }
    },
    {
     "h": "Power in the electric circuit",
     "pts": [
      "<b>Electric power is the rate at which electrical energy is used</b> (or supplied to a circuit element). If a potential difference \\(\\Delta V\\) is maintained across a circuit element: \\[P=i\\,\\Delta V\\]",
      "Put \\(\\Delta V=iR\\) and you get two more forms <b>for a resistor</b>: \\[P=i^2R=\\frac{\\Delta V^2}{R}\\] Choose the form that has what you were given.",
      "The SI unit of power is the <b>watt (W)</b>: \\(1\\ \\mathrm{W}=1\\ \\mathrm{J/s}\\). Watt·second and kilowatt·hour are units of <b>energy</b>, not power.",
      "<b>What happens to the energy:</b> when a battery establishes a current in a conductor there is a continuous transformation of <b>chemical energy in the battery → kinetic energy of the electrons → internal energy in the conductor</b>, resulting in an increase in the temperature of the conductor.",
      "<b>Example 4.4.</b> An electric heater applies 120 V to a Nichrome wire of total resistance 8 Ω. Find the current and the power rating. \\[i=\\frac{\\Delta V}{R}=\\frac{120}{8}=15\\ \\mathrm{A}\\] \\[P=i^2R=15^2\\times8=1.8\\times10^3\\ \\mathrm{W}\\] Check: \\(P=i\\Delta V=15\\times120=1800\\ \\mathrm{W}\\).",
      "<b>Two steps the exam likes.</b> (1) A 60-watt bulb carries 0.5 A; the charge in one hour is \\(Q=It=0.5\\times3600=1800\\ \\mathrm{C}\\). The 60 W is not needed. (2) A lamp has 120 Ω at 100 W: \\(\\Delta V=\\sqrt{PR}=\\sqrt{12000}=110\\ \\mathrm{V}\\) and \\(I=\\sqrt{P/R}=0.91\\ \\mathrm{A}\\)."
     ],
     "formula": [
      "P = i ΔV = i² R = ΔV² / R",
      "ΔV = √(P R)     i = √(P / R)"
     ]
    },
    {
     "h": "Resistors in series",
     "pts": [
      "When two or more resistors are connected <b>end-to-end</b>, they are said to be in <b>series</b>. <b>Figure 4.5:</b> battery ΔV at the bottom; the current I goes up to point a, through \\(R_1\\) to b, through \\(R_2\\) to c, and back to the battery. There is only one path.",
      "<b>The currents are the same in all the resistors</b>, because the amount of charge that passes through one resistor must also pass through the others in the same time interval: \\[i=i_1=i_2\\]",
      "<b>The potential difference divides.</b> The sum of the potential differences across the resistors equals the total potential difference across the combination (a consequence of conservation of energy): \\[\\Delta V=V_1+V_2=i(R_1+R_2)\\]",
      "<b>Equivalent resistance</b> \\[R_{eq}=R_1+R_2+R_3+\\cdots\\] It is the algebraic sum of the individual resistances and is <b>always greater than any individual resistance</b>. The equivalent resistance has the same effect on the circuit as the original combination.",
      "If one device in the series circuit creates an <b>open circuit, all devices are inoperative</b>.",
      "<b>Consequences for True/False:</b> adding resistors in series <b>increases</b> \\(R_{eq}\\) and <b>decreases</b> the current. The larger resistor takes the larger voltage: if \\(R_1=2R_2\\) then \\(V_1=2V_2\\) (same current)."
     ],
     "formula": [
      "series:  i same,  ΔV = V1 + V2",
      "R_eq = R1 + R2 + R3 + ..."
     ]
    },
    {
     "h": "Resistors in parallel",
     "pts": [
      "<b>Figure 4.6:</b> the battery's current I reaches point <b>a</b> and splits: \\(I_1\\) goes through \\(R_1\\) (top branch) and \\(I_2\\) through \\(R_2\\) (middle branch). They join again at point b. Both resistors have both ends at the same two points a and b.",
      "A <b>junction</b> is any point in a circuit where a current can split. The split results in less current in each individual resistor than the current leaving the battery.",
      "<b>The potential differences across the resistors are the same</b>: \\(\\Delta V_1=\\Delta V_2=\\Delta V\\). Because electric charge is conserved, the current that enters point a equals the total current leaving that point: \\[i=i_1+i_2\\]",
      "<b>Derivation:</b> \\[i=\\frac{\\Delta V}{R_1}+\\frac{\\Delta V}{R_2}=\\frac{\\Delta V}{R_{eq}}\\] Divide by \\(\\Delta V\\): \\[\\frac1{R_{eq}}=\\frac1{R_1}+\\frac1{R_2}+\\frac1{R_3}+\\cdots\\] <b>For two resistors only:</b> \\[R_{eq}=\\frac{R_1R_2}{R_1+R_2}\\]",
      "The inverse of the equivalent resistance equals the sum of the inverses of the individual resistances, and the equivalent resistance is <b>always less than the smallest resistance</b> in the group. For n equal resistors, \\(R_{eq}=R/n\\) ‡.",
      "<b>Consequences for True/False:</b> adding resistors in parallel <b>decreases</b> \\(R_{eq}\\) and <b>increases</b> the total current. The larger resistor takes the smaller current: if \\(R_1=2R_2\\) then \\(I_1=\\frac12I_2\\) (same voltage)."
     ],
     "table": [
      [
       "",
       "Series",
       "Parallel"
      ],
      [
       "Connection",
       "end-to-end, one path",
       "both ends at the same two points"
      ],
      [
       "Current",
       "same in all",
       "divides: \\(i=i_1+i_2\\)"
      ],
      [
       "Voltage",
       "divides: \\(\\Delta V=V_1+V_2\\)",
       "same on all"
      ],
      [
       "Equivalent",
       "\\(R_1+R_2+\\cdots\\)",
       "\\(1/R_{eq}=1/R_1+1/R_2+\\cdots\\)"
      ],
      [
       "Size of \\(R_{eq}\\)",
       "greater than any resistor",
       "less than the smallest resistor"
      ],
      [
       "Add one more resistor",
       "current decreases",
       "total current increases"
      ]
     ],
     "fig": [
      "ph-add-resistor"
     ],
     "figAt": {
      "ph-add-resistor": 5
     },
     "figH": {
      "ph-add-resistor": "Add one more 20 Ω resistor: series against parallel"
     }
    },
    {
     "h": "Worked circuits: Examples 4.5 and 4.6",
     "pts": [
      "<b>Example 4.5, circuit:</b> from point a: 8.0 Ω, then 4.0 Ω in a line to point b. At b the wire splits into two branches, 6.0 Ω (top, current \\(I_1\\)) and 3.0 Ω (bottom, current \\(I_2\\)), which join at point c. (A) Find \\(R_{eq}\\) between a and c. (B) Find the current in each resistor if 42 V is maintained between a and c.",
      "<b>(A) Reduce in steps.</b><br>Series: \\(8.0+4.0=12.0\\ \\mathrm{\\Omega}\\).<br>Parallel: \\(\\dfrac{6.0\\times3.0}{6.0+3.0}=2.0\\ \\mathrm{\\Omega}\\).<br>These two are in series: \\[R_{eq}=12.0+2.0=14.0\\ \\mathrm{\\Omega}\\]",
      "<b>(B) Total current:</b> \\[I=\\frac{\\Delta V_{ac}}{R_{eq}}=\\frac{42}{14}=3.0\\ \\mathrm{A}\\] This is the current in the 8.0 Ω <b>and</b> in the 4.0 Ω. At b it splits. Same voltage on both branches: \\[6I_1=3I_2\\;\\Rightarrow\\;I_2=2I_1\\] \\[I_1+2I_1=3\\ \\mathrm{A}\\] \\[I_1=1.0\\ \\mathrm{A},\\quad I_2=2.0\\ \\mathrm{A}\\]",
      "<b>Check (book):</b> \\(\\Delta V_{bc}=6.0\\times1.0=3.0\\times2.0=6.0\\ \\mathrm{V}\\) and \\(\\Delta V_{ab}=12.0\\times3.0=36\\ \\mathrm{V}\\), total \\(36+6=42\\ \\mathrm{V}\\). You could guess the split at the start: the 3.0 Ω has half the resistance of the 6.0 Ω, so it takes twice the current.",
      "<b>Example 4.6, circuit:</b> 3.00 Ω, 6.00 Ω and 9.00 Ω are in parallel between points a (top) and b (bottom), and an 18.0 V battery is connected between a and b with its positive plate toward a. Find (A) each current, (B) each power and the total, (C) \\(R_{eq}\\).",
      "<b>(A)</b> Each resistor has 18.0 V: \\[I_1=\\frac{18.0}{3.00}=6.00\\ \\mathrm{A}\\] \\[I_2=\\frac{18.0}{6.00}=3.00\\ \\mathrm{A}\\] \\[I_3=\\frac{18.0}{9.00}=2.00\\ \\mathrm{A}\\]",
      "<b>(B)</b> With \\(P=I^2R\\): \\[P_1=6.00^2\\times3.00=108\\ \\mathrm{W}\\] \\[P_2=3.00^2\\times6.00=54.0\\ \\mathrm{W}\\] \\[P_3=2.00^2\\times9.00=36.0\\ \\mathrm{W}\\] Total \\(=198\\ \\mathrm{W}\\). In parallel <b>the smallest resistor receives the most power</b>. Check: \\(18.0\\times11.0=198\\ \\mathrm{W}\\).",
      "<b>(C)</b> \\[\\frac1{R_{eq}}=\\frac13+\\frac16+\\frac19=\\frac{11}{18}\\] \\[R_{eq}=\\frac{18.0}{11.0}=1.64\\ \\mathrm{\\Omega}\\] It is less than 3.00 Ω, as it must be.",
      "<b>What if</b> the battery is drawn between the 6.00 Ω and the 9.00 Ω branches (Figure b) instead of on the left (Figure a)? <b>There is no effect on the calculation.</b> The physical placement of the battery is not important: it still applies 18.0 V between a and b, so the two circuits are electrically identical."
     ],
     "fig": [
      "ph-reduce",
      "ph-three-parallel"
     ],
     "figAt": {
      "ph-reduce": 3,
      "ph-three-parallel": 8
     },
     "figH": {
      "ph-reduce": "Example 4.5: reduce the circuit, then split the current",
      "ph-three-parallel": "Example 4.6: move the battery. Does anything change?"
     }
    },
    {
     "h": "Electromotive force, internal and load resistance",
     "pts": [
      "The <b>electromotive force (emf) \\(\\varepsilon\\)</b> of a battery is the <b>maximum possible voltage that the battery can provide between its terminals</b>. The battery is known as a source of emf. The emf supplies energy; <b>it does not apply a force</b>, in spite of its name.",
      "The battery is normally the source of energy in the circuit. Its positive terminal is at a higher potential than its negative terminal. We consider the wires to have no resistance.",
      "<b>Internal resistance r:</b> in a real battery there is internal resistance, so the voltage at its terminals under load is less than the emf. The <b>terminal voltage</b> is \\[\\Delta V=\\varepsilon-Ir\\] (The book's page 84 prints \\(\\varepsilon-IR\\) once. It must be the small r ‡.)",
      "<b>When is terminal voltage = emf?</b> When \\(r=0\\), or when there is <b>no current</b>. So the emf is equivalent to the <b>open-circuit voltage</b>, the voltage labeled on the battery. The actual potential difference between the terminals depends on the current in the circuit.",
      "<b>Load resistance R:</b> the external resistor, in general any electrical device. It is called a load on the battery because the battery supplies the energy to operate it. The terminal voltage also equals the voltage across it: \\(\\Delta V=IR\\).",
      "Put the two together: \\[\\varepsilon=IR+Ir\\] \\[I=\\frac{\\varepsilon}{R+r}\\]",
      "<b>Figure 4.3:</b> (a) a dashed box between a and b holds the emf (− plate toward a, + plate toward b) and r; the load R is between c and d below, and I goes clockwise. (b) The potential along the loop: it <b>rises by \\(\\varepsilon\\)</b> across the battery, <b>drops by Ir</b> inside r, stays flat from b to c along the wire at the value IR, then <b>drops by IR</b> to zero at d.",
      "<b>Power of the battery:</b> multiply \\(\\varepsilon=IR+Ir\\) by I: \\[P=I\\varepsilon=I^2R+I^2r\\] The total power output is delivered to the external resistor (\\(I^2R\\)) and to the internal resistance (\\(I^2r\\)). (The book writes \\(P=I\\Delta V=I\\varepsilon\\); that is exact only if r = 0. \\(I\\Delta V\\) is the part that reaches the load ‡.)",
      "<b>Remember:</b> the battery is a supply of <b>constant emf</b>. It does <b>not</b> supply a constant current (the current depends on the resistance connected to it) and it does <b>not</b> supply a constant terminal voltage."
     ],
     "formula": [
      "ΔV = ε - I r = I R",
      "I = ε / (R + r)",
      "P_battery = I ε = I² R + I² r"
     ],
     "fig": [
      "ph-emf"
     ],
     "figAt": {
      "ph-emf": 6
     },
     "figH": {
      "ph-emf": "Walk around the circuit: where the volts go"
     }
    },
    {
     "h": "Worked batteries: Examples 4.1 and 4.2",
     "pts": [
      "<b>Example 4.1.</b> Given: \\(\\varepsilon=12.0\\ \\mathrm{V}\\), \\(r=0.05\\ \\mathrm{\\Omega}\\), load \\(R=3.00\\ \\mathrm{\\Omega}\\). Find (a) the current and (b) the terminal voltage.<br><b>(a)</b> \\[I=\\frac{\\varepsilon}{R+r}=\\frac{12.0}{3.05}=3.93\\ \\mathrm{A}\\]",
      "<b>(b)</b> \\[\\Delta V=\\varepsilon-Ir\\] \\[\\Delta V=12.0-3.93\\times0.05=11.8\\ \\mathrm{V}\\] Check on the load: \\(\\Delta V=IR=3.93\\times3.00=11.8\\ \\mathrm{V}\\). Both ways agree.",
      "<b>Example 4.2.</b> (a) What is the current in a 5.60 Ω resistor connected to a battery with 0.20 Ω internal resistance if the <b>terminal voltage</b> is 10.0 V? (b) What is the emf?<br><b>(a)</b> The terminal voltage is the load's voltage, so do not add r here: \\[I=\\frac{10.0}{5.60}=1.79\\ \\mathrm{A}\\]",
      "<b>(b)</b> \\[\\varepsilon=\\Delta V+Ir\\] \\[\\varepsilon=10.0+1.79\\times0.20=10.4\\ \\mathrm{V}\\] The emf is larger than the terminal voltage, as it must be when the battery delivers current.",
      "<b>Rule to choose:</b> given the emf, divide by \\(R+r\\). Given the terminal voltage, divide by R only."
     ]
    },
    {
     "h": "Sheet 4 solved: questions 1 to 6",
     "pts": [
      "<b>Q1.</b> A lightbulb has 240 Ω when operating with 120 V across it. Current? \\[I=\\frac{\\Delta V}{R}=\\frac{120}{240}=0.5\\ \\mathrm{A}\\]",
      "<b>Q2.</b> A carbon rod has a uniform cross-section 5.00 mm². With 15.0 V across its ends it carries \\(4\\times10^{-3}\\ \\mathrm{A}\\). Find (a) R, (b) the length. \\(\\rho=3.5\\times10^{-5}\\ \\mathrm{\\Omega\\cdot m}\\).<br>(a) \\[R=\\frac{15.0}{4\\times10^{-3}}=3750\\ \\mathrm{\\Omega}=3.75\\ \\mathrm{k\\Omega}\\] (b) \\(A=5.00\\times10^{-6}\\ \\mathrm{m^2}\\), and from \\(R=\\rho l/A\\): \\[l=\\frac{RA}{\\rho}=\\frac{3750\\times5\\times10^{-6}}{3.5\\times10^{-5}}\\] \\[l=536\\ \\mathrm{m}\\]",
      "<b>Q3.</b> 0.9 V is maintained across a 1.5 m length of tungsten wire of cross-section 0.6 mm², \\(\\rho=5.6\\times10^{-8}\\ \\mathrm{\\Omega\\cdot m}\\). Current?<br>\\(A=6\\times10^{-7}\\ \\mathrm{m^2}\\). \\[R=\\frac{5.6\\times10^{-8}\\times1.5}{6\\times10^{-7}}=0.14\\ \\mathrm{\\Omega}\\] \\[I=\\frac{0.9}{0.14}=6.43\\ \\mathrm{A}\\]",
      "<b>Q4.</b> One gram of gold is drawn into a wire 2.40 km long. Its resistance at 20 °C? \\(\\rho=2.44\\times10^{-8}\\ \\mathrm{\\Omega\\cdot m}\\), density \\(19.3\\times10^3\\ \\mathrm{kg/m^3}\\).<br>Volume = mass / density: \\[V=\\frac{10^{-3}}{19.3\\times10^3}=5.18\\times10^{-8}\\ \\mathrm{m^3}\\] \\(V=Al\\), so \\[A=\\frac{5.18\\times10^{-8}}{2400}=2.16\\times10^{-11}\\ \\mathrm{m^2}\\] \\[R=\\frac{2.44\\times10^{-8}\\times2400}{2.16\\times10^{-11}}\\] \\[R=2.71\\times10^{6}\\ \\mathrm{\\Omega}\\] The symbol ρ is used twice in the sheet: density first, then resistivity.",
      "<b>Q5.</b> A coil of Nichrome wire is 25.0 m long, diameter 0.4 mm, carries 0.5 A. Power delivered? \\(\\rho=1.5\\times10^{-6}\\ \\mathrm{\\Omega\\cdot m}\\).<br>\\(r=d/2=0.2\\times10^{-3}\\ \\mathrm{m}\\). \\[A=\\pi r^2=1.257\\times10^{-7}\\ \\mathrm{m^2}\\] \\[R=\\frac{1.5\\times10^{-6}\\times25}{1.257\\times10^{-7}}=298\\ \\mathrm{\\Omega}\\] \\[\\Delta V=IR=0.5\\times298=149\\ \\mathrm{V}\\] \\[P=I\\Delta V=74.6\\ \\mathrm{W}\\] The same from \\(P=I^2R=0.25\\times298.4=74.6\\ \\mathrm{W}\\).",
      "<b>Q6.</b> A 10.0 V battery is connected to a 120 Ω resistor. Ignoring the internal resistance, find the power delivered to the resistor. \\[P=\\frac{\\Delta V^2}{R}=\\frac{10.0^2}{120}=0.833\\ \\mathrm{W}\\]"
     ]
    },
    {
     "h": "Sheet 4 solved: questions 7 to 9 (batteries and series)",
     "pts": [
      "<b>Q7.</b> A battery has an emf of 15.0 V. Its terminal voltage is 11.6 V when it delivers 20.0 W to an external load R. (a) R? (b) internal resistance?<br>(a) The load has the terminal voltage: \\[P=\\frac{\\Delta V^2}{R}\\;\\Rightarrow\\;R=\\frac{11.6^2}{20.0}\\] \\[R=6.73\\ \\mathrm{\\Omega}\\] (b) \\[I=\\frac{P}{\\Delta V}=\\frac{20.0}{11.6}=1.72\\ \\mathrm{A}\\] \\[r=\\frac{\\varepsilon-\\Delta V}{I}=\\frac{15.0-11.6}{1.72}\\] \\[r=1.97\\ \\mathrm{\\Omega}\\]",
      "<b>Q8.</b> Two 1.5 V batteries, with their positive terminals in the same direction, are in series in a flashlight. Internal resistances 0.255 Ω and 0.153 Ω. A current of 600 mA occurs in the lamp. What is the lamp's resistance?<br>One loop, everything in series. The emfs add: \\(1.5+1.5=3.0\\ \\mathrm{V}\\). \\[\\varepsilon_{tot}=I(R+r_1+r_2)\\] \\[R+0.408=\\frac{3.0}{0.600}=5.00\\ \\mathrm{\\Omega}\\] \\[R=5.00-0.408=4.59\\ \\mathrm{\\Omega}\\]",
      "<b>Warning on Q8:</b> the solution printed in Sheet 4 under Q8 (1.79 A and 10.4 V) belongs to <b>another problem</b>, Example 4.2 of the book. The answer to this question is <b>4.59 Ω</b> ‡.",
      "<b>Q9.</b> The current in a loop circuit that has a resistance \\(R_1\\) is 2.00 A. The current is reduced to 1.60 A when an additional resistor \\(R_2=2.00\\ \\mathrm{\\Omega}\\) is added in series with \\(R_1\\). What is \\(R_1\\)?<br>The battery voltage is the same both times: \\[2.00R_1=1.60(R_1+2.00)\\] \\[0.40R_1=3.20\\] \\[R_1=8.00\\ \\mathrm{\\Omega}\\] Check: \\(2.00\\times8.00=16\\ \\mathrm{V}\\) and \\(1.60\\times10.00=16\\ \\mathrm{V}\\).",
      "<b>Warning on Q9:</b> the sheet's printed solution uses 3.00 Ω and gets 12.0 Ω, but the question gives \\(R_2=2.00\\ \\mathrm{\\Omega}\\), so the right answer is <b>8.00 Ω</b> ‡. (With 3.00 Ω the answer would indeed be 12.0 Ω.) The book's text also misprints the first current as \"2.00 Ω\"."
     ]
    },
    {
     "h": "Sheet 4 solved: questions 10 to 12 (networks)",
     "pts": [
      "<b>Q10, circuit:</b> from terminal a: 4.00 Ω, then a split into two branches, 7.00 Ω (top) and 10.0 Ω (bottom), which join, then 9.00 Ω to terminal b. (a) \\(R_{eq}\\) between a and b. (b) With 34.0 V between a and b, the current in each resistor.<br>(a) \\[R_p=\\frac{7.00\\times10.0}{17.0}=4.12\\ \\mathrm{\\Omega}\\] \\[R_{eq}=4.00+4.12+9.00=17.1\\ \\mathrm{\\Omega}\\]",
      "<b>Q10 (b)</b> \\[I=\\frac{34.0}{17.1}=1.99\\ \\mathrm{A}\\] in the 4.00 Ω and the 9.00 Ω. Voltage on the parallel part: \\[V_p=1.99\\times4.12=8.18\\ \\mathrm{V}\\] \\[I_7=\\frac{8.18}{7.00}=1.17\\ \\mathrm{A}\\] \\[I_{10}=\\frac{8.18}{10.0}=0.818\\ \\mathrm{A}\\] Check: \\(1.17+0.818=1.99\\ \\mathrm{A}\\).",
      "<b>Q11 (in the book's sheet, not solved in Sheet 4), circuit:</b> three branches join node a (left) to node b (right): top, 10.0 Ω in series with a 25.0 V battery whose <b>positive plate is toward b</b>; middle, 10.0 Ω; bottom, 5.00 Ω. A fourth, outer path goes from a down through 5.00 Ω, along the bottom wire, and up through 20.0 Ω to b. Find (a) the current in the 20.0 Ω, (b) the potential difference between a and b.",
      "<b>Q11 solution.</b> The battery branch feeds three things in parallel: 10.0 Ω, 5.00 Ω, and the outer path \\(5.00+20.0=25.0\\ \\mathrm{\\Omega}\\). \\[\\frac1{R_p}=\\frac1{10}+\\frac15+\\frac1{25}=0.340\\] \\[R_p=2.94\\ \\mathrm{\\Omega}\\] The top 10.0 Ω is in series with that: \\[I=\\frac{25.0}{10.0+2.94}=1.93\\ \\mathrm{A}\\] \\[\\Delta V_{ab}=IR_p=1.93\\times2.94=5.68\\ \\mathrm{V}\\] with <b>b higher than a</b>. In the outer path: \\[I_{20}=\\frac{5.68}{25.0}=0.227\\ \\mathrm{A}\\] Check: \\(0.568+1.136+0.227=1.93\\ \\mathrm{A}\\).",
      "<b>Q12, circuit:</b> from terminal a: one 100 Ω in series, then two 100 Ω in parallel, then terminal b. The maximum power that can safely be delivered to any one resistor is 25.0 W. (a) Maximum voltage between a and b? Then the power in each resistor and the total.<br>All the current passes through the first 100 Ω, so <b>it reaches 25.0 W first</b>: \\[I_{max}=\\sqrt{\\frac{P}{R}}=\\sqrt{\\frac{25.0}{100}}=0.500\\ \\mathrm{A}\\] \\[R_{eq}=100+50=150\\ \\mathrm{\\Omega}\\] \\[\\Delta V_{max}=0.500\\times150=75.0\\ \\mathrm{V}\\]",
      "<b>Q12, powers.</b> First resistor: \\(P_1=25.0\\ \\mathrm{W}\\). The current splits equally, 0.250 A in each parallel resistor: \\[P_2=P_3=0.250^2\\times100=6.25\\ \\mathrm{W}\\] Total: \\(25.0+6.25+6.25=37.5\\ \\mathrm{W}\\). Check: \\(I\\Delta V=0.500\\times75.0=37.5\\ \\mathrm{W}\\)."
     ],
     "fig": [
      "ph-sheet4-q11",
      "ph-sheet4-q12"
     ],
     "figAt": {
      "ph-sheet4-q11": 3,
      "ph-sheet4-q12": 5
     },
     "figH": {
      "ph-sheet4-q11": "Sheet 4, question 11: which way do the currents go?",
      "ph-sheet4-q12": "Sheet 4, question 12: who reaches 25 W first?"
     }
    },
    {
     "h": "Question bank for this lecture, all solved (Q48 to 73, 99, 100)",
     "pts": [
      "Exams copy these items almost word for word. Every key below was recomputed and agrees with the doctors' key. <b>In Q64 and Q68 to Q73 the bank prints W where it means Ω</b> for resistances ‡ (the exams repeat this misprint).",
      "<b>Method for Q57:</b> 3.0 Ω is less than 12 Ω, so the connection must be parallel. \\(\\dfrac1R=\\dfrac13-\\dfrac1{12}=\\dfrac14\\), so \\(R=4.0\\ \\mathrm{\\Omega}\\).",
      "<b>Method for Q58 to Q60:</b> read whether the question wants the current <b>in the device</b> (total) or <b>in any one resistor</b>. Parallel: \\(R_{eq}=20/4=5\\ \\mathrm{\\Omega}\\), total 4.0 A, each 1.0 A. Series: \\(R_{eq}=80\\ \\mathrm{\\Omega}\\), 0.25 A everywhere."
     ],
     "table": [
      [
       "Bank Q",
       "Asked",
       "Answer and step"
      ],
      [
       "48",
       "An ampere-hour is a unit of",
       "charge (\\(Q=It\\))"
      ],
      [
       "49, 50",
       "Current has units",
       "coulomb/second; ampere"
      ],
      [
       "51",
       "Units of resistivity",
       "ohm·meter"
      ],
      [
       "52",
       "Rate of using electrical energy",
       "watt"
      ],
      [
       "53",
       "Current is a measure of",
       "amount of charge that moves past a point per unit time"
      ],
      [
       "54",
       "60 W bulb, 0.5 A, one hour",
       "\\(0.5\\times3600=1800\\ \\mathrm{C}\\)"
      ],
      [
       "55",
       "Conductivity is",
       "expressed in \\((\\Omega\\cdot\\mathrm m)^{-1}\\)"
      ],
      [
       "56",
       "0.5 A in a 60 Ω lamp",
       "\\(0.5\\times60=30\\ \\mathrm{V}\\)"
      ],
      [
       "57",
       "3.0 Ω from R with 12 Ω",
       "4.0 Ω, parallel"
      ],
      [
       "58",
       "Four 20 Ω parallel, 20 V: current in the device",
       "\\(20/5=4.0\\ \\mathrm{A}\\)"
      ],
      [
       "59",
       "Same, current in any one resistor",
       "\\(20/20=1.0\\ \\mathrm{A}\\)"
      ],
      [
       "60",
       "Four 20 Ω series, 20 V",
       "\\(20/80=0.25\\ \\mathrm{A}\\)"
      ],
      [
       "61",
       "\\(R_1=2R_2\\), parallel",
       "current in 1 is half that in 2"
      ],
      [
       "62",
       "\\(R_1=2R_2\\), series",
       "potential difference across 1 is twice that across 2"
      ],
      [
       "63",
       "Aluminum cylinder, 10 cm",
       "\\(1.4\\times10^{-5}\\ \\Omega\\)"
      ],
      [
       "64",
       "500 W heater, 4.00 A: resistance",
       "\\(500/16=31.3\\ \\Omega\\)"
      ],
      [
       "65",
       "500 W heater, 4.00 A: voltage",
       "\\(500/4=125\\ \\mathrm{V}\\)"
      ],
      [
       "66",
       "Lamp 120 Ω, 100 W: voltage",
       "\\(\\sqrt{12000}=110\\ \\mathrm{V}\\)"
      ],
      [
       "67",
       "Lamp 120 Ω, 100 W: current",
       "\\(\\sqrt{100/120}=0.91\\ \\mathrm{A}\\)"
      ],
      [
       "68",
       "Toaster 1100 W, 110 V",
       "\\(110^2/1100=11.0\\ \\Omega\\)"
      ],
      [
       "69",
       "3.0 Ω on 9.0 V: current",
       "\\(9/3=3.0\\ \\mathrm{A}\\)"
      ],
      [
       "70",
       "3.0 Ω on 9.0 V: power",
       "\\(81/3=27\\ \\mathrm{W}\\)"
      ],
      [
       "71",
       "Three 8.0 Ω in series",
       "24.0 Ω"
      ],
      [
       "72",
       "Three 8.0 Ω in parallel",
       "\\(8/3=2.7\\ \\Omega\\)"
      ],
      [
       "73",
       "2.0, 4.0, 8.0 Ω in parallel",
       "\\(8/7=1.1\\ \\Omega\\)"
      ],
      [
       "99",
       "12.0 V, 0.05 Ω, load 3.00 Ω",
       "\\(12/3.05=3.93\\ \\mathrm{A}\\)"
      ],
      [
       "100",
       "Heater 120 V, 8 Ω: power",
       "\\(120^2/8=1.8\\times10^3\\ \\mathrm{W}\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Electric current: definition and formula",
     "The time rate of change of charge: \\(i=\\dfrac{dq}{dt}\\). Average current: \\(I_{av}=\\dfrac{\\Delta q}{\\Delta t}\\)."
    ],
    [
     "Ampere, coulomb, ampere-hour",
     "\\(1\\ \\mathrm{A}=1\\ \\mathrm{C/s}\\); \\(1\\ \\mathrm{C}=1\\ \\mathrm{A\\cdot s}\\); \\(1\\ \\mathrm{A\\cdot h}=3600\\ \\mathrm{C}\\), a unit of charge."
    ],
    [
     "Charge transferred between two times",
     "\\(Q=\\int_{t_0}^{t} i\\,dt\\); for a constant current \\(Q=It\\)."
    ],
    [
     "DC and AC",
     "DC: a current that remains constant with time. AC: a current that varies sinusoidally with time and reverses direction."
    ],
    [
     "Direction of current",
     "Conventionally the direction of positive charge movement. In a metal it is opposite to the flow of electrons."
    ],
    [
     "Resistance of a uniform conductor",
     "\\(R=\\rho\\,\\dfrac{l}{A}\\): grows with length, falls with cross-sectional area."
    ],
    [
     "Resistivity and conductivity",
     "\\(\\rho=\\dfrac1\\sigma\\). Units: \\(\\rho\\) in \\(\\Omega\\cdot\\mathrm m\\), \\(\\sigma\\) in \\((\\Omega\\cdot\\mathrm m)^{-1}\\). Conductors have low resistivity, insulators high."
    ],
    [
     "Ohm's law",
     "The potential difference across a resistor is directly proportional to the current flowing through it: \\(\\Delta V=iR\\). Ohm = volt per ampere."
    ],
    [
     "Slope of the I against ΔV graph",
     "A straight line through the origin with slope \\(1/R\\) (the inverse of the resistance)."
    ],
    [
     "Sign of ΔV across a resistor",
     "Along the current (voltage drop): \\(-iR\\). Against the current (voltage rise): \\(+iR\\)."
    ],
    [
     "Electric power: meaning and three forms",
     "The rate at which electrical energy is used, in watts: \\(P=i\\Delta V=i^2R=\\dfrac{\\Delta V^2}{R}\\)."
    ],
    [
     "Resistors in series",
     "Same current; voltages add; \\(R_{eq}=R_1+R_2+\\cdots\\), greater than any individual resistance."
    ],
    [
     "Resistors in parallel",
     "Same voltage; currents add; \\(\\dfrac1{R_{eq}}=\\dfrac1{R_1}+\\dfrac1{R_2}+\\cdots\\), less than the smallest resistance."
    ],
    [
     "Two resistors in parallel, short formula",
     "\\(R_{eq}=\\dfrac{R_1R_2}{R_1+R_2}\\) (only for two at a time)."
    ],
    [
     "Junction",
     "Any point in a circuit where a current can split. Charge is conserved, so current in = current out."
    ],
    [
     "Electromotive force (emf)",
     "The maximum possible voltage that the battery can provide between its terminals. It equals the open-circuit voltage. It supplies energy; it is not a force."
    ],
    [
     "Terminal voltage and circuit current",
     "\\(\\Delta V=\\varepsilon-Ir=IR\\) and \\(I=\\dfrac{\\varepsilon}{R+r}\\)."
    ],
    [
     "Where does the battery's power go?",
     "\\(I\\varepsilon=I^2R+I^2r\\): part to the load, part to the internal resistance."
    ],
    [
     "What does a battery keep constant?",
     "Only its emf. The current and the terminal voltage both depend on the resistance connected to it."
    ],
    [
     "One resistance is twice the other: series and parallel",
     "\\(R_1=2R_2\\). Series: \\(V_1=2V_2\\) (same current). Parallel: \\(I_1=\\frac12I_2\\) (same voltage)."
    ]
   ],
   "qa": [
    [
     "A resistor is constructed of a carbon rod that has a uniform cross-sectional area of 5.00 mm². When a potential difference of 15.0 V is applied across the ends of the rod, the rod carries a current of 4 × 10⁻³ A. Find (a) the resistance of the rod and (b) the rod's length. (Resistivity of carbon = 3.5 × 10⁻⁵ Ω·m)",
     "(a) Ohm's law: \\(R=\\Delta V/I=15.0/(4\\times10^{-3})=3750\\ \\mathrm{\\Omega}=3.75\\ \\mathrm{k\\Omega}\\). (b) \\(A=5.00\\times10^{-6}\\ \\mathrm{m^2}\\). From \\(R=\\rho l/A\\): \\(l=\\dfrac{RA}{\\rho}=\\dfrac{3750\\times5\\times10^{-6}}{3.5\\times10^{-5}}=536\\ \\mathrm{m}\\).",
     "Sheet 4"
    ],
    [
     "One gram of gold can be drawn into a wire 2.40 km long. What is the resistance of such a wire at 20 °C? (Resistivity of gold = 2.44 × 10⁻⁸ Ω·m, density of gold = 19.3 × 10³ kg/m³)",
     "Volume from the density: \\(V=m/\\rho_{d}=10^{-3}/(19.3\\times10^{3})=5.18\\times10^{-8}\\ \\mathrm{m^3}\\). Area from \\(V=Al\\): \\(A=5.18\\times10^{-8}/2400=2.16\\times10^{-11}\\ \\mathrm{m^2}\\). Resistance: \\(R=\\rho l/A=\\dfrac{2.44\\times10^{-8}\\times2400}{2.16\\times10^{-11}}=2.71\\times10^{6}\\ \\mathrm{\\Omega}\\) (2.71 MΩ).",
     "Sheet 4"
    ],
    [
     "A battery has an emf of 15.0 V. The terminal voltage of the battery is 11.6 V when it is delivering 20.0 W of power to an external load resistor R. (a) What is the value of R? (b) What is the internal resistance of the battery?",
     "(a) The load has the terminal voltage across it: \\(P=\\Delta V^2/R\\), so \\(R=11.6^2/20.0=6.73\\ \\mathrm{\\Omega}\\). (b) \\(I=P/\\Delta V=20.0/11.6=1.72\\ \\mathrm{A}\\). From \\(\\Delta V=\\varepsilon-Ir\\): \\(r=(15.0-11.6)/1.72=1.97\\ \\mathrm{\\Omega}\\).",
     "Sheet 4"
    ],
    [
     "Two 1.5 V batteries, with their positive terminals in the same direction, are inserted in series into the barrel of a flashlight. One battery has an internal resistance of 0.255 Ω, the other an internal resistance of 0.153 Ω. When the switch is closed, a current of 600 mA occurs in the lamp. What is the lamp's resistance?",
     "Same direction, so the emfs add: \\(3.0\\ \\mathrm{V}\\). Everything is in series: \\(R+r_1+r_2=3.0/0.600=5.00\\ \\mathrm{\\Omega}\\). So \\(R=5.00-0.255-0.153=4.59\\ \\mathrm{\\Omega}\\). (Sheet 4 prints the solution of another problem under this question ‡.)",
     "Sheet 4"
    ],
    [
     "(a) Find the equivalent resistance between points a and b: 4.00 Ω in series with the parallel pair 7.00 Ω and 10.0 Ω, then 9.00 Ω in series. (b) A potential difference of 34.0 V is applied between points a and b. Calculate the current in each resistor.",
     "(a) \\(R_p=\\dfrac{7.00\\times10.0}{17.0}=4.12\\ \\mathrm{\\Omega}\\); \\(R_{eq}=4.00+4.12+9.00=17.1\\ \\mathrm{\\Omega}\\). (b) \\(I=34.0/17.1=1.99\\ \\mathrm{A}\\) in the 4.00 Ω and the 9.00 Ω. Parallel part: \\(V_p=1.99\\times4.12=8.18\\ \\mathrm{V}\\). So \\(I_7=8.18/7.00=1.17\\ \\mathrm{A}\\) and \\(I_{10}=8.18/10.0=0.818\\ \\mathrm{A}\\). Check: they add to 1.99 A.",
     "Sheet 4"
    ],
    [
     "Three branches join node a to node b: 10.0 Ω in series with a 25.0 V battery (positive plate toward b), 10.0 Ω alone, and 5.00 Ω alone. An outer path from a to b holds 5.00 Ω and 20.0 Ω in series. Find (a) the current in the 20.0 Ω resistor and (b) the potential difference between points a and b.",
     "The battery and its 10.0 Ω feed three parallel paths: 10.0 Ω, 5.00 Ω and \\(5.00+20.0=25.0\\ \\mathrm{\\Omega}\\). \\(1/R_p=0.100+0.200+0.040=0.340\\), so \\(R_p=2.94\\ \\mathrm{\\Omega}\\). Battery current: \\(I=25.0/(10.0+2.94)=1.93\\ \\mathrm{A}\\). (b) \\(\\Delta V_{ab}=1.93\\times2.94=5.68\\ \\mathrm{V}\\), b higher than a. (a) \\(I_{20}=5.68/25.0=0.227\\ \\mathrm{A}\\).",
     "Book sheet, Q11"
    ],
    [
     "Three 100 Ω resistors: one in series with a parallel pair, between terminals a and b. The maximum power that can safely be delivered to any one resistor is 25.0 W. (a) What is the maximum voltage that can be applied to a and b? For that voltage, what is the power delivered to each resistor, and the total?",
     "The series resistor carries the whole current, so it reaches the limit first: \\(I_{max}=\\sqrt{25.0/100}=0.500\\ \\mathrm{A}\\). \\(R_{eq}=100+50=150\\ \\mathrm{\\Omega}\\), so \\(\\Delta V_{max}=0.500\\times150=75.0\\ \\mathrm{V}\\). Powers: series resistor 25.0 W; each parallel resistor carries 0.250 A, so \\(0.250^2\\times100=6.25\\ \\mathrm{W}\\). Total \\(25.0+6.25+6.25=37.5\\ \\mathrm{W}\\).",
     "Sheet 4"
    ],
    [
     "Four resistors: 8.0 Ω and 4.0 Ω in series from a to b, then 6.0 Ω and 3.0 Ω in parallel from b to c. (A) Find the equivalent resistance between a and c. (B) What is the current in each resistor if 42 V is maintained between a and c?",
     "(A) \\(8.0+4.0=12.0\\ \\mathrm{\\Omega}\\); \\(6.0\\parallel3.0=18/9=2.0\\ \\mathrm{\\Omega}\\); \\(R_{eq}=14.0\\ \\mathrm{\\Omega}\\). (B) \\(I=42/14.0=3.0\\ \\mathrm{A}\\) in the 8.0 Ω and the 4.0 Ω. At b: \\(6I_1=3I_2\\) and \\(I_1+I_2=3\\), so \\(I_1=1.0\\ \\mathrm{A}\\) in the 6.0 Ω and \\(I_2=2.0\\ \\mathrm{A}\\) in the 3.0 Ω.",
     "Lecture example"
    ],
    [
     "Define the electromotive force of a battery and derive the current in a circuit with internal resistance r and load R. Why is the terminal voltage less than the emf?",
     "The emf \\(\\varepsilon\\) is the maximum possible voltage that the battery can provide between its terminals. In a real battery the current passes through the internal resistance r, which drops \\(Ir\\), so \\(\\Delta V=\\varepsilon-Ir\\): less than \\(\\varepsilon\\) whenever current is delivered. The same voltage is across the load: \\(\\Delta V=IR\\). So \\(\\varepsilon=IR+Ir\\) and \\(I=\\dfrac{\\varepsilon}{R+r}\\)."
    ],
    [
     "Compare resistors in series and in parallel: current, voltage, equivalent resistance, and the effect of adding one more resistor on the current from the battery.",
     "Series: same current; voltages add; \\(R_{eq}=R_1+R_2+\\cdots\\), greater than any resistor; adding one decreases the current. Parallel: same voltage; currents add; \\(1/R_{eq}=1/R_1+1/R_2+\\cdots\\), less than the smallest resistor; adding one increases the total current."
    ]
   ],
   "quiz": [
    {
     "q": "Current has units:",
     "o": [
      [
       "kilowatt·hour",
       "Kilowatt times hour is power multiplied by time, so it is a unit of energy, the one on the electricity bill."
      ],
      [
       "coulomb/second",
       "Correct. Current is charge per unit time, \\(i=dq/dt\\), and one coulomb per second is one ampere."
      ],
      [
       "coulomb",
       "The coulomb measures the charge itself. It must be divided by a time to become a current."
      ],
      [
       "volt",
       "The volt measures potential difference, the cause that drives the current, not the current."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q49)"
    },
    {
     "q": "Current is a measure of:",
     "o": [
      [
       "force that moves a charge past a point",
       "A force is measured in newtons. Even the electromotive force is a voltage, and it is not the current."
      ],
      [
       "resistance to the movement of a charge past a point",
       "That describes resistance, measured in ohms. Resistance limits the current; it is a different quantity."
      ],
      [
       "energy used to move a charge past a point",
       "Energy per unit charge is the potential difference (volts). Current says nothing about energy by itself."
      ],
      [
       "amount of charge that moves past a point per unit time",
       "Correct. This is the definition of current in words: \\(I_{av}=\\Delta q/\\Delta t\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q53)"
    },
    {
     "q": "The units of resistivity are:",
     "o": [
      [
       "ohm",
       "The ohm is the unit of resistance R of one object, not of the resistivity of its material."
      ],
      [
       "ohm·meter",
       "Correct. From \\(\\rho=RA/l\\): ohm times square meter divided by meter leaves ohm·meter."
      ],
      [
       "ohm/meter",
       "This comes from dividing R by the length and forgetting the area. The area adds two powers of meter on top."
      ],
      [
       "ohm/meter²",
       "This puts the area in the denominator. In \\(\\rho=RA/l\\) the area is multiplied, not divided."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q51)"
    },
    {
     "q": "Conductivity is:",
     "o": [
      [
       "the same as resistivity, it is just more convenient to use for good conductors",
       "They are inverses, \\(\\rho=1/\\sigma\\). A good conductor has a high conductivity and a low resistivity."
      ],
      [
       "expressed in \\(\\Omega^{-1}\\)",
       "The unit \\(\\Omega^{-1}\\) belongs to 1/R. Conductivity also carries the meter, because resistivity is in ohm·meter."
      ],
      [
       "equal to 1/resistance",
       "It is 1/resistivity. Resistance depends on the length and area of the object, conductivity only on the material."
      ],
      [
       "expressed in \\((\\Omega\\cdot\\mathrm m)^{-1}\\)",
       "Correct. Since \\(\\sigma=1/\\rho\\) and \\(\\rho\\) is in ohm·meter, conductivity is in the inverse of ohm·meter."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q55)"
    },
    {
     "q": "A total resistance of 3.0 Ω is to be produced by combining an unknown resistor R with a 12 Ω resistor. What is the value of R and how is it to be connected to the 12 Ω resistor?",
     "o": [
      [
       "4.0 Ω, parallel",
       "Correct. \\(1/R=1/3-1/12=1/4\\), so R = 4.0 Ω. Check with product over sum: \\(4\\times12/16=3.0\\ \\mathrm{\\Omega}\\)."
      ],
      [
       "4.0 Ω, series",
       "In series the resistances add: 4.0 + 12 = 16 Ω. Series can never give less than 12 Ω."
      ],
      [
       "2.4 Ω, parallel",
       "2.4 Ω is what 3 Ω and 12 Ω give together in parallel. Used as R it gives \\(2.4\\times12/14.4=2.0\\ \\mathrm{\\Omega}\\)."
      ],
      [
       "2.4 Ω, series",
       "In series this gives 14.4 Ω, larger than 12 Ω, while the wanted 3.0 Ω is smaller than 12 Ω."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q57)"
    },
    {
     "q": "Four 20-Ω resistors are connected in parallel and the combination is connected to a 20-V emf device. The current in any one of the resistors is:",
     "o": [
      [
       "0.25 A",
       "This is the current when the four are in series, 20/80. In parallel each resistor has the full 20 V."
      ],
      [
       "1.0 A",
       "Correct. Each resistor has 20 V across it, so \\(I=20/20=1.0\\ \\mathrm{A}\\) in each."
      ],
      [
       "4.0 A",
       "This is the total current in the device, the sum of four currents of 1.0 A. The question asks about one resistor."
      ],
      [
       "5.0 A",
       "5 is the equivalent resistance in ohms, 20/4, not a current in amperes."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q59)"
    },
    {
     "q": "Four 20-Ω resistors are connected in series and the combination is connected to a 20-V emf device. The current in any one of the resistors is:",
     "o": [
      [
       "0.25 A",
       "Correct. \\(R_{eq}=4\\times20=80\\ \\mathrm{\\Omega}\\) and \\(I=20/80=0.25\\ \\mathrm{A}\\), the same in every resistor."
      ],
      [
       "1.0 A",
       "This gives each resistor the full 20 V, which happens in parallel. In series each one gets only 5 V."
      ],
      [
       "4.0 A",
       "This is the total current for the parallel connection, \\(20/5\\). In series the resistance is 80 Ω, not 5 Ω."
      ],
      [
       "5.0 A",
       "This divides 20 V by the number of resistors, 4. That gives 5 V, the voltage on each one, not a current."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q60)"
    },
    {
     "q": "An electric toaster requires 1 100 W at 110 V. What is the resistance of the heating coil? (The bank prints W for Ω in the choices.)",
     "o": [
      [
       "7.5 Ω",
       "With 7.5 Ω on 110 V the power would be \\(110^2/7.5\\approx1613\\ \\mathrm{W}\\), too much for this toaster."
      ],
      [
       "9.0 Ω",
       "With 9.0 Ω on 110 V the power would be \\(110^2/9\\approx1344\\ \\mathrm{W}\\), not 1100 W."
      ],
      [
       "10.0 Ω",
       "10.0 is the current in amperes, \\(1100/110\\). One more step is needed: \\(R=110/10.0\\)."
      ],
      [
       "11.0 Ω",
       "Correct. Power and voltage are given, so use \\(R=\\Delta V^2/P=110^2/1100=11.0\\ \\mathrm{\\Omega}\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q68)"
    },
    {
     "q": "The two ends of a 3.0-Ω resistor are connected to a 9.0-V battery. What is the total power delivered by the battery to the circuit? (The bank prints W for Ω.)",
     "o": [
      [
       "3.0 W",
       "3.0 is the current in amperes, 9.0/3.0. Multiply it by the voltage to get the power."
      ],
      [
       "27 W",
       "Correct. \\(P=\\Delta V^2/R=81/3.0=27\\ \\mathrm{W}\\), and current times voltage agrees: \\(3.0\\times9.0\\)."
      ],
      [
       "0.33 W",
       "This is R divided by the voltage, 3.0/9.0. That ratio is neither a power nor a current."
      ],
      [
       "0.11 W",
       "This is about 1/9, one over the voltage. The power needs the square of the voltage divided by R."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q70)"
    },
    {
     "q": "Three 8.0-Ω resistors are connected in parallel. What is their equivalent resistance? (The bank prints W for Ω.)",
     "o": [
      [
       "0.054 Ω",
       "Three inverses of 1/8 add to 0.375, and the inverse of that is 2.7. Nothing in the rule leads to 0.054."
      ],
      [
       "0.13 Ω",
       "This is 1/8, the inverse of a single resistor. You still have to add three of them and invert."
      ],
      [
       "0.38 Ω",
       "This is \\(3/8=1/R_{eq}\\). The last step, turning the result over, was forgotten."
      ],
      [
       "2.7 Ω",
       "Correct. \\(1/R_{eq}=3/8\\), so \\(R_{eq}=8/3=2.7\\ \\mathrm{\\Omega}\\), less than 8.0 Ω as it must be."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q72)"
    },
    {
     "q": "An electric heater is constructed by applying a potential difference of 120V to a Ni chrome wire that has a total resistance of 8Ω. The power rating of the heater is:",
     "o": [
      [
       "\\(1.8\\times10^3\\) W",
       "Correct. The current is \\(i=120/8=15\\ \\mathrm{A}\\) and the power is \\(P=i^2R=225\\times8=1800\\ \\mathrm{W}\\)."
      ],
      [
       "\\(5.1\\times10^3\\) W",
       "This power at 120 V would need a resistance of about 2.8 Ω. With 8 Ω the result is 1800 W."
      ],
      [
       "\\(8.1\\times10^3\\) W",
       "The digits of 1.8 are swapped. This power would need a current of 67.5 A, but the current is 15 A."
      ],
      [
       "\\(3.6\\times10^3\\) W",
       "This is exactly twice the right value. \\(P=i\\Delta V=15\\times120\\) gives 1800 W with no factor of 2."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q100)"
    },
    {
     "q": "A 0.9V potential difference is maintained across a 1.5m length of tungsten wire that has a cross-sectional area of 0.6 mm². What is the current in the wire? (note that resistivity = 5.6 × 10⁻⁸ Ω·m)",
     "o": [
      [
       "0.126 A",
       "This multiplies 0.9 V by the resistance 0.14 Ω. Ohm's law for the current divides: \\(I=\\Delta V/R\\)."
      ],
      [
       "0.156 A",
       "This is \\(R/\\Delta V=0.14/0.9\\), the ratio upside down. The voltage goes on top."
      ],
      [
       "6.43 A",
       "Correct. The resistance of the wire is \\(R=\\dfrac{5.6\\times10^{-8}\\times1.5}{6\\times10^{-7}}=0.14\\ \\mathrm{\\Omega}\\), and Ohm's law gives \\(I=0.9/0.14=6.43\\ \\mathrm{A}\\)."
      ],
      [
       "\\(6.43\\times10^3\\) A",
       "This converts mm² to m² with \\(10^{-3}\\). The right factor for an area is \\(10^{-6}\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "Two 1.5V batteries, with their positive terminals in the same direction, are inserted in series into the barrel of a flashlight. One battery has an internal resistance of 0.255 Ω, the other an internal resistance of 0.153 Ω. When the switch is closed, a current of 600 mA occurs in the lamp. What is the lamp's resistance?",
     "o": [
      [
       "5.00 Ω",
       "This is the total resistance of the loop, \\(3.0/0.600\\). The two internal resistances must still be subtracted."
      ],
      [
       "4.59 Ω",
       "Correct. Total resistance minus the two internal ones: \\(3.0/0.600-0.408=4.59\\ \\mathrm{\\Omega}\\)."
      ],
      [
       "5.41 Ω",
       "This adds the internal resistances to 5.00 Ω. They are already part of the 5.00 Ω, so subtract them."
      ],
      [
       "2.09 Ω",
       "This uses the emf of one battery only, \\(1.5/0.600-0.408\\). In the same direction the two emfs add to 3.0 V."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "The current in a loop circuit that has a resistance of R₁ is 2.00 A. The current is reduced to 1.60 A when an additional resistor R₂ = 2.00 Ω is added in series with R₁. What is the value of R₁?",
     "o": [
      [
       "12.0 Ω",
       "The sheet's printed solution, but it puts 3.00 Ω in place of the given 2.00 Ω ‡. Check: \\(24\\ \\mathrm{V}\\) against \\(1.60\\times14=22.4\\ \\mathrm{V}\\)."
      ],
      [
       "10.0 Ω",
       "This is \\(R_1+R_2\\), the total after adding the resistor. The question asks for \\(R_1\\) alone."
      ],
      [
       "8.00 Ω",
       "Correct. The battery voltage is unchanged: \\(2.00R_1=1.60(R_1+2.00)\\), so \\(0.40R_1=3.20\\) and \\(R_1=8.00\\ \\mathrm{\\Omega}\\)."
      ],
      [
       "0.889 Ω",
       "This comes from \\(3.60R_1=3.20\\): the currents were added when \\(1.60R_1\\) was moved. Moving it needs a subtraction."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "The total charge entering a terminal is given by q = 5t sin 4πt (mC). The current at t = 0.5 s is:",
     "o": [
      [
       "31.42 mA",
       "Correct. The product rule gives \\(i=5\\sin4\\pi t+20\\pi t\\cos4\\pi t\\); at 0.5 s this is \\(0+10\\pi=31.42\\ \\mathrm{mA}\\)."
      ],
      [
       "0 mA",
       "This keeps only the first term, \\(5\\sin2\\pi=0\\). The product rule has a second term with the cosine."
      ],
      [
       "62.83 mA",
       "This is \\(20\\pi\\): the factor t = 0.5 in the second term was forgotten."
      ],
      [
       "2.50 mA",
       "This forgets the inner derivative \\(4\\pi\\) of the sine and leaves only \\(5t\\cos2\\pi=2.5\\)."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In a copper wire the free electrons drift to the left. The conventional current is directed:",
     "o": [
      [
       "to the left, with the electrons",
       "This follows the negative charges. By convention the current has the direction of positive charge flow."
      ],
      [
       "to the right, opposite to the electrons",
       "Correct. Current is taken in the direction positive charge would move, so it is opposite to the electron flow."
      ],
      [
       "nowhere: electrons cannot make a current",
       "In copper and aluminum the current is due exactly to the motion of electrons. It exists and has a direction."
      ],
      [
       "perpendicular to the wire",
       "The current is along the wire. It is the cross-section A that is perpendicular to the flow."
      ]
     ],
     "a": 1
    },
    {
     "q": "The graph of I (vertical, in A) against ΔV (horizontal, in V) for a resistor is a straight line through the origin and the point (10 V, 0.40 A). The resistance is:",
     "o": [
      [
       "0.040 Ω",
       "This is the slope, 0.40/10. The slope of this graph is 1/R, so it must be turned over."
      ],
      [
       "4.0 Ω",
       "This is the product \\(10\\times0.40\\), which is the power in watts, not a resistance."
      ],
      [
       "2.5 Ω",
       "A slip of a power of ten: \\(1/0.40=2.5\\) uses 1 V in place of the 10 V of the point."
      ],
      [
       "25 Ω",
       "Correct. \\(R=\\Delta V/I=10/0.40=25\\ \\mathrm{\\Omega}\\), which is the inverse of the slope 0.040."
      ]
     ],
     "a": 3
    },
    {
     "q": "A battery reads 9.0 V with nothing connected to it. When it delivers 1.5 A its terminal voltage is 8.4 V. Its internal resistance is:",
     "o": [
      [
       "5.6 Ω",
       "This is \\(8.4/1.5\\), the resistance of the load, because the terminal voltage is across the load."
      ],
      [
       "6.0 Ω",
       "This is \\(9.0/1.5=R+r\\), the load and the internal resistance together."
      ],
      [
       "0.40 Ω",
       "Correct. The open-circuit voltage is the emf, so \\(r=(9.0-8.4)/1.5=0.40\\ \\mathrm{\\Omega}\\)."
      ],
      [
       "0.90 Ω",
       "This multiplies the lost voltage 0.6 V by 1.5 A. That product is the power lost inside, 0.90 W."
      ]
     ],
     "a": 2
    },
    {
     "q": "A 4.0 Ω resistor is in series with a parallel pair of 10 Ω and 15 Ω. The whole combination is connected to 20 V. The current in the 4.0 Ω resistor is:",
     "o": [
      [
       "2.0 A",
       "Correct. The parallel pair is \\(150/25=6.0\\ \\mathrm{\\Omega}\\), so with the 4.0 Ω in series \\(R_{eq}=10\\ \\mathrm{\\Omega}\\) and \\(I=20/10=2.0\\ \\mathrm{A}\\)."
      ],
      [
       "0.69 A",
       "This treats all three as series, \\(20/29\\). The 10 Ω and the 15 Ω share both ends, so they are parallel."
      ],
      [
       "3.3 A",
       "This is \\(20/6.0\\): the 4.0 Ω was left out of the equivalent resistance."
      ],
      [
       "5.0 A",
       "This is \\(20/4.0\\), as if the 4.0 Ω had the full 20 V. It has only 8 V, the parallel pair has 12 V."
      ]
     ],
     "a": 0
    },
    {
     "q": "A 4.0 Ω and a 12 Ω resistor are in series across 24 V. The potential difference across the 12 Ω resistor is:",
     "o": [
      [
       "6.0 V",
       "This is the share of the 4.0 Ω resistor, \\(1.5\\times4.0\\). The larger resistor takes the larger share."
      ],
      [
       "24 V",
       "The full 24 V would be across each resistor only in parallel. In series the voltage divides."
      ],
      [
       "12 V",
       "An equal split of 24 V needs two equal resistors. Here one is three times the other."
      ],
      [
       "18 V",
       "Correct. \\(I=24/16=1.5\\ \\mathrm{A}\\) and \\(V=1.5\\times12=18\\ \\mathrm{V}\\); the other 6 V are on the 4.0 Ω."
      ]
     ],
     "a": 3
    },
    {
     "q": "A coulomb is the same as:",
     "o": [
      [
       "an ampere. Second",
       "Correct. \\(I=\\Delta Q/\\Delta t\\), so \\(Q=It\\) and \\(1\\ \\mathrm{C}=1\\ \\mathrm{A}\\cdot1\\ \\mathrm{s}\\): an ampere times a second (L5, electric current)."
      ],
      [
       "a newton·meter²",
       "Newton and metre squared appear in the unit of \\(k_e\\), \\(\\mathrm{N\\,m^2/C^2}\\). They do not make a unit of charge."
      ],
      [
       "an ampere/meter²",
       "Ampere per square metre is a current divided by an area (current density), not a charge."
      ],
      [
       "an ampere/ second",
       "Charge is current multiplied by time. Dividing by the second turns the relation upside down."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "If a 500 W heater carries a current of 4 A, what is the voltage across the ends of the heating element?",
     "o": [
      [
       "2000 V",
       "This is \\(500\\times4\\): the power was multiplied by the current instead of divided by it."
      ],
      [
       "125 V",
       "Correct. \\(P=I\\Delta V\\), so \\(\\Delta V=P/I=500/4=125\\ \\mathrm{V}\\) (L5, electric power; question bank Q65)."
      ],
      [
       "250 V",
       "250 V with 4 A would mean \\(P=1000\\ \\mathrm{W}\\), twice the power of this heater."
      ],
      [
       "0.008 V",
       "This is \\(4/500\\): the division is upside down. The power must be on top."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "A current of 0.5A exists in a 60-ohm lamp. The applied potential difference is:",
     "o": [
      [
       "30V",
       "Correct. Ohm's law: \\(\\Delta V=IR=0.5\\times60=30\\ \\mathrm{V}\\) (L5, Ohm's law; question bank Q56)."
      ],
      [
       "15V",
       "This is \\(0.5^2\\times60\\), which is \\(I^2R\\): the power in watts, not the voltage."
      ],
      [
       "120V",
       "This is \\(60/0.5\\). Ohm's law multiplies the current by the resistance and does not divide."
      ],
      [
       "none of these",
       "30 V is printed as a choice and it is exactly what Ohm's law gives."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "A battery has an emf of 12.0 V and an internal resistance of 0.05Ω. Its terminals are connected to a load resistance of 3.00 Ω. the current in the circuit is:",
     "o": [
      [
       "3.93 A",
       "Correct. \\(I=\\frac{\\varepsilon}{R+r}=\\frac{12.0}{3.00+0.05}=3.93\\ \\mathrm{A}\\) (L5, Example 4.1; question bank Q99). The internal resistance is in series with the load, so the two are added before dividing."
      ],
      [
       "6.93 A",
       "This would need a total resistance of \\(12/6.93=1.73\\,\\Omega\\), less than the 3 Ω load alone."
      ],
      [
       "13.39 A",
       "This would need only \\(0.9\\,\\Omega\\) in the whole circuit, but the load is already 3 Ω."
      ],
      [
       "2.39 A",
       "This would need \\(5.02\\,\\Omega\\) in total, while the circuit has only \\(3.05\\,\\Omega\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The rate at which electrical energy is used may be measured in:",
     "o": [
      [
       "watt/second",
       "The watt is already a rate (joule per second). Dividing by the second again gives a rate of change of power."
      ],
      [
       "watt·second",
       "Watt times second is power multiplied by time, which is an energy (one joule), not a rate."
      ],
      [
       "watt",
       "Correct. The rate of using energy is the power, \\(P=I\\Delta V\\), and its SI unit is the watt, 1 W = 1 J/s (L5, power; question bank Q52)."
      ],
      [
       "joule·second",
       "Energy must be divided by time to give a rate. Here it is multiplied by time."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "Conductivity is the same as resistivity.",
     "o": [
      [
       "True",
       "They cannot be the same: their units are different, \\(\\Omega\\cdot\\mathrm m\\) for resistivity and \\((\\Omega\\cdot\\mathrm m)^{-1}\\) for conductivity."
      ],
      [
       "False",
       "Correct. They are inverses: \\(\\rho=\\frac1\\sigma\\). A good conductor has a high conductivity and a low resistivity (L5, resistance)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Ohm's law states that the potential difference ΔV across a resistor is directly proportional to the current I flowing through the resistor.",
     "o": [
      [
       "True",
       "Correct. This is the law word for word: \\(\\Delta V\\propto I\\), so \\(\\Delta V=IR\\) (L5, Ohm's law)."
      ],
      [
       "False",
       "For an ohmic resistor the current-voltage graph is a straight line through the origin, which is what directly proportional means."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Adding more resistors to a parallel circuit decrease the current.",
     "o": [
      [
       "True",
       "A decrease happens when resistors are added in series, because then the equivalent resistance grows. In parallel each new branch is one more path."
      ],
      [
       "False",
       "Correct. In parallel \\(\\frac1{R_{eq}}=\\frac1{R_1}+\\frac1{R_2}+\\dots\\), so every added resistor lowers \\(R_{eq}\\) and the total current \\(I=\\Delta V/R_{eq}\\) increases (L5, resistors in parallel)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "An ampere (A) is the same as:",
     "o": [
      [
       "coulomb/second",
       "Correct. \\(I=\\Delta Q/\\Delta t\\), so 1 A is one coulomb of charge passing each second, C/s (L5, electric current)."
      ],
      [
       "coulomb. second",
       "Charge must be divided by time to give a current. Here it is multiplied by time."
      ],
      [
       "coulomb/meter²",
       "Coulomb per square metre is a surface charge density, used for charged sheets in Gauss's law."
      ],
      [
       "coulomb/second²",
       "One second too many: this is the rate at which a current changes (A/s), not a current."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "If a 600-W heater carries a current of 4A, what is the resistance of the heating element?",
     "o": [
      [
       "85.7 W",
       "With 4 A this resistance would use \\(16\\times85.7=1371\\ \\mathrm{W}\\), far more than 600 W."
      ],
      [
       "37.5 W",
       "Correct. \\(P=I^2R\\), so \\(R=P/I^2=600/4^2=37.5\\,\\Omega\\) (L5, electric power). The paper prints W after the choices where it means \\(\\Omega\\), and the 4 of 4 A is written over by pen."
      ],
      [
       "31.3 W",
       "This is \\(500/4^2\\), the answer of the similar bank question about a 500 W heater. Here \\(P=600\\ \\mathrm{W}\\)."
      ],
      [
       "11.2 W",
       "With 4 A it would use only \\(16\\times11.2=179\\ \\mathrm{W}\\), much less than the 600 W of the heater."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Conductivity is equal to 1/resistance.",
     "o": [
      [
       "True",
       "1/R has the unit \\(\\Omega^{-1}\\), but conductivity has the unit \\((\\Omega\\cdot\\mathrm m)^{-1}\\), so they cannot be equal."
      ],
      [
       "False",
       "Correct. Conductivity is the inverse of the <b>resistivity</b>: \\(\\sigma=\\frac1\\rho\\) (L5, resistance). Resistance also depends on the length and the area, \\(R=\\rho\\frac lA\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2022/23"
    },
    {
     "q": "Ohm's law states that the potential difference ΔV across a resistor is inversely proportional to the current I flowing through the resistor.",
     "o": [
      [
       "True",
       "One word was changed in the law, \"directly\" to \"inversely\". An inverse relation holds between current and resistance at a fixed voltage."
      ],
      [
       "False",
       "Correct. The relation is <b>direct</b>: \\(\\Delta V=IR\\), so a larger voltage goes with a larger current (L5, Ohm's law)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "What is the total charge entering a terminal between t=1s and t=2s if the current passing the terminal is i=(3t²−t)A is:",
     "o": [
      [
       "3.2C",
       "The integral of \\(3t^2\\) alone from 1 to 2 is 7, and only 1.5 is taken from it, so 3.2 is too small."
      ],
      [
       "5.5C",
       "Correct. \\(Q=\\int_1^2(3t^2-t)\\,dt=\\left[t^3-\\frac{t^2}2\\right]_1^2=(8-2)-(1-0.5)=5.5\\ \\mathrm{C}\\) (L5, \\(i=dq/dt\\)). The charge is the area under the current-time curve, so the current is integrated."
      ],
      [
       "2.6C",
       "The current is already 2 A at t = 1 s and 10 A at t = 2 s, so more than 2.6 C must pass in this second."
      ],
      [
       "8.5C",
       "This adds the two parts, \\(7+1.5\\). The minus sign of the \\(-t\\) term was lost."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "A kiloampere·hour is a unit of:",
     "o": [
      [
       "current",
       "The kiloampere alone is a unit of current. The hour multiplies it and turns it into charge."
      ],
      [
       "charge per time",
       "Charge per time is the ampere itself. Here the current is multiplied by a time, not divided."
      ],
      [
       "power",
       "Power is measured in watts and needs a voltage as well as a current. No volt appears here."
      ],
      [
       "charge",
       "Correct. Current times time is charge, \\(Q=It\\): \\(1\\ \\mathrm{kA\\cdot h}=1000\\ \\mathrm{A}\\times3600\\ \\mathrm{s}=3.6\\times10^6\\ \\mathrm{C}\\) (L5, electric current; similar to bank Q48)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "The resistance of an aluminum cylinder that has a length of 20cm, resistivity of 2.82×10⁻⁸Ωm and a cross-sectional area of 3×10⁻⁴ m² is:",
     "o": [
      [
       "\\(2.4\\times10^{-3}\\,\\Omega\\)",
       "Over a hundred times too large. Check that 20 cm was changed to 0.2 m and that \\(A\\) is in the denominator."
      ],
      [
       "\\(1.8\\times10^{-5}\\,\\Omega\\)",
       "The exact value is 1.88, and 1.88 rounds up to 1.9, not down to 1.8."
      ],
      [
       "\\(1.9\\times10^{-5}\\,\\Omega\\)",
       "Correct. \\(R=\\rho\\frac lA=2.82\\times10^{-8}\\times\\frac{0.2}{3\\times10^{-4}}=1.88\\times10^{-5}\\approx1.9\\times10^{-5}\\,\\Omega\\) (L5, resistance, like Example 4.3). The length is changed to metres first."
      ],
      [
       "\\(2.4\\times10^{13}\\,\\Omega\\)",
       "Such a huge resistance belongs to an insulator like glass, not to a metal such as aluminum."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The resistance of resistor (1) is twice the resistance of resistor (2). The two are connected in series and a potential difference is maintained across the combination. Then the potential difference across (1) is half that across (2).",
     "o": [
      [
       "True",
       "Half would be the ratio of the currents in the parallel case. In series the larger resistance takes the larger share of the voltage."
      ],
      [
       "False",
       "Correct. In series the current is the same, so \\(\\Delta V=IR\\) is larger on the larger resistor: \\(\\Delta V_1=2\\Delta V_2\\), twice and not half (L5, resistors in series; question bank Q62)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "A car battery is rated at 80 A.h. An ampere-hour is a unit of:",
     "o": [
      [
       "power",
       "Power needs a voltage: it is measured in volt times ampere, the watt."
      ],
      [
       "energy",
       "The energy is the charge multiplied by the voltage, so the unit would be \\(\\mathrm{A\\cdot h\\cdot V}\\) (watt-hour)."
      ],
      [
       "current",
       "The ampere alone is the unit of current. Multiplying it by the hour changes the quantity."
      ],
      [
       "charge",
       "Correct. \\(Q=It\\): an ampere multiplied by a time is a charge. \\(1\\ \\mathrm{A\\cdot h}=3600\\ \\mathrm{C}\\) (L5, electric current; question bank Q48)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "If a lamp has a resistance of 120 Ω when it operates at 100 W, what current does it carry?",
     "o": [
      [
       "2.10 A",
       "This current would give \\(I^2R=529\\ \\mathrm{W}\\), more than five times the power of the lamp."
      ],
      [
       "1.2 A",
       "This is \\(120/100\\), resistance over power, which has no meaning as a current."
      ],
      [
       "0.91 A",
       "Correct. \\(P=I^2R\\), so \\(I=\\sqrt{P/R}=\\sqrt{100/120}=0.91\\ \\mathrm{A}\\) (L5, electric power; question bank Q67)."
      ],
      [
       "0.83 A",
       "This is \\(P/R=100/120=I^2\\). The square root was forgotten."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "Three resistors, with values of 2.0, 4.0 and 8.0 W, respectively, are connected in parallel. What is the overall resistance of this combination? (The paper prints W where it means Ω.)",
     "o": [
      [
       "0.58 W",
       "This is about half the right value. The sum of the inverses is \\(\\frac78\\), and its inverse is 1.14."
      ],
      [
       "1.1 W",
       "Correct. \\(\\frac1{R_{eq}}=\\frac12+\\frac14+\\frac18=\\frac78\\), so \\(R_{eq}=\\frac87=1.14\\approx1.1\\,\\Omega\\) (L5, resistors in parallel; question bank Q73)."
      ],
      [
       "7.0 W",
       "7 is the numerator of 7/8 only. A parallel combination must be smaller than its smallest resistor, 2 Ω."
      ],
      [
       "14.0 W",
       "This is \\(2+4+8\\), the rule for resistors in series, not in parallel."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "A wire carries a steady current of 2 A. The charge that passes a cross-section in 2 s is:",
     "o": [
      [
       "\\(3.2\\times10^{-19}\\ \\mathrm{C}\\)",
       "This is the charge of two electrons, \\(2e\\). A current of 2 A carries far more than two electrons."
      ],
      [
       "4 C",
       "Correct. \\(Q=It=2\\times2=4\\ \\mathrm{C}\\) (L5, electric current). A steady current means the same charge passes every second."
      ],
      [
       "\\(6.4\\times10^{-19}\\ \\mathrm{C}\\)",
       "This is \\(4e\\). The answer 4 is already in coulombs and must not be multiplied by \\(e\\)."
      ],
      [
       "2 C",
       "This charge passes in one second. In two seconds twice as much passes."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The electromotive force (emf) ε of a battery is the maximum possible voltage that the battery can provide between its terminals.",
     "o": [
      [
       "True",
       "Correct. This is the definition in the lecture. Under load the terminal voltage is smaller, \\(\\Delta V=\\varepsilon-Ir\\) (L5, electromotive force)."
      ],
      [
       "False",
       "With no current, \\(I=0\\) and \\(\\Delta V=\\varepsilon\\), the largest value. Any current lowers the terminal voltage by \\(Ir\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "A 60-watt light bulb carries a current of 0.5A. The total charge passing through it in one hour is:",
     "o": [
      [
       "120C",
       "This is \\(60/0.5\\), power over current, which is the voltage of the bulb (120 V)."
      ],
      [
       "3600C",
       "3600 is the number of seconds in an hour. It still has to be multiplied by 0.5 A."
      ],
      [
       "1800C",
       "Correct. \\(Q=It=0.5\\times3600=1800\\ \\mathrm{C}\\). The 60 W is not needed (L5, electric current; question bank Q54)."
      ],
      [
       "2400C",
       "This would need a current of \\(2400/3600=0.67\\ \\mathrm{A}\\), more than the 0.5 A given."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "Four 20-Ω resistors are connected in parallel and the combination is connected to a 20-V emf device. The current in the device is:",
     "o": [
      [
       "0.25A",
       "This is the current for four resistors in series, not in parallel: \\(R_{eq}=80\\,\\Omega\\) and \\(20/80=0.25\\ \\mathrm{A}\\)."
      ],
      [
       "1.0A",
       "This is the current in each resistor. The device supplies all four of them together."
      ],
      [
       "4.0A",
       "Correct. \\(R_{eq}=\\frac{20}4=5\\,\\Omega\\), so \\(I=\\frac{20}5=4.0\\ \\mathrm{A}\\): 1 A in each resistor (L5, resistors in parallel; question bank Q58)."
      ],
      [
       "5.0A",
       "5 is the equivalent resistance in ohms, not the current. Divide the 20 V by it."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "What is the applied voltage if a lamp has a resistance of 120 Ω when it operates at 100 W?",
     "o": [
      [
       "110 V",
       "Correct. \\(P=\\frac{\\Delta V^2}R\\), so \\(\\Delta V=\\sqrt{PR}=\\sqrt{100\\times120}=109.5\\approx110\\ \\mathrm{V}\\) (L5, electric power; question bank Q66)."
      ],
      [
       "120 V",
       "120 is the resistance. A voltage of 120 V on it would give \\(120^2/120=120\\ \\mathrm{W}\\), not 100 W."
      ],
      [
       "125 V",
       "This would give \\(125^2/120=130\\ \\mathrm{W}\\), above the 100 W of the lamp."
      ],
      [
       "220 V",
       "This would give \\(220^2/120=403\\ \\mathrm{W}\\), about four times the power of the lamp."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The resistance of an aluminum cylinder that has a length of 10cm, resistivity of 2.82×10⁻⁸Ωm and a cross-sectional area of 2×10⁻⁴ m² is:",
     "o": [
      [
       "\\(1.4\\times10^{-5}\\,\\Omega\\)",
       "Correct. \\(R=\\rho\\frac lA=2.82\\times10^{-8}\\times\\frac{0.1}{2\\times10^{-4}}=1.41\\times10^{-5}\\,\\Omega\\) (L5, Example 4.3). The length is changed to metres first, 10 cm = 0.1 m."
      ],
      [
       "\\(2.4\\times10^{-6}\\,\\Omega\\)",
       "\\(2.82/2=1.41\\), so the digits must be 1.4. No step of this calculation gives 2.4."
      ],
      [
       "\\(1.5\\times10^{13}\\,\\Omega\\)",
       "This is the answer of the example for the glass cylinder of the same size, not for aluminum."
      ],
      [
       "\\(2.4\\times10^{13}\\,\\Omega\\)",
       "A resistance of this order belongs to an insulator. A metal cylinder of this size has a tiny resistance."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "Adding more resistors to a series circuit increase the current.",
     "o": [
      [
       "True",
       "The current increases when resistors are added in parallel. In series each new resistor makes the same single path harder."
      ],
      [
       "False",
       "Correct. In series \\(R_{eq}=R_1+R_2+\\dots\\) grows with every resistor, so \\(I=\\Delta V/R_{eq}\\) <b>decreases</b> (L5, resistors in series)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The resistance of resistor (1) is twice the resistance of resistor (2) The two are connected in parallel and a potential difference is maintained across the combination. Then the current in (1) is half that in (2).",
     "o": [
      [
       "True",
       "Correct. In parallel the voltage is the same, so \\(I=\\Delta V/R\\): twice the resistance carries half the current (L5, resistors in parallel; question bank Q61)."
      ],
      [
       "False",
       "The ratio is the inverse of the ratio of the resistances. The larger resistance can never carry the larger current when the voltage is common."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 6,
   "title": "Circuit Analysis: Kirchhoff's Rules and RC Circuits",
   "notes": [
    {
     "h": "Nodes and branches",
     "pts": [
      "An electric circuit is based on three concepts: <b>node, branch and loop</b>.",
      "<b>Node:</b> a point of connection between two or more circuit elements. The book says it in two ways: the point through which a circuit element is connected to the circuit; better, a point where the terminals of two or more circuit elements are connected together. A node is a <b>junction point</b> in the circuit.",
      "<b>Figure (nodes):</b> voltage source V on the left, \\(R_1\\) in the top wire, then \\(R_2\\), \\(R_3\\) and a current source I standing between the top wire and the bottom wire. The drawing marks 8 dots as nodes: 4 on the top wire and 4 on the bottom wire.",
      "<b>NB:</b> if there is <b>no element</b> between two or more connected adjacent nodes, these nodes can be recombined as a <b>single node</b>. In the figure the three top dots to the right of \\(R_1\\) become one node and the four bottom dots become one node. With the dot between V and \\(R_1\\), the circuit really has <b>3 nodes</b>.",
      "<b>Branch:</b> a circuit element such as a voltage source or a current source, or a resistor, capacitor or inductor.",
      "<b>Figure (branches), five branches:</b> (1) the 10 V voltage source, (2) the 5 Ω resistor, (3) the 2 Ω resistor, (4) the 3 Ω resistor, (5) the 2 A current source. The 5 Ω is in the top wire next to the 10 V source; the 2 Ω, the 3 Ω and the 2 A source stand side by side between the top and bottom wires.",
      "<b>NB:</b> the <b>short circuit</b> (plain wire) between two nodes is <b>not</b> a branch. In the book's figure the piece of wire between the tops of \\(R_2\\) and \\(R_3\\) is labelled \"This is not a branch\", while \\(R_1\\) and the current source are labelled as branches."
     ],
     "fig": [
      "ph-nodes"
     ],
     "figAt": {
      "ph-nodes": 3
     },
     "figH": {
      "ph-nodes": "8 dots, but how many nodes? Then count the branches"
     }
    },
    {
     "h": "Loops, independent loops and Example 5.1",
     "pts": [
      "<b>Loop:</b> a closed path inside an electric circuit.",
      "<b>Independent loop:</b> a loop that contains a branch that is <b>not in any other loop</b> (slide). The book's sentence here is garbled (\"it doesn't contain such a branch\"); use the slide's definition ‡.",
      "<b>Figure:</b> node a joins the 10 V source and the 5 Ω; node b is the whole top wire after the 5 Ω; node c is the whole bottom wire. The 2 Ω, the 3 Ω and the 2 A source are all between b and c.",
      "<b>The three independent loops listed:</b> (1) the path <b>abca</b> with the 2 Ω resistor; (2) the path <b>bcb</b> with the 3 Ω resistor and the current source; (3) the path with the 3 Ω resistor and the 2 Ω resistor in parallel.",
      "The book then draws <b>all</b> the closed paths of this circuit with dashed lines: there are <b>6 loops</b>, but only 3 of them are independent. Useful check: branches = independent loops + nodes − 1, here \\(5=3+3-1\\) ‡.",
      "<b>Example 5.1.</b> Count the branches and nodes, and say which parts are in series or parallel. <b>Circuit:</b> a 10 V source on the left, 5 Ω in the top wire, then a 6 Ω resistor and a 2 A current source (arrow up), both between the top wire and the bottom wire.",
      "<b>Solution.</b> Four elements, so <b>four branches</b>: 10 V source, 5 Ω, 6 Ω, 2 A source. <b>Three nodes</b>: node 1 between the 10 V source and the 5 Ω; node 2 the top wire after the 5 Ω; node 3 the whole bottom wire.",
      "<b>Series:</b> the 10 V source and the 5 Ω resistor. <b>Parallel:</b> the 6 Ω resistor and the 2 A source, both connected to nodes 2 and 3."
     ],
     "fig": [
      "ph-loops"
     ],
     "figAt": {
      "ph-loops": 4
     },
     "figH": {
      "ph-loops": "Six closed paths, three independent loops"
     }
    },
    {
     "h": "Kirchhoff's two rules",
     "pts": [
      "<b>Why we need them:</b> there are ways in which resistors can be connected so that the circuits formed <b>cannot be reduced to a single equivalent resistor</b>. Two rules, called <b>Kirchhoff's rules</b>, can be used instead.",
      "<b>1. Junction (node) rule:</b> the sum of the currents at any junction must equal zero, \\(\\sum I=0\\). <b>Or:</b> the sum of the currents <b>entering</b> any junction (node) in a circuit must equal the sum of the currents <b>leaving</b> that junction: \\[\\sum I_{in}=\\sum I_{out}\\]",
      "The slide and the book print \"at any <b>loop</b>\" in the first sentence. It must be \"at any <b>junction</b>\" ‡.",
      "<b>Figure 5.1:</b> \\(I_1\\) comes in from the left and splits into \\(I_2\\) (up right) and \\(I_3\\) (down right): \\[I_1=I_2+I_3\\]",
      "<b>What it means:</b> the first rule is a statement of <b>conservation of electric charge</b>. All charges that enter a given point must leave it, because charge cannot build up at a point.",
      "<b>If all three arrows point away</b> from the junction, nothing enters, so \\(I_1+I_2+I_3=0\\). At least one of the three values then comes out negative: that current really flows in.",
      "<b>2. Loop rule:</b> the sum of the potential differences across <b>all elements</b> around any <b>closed</b> circuit loop must be zero: \\[\\sum_{closed\\ loop}\\Delta V=0\\] It comes from the <b>conservation of energy</b>."
     ],
     "fig": [
      "ph-junction"
     ],
     "figAt": {
      "ph-junction": 5
     },
     "figH": {
      "ph-junction": "The junction rule: change the currents, watch the third"
     }
    },
    {
     "h": "The four sign conventions and the method",
     "pts": [
      "Walk around the loop in one direction and write \\(\\Delta V\\) for every element you cross. The table gives the four cases (book figures a to d, always going from a to b). The sources are assumed to have <b>zero internal resistance</b>.",
      "<b>Why \\(-IR\\):</b> charges move from the <b>high</b>-potential end of a resistor toward the <b>low</b>-potential end. So walking with the current is walking down in potential.",
      "<b>For a battery the current does not matter.</b> Look only at the plates: the long thin plate is +, the short thick plate is −. From − to + the potential rises; from + to − it drops.",
      "<b>Method for any circuit:</b> (1) name a current in every branch and draw an arrow; a guess is fine. (2) Write the junction rule. (3) Choose loops, one direction each, and write the loop rule. You need as many equations as unknown currents. (4) Solve.",
      "<b>A negative current</b> means only that the real direction is <b>opposite</b> to your arrow. The size is right. Keep the minus sign when you put the value into the other equations.",
      "<b>Capacitor in a steady state:</b> it is full, so the current in its branch is <b>zero</b>."
     ],
     "table": [
      [
       "You cross",
       "Direction of travel",
       "ΔV"
      ],
      [
       "Resistor (a)",
       "in the direction of the current",
       "\\(-IR\\)"
      ],
      [
       "Resistor (b)",
       "opposite the current",
       "\\(+IR\\)"
      ],
      [
       "Source of emf (c)",
       "from − to +",
       "\\(+\\varepsilon\\)"
      ],
      [
       "Source of emf (d)",
       "from + to −",
       "\\(-\\varepsilon\\)"
      ]
     ],
     "fig": [
      "ph-kvl-signs"
     ],
     "figAt": {
      "ph-kvl-signs": 2
     },
     "figH": {
      "ph-kvl-signs": "The four signs: which way do you cross?"
     }
    },
    {
     "h": "Example 5.2: one loop, two batteries",
     "pts": [
      "<b>Circuit:</b> a rectangle with corners a (top left), b (top right), c (bottom right), d (bottom left). Top wire, a to b: \\(\\varepsilon_1=6.0\\ \\mathrm V\\), negative plate toward a, positive toward b, and the arrow of I points right. Right side: \\(R_1=8.0\\,\\Omega\\). Bottom wire: \\(\\varepsilon_2=12\\ \\mathrm V\\), positive plate toward c, negative toward d. Left side: \\(R_2=10\\,\\Omega\\). Neglect the internal resistances.",
      "There are <b>no junctions</b> in a single loop, so the current is the same in all elements. (Kirchhoff's rules are not really needed here; the example only shows how they are applied.)",
      "<b>(A) Current.</b> Go clockwise from a. The 6 V is crossed from − to +, the 12 V from + to −: \\[\\varepsilon_1-IR_1-\\varepsilon_2-IR_2=0\\] \\[I=\\frac{\\varepsilon_1-\\varepsilon_2}{R_1+R_2}=\\frac{6-12}{8+10}\\] \\[I=-0.33\\ \\mathrm A\\] The minus sign means that the current is opposite to the assumed direction: it really flows <b>anticlockwise</b>.",
      "<b>(B) Power in each resistor:</b> \\[P_1=I^2R_1=(0.333)^2(8.0)=0.89\\ \\mathrm W\\] \\[P_2=I^2R_2=(0.333)^2(10)=1.1\\ \\mathrm W\\] The book prints 0.87 W for \\(P_1\\) because it rounds I to 0.33 first ‡.",
      "<b>Power delivered by the 12 V battery:</b> \\[P=I\\varepsilon_2=0.333\\times12=4\\ \\mathrm W\\]",
      "<b>Energy check ‡:</b> the resistors take \\(0.89+1.11=2\\ \\mathrm W\\). The other 2 W go into the 6 V battery (\\(0.333\\times6\\)), which is being charged, because the current is pushed through it from + to −."
     ],
     "fig": [
      "ph-one-loop"
     ],
     "figAt": {
      "ph-one-loop": 2
     },
     "figH": {
      "ph-one-loop": "Example 5.2: walk round the loop and collect the terms"
     }
    },
    {
     "h": "Example 5.3: two batteries feeding a common resistor",
     "pts": [
      "<b>Circuit:</b> left side a 12 V battery, positive plate up. From its top a 2 Ω resistor leads to the middle node (1). Right side a 6 V battery, positive plate up; from its top another 2 Ω resistor leads to the same node (1). A 4 Ω resistor goes down from node (1) to node (2) on the bottom wire. Find \\(I_1,I_2,I_3\\).",
      "<b>Arrows:</b> \\(I_1\\) from the 12 V side into node 1, \\(I_2\\) from the 6 V side into node 1, \\(I_3\\) down through the 4 Ω.",
      "<b>Node 1:</b> \\[I_1+I_2=I_3\\quad(1)\\]",
      "<b>Loop 1</b> (right loop, anticlockwise): \\[6-2I_2-4I_3=0\\quad(2)\\] <b>Loop 2</b> (left loop, clockwise): \\[12-2I_1-4I_3=0\\quad(3)\\]",
      "<b>Put \\(I_1=I_3-I_2\\) from (1) in (3):</b> \\[12-2(I_3-I_2)-4I_3=0\\] \\[12+2I_2-6I_3=0\\quad(4)\\]",
      "<b>Add (2) and (4):</b> \\(I_2\\) goes away. \\[18-10I_3=0\\] \\[I_3=\\frac{18}{10}=1.8\\ \\mathrm A\\]",
      "<b>Back in (2) and (3):</b> \\[I_2=\\frac{6-4(1.8)}{2}=-0.6\\ \\mathrm A\\] \\[I_1=\\frac{12-4(1.8)}{2}=2.4\\ \\mathrm A\\] Check: \\(2.4-0.6=1.8\\).",
      "\\(I_2\\) is negative: its real direction is opposite to the one chosen. The 6 V battery is being charged by the 12 V battery ‡."
     ],
     "fig": [
      "ph-two-batteries"
     ],
     "figAt": {
      "ph-two-batteries": 7
     },
     "figH": {
      "ph-two-batteries": "Example 5.3: make the second battery stronger"
     }
    },
    {
     "h": "Example 5.4: 14 V, 10 V and three resistors",
     "pts": [
      "<b>Circuit:</b> three horizontal branches joined by vertical wires. Left points from top to bottom: e, b, a. Right points: f, c, d.<br><b>Top, e to f:</b> 14.0 V, positive plate toward e. The 4.0 Ω is on the left side between e and b.<br><b>Middle, b to c:</b> 10.0 V (negative plate toward b, positive toward c), then 6.0 Ω; \\(I_1\\) points right, toward c.<br><b>Right side:</b> \\(I_2\\) goes down from f to c, \\(I_3\\) goes down from c to d.<br><b>Bottom, a to d:</b> 2.0 Ω. The side a to b is a wire.",
      "<b>Junction c:</b> \\[I_1+I_2=I_3\\quad(1)\\] One equation, three unknowns. The circuit has three loops: abcda, befcb and aefda. Two of them are enough.",
      "<b>Loop abcda:</b> \\[10-6I_1-2I_3=0\\quad(2)\\] <b>Loop efcbe</b> (the book writes befcb, the same loop): \\[-14+6I_1-10-4I_2=0\\quad(3)\\] In (3) the 14 V is crossed from + to −, the 6 Ω against \\(I_1\\) (so \\(+6I_1\\)), the 10 V from + to −, and the 4 Ω with \\(I_2\\).",
      "<b>(1) in (2):</b> \\[10-6I_1-2(I_1+I_2)=0\\] \\[10-8I_1-2I_2=0\\quad(4)\\]",
      "<b>(3) divided by 2:</b> \\[-12+3I_1-2I_2=0\\quad(5)\\]",
      "<b>(4) minus (5):</b> \\[22-11I_1=0\\;\\Rightarrow\\;I_1=2\\ \\mathrm A\\]",
      "<b>From (5):</b> \\[2I_2=3(2)-12=-6\\] \\[I_2=-3\\ \\mathrm A\\] \\[I_3=I_1+I_2=-1\\ \\mathrm A\\]",
      "\\(I_2\\) and \\(I_3\\) are both negative. This indicates <b>only</b> that these currents are opposite to the directions we chose. Their sizes, 3 A and 1 A, are right."
     ],
     "fig": [
      "ph-multiloop"
     ],
     "figAt": {
      "ph-multiloop": 7
     },
     "figH": {
      "ph-multiloop": "Example 5.4: two loops, then the real directions"
     }
    },
    {
     "h": "Example 5.5: multiloop circuit with a capacitor",
     "pts": [
      "<b>This circuit came in two finals (January 2024/25 and January 2022/23).</b> Under steady-state conditions, (a) find \\(I_1,I_2,I_3\\); (b) find the charge on the capacitor.",
      "<b>Circuit:</b> left points from top to bottom d, c, b, a; right points e, f, g, h.<br><b>d to e:</b> 4.00 V, negative at d, positive at e.<br><b>d to c:</b> 5.00 Ω, \\(I_3\\) going up. <b>e to f:</b> wire, \\(I_3\\) going down.<br><b>f to c:</b> 3.00 Ω, \\(I_2\\) going left, from f to c.<br><b>f to g:</b> 5.00 Ω, \\(I_1\\) going down. <b>b to c:</b> wire, \\(I_1\\) going up.<br><b>b to g:</b> 8.00 V, positive at b, negative at g.<br><b>a to h:</b> 3.00 V (negative at a) in series with 6.00 µF. The sides a to b and g to h are wires.",
      "<b>Steady state:</b> the capacitor is full, so \\(I=0\\) in the branch a to h. That branch leaves the current equations.",
      "<b>Junction c:</b> \\[I_1+I_2=I_3\\quad(1)\\] <b>Loop defcd, clockwise:</b> \\[4-3I_2-5I_3=0\\quad(2)\\] <b>Loop cfgbc, clockwise:</b> \\[3I_2-5I_1+8=0\\quad(3)\\]",
      "<b>Put \\(I_1=I_3-I_2\\) in (3):</b> \\[8I_2-5I_3+8=0\\quad(4)\\] <b>(2) minus (4)</b> removes \\(I_3\\): \\[-4-11I_2=0\\] \\[I_2=-\\frac4{11}=-0.364\\ \\mathrm A\\] The slide and the book print \\(I_2=4\\,\\mathrm V/11\\,\\Omega=-0.364\\); the minus sign of the fraction is missing ‡.",
      "<b>From (3) and (1), keeping the minus sign:</b> \\[I_1=\\frac{8+3(-0.364)}{5}=1.38\\ \\mathrm A\\] \\[I_3=1.38-0.364=1.02\\ \\mathrm A\\] The slide writes \"using \\(I_2=0.364\\)\", but these answers need \\(-0.364\\) ‡.",
      "\\(I_2\\) is negative, so the real current in the 3.00 Ω flows <b>from c to f</b>.",
      "<b>(b) Loop bghab, clockwise</b> (any other loop with the capacitor also works): \\[-8.00+\\Delta V_{cap}-3.00=0\\] \\[\\Delta V_{cap}=11.0\\ \\mathrm V\\] \\[Q=C\\,\\Delta V_{cap}=(6.00)(11.0)=66.0\\,\\mu\\mathrm C\\]",
      "\\(\\Delta V_{cap}\\) is used without a sign convention, because the charge on the capacitor depends only on the <b>magnitude</b> of the potential difference."
     ],
     "fig": [
      "ph-steady-cap"
     ],
     "figAt": {
      "ph-steady-cap": 8
     },
     "figH": {
      "ph-steady-cap": "Example 5.5: currents first, then the capacitor"
     }
    },
    {
     "h": "RC circuit: charging a capacitor",
     "pts": [
      "<b>Circuit:</b> a battery \\(\\varepsilon\\), a capacitor C, a resistor R and a switch S, all in <b>series</b>. Closing S starts the charging. At every moment: \\[V_R=IR,\\qquad V_C=\\frac qC\\] \\[\\varepsilon=V_C+V_R\\]",
      "<b>At \\(t=0\\):</b> \\(q=0\\), \\(V_C=0\\), so all the emf is on the resistor: \\(V_R=\\varepsilon\\) and the current is at its <b>maximum</b>, \\(I=\\varepsilon/R\\).",
      "<b>As t increases:</b> q goes up, \\(V_C\\) goes up, \\(V_R\\) goes down (and I goes down with it).",
      "<b>At \\(t=\\infty\\):</b> the charge is maximum, \\(Q_{max}=C\\varepsilon\\), \\(V_{C\\,max}=\\varepsilon\\), \\(V_R=0\\), \\(I=0\\).",
      "<b>The equation:</b> put \\(I=dq/dt\\): \\[\\varepsilon=\\frac qC+R\\frac{dq}{dt}\\] \\[R\\frac{dq}{dt}+\\frac1Cq-\\varepsilon=0\\] Its solution is: \\[q(t)=C\\varepsilon\\left(1-e^{-t/RC}\\right)\\] \\[q(t)=Q_{max}\\left(1-e^{-t/RC}\\right)\\]",
      "<b>Voltages and current while charging:</b> \\[V_C=\\frac qC=\\varepsilon\\left(1-e^{-t/RC}\\right)\\] \\[V_R=\\varepsilon-V_C=\\varepsilon e^{-t/RC}\\] \\[I=\\frac{V_R}{R}=\\frac{\\varepsilon}{R}e^{-t/RC}\\]",
      "<b>Time constant:</b> \\(\\tau=RC\\). It is the time required for the charge to increase from zero to <b>63.2%</b> of its maximum: at \\(t=RC\\), \\(q=Q_{max}(1-e^{-1})=0.632\\,Q_{max}\\).",
      "<b>Unit of RC:</b> the <b>second</b>. \\[\\Omega\\cdot\\mathrm F=\\frac{\\mathrm V}{\\mathrm A}\\cdot\\frac{\\mathrm C}{\\mathrm V}=\\frac{\\mathrm C}{\\mathrm A}=\\mathrm s\\] The emf is <b>not</b> in \\(\\tau\\): changing the battery does not change the time constant. MΩ × µF gives seconds directly.",
      "<b>Graph:</b> q against t starts at zero, rises fast and then flattens toward the dashed line \\(C\\varepsilon\\), which it approaches as t approaches infinity. At \\(t=\\tau\\) it is at \\(0.632\\,C\\varepsilon\\)."
     ],
     "formula": [
      "Charging:",
      "q   = C E (1 - e^(-t/RC))",
      "V_C = E (1 - e^(-t/RC))",
      "V_R = E e^(-t/RC)",
      "I   = (E/R) e^(-t/RC)",
      "tau = RC   (seconds)"
     ],
     "fig": [
      "ph-rc-charge"
     ],
     "figAt": {
      "ph-rc-charge": 8
     },
     "figH": {
      "ph-rc-charge": "Charging: move the time, then double R or the battery"
     }
    },
    {
     "h": "RC circuit: discharging a capacitor",
     "pts": [
      "<b>Circuit:</b> a charged capacitor C (its + and − plates are marked), a resistor R and a switch S in series, with <b>no battery</b>. When a charged capacitor is placed in the circuit, it can be discharged. The charge <b>decreases exponentially</b>.",
      "<b>Charge and voltages:</b> \\[q(t)=C\\varepsilon\\,e^{-t/RC}=Q_{max}e^{-t/RC}\\] \\[V_C=\\frac qC=\\varepsilon e^{-t/RC}\\] \\[V_R=-V_C=-\\varepsilon e^{-t/RC}\\]",
      "<b>Current:</b> \\[I=\\frac{V_R}{R}=-\\frac{\\varepsilon}{R}e^{-t/RC}\\] The minus sign says that the current is <b>opposite</b> to the charging current. No battery, so \\(V_C+V_R=0\\).",
      "<b>At \\(t=\\tau=RC\\):</b> the charge decreases to \\(0.368\\,Q_{max}\\). In other words, in one time constant the capacitor <b>loses 63.2%</b> of its initial charge and 36.8% is left.",
      "<b>Graph of the current (size) against t:</b> it has its maximum \\(I_i=\\varepsilon/R\\) at \\(t=0\\) and decays to zero exponentially as t approaches infinity. After one time constant it is 36.8% of its initial value, \\(0.368\\,I_i\\).",
      "<b>Do not mix the two numbers.</b> After one τ: charging, the charge <b>is</b> 63.2% of the maximum; discharging, the charge <b>is</b> 36.8% and the <b>loss</b> is 63.2%.",
      "<b>To find a time or τ, use ln.</b> Charging to a fraction f: \\[t=-RC\\ln(1-f)\\] Discharging to a fraction f: \\[t=-RC\\ln f\\]"
     ],
     "table": [
      [
       "At",
       "Charging: q",
       "Charging: I",
       "Discharging: q"
      ],
      [
       "t = 0",
       "0",
       "\\(\\varepsilon/R\\)",
       "\\(Q_{max}\\)"
      ],
      [
       "t = RC",
       "\\(0.632\\,Q_{max}\\)",
       "\\(0.368\\,\\varepsilon/R\\)",
       "\\(0.368\\,Q_{max}\\)"
      ],
      [
       "t = 2RC",
       "\\(0.865\\,Q_{max}\\)",
       "\\(0.135\\,\\varepsilon/R\\)",
       "\\(0.135\\,Q_{max}\\)"
      ],
      [
       "t = ∞",
       "\\(Q_{max}=C\\varepsilon\\)",
       "0",
       "0"
      ]
     ],
     "fig": [
      "ph-rc-discharge"
     ],
     "figAt": {
      "ph-rc-discharge": 5
     },
     "figH": {
      "ph-rc-discharge": "Discharging: what is left and what is lost"
     }
    },
    {
     "h": "RC worked examples: Example 5.6 and the 1.00 MΩ circuit",
     "pts": [
      "<b>Example 5.6.</b> An uncharged capacitor and a resistor are connected in series to a source of emf \\(\\varepsilon=9\\ \\mathrm V\\), \\(C=20\\,\\mu\\mathrm F\\), \\(R=100\\,\\Omega\\). Find (a) the time constant, (b) the maximum charge, (c) the charge at a time equal to one time constant after the battery is connected.",
      "<b>(a)</b> \\[\\tau=RC=(100)(20\\times10^{-6})\\] \\[\\tau=2.00\\times10^{-3}\\ \\mathrm s=2.00\\ \\mathrm{ms}\\]",
      "<b>(b)</b> \\[Q_{max}=C\\varepsilon=(20\\times10^{-6})(9)\\] \\[Q_{max}=1.8\\times10^{-4}\\ \\mathrm C\\]",
      "<b>(c)</b> With \\(t=RC\\): \\[q=Q_{max}(1-e^{-1})\\] \\[q=(1.8\\times10^{-4})(0.632)=1.14\\times10^{-4}\\ \\mathrm C\\]",
      "<b>Last slide (also Sheet 5, Q6).</b> A series RC circuit with \\(R=1.00\\ \\mathrm{M}\\Omega\\), \\(C=5.00\\,\\mu\\mathrm F\\), \\(\\varepsilon=30.0\\ \\mathrm V\\). The figure shows one loop: R in the top wire, C on the left side, the battery and the switch S in the bottom wire. Find (a) the time constant, (b) the maximum charge after the switch is closed, (c) the current in the resistor 10.0 s after the switch is closed.",
      "<b>(a)</b> \\[RC=(1.00\\times10^6)(5.00\\times10^{-6})=5.00\\ \\mathrm s\\] <b>(b)</b> \\[Q=C\\varepsilon=(5.00\\times10^{-6})(30.0)=150\\,\\mu\\mathrm C\\] The slide writes the unit of \\(5.00\\times10^{-6}\\) in (b) as C; it is F ‡.",
      "<b>(c)</b> \\[I=\\frac{\\varepsilon}{R}e^{-t/RC}\\] \\[I=\\frac{30.0}{1.00\\times10^6}\\,e^{-10.0/5.00}\\] \\[I=(30.0\\,\\mu\\mathrm A)(0.1353)=4.06\\,\\mu\\mathrm A\\] On the calculator the exponent is \\(-2\\), without a unit."
     ]
    },
    {
     "h": "Example 5.7: capacitor in a bridge",
     "pts": [
      "<b>Circuit:</b> a 10.0 V battery (positive plate up) feeds a diamond of four resistors. From the top corner: 1.00 Ω goes down to the <b>left</b> corner a, and 8.00 Ω goes down to the <b>right</b> corner b. From a, 4.00 Ω goes to the bottom corner; from b, 2.00 Ω goes to the bottom corner. A 1.00 µF capacitor joins a and b.",
      "The circuit has been connected for a <b>long time</b>. (a) What is the voltage across the capacitor? (b) If the battery is disconnected, how long does it take the capacitor to discharge to <b>one tenth</b> of its initial voltage?",
      "<b>(a) The capacitor is full, so no current flows in it.</b> Then 1 Ω and 4 Ω are in series (5 Ω), 8 Ω and 2 Ω are in series (10 Ω), and the two arms are in parallel across 10 V: \\[R_{eq}=\\frac{10\\times5}{10+5}=3.33\\,\\Omega\\] \\[I=\\frac{10}{3.33}=3\\ \\mathrm A\\]",
      "<b>Current in each arm:</b> \\[I_{left}=\\frac{10}{5}=2\\ \\mathrm A\\] \\[I_{right}=\\frac{10}{10}=1\\ \\mathrm A\\] <b>Voltages:</b> 1 Ω: 2 V; 4 Ω: 8 V; 8 Ω: 8 V; 2 Ω: 2 V.",
      "<b>From a up to the top, then down to b:</b> \\[V_a+2-8-V_b=0\\] \\[V_a-V_b=6\\ \\mathrm V\\] The voltage across the capacitor is <b>6 V</b>, with a at the higher potential.",
      "<b>(b) R for the discharge.</b> The book uses it without showing it ‡. With the battery gone, the capacitor sees two paths from a to b: over the top \\(1+8=9\\,\\Omega\\) and through the bottom \\(4+2=6\\,\\Omega\\), in parallel: \\[R=\\frac{9\\times6}{9+6}=3.6\\,\\Omega\\] \\[RC=3.6\\times1.00\\times10^{-6}=3.6\\,\\mu\\mathrm s\\]",
      "<b>Time:</b> \\[\\frac1{10}=e^{-t/RC}\\;\\Rightarrow\\;t=RC\\ln10\\] \\[t=3.6\\times2.303=8.29\\,\\mu\\mathrm s\\] \\[t=8.29\\times10^{-6}\\ \\mathrm s\\]",
      "<b>Trap:</b> the 3.33 Ω of part (a) is what the <b>battery</b> sees. The discharge needs what the <b>capacitor</b> sees, 3.6 Ω."
     ],
     "fig": [
      "ph-bridge"
     ],
     "figAt": {
      "ph-bridge": 7
     },
     "figH": {
      "ph-bridge": "Example 5.7: what the battery sees, what the capacitor sees"
     }
    },
    {
     "h": "Sheet 5 solved: questions 1 to 3",
     "pts": [
      "<b>Q1, circuit</b> (January 2025/26; with new numbers in August 2022/23): three horizontal branches between a left node and a right node. Top: 7.00 Ω, then 15.0 V. Middle: 5.00 Ω, then the ammeter A. Bottom: 2.00 Ω, then \\(\\varepsilon\\). Both batteries have the positive plate on the <b>left</b>. On the left side \\(I_1\\) comes down and \\(I_2\\) goes up, both into the left node. The ammeter reads 2.00 A. Find \\(I_1,I_2,\\varepsilon\\).",
      "<b>Q1, solution.</b> The ammeter gives the middle current, 2.00 A. Upper loop: \\[15.0-7.00I_1-5.00(2.00)=0\\] \\[I_1=\\frac{5.00}{7.00}=0.714\\ \\mathrm A\\] Junction: \\[I_2=2.00-0.714=1.29\\ \\mathrm A\\] Lower loop: \\[\\varepsilon-2.00(1.29)-5.00(2.00)=0\\] \\[\\varepsilon=12.6\\ \\mathrm V\\]",
      "<b>Q2, circuit:</b> three vertical branches between a top wire and a bottom wire. Left: 8.00 Ω. Middle: 5.00 Ω, 1.00 Ω and a 4.00 V battery, positive plate up. Right: 1.00 Ω and a 12.0 V battery, positive plate up, joined to the top of the middle branch through 3.00 Ω in the top wire. Take \\(I_1\\) down in the left branch, \\(I_2\\) down in the middle, \\(I_3\\) up in the right.",
      "<b>Q2, solution.</b> Junction: \\(I_3=I_1+I_2\\). Right loop (I₂ and I₃): \\[12.0-4.00I_3-6.00I_2-4.00=0\\] Left loop (I₁ and I₂): \\[-6.00I_2-4.00+8.00I_1=0\\]",
      "Put \\(I_3=I_1+I_2\\) in the first: \\(8=4I_1+10I_2\\). The second gives \\(I_2=1.33I_1-0.667\\). So: \\[8=4I_1+13.3I_1-6.67\\] \\[I_1=\\frac{14.7}{17.3}=0.846\\ \\mathrm A\\] \\[I_2=0.462\\ \\mathrm A,\\quad I_3=1.31\\ \\mathrm A\\] All are positive: \\(I_1\\) and \\(I_2\\) really go down, \\(I_3\\) goes up.",
      "<b>Q3, circuit:</b> top points b, c, d; bottom points a, f, e. b to a: 70.0 V. c to f: 60.0 V, then \\(R_2=3.00\\ \\mathrm k\\Omega\\). d to e: 80.0 V. All positive plates are up. Top wire: b to c is a wire, c to d has \\(R_3=4.00\\ \\mathrm k\\Omega\\). Bottom wire: a to f has \\(R_1=2.00\\ \\mathrm k\\Omega\\), f to e is a wire. (In the sheet's <b>solution</b> figure the letters e and f are exchanged; follow the question's figure ‡.)",
      "<b>Q3 (a).</b> \\(I_1\\) up in the 70 V branch, \\(I_3\\) up in the 80 V branch, \\(I_2\\) down in the middle; volts, kΩ and mA together: \\[I_2=I_1+I_3\\] \\[70-60-3I_2-2I_1=0\\] \\[80-4I_3-60-3I_2=0\\] From the loops \\(I_1=5-1.5I_2\\) and \\(I_3=5-0.75I_2\\), so: \\[I_2=10-2.25I_2\\] \\[I_2=\\frac{10}{3.25}=3.08\\ \\mathrm{mA}\\] \\[I_1=0.385\\ \\mathrm{mA},\\quad I_3=2.69\\ \\mathrm{mA}\\]",
      "<b>Q3 (b).</b> Go down from c to f: + to − in the 60 V battery, then with the current in \\(R_2\\): \\[\\Delta V_{cf}=-60.0-(3.08)(3.00)\\] \\[\\Delta V_{cf}=-69.2\\ \\mathrm V\\] The potential difference is 69.2 V and <b>point c is at the higher potential</b>."
     ]
    },
    {
     "h": "Sheet 5 solved: questions 4 to 7, and the question bank",
     "pts": [
      "<b>Q4, circuit:</b> three branches between a (left) and b (right). Top: 12.0 V (positive plate toward a), then 4.00 Ω. Middle: 2.00 Ω. Bottom: 8.00 V (negative plate toward a), then 6.00 Ω. Find (a) the current in the 2.00 Ω and (b) the potential difference between a and b.",
      "<b>Q4 (a).</b> \\(I_1\\) flows left in the top branch into a; \\(I_2\\) leaves a through the bottom branch; \\(I_3\\) leaves a through the 2.00 Ω: \\[I_1=I_2+I_3\\] \\[12.0-2.00I_3-4.00I_1=0\\] \\[8.00-6.00I_2+2.00I_3=0\\] So \\(I_1=3.00-\\frac12I_3\\) and \\(I_2=\\frac43+\\frac13I_3\\). Then: \\[3-\\tfrac12I_3=\\tfrac43+\\tfrac43I_3\\] \\[I_3=\\frac{10}{11}=0.909\\ \\mathrm A\\]",
      "<b>Q4 (b).</b> From a to b through the 2.00 Ω, with the current: \\[V_a-(0.909)(2.00)=V_b\\] \\[V_b-V_a=-1.82\\ \\mathrm V\\] So a is higher than b by 1.82 V.",
      "<b>Q5, circuit:</b> 50 V on the left, positive plate up; 2.0 Ω in the top wire; then two 4.0 Ω resistors side by side between the top and bottom wires; on the right a 20 V battery with its <b>negative plate up</b>; 2.0 Ω in the bottom wire under it. Power delivered to each resistor? (January 2023/24 uses one 2 Ω in the middle.)",
      "<b>Q5, solution.</b> The two 4.0 Ω in parallel make 2.0 Ω. \\(I_1\\) up on the left, \\(I_2\\) down in the middle, \\(I_3\\) down on the right: \\[50-2I_1-2I_2=0\\] \\[20-2I_3+2I_2=0\\] \\[I_1=I_2+I_3\\] \\[I_1=20\\ \\mathrm A,\\ I_2=5\\ \\mathrm A,\\ I_3=15\\ \\mathrm A\\]",
      "<b>Q5, powers</b> with \\(P=I^2R\\): \\[P_{top}=20^2(2.0)=800\\ \\mathrm W\\] \\[P_{each\\ 4\\,\\Omega}=(2.5)^2(4.0)=25\\ \\mathrm W\\] \\[P_{bottom}=15^2(2.0)=450\\ \\mathrm W\\] Half of \\(I_2\\) goes through each 4.0 Ω. Check ‡: the batteries give \\(50(20)+20(15)=1300\\ \\mathrm W=800+25+25+450\\).",
      "<b>Q6</b> is the 1.00 MΩ, 5.00 µF, 30.0 V circuit solved above: 5.00 s, 150 µC, 4.06 µA.",
      "<b>Q7.</b> A capacitor in an RC circuit is charged to 60.0% of its maximum value in 0.9 s. Time constant? \\[0.600=1-e^{-0.900/RC}\\] \\[e^{-0.900/RC}=0.400\\] \\[RC=\\frac{-0.900}{\\ln0.400}=0.982\\ \\mathrm s\\] The book's sheet has 50.0% in 0.800 s instead: \\(RC=0.800/\\ln2=1.15\\ \\mathrm s\\).",
      "<b>Bank Q75, the key is wrong.</b> The figure has five resistors R in <b>series</b> (5R) and five capacitors C in <b>parallel</b> (5C), so \\(\\tau=5R\\times5C=25RC\\). The bank's key says A (RC); with its choices the right one is D, none of these. The book's version has the choice 25RC ‡.",
      "<b>Bank Q79 and Q80, circuit:</b> three branches between b (left) and a (right). Top: 8.0 V, positive plate to the right, then \\(R_1\\). Middle: 9.0 V, positive plate also to the right, then \\(R_2\\). Bottom: \\(R_3\\). All three currents go to the <b>right</b>, so at b all three leave: \\(I_1+I_2+I_3=0\\). Clockwise around the outside: \\(+8.0-I_1R_1\\) along the top, then \\(R_3\\) is crossed from right to left, against \\(I_3\\), so \\(+I_3R_3\\)."
     ],
     "table": [
      [
       "Bank Q",
       "Asked",
       "Answer"
      ],
      [
       "74",
       "Units of RC",
       "second, so none of these"
      ],
      [
       "75",
       "Five R in series, five C in parallel",
       "\\(25RC\\), none of these (the key's RC is wrong ‡)"
      ],
      [
       "76",
       "4.00 MΩ, 3.00 µF, 12.0 V: τ",
       "12.0 s"
      ],
      [
       "77",
       "60% of the maximum in 0.9 s: τ",
       "0.982 s"
      ],
      [
       "78",
       "All three arrows leave the junction",
       "\\(I_1+I_2+I_3=0\\)"
      ],
      [
       "79",
       "Junction rule at b",
       "\\(I_1+I_2+I_3=0\\)"
      ],
      [
       "80",
       "Clockwise loop around the perimeter",
       "\\(8.0-I_1R_1+I_3R_3=0\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Node",
     "A point of connection between two or more circuit elements (a junction point). Nodes with no element between them count as one node."
    ],
    [
     "Branch",
     "A circuit element such as a voltage or current source, a resistor, a capacitor or an inductor. A short circuit between two nodes is not a branch."
    ],
    [
     "Loop and independent loop",
     "Loop: a closed path inside an electric circuit. Independent loop: it contains a branch that is not in any other loop."
    ],
    [
     "When do we need Kirchhoff's rules?",
     "When the circuit cannot be reduced to a single equivalent resistor."
    ],
    [
     "Kirchhoff's junction rule",
     "The sum of the currents entering any junction equals the sum of the currents leaving it: \\(\\sum I_{in}=\\sum I_{out}\\)."
    ],
    [
     "Kirchhoff's loop rule",
     "The sum of the potential differences across all elements around any closed circuit loop must be zero: \\(\\sum\\Delta V=0\\)."
    ],
    [
     "Which conservation law is behind each Kirchhoff rule?",
     "Junction rule: conservation of electric charge. Loop rule: conservation of energy."
    ],
    [
     "Sign of ΔV across a resistor",
     "Crossed in the direction of the current: \\(-IR\\). Crossed opposite the current: \\(+IR\\)."
    ],
    [
     "Sign of ΔV across a source of emf",
     "Crossed from − to +: \\(+\\varepsilon\\). Crossed from + to −: \\(-\\varepsilon\\)."
    ],
    [
     "A current comes out negative. What does it mean?",
     "Only that the real current is opposite to the direction chosen. The size is right."
    ],
    [
     "Capacitor branch in the steady state",
     "The capacitor is full, so the current in that branch is zero. Find \\(\\Delta V_{cap}\\) from a loop, then \\(Q=C\\Delta V_{cap}\\)."
    ],
    [
     "RC charging: charge",
     "\\(q(t)=C\\varepsilon(1-e^{-t/RC})=Q_{max}(1-e^{-t/RC})\\), with \\(Q_{max}=C\\varepsilon\\)."
    ],
    [
     "RC charging: V_C, V_R, I",
     "\\(V_C=\\varepsilon(1-e^{-t/RC})\\), \\(V_R=\\varepsilon e^{-t/RC}\\), \\(I=\\dfrac{\\varepsilon}{R}e^{-t/RC}\\)."
    ],
    [
     "RC charging: values at t = 0 and t = ∞",
     "t = 0: q = 0, V_C = 0, V_R = ε, I = ε/R (maximum). t = ∞: q = Cε, V_C = ε, V_R = 0, I = 0."
    ],
    [
     "Time constant τ",
     "\\(\\tau=RC\\), in seconds. Charging: the time to reach 63.2% of the maximum charge."
    ],
    [
     "RC discharging: charge and current",
     "\\(q(t)=Q_{max}e^{-t/RC}\\), \\(I=-\\dfrac{\\varepsilon}{R}e^{-t/RC}\\) (opposite to the charging current)."
    ],
    [
     "After one τ of discharging",
     "36.8% of the charge is left; 63.2% has been lost."
    ],
    [
     "Find τ from \"charged to 60% in 0.9 s\"",
     "\\(0.6=1-e^{-t/RC}\\), so \\(e^{-t/RC}=0.4\\) and \\(RC=-0.9/\\ln 0.4=0.982\\ \\mathrm s\\)."
    ]
   ],
   "qa": [
    [
     "Determine the current in each branch of the circuit: left branch 8.00 Ω; middle branch 5.00 Ω, 1.00 Ω and 4.00 V (positive plate up); right branch 1.00 Ω and 12.0 V (positive plate up), joined at the top through 3.00 Ω.",
     "Take \\(I_1\\) down on the left, \\(I_2\\) down in the middle, \\(I_3\\) up on the right. Junction: \\(I_3=I_1+I_2\\). Right loop: \\(12.0-4.00I_3-6.00I_2-4.00=0\\). Left loop: \\(-6.00I_2-4.00+8.00I_1=0\\). Substitute \\(I_3\\): \\(8=4I_1+10I_2\\) and \\(I_2=1.33I_1-0.667\\), so \\(I_1=14.7/17.3=0.846\\ \\mathrm A\\), \\(I_2=0.462\\ \\mathrm A\\), \\(I_3=1.31\\ \\mathrm A\\). All positive, so the chosen directions are right.",
     "Sheet 5"
    ],
    [
     "Using Kirchhoff's rules, (a) find the current in each resistor and (b) the potential difference between c and f. Which point is at the higher potential? (Left branch b to a: 70.0 V; middle branch c to f: 60.0 V and R₂ = 3.00 kΩ; right branch d to e: 80.0 V; all positive plates up. R₃ = 4.00 kΩ is between c and d, R₁ = 2.00 kΩ between a and f.)",
     "(a) \\(I_1\\) up on the left, \\(I_3\\) up on the right, \\(I_2=I_1+I_3\\) down in the middle. In V, kΩ, mA: \\(70-60-3I_2-2I_1=0\\) and \\(80-4I_3-60-3I_2=0\\). Then \\(I_2=(5-1.5I_2)+(5-0.75I_2)\\), so \\(I_2=10/3.25=3.08\\ \\mathrm{mA}\\), \\(I_1=0.385\\ \\mathrm{mA}\\), \\(I_3=2.69\\ \\mathrm{mA}\\). (b) \\(\\Delta V_{cf}=-60.0-(3.08)(3.00)=-69.2\\ \\mathrm V\\). The potential drops from c to f, so c is at the higher potential.",
     "Sheet 5"
    ],
    [
     "Calculate (a) the current in the 2.00 Ω resistor and (b) the potential difference between a and b. (Three branches between a and b. Top: 12.0 V with its positive plate toward a, and 4.00 Ω. Middle: 2.00 Ω. Bottom: 8.00 V with its negative plate toward a, and 6.00 Ω.)",
     "(a) \\(I_1\\) enters a from the top branch; \\(I_2\\) (bottom) and \\(I_3\\) (middle) leave a: \\(I_1=I_2+I_3\\). Loops: \\(12.0-2I_3-4I_1=0\\) and \\(8.00-6I_2+2I_3=0\\). So \\(3-\\frac12I_3=\\frac43+\\frac43I_3\\) and \\(I_3=10/11=0.909\\ \\mathrm A\\). (b) \\(V_b-V_a=-(0.909)(2.00)=-1.82\\ \\mathrm V\\); a is the higher point.",
     "Sheet 5"
    ],
    [
     "Calculate the power delivered to each resistor. (50 V on the left, positive plate up; 2.0 Ω in the top wire; two 4.0 Ω resistors in parallel in the middle; on the right 20 V with its negative plate up; 2.0 Ω in the bottom wire.)",
     "The two 4.0 Ω make 2.0 Ω. \\(50-2I_1-2I_2=0\\), \\(20-2I_3+2I_2=0\\), \\(I_1=I_2+I_3\\). So \\(I_1=20\\ \\mathrm A\\), \\(I_2=5\\ \\mathrm A\\), \\(I_3=15\\ \\mathrm A\\). Powers: top \\(20^2(2)=800\\ \\mathrm W\\); each 4.0 Ω carries 2.5 A: \\(2.5^2(4)=25\\ \\mathrm W\\); bottom \\(15^2(2)=450\\ \\mathrm W\\). Total 1300 W, equal to \\(50(20)+20(15)\\) from the batteries.",
     "Sheet 5"
    ],
    [
     "A capacitor in an RC circuit is charged to 60.0% of its maximum value in 0.9 s. What is the time constant of the circuit?",
     "\\(q/Q_{max}=1-e^{-t/RC}\\), so \\(0.600=1-e^{-0.900/RC}\\) and \\(e^{-0.900/RC}=0.400\\). Take ln: \\(-0.900/RC=\\ln0.400=-0.916\\). So \\(RC=0.982\\ \\mathrm s\\).",
     "Sheet 5"
    ],
    [
     "A 10.0 V battery feeds a bridge: left arm 1.00 Ω (top) and 4.00 Ω (bottom), right arm 8.00 Ω (top) and 2.00 Ω (bottom). A 1.00 µF capacitor joins the middles of the arms. After a long time, (a) what is the voltage across the capacitor? (b) If the battery is disconnected, how long does the capacitor take to discharge to one tenth of its initial voltage?",
     "(a) No current in the capacitor. Left arm: \\(10/5=2\\ \\mathrm A\\), so the 1 Ω drops 2 V and \\(V_a=8\\ \\mathrm V\\). Right arm: \\(10/10=1\\ \\mathrm A\\), so the 8 Ω drops 8 V and \\(V_b=2\\ \\mathrm V\\). \\(V_a-V_b=6\\ \\mathrm V\\). (b) The capacitor discharges through \\(1+8=9\\,\\Omega\\) in parallel with \\(4+2=6\\,\\Omega\\): \\(R=3.6\\,\\Omega\\), \\(RC=3.6\\,\\mu\\mathrm s\\). \\(t=RC\\ln10=8.29\\,\\mu\\mathrm s\\).",
     "Book example 5.7"
    ],
    [
     "State Kirchhoff's two rules and say which conservation law each one expresses.",
     "Junction rule: the sum of the currents entering any junction in a circuit equals the sum of the currents leaving it, \\(\\sum I_{in}=\\sum I_{out}\\). It expresses conservation of electric charge: charge cannot build up at a point. Loop rule: the sum of the potential differences across all elements around any closed circuit loop is zero, \\(\\sum\\Delta V=0\\). It expresses conservation of energy."
    ],
    [
     "Describe what happens to q, V_C, V_R and I while a capacitor charges through a resistor, from t = 0 to a very long time.",
     "At t = 0: q = 0, V_C = 0, V_R = ε and I = ε/R, the maximum. As t increases, q and V_C rise and V_R and I fall, all exponentially, with \\(V_C+V_R=\\varepsilon\\) at every moment. After one time constant RC the charge is 63.2% of its maximum and the current is 36.8% of its first value. After a very long time q = Cε, V_C = ε, V_R = 0 and I = 0."
    ]
   ],
   "quiz": [
    {
     "q": "What is the time constant of the circuit shown in Figure below? Each of the five resistors has resistance R, and each of the five capacitors has capacitance C. The internal resistance of the battery is negligible. (Figure: the five resistors are in one line, in series; the five capacitors stand side by side between two wires, in parallel.)",
     "o": [
      [
       "RC",
       "The printed key marks this one, but it is the time constant of one resistor with one capacitor. The key is wrong ‡."
      ],
      [
       "5RC",
       "This counts the five series resistors (5R) but forgets that five parallel capacitors make 5C."
      ],
      [
       "10RC",
       "This adds 5 and 5. The time constant is a product, \\(R_{eq}C_{eq}\\), so the fives multiply."
      ],
      [
       "None of these",
       "Correct. Series resistors: 5R. Parallel capacitors: 5C. \\(\\tau=5R\\cdot5C=25RC\\), which is not among the choices."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q75)"
    },
    {
     "q": "A capacitor in an RC circuit is charged to 60 % of its maximum value in 0.9 s. The time constant of the circuit is",
     "o": [
      [
       "0.782 s",
       "No step of the method gives this. Check it: \\(1-e^{-0.9/0.782}=0.68\\), so the charge would be 68%, not 60%."
      ],
      [
       "0.982 s",
       "Correct. \\(e^{-0.9/RC}=1-0.6=0.4\\), so \\(RC=-0.9/\\ln0.4=0.982\\ \\mathrm s\\). The 60% is subtracted from 1 first, because the capacitor is charging."
      ],
      [
       "0.298 s",
       "The digits of 0.982 in another order. With it the charge would be \\(1-e^{-3.02}=95\\%\\) at 0.9 s."
      ],
      [
       "0.589 s",
       "With this time constant the capacitor would reach \\(1-e^{-1.53}=78\\%\\) in 0.9 s, more than the 60% given."
      ]
     ],
     "a": 1,
     "src": "Sheet (question bank Q77)"
    },
    {
     "q": "If I₁ goes to the right through R₁, I₂ goes to the right through R₂, and I₃ goes to the right through R₃, what is the resulting equation from applying Kirchhoff's junction rule at point b? (Figure: three horizontal branches join b on the left to a on the right: 8.0 V with R₁, 9.0 V with R₂, and R₃ alone.)",
     "o": [
      [
       "\\(I_1+I_2+I_3=0\\)",
       "Correct. b is at the left end, so three currents going right all leave b and nothing enters."
      ],
      [
       "\\(I_1+I_2-I_3=0\\)",
       "This needs \\(I_3\\) to flow opposite to the other two at b, but all three go to the right."
      ],
      [
       "\\(I_1-I_2+I_3=0\\)",
       "This makes \\(I_2\\) enter b while the others leave. The 9.0 V battery does not change the arrow that was given."
      ],
      [
       "\\(I_1-I_2-I_3=0\\)",
       "This is \\(I_1=I_2+I_3\\), the case where \\(I_1\\) enters and splits into the other two. Here \\(I_1\\) leaves too."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q79)"
    },
    {
     "q": "In the same circuit (top branch 8.0 V, positive plate to the right, with R₁; middle branch 9.0 V with R₂; bottom branch R₃; all currents to the right), what equation results from applying Kirchhoff's loop rule for a clockwise loop around the perimeter of the circuit?",
     "o": [
      [
       "\\(8.0+I_1R_1+I_3R_3=0\\)",
       "The top resistor is crossed in the direction of \\(I_1\\), so its term must be \\(-I_1R_1\\)."
      ],
      [
       "\\(8.0+I_1R_1-I_3R_3=0\\)",
       "Both resistor signs are reversed: clockwise goes with \\(I_1\\) on top and against \\(I_3\\) at the bottom."
      ],
      [
       "\\(8.0-I_1R_1+I_3R_3=0\\)",
       "Correct. Top: − to + gives \\(+8.0\\), with \\(I_1\\) gives \\(-I_1R_1\\). Bottom, right to left, against \\(I_3\\): \\(+I_3R_3\\)."
      ],
      [
       "\\(-8.0+I_1R_1+I_3R_3=0\\)",
       "Going clockwise the 8.0 V battery is crossed from − to +, a rise, so it cannot be negative while \\(I_3R_3\\) is positive."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q80)"
    },
    {
     "q": "Determine the current in the 8.00 Ω branch. (Left branch 8.00 Ω; middle branch 6.00 Ω in total and 4.00 V, positive up; right branch 4.00 Ω in total and 12.0 V, positive up; all between the same top and bottom wires.)",
     "o": [
      [
       "0.846 A",
       "Correct. \\(8I_1=4+6I_2\\) and \\(8=4I_1+10I_2\\) give \\(I_1=0.846\\ \\mathrm A\\), flowing down. The first is the left loop, the second the right loop."
      ],
      [
       "0.462 A",
       "This is \\(I_2\\), the current that flows down through the middle branch into the 4.00 V battery."
      ],
      [
       "1.31 A",
       "This is \\(I_3\\), the current of the 12.0 V branch. It splits at the top node between the other two."
      ],
      [
       "1.00 A",
       "This is \\(12/(8+4)\\), which ignores the middle branch. That branch also takes current from the 12.0 V battery."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "In the 70.0 V, 60.0 V, 80.0 V circuit (all positive plates up), 3.08 mA flows down from c to f through the 60.0 V battery, from + to −, and then through R₂ = 3.00 kΩ. The potential difference between c and f and the higher point are:",
     "o": [
      [
       "50.8 V, c is higher",
       "This is \\(60.0-9.23\\). Going down, both elements lower the potential, so their voltages add."
      ],
      [
       "69.2 V, f is higher",
       "The size is right, but the potential falls on the way from c to f, so f is the lower point."
      ],
      [
       "60.0 V, c is higher",
       "This is the battery alone. The 3.00 kΩ resistor in the same branch adds another 9.23 V."
      ],
      [
       "69.2 V, c is higher",
       "Correct. \\(\\Delta V_{cf}=-60.0-(3.08)(3.00)=-69.2\\ \\mathrm V\\), a drop from c to f, so c is the higher point."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "Calculate the current in the 2.0 Ω resistor. (Between a and b: top 12.0 V, positive toward a, with 4.00 Ω; middle 2.00 Ω; bottom 8.00 V, negative toward a, with 6.00 Ω.)",
     "o": [
      [
       "2.00 A",
       "This is \\(12.0/(4+2)\\), the top loop with the bottom branch left out. The 8.00 V branch takes part of the current."
      ],
      [
       "0.909 A",
       "Correct. \\(I_1=3-\\frac12I_3\\), \\(I_2=\\frac43+\\frac13I_3\\) and \\(I_1=I_2+I_3\\) give \\(I_3=10/11\\ \\mathrm A\\). The first two come from the top and bottom loops."
      ],
      [
       "1.64 A",
       "This is \\(I_2\\), the current in the bottom branch through the 8.00 V battery and the 6.00 Ω resistor."
      ],
      [
       "2.55 A",
       "This is \\(I_1\\), the current in the top branch, before it divides at a between the other two branches."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "Calculate the power delivered to each of the two 4.0 Ω resistors. (They are in parallel, and together they carry 5.0 A.)",
     "o": [
      [
       "100 W",
       "This is \\(5^2\\times4\\). It gives the whole 5.0 A to one resistor, but the current divides equally between the two."
      ],
      [
       "50 W",
       "This is the power of the two resistors together, \\(5^2\\times2.0\\). Each one takes half of it."
      ],
      [
       "25 W",
       "Correct. Each resistor carries half the current, 2.5 A, so \\(P=2.5^2\\times4.0=25\\ \\mathrm W\\)."
      ],
      [
       "10 W",
       "This is \\(2.5\\times4.0\\), the voltage across the resistor in volts. The current must be squared in \\(I^2R\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "A series RC circuit has R = 1.00 MΩ, C = 5.00 µF and ε = 30.0 V. Find the current in the resistor 10.0 s after the switch is closed.",
     "o": [
      [
       "30.0 µA",
       "This is \\(\\varepsilon/R\\), the current at the moment the switch is closed. After 10.0 s it has decayed."
      ],
      [
       "4.06 µA",
       "Correct. \\(I=\\dfrac{\\varepsilon}{R}e^{-t/RC}=30.0\\,e^{-2}=4.06\\,\\mu\\mathrm A\\), because 10.0 s is two time constants of 5.00 s."
      ],
      [
       "25.9 µA",
       "This is \\(30.0(1-e^{-2})\\). That form belongs to the charge, which grows; the current decays."
      ],
      [
       "11.0 µA",
       "This is \\(30.0\\,e^{-1}\\), the current after one time constant (5.00 s). At 10.0 s two have passed."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "Count the branches and nodes: a 10 V source, a 5 Ω resistor in the top wire, then a 6 Ω resistor and a 2 A current source, both between the top wire and the bottom wire.",
     "o": [
      [
       "4 branches and 6 nodes",
       "The branches are right, but corners of plain wire were counted as nodes. Points with no element between them are one node."
      ],
      [
       "3 branches and 3 nodes",
       "An element was missed. The 2 A current source is a branch, exactly like the voltage source and the resistors."
      ],
      [
       "3 branches and 4 nodes",
       "The two numbers are exchanged: there are four elements, and only three separate connection points."
      ],
      [
       "4 branches and 3 nodes",
       "Correct. Four elements, and three nodes: between the source and the 5 Ω, the top wire after it, and the bottom wire."
      ]
     ],
     "a": 3,
     "src": "Book example 5.1"
    },
    {
     "q": "Two batteries in one loop, 6.0 V (R₁ = 8.0 Ω) and 12 V (R₂ = 10 Ω), push the current in opposite directions. Assuming the current flows the way the 6.0 V battery pushes, the loop rule gives:",
     "o": [
      [
       "+0.33 A",
       "The size is right but the sign is lost: \\(6-12\\) is negative, because the 12 V battery wins against the assumed direction."
      ],
      [
       "+1.0 A",
       "This is \\((6+12)/18\\), true only if both batteries pushed the same way round the loop."
      ],
      [
       "−0.33 A",
       "Correct. \\(I=(6.0-12)/(8.0+10)=-0.33\\ \\mathrm A\\): the real current is opposite to the assumed direction."
      ],
      [
       "−3.0 A",
       "This is the fraction upside down, \\(18/(-6)\\). Current is net emf over total resistance."
      ]
     ],
     "a": 2,
     "src": "Book example 5.2"
    },
    {
     "q": "Kirchhoff's junction rule is a statement of the conservation of:",
     "o": [
      [
       "electric charge",
       "Correct. All charge that enters a point must leave it, because charge cannot build up at a point."
      ],
      [
       "energy in the circuit",
       "Conservation of energy is behind the other rule, the loop rule, where the potential changes add to zero."
      ],
      [
       "electric potential",
       "Potential is not conserved: it rises in a battery and falls in a resistor. Only its total change round a loop is zero."
      ],
      [
       "electric power",
       "Power is a rate of using energy and is not what is counted at a junction. The rule counts currents, that is charge per second."
      ]
     ],
     "a": 0
    },
    {
     "q": "An independent loop contains a branch that is not in any other loop.",
     "o": [
      [
       "True",
       "Correct. This is the slide's definition of an independent loop; an ordinary loop is any closed path."
      ],
      [
       "False",
       "The sentence is the slide's own definition. Do not be misled by the book's garbled sentence that says \"doesn't contain\"."
      ]
     ],
     "a": 0
    },
    {
     "q": "You cross a resistor R in the direction opposite the current I. The potential difference to write is:",
     "o": [
      [
       "\\(-IR\\)",
       "This is for crossing in the direction of the current, from the high-potential end to the low-potential end."
      ],
      [
       "zero",
       "Zero needs \\(I=0\\) or a plain wire. A resistor that carries a current always has a voltage across it."
      ],
      [
       "\\(-\\varepsilon\\)",
       "This belongs to a source of emf crossed from + to −, not to a resistor."
      ],
      [
       "\\(+IR\\)",
       "Correct. Against the current you move from the low-potential end to the high-potential end, so it is a rise."
      ]
     ],
     "a": 3
    },
    {
     "q": "A single loop has an 18 V battery and a 6.0 V battery, both pushing the current clockwise, with resistors 5.0 Ω and 3.0 Ω. The current is:",
     "o": [
      [
       "1.5 A",
       "This is \\((18-6)/8\\), right only if the batteries opposed each other. Here both push clockwise."
      ],
      [
       "2.3 A",
       "This is \\(18/8\\): the 6.0 V battery was left out of the loop equation."
      ],
      [
       "3.0 A",
       "Correct. \\(18-5I+6-3I=0\\), so \\(I=24/8=3.0\\ \\mathrm A\\). Both batteries are crossed from − to +."
      ],
      [
       "13 A",
       "This uses the parallel formula, \\(5\\times3/8=1.9\\,\\Omega\\). In one loop the resistors are in series."
      ]
     ],
     "a": 2
    },
    {
     "q": "An uncharged 40 µF capacitor is connected through 50 kΩ to a 20 V battery. The voltage across the capacitor 3.0 s later is:",
     "o": [
      [
       "4.5 V",
       "This is \\(20e^{-1.5}\\), the voltage across the resistor at that moment. The two add up to 20 V."
      ],
      [
       "15.5 V",
       "Correct. \\(\\tau=RC=2.0\\ \\mathrm s\\), and \\(V_C=20(1-e^{-3/2})=15.5\\ \\mathrm V\\). The capacitor's voltage grows like its charge."
      ],
      [
       "12.6 V",
       "This is 63.2% of 20 V, the value after exactly one time constant, 2.0 s, not 3.0 s."
      ],
      [
       "20 V",
       "The capacitor reaches the full emf only after a very long time. At 1.5 time constants it is still charging."
      ]
     ],
     "a": 1
    },
    {
     "q": "A capacitor with 80 µC discharges through a resistor. The charge left after a time equal to 2RC is:",
     "o": [
      [
       "10.8 µC",
       "Correct. \\(q=Q_{max}e^{-2}=80\\times0.135=10.8\\,\\mu\\mathrm C\\). Two time constants make the exponent −2."
      ],
      [
       "29.4 µC",
       "This is \\(80e^{-1}\\), the charge left after one time constant only."
      ],
      [
       "69.2 µC",
       "This is \\(80(1-e^{-2})\\), the charge that has been lost, not what is left."
      ],
      [
       "20.0 µC",
       "This halves the charge twice. After each RC the charge falls to 36.8%, not to 50%."
      ]
     ],
     "a": 0
    },
    {
     "q": "At the moment the switch is closed on an uncharged capacitor in a series RC circuit, all of the emf appears across the resistor.",
     "o": [
      [
       "True",
       "Correct. At \\(t=0\\), \\(q=0\\) so \\(V_C=0\\) and \\(V_R=\\varepsilon\\). The current is then \\(\\varepsilon/R\\), its maximum."
      ],
      [
       "False",
       "The emf is all on the capacitor at the end, not at the start. At \\(t=0\\) the capacitor has no charge, so no voltage."
      ]
     ],
     "a": 0
    },
    {
     "q": "A 6.00 MΩ resistor and a 4.00-µF capacitor are connected in series with a 12.0-V power supply. What is the time constant for the circuit?",
     "o": [
      [
       "12.0 s",
       "12 is the voltage of the supply. The time constant depends on R and C only."
      ],
      [
       "24.0 s",
       "Correct. \\(\\tau=RC=6.00\\times10^6\\times4.00\\times10^{-6}=24.0\\ \\mathrm{s}\\). The 12 V is not needed (L6, RC circuit)."
      ],
      [
       "1.20 s",
       "Neither \\(6\\times4\\) nor its power of ten gives 1.2. The mega and micro prefixes cancel exactly."
      ],
      [
       "48.0 s",
       "This is \\(2RC\\). The time constant is one \\(RC\\), the time to reach 63.2% of the maximum charge."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "What is Kirchhoff's 1st equation for this junction? (Figure: one junction with three wires; the arrows of \\(I_1\\), \\(I_2\\) and \\(I_3\\) all point away from the junction.)",
     "o": [
      [
       "\\(I_1=I_2+I_3\\)",
       "This is right only if \\(I_1\\) enters the junction. In the figure its arrow points away."
      ],
      [
       "\\(I_2=I_1+I_2\\)",
       "This gives \\(I_1=0\\) and leaves \\(I_3\\) out completely, so it cannot describe three currents at a junction."
      ],
      [
       "\\(I_3=I_1+I_2\\)",
       "This needs \\(I_1\\) and \\(I_2\\) to enter while \\(I_3\\) leaves. All three arrows leave here."
      ],
      [
       "\\(I_1+I_1+I_3=0\\)",
       "Correct. The junction rule is \\(\\sum I_{in}=\\sum I_{out}\\). Nothing enters and all three leave, so \\(I_1+I_2+I_3=0\\) (L6, Kirchhoff's junction rule; question bank Q78). The paper prints the last choice as \\(I_1+I_1+I_3=0\\), a printing slip for \\(I_1+I_2+I_3=0\\). At least one of the currents then comes out negative, which means its real direction is into the junction."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "The time constant RC has units of:",
     "o": [
      [
       "second/farad",
       "Second per farad is the unit of a resistance, since \\(R=\\tau/C\\). It is not the unit of RC."
      ],
      [
       "second/ohm",
       "Second per ohm is the unit of a capacitance, since \\(C=\\tau/R\\)."
      ],
      [
       "1/second",
       "This is the unit of \\(1/RC\\), which multiplies \\(t\\) in the exponent."
      ],
      [
       "none of these",
       "Correct. \\(\\Omega\\cdot\\mathrm F=\\frac{\\mathrm V}{\\mathrm A}\\cdot\\frac{\\mathrm C}{\\mathrm V}=\\frac{\\mathrm C}{\\mathrm A}=\\mathrm s\\). The unit is the <b>second</b>, which is not in the list (L6, RC circuit; question bank Q74)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "A 4 MΩ resistor and a 3 µF capacitor are connected in series with a 12V power supply. What is the time constant for the circuit?",
     "o": [
      [
       "12 s",
       "Correct. \\(\\tau=RC=4\\times10^6\\times3\\times10^{-6}=12\\ \\mathrm{s}\\) (L6, RC circuit). The mega and the micro cancel, and the 12 V is not needed."
      ],
      [
       "24 s",
       "This is \\(2RC\\), or the answer of the other version with 6 MΩ and 4 µF."
      ],
      [
       "1.2 s",
       "A slip of the power of ten: mega and micro cancel exactly, so \\(4\\times3=12\\) stays as it is."
      ],
      [
       "4.8 s",
       "This is \\(0.4\\times12\\): the voltage was brought in. It has no place in \\(\\tau=RC\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 7,
   "title": "Magnetic Field, Force and Torque",
   "notes": [
    {
     "h": "Magnets, poles and the magnetic field",
     "pts": [
      "<b>History (book)</b>: the compass, which uses a magnetic needle, was used in China as early as the 13th century B.C., its invention being of Arabic or Indian origin. The early Greeks knew about magnetism as early as 800 B.C.: the stone <b>magnetite</b> (Fe<sub>3</sub>O<sub>4</sub>) attracts pieces of iron.",
      "<b>Poles</b>: in 1269 Pierre de Maricourt found that the needle directions near a spherical natural magnet form lines that pass through two opposite points, which he called the <b>poles</b>. Every magnet, whatever its shape, has two poles: <b>north (N)</b> and <b>south (S)</b>.",
      "<b>Like poles repel</b> (N-N or S-S) and <b>opposite poles attract</b> (N-S), in a way similar to electric charges.",
      "An electric field surrounds any electric charge. In addition to that electric field, the region of space surrounding any <b>moving</b> electric charge also contains a <b>magnetic field</b>. A magnetic field also surrounds the material of a permanent magnet.",
      "The magnetic field \\(\\vec B\\) is a <b>vector</b>: it has both magnitude and direction. Its direction at any place is the direction in which a <b>compass needle</b> points at that place.",
      "<b>Field lines of a bar magnet</b>: outside the magnet they <b>leave the north pole and enter the south pole</b>. They can be traced with the aid of a compass. The figure shows small compasses around the magnet, each needle lying along the line that passes through it."
     ],
     "fig": [
      "ph-bar-magnet"
     ],
     "figAt": {
      "ph-bar-magnet": 5
     },
     "figH": {
      "ph-bar-magnet": "Walk a compass around a magnet"
     }
    },
    {
     "h": "Magnetic force on a moving charge",
     "pts": [
      "We define the magnetic field \\(\\vec B\\) at some point in terms of the magnetic force \\(\\vec F_B\\) that the field exerts on a charged particle moving with velocity \\(\\vec v\\): \\[\\vec F_B=q\\vec v\\times\\vec B\\]",
      "By definition of the cross product, \\(\\vec F_B\\) is <b>perpendicular to both</b> \\(\\vec v\\) <b>and</b> \\(\\vec B\\). In the figure, \\(\\vec v\\) and \\(\\vec B\\) lie in one plane with an angle \\(\\theta\\) between them, and \\(\\vec F_B\\) stands straight up from that plane.",
      "The <b>magnitude</b> is \\[F_B=qvB\\sin\\theta\\] where \\(\\theta\\) is the angle between \\(\\vec v\\) and \\(\\vec B\\). For a negative charge put the size of the charge, \\(|q|\\), here and take care of the sign in the direction.",
      "<b>Zero force</b>: \\(F_B=0\\) when \\(\\vec v\\) is <b>parallel or antiparallel</b> to \\(\\vec B\\) (\\(\\theta=0\\) or \\(180^\\circ\\)), because \\(\\sin\\theta=0\\). The force is also zero when the charge is at rest (\\(v=0\\)).",
      "<b>Maximum force</b>: \\(F_B=qvB\\) when \\(\\vec v\\) is <b>perpendicular</b> to \\(\\vec B\\) (\\(\\theta=90^\\circ\\)).",
      "<b>Careful</b>: only the force must be perpendicular to the other two. \\(\\vec v\\) and \\(\\vec B\\) may make <b>any</b> angle with each other. The slide's second figure shows this: only the part of \\(\\vec v\\) that is perpendicular to \\(\\vec B\\), \\(v_\\perp=v\\sin\\theta\\), produces the force."
     ],
     "formula": [
      "F_B = q v B sin(theta)",
      "theta = angle between v and B",
      "theta = 0 or 180 deg:  F_B = 0",
      "theta = 90 deg:        F_B = q v B  (maximum)"
     ],
     "fig": [
      "ph-force-angle"
     ],
     "figAt": {
      "ph-force-angle": 5
     },
     "figH": {
      "ph-force-angle": "Turn the velocity and watch the force"
     }
    },
    {
     "h": "Direction: the right-hand rule, dots and crosses",
     "pts": [
      "<b>Right-hand rule</b> (for a <b>positive</b> charge): point the straight fingers of your <b>right</b> hand along \\(\\vec v\\), turn the hand so that the fingers can curl toward \\(\\vec B\\); the <b>thumb</b> then points along \\(\\vec F_B\\). The slide's hand: \\(q\\vec v\\) to the left, \\(\\vec B\\) out of the paper, \\(\\vec F\\) up.",
      "<b>Negative charge</b>: the magnetic force on a positive charge is <b>opposite</b> in direction to the magnetic force on a negative charge moving in the same direction. So for an electron use the right-hand rule, then <b>reverse</b> the answer. In the slide's figure the plus charge and the minus charge both move up, and they bend to opposite sides.",
      "<b>Drawing symbols</b>: a <b>dot</b> in a circle means <b>out of the page</b> (you see the tip of the arrow). A <b>cross</b> × means <b>into the page</b> (you see its tail).",
      "<b>Axes on paper</b>: \\(+x\\) right, \\(+y\\) up the page, \\(+z\\) out of the page toward you. The unit-vector cycle gives the same answers as the hand ‡: \\[\\hat i\\times\\hat j=\\hat k,\\quad \\hat j\\times\\hat k=\\hat i,\\quad \\hat k\\times\\hat i=\\hat j\\] Reversing the order changes the sign, for example \\(\\hat i\\times\\hat k=-\\hat j\\).",
      "<b>Lecture example (directions for a proton)</b>: the first three rows of the table are the slide's three drawings; the last row is the proton problem solved below. Check row 2 by the cycle: \\(\\hat i\\times\\hat k=-\\hat j\\), so \\(\\vec F\\) is along \\(-y\\). For an <b>electron</b>, reverse every force in the table."
     ],
     "table": [
      [
       "v",
       "B",
       "F on a proton",
       "In words"
      ],
      [
       "\\(+y\\)",
       "\\(-x\\)",
       "\\(+z\\)",
       "v up the page, B to the left: force out of the page"
      ],
      [
       "\\(+x\\)",
       "\\(+z\\) (dots)",
       "\\(-y\\)",
       "v to the right, B out of the page: force down the page"
      ],
      [
       "\\(+y\\)",
       "\\(-z\\) (crosses)",
       "\\(-x\\)",
       "v up the page, B into the page: force to the left"
      ],
      [
       "\\(+z\\)",
       "\\(-y\\)",
       "\\(+x\\)",
       "v out of the page, B down the page: force to the right"
      ]
     ],
     "fig": [
      "ph-vb-directions"
     ],
     "figAt": {
      "ph-vb-directions": 4
     },
     "figH": {
      "ph-vb-directions": "The lecture's drawings: proton, then electron"
     }
    },
    {
     "h": "Unit of the magnetic field: tesla and gauss",
     "pts": [
      "From \\(B=\\frac{F}{qv}\\), the SI unit is the newton per coulomb-meter per second, which is called the <b>tesla (T)</b>: \\[1\\ \\mathrm{T}=1\\ \\frac{\\mathrm{N}}{\\mathrm{C\\cdot m/s}}\\]",
      "Because a coulomb per second is defined to be an ampere: \\[1\\ \\mathrm{T}=1\\ \\frac{\\mathrm{N}}{\\mathrm{A\\cdot m}}\\]",
      "<b>Third form</b> (question bank Q81): put \\(1\\ \\mathrm{N}=1\\ \\mathrm{kg\\cdot m/s^2}\\) in the first form and cancel m and one s: \\[1\\ \\mathrm{T}=1\\ \\frac{\\mathrm{kg}}{\\mathrm{C\\cdot s}}\\]",
      "A non-SI unit in common use is the <b>gauss (G)</b>: \\[1\\ \\mathrm{T}=10^4\\ \\mathrm{G}\\] So \\(0.5\\ \\mathrm{G}=0.5\\times10^{-4}\\ \\mathrm{T}=5\\times10^{-5}\\ \\mathrm{T}\\)."
     ]
    },
    {
     "h": "Differences between electric and magnetic forces",
     "pts": [
      "<b>Direction</b>: the electric force vector is along the direction of the electric field, whereas the magnetic force acts <b>perpendicular</b> to the magnetic field.",
      "<b>Motion</b>: the electric force acts on a charged particle regardless of whether the particle is moving, whereas the magnetic force acts on a charged particle <b>only when the particle is in motion</b>.",
      "<b>Work</b>: the electric force does work in displacing a charged particle, whereas the magnetic force of a steady magnetic field does <b>no work</b>, because the force is perpendicular to the displacement: \\[W=Fx\\cos\\theta=Fx\\cos90^\\circ=0\\] Here \\(\\theta\\) is the angle between the force and the displacement.",
      "<b>Result</b>: with no work done, the kinetic energy and the <b>speed</b> stay constant. The magnetic force changes only the <b>direction</b> of the velocity ‡.",
      "<b>Figure</b>: a charge \\(+q\\) enters between two charged plates and bends <b>along</b> the field E; the same charge enters between the poles N and S and bends <b>sideways</b>, across the field B."
     ],
     "table": [
      [
       "",
       "Electric force",
       "Magnetic force"
      ],
      [
       "Law",
       "\\(F=qE\\)",
       "\\(F_B=qvB\\sin\\theta\\)"
      ],
      [
       "Direction",
       "along the direction of the electric field",
       "perpendicular to the magnetic field"
      ],
      [
       "Acts on",
       "a charged particle regardless of whether it is moving",
       "a charged particle only when it is in motion"
      ],
      [
       "Work",
       "does work in displacing a charged particle",
       "a steady magnetic field does no work when a particle is displaced"
      ]
     ],
     "fig": [
      "ph-electric-magnetic"
     ],
     "figAt": {
      "ph-electric-magnetic": 4
     },
     "figH": {
      "ph-electric-magnetic": "Same charge, two fields: along E, across B"
     }
    },
    {
     "h": "Solved problems: force on a moving charge (Sheet 6, Q1 to Q4)",
     "pts": [
      "<b>Constants</b>: \\[e=1.60\\times10^{-19}\\ \\mathrm{C}\\] \\[m_p=1.67\\times10^{-27}\\ \\mathrm{kg}\\] \\[m_e=9.11\\times10^{-31}\\ \\mathrm{kg}\\]",
      "<b>Sheet 6 Q1.</b> A proton travels at \\(3\\times10^6\\ \\mathrm{m/s}\\) at \\(37.0^\\circ\\) with a field of 0.300 T in the \\(+y\\) direction. Find (a) the magnitude of the magnetic force and (b) the acceleration.<br><b>Given</b>: \\(q=1.60\\times10^{-19}\\ \\mathrm{C}\\), \\(v=3\\times10^6\\ \\mathrm{m/s}\\), \\(B=0.300\\ \\mathrm{T}\\), \\(\\theta=37.0^\\circ\\).<br><b>(a) Law</b>: \\(F_B=qvB\\sin\\theta\\) \\[F_B=(1.60\\times10^{-19})(3\\times10^6)\\] \\[\\times(0.300)\\sin37.0^\\circ\\] \\[F_B=8.67\\times10^{-14}\\ \\mathrm{N}\\] <b>(b) Newton's second law</b>: \\[a=\\frac{F_B}{m}=\\frac{8.67\\times10^{-14}}{1.67\\times10^{-27}}\\] \\[a=5.19\\times10^{13}\\ \\mathrm{m/s^2}\\]",
      "<b>Sheet 6 Q2 (also Lecture example; came in January 2024/25).</b> A proton moves perpendicular to a uniform field at \\(1.00\\times10^7\\ \\mathrm{m/s}\\) and experiences an acceleration of \\(2.00\\times10^{13}\\ \\mathrm{m/s^2}\\) in the \\(+x\\) direction when its velocity is in the \\(+z\\) direction. Find the magnitude and direction of the field.<br><b>Force</b>: \\[F=ma=(1.67\\times10^{-27})(2.00\\times10^{13})\\] \\[F=3.34\\times10^{-14}\\ \\mathrm{N}\\] <b>Field</b>, from \\(F=qvB\\sin90^\\circ\\): \\[B=\\frac{F}{qv}=\\frac{3.34\\times10^{-14}}{(1.60\\times10^{-19})(1.00\\times10^7)}\\] \\[B=2.09\\times10^{-2}\\ \\mathrm{T}\\]",
      "<b>Q2, direction in words</b>: the force has the direction of the acceleration, \\(+x\\) (right). The velocity is \\(+z\\) (out of the page). Point the right-hand fingers out of the page with the thumb to the right: the fingers can then curl only <b>down the page</b>, so \\(\\vec B\\) is along \\(-y\\). Check: \\(\\hat k\\times(-\\hat j)=+\\hat i\\). <b>Answer: \\(2.09\\times10^{-2}\\ \\mathrm{T}\\) in the \\(-y\\) direction.</b>",
      "<b>Sheet 6 Q3 (also Lecture example).</b> An electron is accelerated through 2400 V from rest and then enters a uniform 1.70 T field. Find (a) the maximum and (b) the minimum magnetic force.<br><b>Step 1, speed</b> from energy: \\[\\tfrac12mv^2=q\\,\\Delta V\\] \\[v=\\sqrt{\\frac{2q\\Delta V}{m}}=\\sqrt{\\frac{2(1.6\\times10^{-19})(2400)}{9.11\\times10^{-31}}}\\] \\[v=2.90\\times10^7\\ \\mathrm{m/s}\\] <b>(a) Maximum</b>, \\(\\theta=90^\\circ\\): \\[F_{max}=qvB\\] \\[=(1.6\\times10^{-19})(2.90\\times10^7)(1.70)\\] \\[F_{max}=7.90\\times10^{-12}\\ \\mathrm{N}\\] <b>(b) Minimum</b>: \\(F_{min}=0\\), when \\(\\vec v\\) is parallel or antiparallel to \\(\\vec B\\) (\\(\\theta=0^\\circ\\) or \\(180^\\circ\\)).",
      "<b>Sheet 6 Q4 (also Example 6.1).</b> A proton moving at \\(4.00\\times10^6\\ \\mathrm{m/s}\\) through a field of 1.70 T experiences a magnetic force of \\(8.20\\times10^{-13}\\ \\mathrm{N}\\). Find the angle between the velocity and the field.<br><b>Law</b>, solved for the sine: \\[\\sin\\theta=\\frac{F_B}{qvB}\\] \\[=\\frac{8.20\\times10^{-13}}{(1.60\\times10^{-19})(4.00\\times10^6)(1.70)}\\] \\[\\sin\\theta=0.754\\] \\[\\theta=48.9^\\circ\\ \\text{or}\\ 131^\\circ\\] The book gives only \\(48.9^\\circ\\). The sheet gives both, and both are right, because \\(\\sin(180^\\circ-\\theta)=\\sin\\theta\\)."
     ]
    },
    {
     "h": "Magnetic force on a current-carrying conductor",
     "pts": [
      "A force is exerted on a current-carrying wire placed in a magnetic field, because the current is a <b>collection of many charged particles in motion</b>. The force on the wire is the vector sum of the forces on all the charged particles. It passes to the wire when the particles collide with the atoms of the wire.",
      "<b>Demonstration figure</b> (vertical wire between the poles of a magnet, field <b>into the page</b>):<br>(b) current zero: the wire remains <b>vertical</b>.<br>(c) current <b>upward</b>: the wire deflects to the <b>left</b>.<br>(d) current reversed (<b>downward</b>): the wire deflects to the <b>right</b>.",
      "<b>Right-hand rule for a wire</b>: fingers along the <b>current</b>, curl toward \\(\\vec B\\), thumb gives the force. For (c): fingers up, curl into the page, thumb to the left.",
      "<b>Derivation, step 1</b>: take a straight segment of length \\(L\\) and cross-sectional area \\(A\\). The force on one charge moving with drift velocity \\(v_d\\) is \\(q\\vec v_d\\times\\vec B\\). The volume is \\(AL\\), so the number of charges is \\(nAL\\), where \\(n\\) is the number of charges per unit volume: \\[\\vec F_B=(q\\vec v_d\\times\\vec B)\\,nAL\\]",
      "<b>Derivation, step 2</b>: the current is \\(I=nqv_dA\\), so \\[\\vec F_B=I\\vec L\\times\\vec B\\] \\[F_B=ILB\\sin\\theta\\] \\(\\vec L\\) is a vector that points in the direction of the current and has a magnitude equal to the length of the segment.",
      "<b>Note</b>: this expression applies only to a <b>straight</b> segment of wire in a <b>uniform</b> magnetic field.",
      "<b>Zero and maximum</b>: if \\(\\vec B\\) is parallel or antiparallel to the wire (\\(\\theta=0\\) or \\(180^\\circ\\)), \\(F_B=0\\). If \\(\\vec B\\) is perpendicular to the wire (\\(\\theta=90^\\circ\\)), \\(F_B\\) is maximum, \\(F_B=ILB\\). At \\(30^\\circ\\) it is half the maximum and at \\(60^\\circ\\) it is 87% of it."
     ],
     "formula": [
      "F_B = I L B sin(theta)",
      "theta = angle between the current and B",
      "parallel or antiparallel: F_B = 0",
      "perpendicular:            F_B = I L B  (maximum)"
     ],
     "fig": [
      "ph-wire-deflects"
     ],
     "figAt": {
      "ph-wire-deflects": 2
     },
     "figH": {
      "ph-wire-deflects": "Current up, current down: which way does the wire go?"
     }
    },
    {
     "h": "Solved problems: force on a wire (Sheet 6, Q5 to Q7)",
     "pts": [
      "<b>Lecture example (book Example 6.2).</b> A straight wire of length 6 cm carries 40 A in a uniform field of 0.5 T perpendicular to the wire. Find the force. \\[F_B=ILB\\sin\\theta\\] \\[=(40)(6\\times10^{-2})(0.5)\\sin90^\\circ\\] \\[F_B=1.2\\ \\mathrm{N}\\] Change cm to m first.",
      "<b>Sheet 6 Q5.</b> A wire having a mass per unit length of 0.5 g/cm carries a 2.00 A current horizontally to the south. Find the magnitude of the (minimum) magnetic field needed to lift this wire vertically upward.<br><b>Units</b>: \\[\\frac mL=0.5\\ \\mathrm{\\frac{g}{cm}}\\times\\frac{100\\ \\mathrm{cm/m}}{1000\\ \\mathrm{g/kg}}\\] \\[\\frac mL=5.00\\times10^{-2}\\ \\mathrm{kg/m}\\] <b>Balance</b>: the magnetic force carries the weight, \\(ILB\\sin90^\\circ=mg\\): \\[B=\\frac{(m/L)\\,g}{I}=\\frac{(5.00\\times10^{-2})(9.80)}{2.00}\\] \\[B=0.245\\ \\mathrm{T}\\]",
      "<b>Q5, direction</b> (not asked in the sheet) ‡: right-hand fingers point south, the thumb must point up, so the fingers curl toward the <b>east</b>: \\(\\vec B\\) is horizontal, to the east.",
      "<b>Sheet 6 Q6.</b> A wire carries a steady current of 2.40 A. A straight section 0.750 m long lies along the x axis in a uniform field \\(\\vec B=1.6\\,\\hat k\\ \\mathrm{T}\\). The current is in the \\(+x\\) direction. Find the force. \\[\\vec F_B=I\\vec L\\times\\vec B\\] \\[=(2.40)(0.750)(1.60)\\,(\\hat i\\times\\hat k)\\] \\[\\vec F_B=-2.88\\,\\hat j\\ \\mathrm{N}\\] <b>In words</b>: fingers to the right (\\(+x\\)), curl out of the page (\\(+z\\)), thumb points <b>down</b> the page (\\(-y\\)). Magnitude 2.88 N.",
      "<b>Sheet 6 Q7.</b> A wire 2.80 m in length carries 5.0 A in a uniform field of 0.39 T. Find the force when the angle between the field and the current is (a) \\(60.0^\\circ\\), (b) \\(90.0^\\circ\\), (c) \\(120^\\circ\\). \\[ILB=(5.0)(2.80)(0.39)=5.46\\ \\mathrm{N}\\] (a) \\(F_B=5.46\\sin60^\\circ=4.73\\ \\mathrm{N}\\)<br>(b) \\(F_B=5.46\\sin90^\\circ=5.46\\ \\mathrm{N}\\)<br>(c) \\(F_B=5.46\\sin120^\\circ=4.73\\ \\mathrm{N}\\)<br>(a) and (c) are equal because \\(\\sin120^\\circ=\\sin60^\\circ\\)."
     ],
     "fig": [
      "ph-wire-angle"
     ],
     "figAt": {
      "ph-wire-angle": 4
     },
     "figH": {
      "ph-wire-angle": "Sheet 6, question 7: turn the wire"
     }
    },
    {
     "h": "Motion of a charged particle in a uniform magnetic field",
     "pts": [
      "Magnetic force can make charged particles move in <b>circular or spiral paths</b>. Applications: particle accelerators keep protons following circular paths, and cosmic rays follow spiral paths when they meet the magnetic field of astrophysical objects or planets.",
      "<b>Special case</b>: a positive particle moves in a uniform field with its velocity <b>perpendicular</b> to the field. The path is a <b>circle</b> in a plane perpendicular to \\(\\vec B\\), and the magnetic force is always directed <b>toward the center</b> of the circle. It causes a centripetal acceleration that changes the direction of the velocity.",
      "<b>Figure</b>: field into the page (crosses), positive charge. On the right side of the circle it moves up and the force points left, to the center. So a positive charge goes <b>counterclockwise</b> there, and a negative charge would go clockwise.",
      "<b>Radius</b>: Newton's second law with the centripetal acceleration \\(v^2/r\\): \\[qvB=\\frac{mv^2}{r}\\] \\[r=\\frac{mv}{qB}\\] The radius is <b>proportional to the linear momentum</b> \\(mv\\) and <b>inversely proportional</b> to the charge \\(q\\) and to the magnitude of the field \\(B\\).",
      "<b>Angular speed</b>: \\[\\omega=\\frac vr=\\frac{qB}{m},\\qquad v=\\frac{qBr}{m}\\]",
      "<b>Period</b> (the time interval the particle requires to complete one revolution) = circumference divided by linear speed: \\[T=\\frac{2\\pi r}{v}=\\frac{2\\pi}{\\omega}=\\frac{2\\pi m}{qB}\\] <b>Frequency</b>: \\[f=\\frac1T=\\frac{v}{2\\pi r}=\\frac{qB}{2\\pi m}\\] ‡ Book Eq. 6.10 prints \\(2\\mu m\\) in place of \\(2\\pi m\\); the slide has it right.",
      "<b>Key result</b>: the angular speed and the period <b>do not depend on the linear speed of the particle or on the radius of the orbit</b>. A faster particle makes a bigger circle in the same time.",
      "<b>Lecture example.</b> A proton moves in a circular orbit of radius 14 cm in a uniform 0.35 T field perpendicular to its velocity. Find its linear speed. \\[v=\\frac{qBr}{m}\\] \\[=\\frac{(1.6\\times10^{-19})(0.35)(0.14)}{1.67\\times10^{-27}}\\] \\[v=4.7\\times10^6\\ \\mathrm{m/s}\\] Going further with the same numbers: \\(\\omega=qB/m=3.35\\times10^7\\ \\mathrm{rad/s}\\), \\(T=1.87\\times10^{-7}\\ \\mathrm{s}\\), \\(f=5.34\\times10^6\\ \\mathrm{Hz}\\)."
     ],
     "formula": [
      "r = m v / (q B)",
      "omega = v / r = q B / m",
      "T = 2 pi r / v = 2 pi m / (q B)",
      "f = 1 / T = q B / (2 pi m)"
     ],
     "fig": [
      "ph-orbit"
     ],
     "figAt": {
      "ph-orbit": 6
     },
     "figH": {
      "ph-orbit": "Faster means a bigger circle, in the same time"
     }
    },
    {
     "h": "Torque on a current loop: field parallel to the plane",
     "pts": [
      "<b>What is torque (slide's words)</b>: \"Torque \\((\\tau)\\) is the force to rotate an object about some axis.\" \\[\\tau=Fr\\] \\(r\\) is the distance between the axis of rotation and the line of action of the force. Unit: \\(\\mathrm{N\\cdot m}\\).",
      "‡ Strictly, torque is not a force but the <b>turning effect</b> of a force. The final of January 2022/23 used the slide's sentence as a True/False item, so know the sentence as the slide writes it.",
      "<b>Set-up (figure)</b>: a rectangular loop with sides \\(a\\) (vertical) and \\(b\\) (horizontal) carries a current \\(I\\). The uniform field points to the right, <b>parallel to the plane of the loop</b>. Side 1 is the top, 2 the left, 3 the bottom, 4 the right; the current goes down in side 2 and up in side 4.",
      "<b>Sides 1 and 3</b>: no magnetic force acts on them, because these wires are <b>parallel</b> to the field: \\(F_1=F_3=0\\).",
      "<b>Sides 2 and 4</b>: they are <b>perpendicular</b> to the field, so \\[F_2=F_4=IaB\\] Right-hand rule: in side 2 the current is down and B is to the right, so \\(\\vec F_2\\) comes <b>out of the page</b>; in side 4 the current is up, so \\(\\vec F_4\\) goes <b>into the page</b>. The two forces are equal and opposite.",
      "<b>Maximum torque</b>: each force acts at a distance \\(b/2\\) from the axis through O, and both turn the loop the same way (clockwise in the figure): \\[\\tau_{max}=F_2\\frac b2+F_4\\frac b2\\] \\[=(IaB)\\frac b2+(IaB)\\frac b2=IabB\\] The area is \\(A=ab\\), so \\[\\tau_{max}=IAB\\]",
      "This maximum-torque result is valid <b>only when the magnetic field is parallel to the plane of the loop</b>."
     ],
     "fig": [
      "ph-loop-forces"
     ],
     "figAt": {
      "ph-loop-forces": 5
     },
     "figH": {
      "ph-loop-forces": "Four sides, two forces, one turn"
     }
    },
    {
     "h": "Torque at any angle",
     "pts": [
      "Now the field makes an angle \\(\\theta\\lt90^\\circ\\) with a line <b>perpendicular to the plane</b> of the loop. The vector \\(\\vec A\\) is perpendicular to the plane of the loop and its magnitude is the area \\(A\\) of the loop. So \\(\\theta\\) is the angle between \\(\\vec A\\) and \\(\\vec B\\).",
      "\\(\\vec F_1\\) and \\(\\vec F_3\\) on sides (1) and (3) <b>cancel each other</b> and produce <b>no torque</b>, because they pass through the axis of rotation O.",
      "\\(\\vec F_2\\) and \\(\\vec F_4\\) on sides (2) and (4) produce the torque. The distance from O to the line of each force is now \\(\\frac b2\\sin\\theta\\): \\[\\tau=F_2\\frac b2\\sin\\theta+F_4\\frac b2\\sin\\theta\\] \\[=IabB\\sin\\theta\\] \\[\\tau=IAB\\sin\\theta\\]",
      "The torque has its maximum value \\(IAB\\) at \\(\\theta=90^\\circ\\) and is zero at \\(\\theta=0^\\circ\\). In general, as a vector: \\[\\vec\\tau=I\\vec A\\times\\vec B\\]",
      "<b>Trap</b>: \\(\\theta\\) is measured from the <b>normal</b> (the perpendicular to the loop), not from the plane. If a problem says \"the field makes \\(30^\\circ\\) with the plane\", use \\(\\theta=60^\\circ\\).",
      "‡ Corrections: the book (page 144) says \\(F_2\\) and \\(F_4\\) act on \"sides (1) and (3)\"; it must be sides (2) and (4), as the slide has it. The slides and the book write \\(\\tau_{max}\\) in front of \\(IAB\\sin\\theta\\) and \\(I\\vec A\\times\\vec B\\); these are the torque at <b>any</b> angle, and only \\(IAB\\) is the maximum. The book's \"\\(\\sin\\theta=90^\\circ\\)\" means \\(\\theta=90^\\circ\\)."
     ],
     "table": [
      [
       "Field and loop",
       "\\(\\theta\\) (between B and the normal)",
       "Torque"
      ],
      [
       "B parallel to the plane of the loop",
       "\\(90^\\circ\\)",
       "maximum, \\(IAB\\)"
      ],
      [
       "B at some angle to the normal",
       "between \\(0\\) and \\(90^\\circ\\)",
       "\\(IAB\\sin\\theta\\)"
      ],
      [
       "B perpendicular to the plane of the loop",
       "\\(0^\\circ\\)",
       "zero"
      ]
     ],
     "fig": [
      "ph-loop-angle"
     ],
     "figAt": {
      "ph-loop-angle": 4
     },
     "figH": {
      "ph-loop-angle": "Tilt the loop: the arm shrinks, so does the torque"
     }
    },
    {
     "h": "Magnetic dipole moment",
     "pts": [
      "The product \\(IA\\) is defined to be the <b>magnetic dipole moment</b> (often simply called the \"magnetic moment\") of the loop: \\[\\vec\\mu=I\\vec A\\] Its SI unit is \\(\\mathrm{A\\cdot m^2}\\).",
      "If a coil of wire contains \\(N\\) loops of the same area, the magnetic moment of the coil is \\[\\vec\\mu=NI\\vec A\\]",
      "The torque on a current-carrying loop is \\[\\vec\\tau=\\vec\\mu\\times\\vec B\\] \\[\\tau=\\mu B\\sin\\theta=NIAB\\sin\\theta\\] This result is valid for a loop of <b>any shape</b>, not only a rectangular loop.",
      "<b>Direction of \\(\\vec\\mu\\)</b> ‡: curl the right-hand fingers along the current in the loop; the thumb gives the direction of \\(\\vec A\\) and \\(\\vec\\mu\\).",
      "<b>Example 6.4.</b> A rectangular coil of dimensions 5.40 cm × 8.50 cm has 25 turns and carries 15.0 mA. A 0.350 T field is applied parallel to the plane of the coil. Find (a) the magnetic dipole moment and (b) the torque.<br><b>Area</b>: \\[A=(0.0540)(0.0850)=4.59\\times10^{-3}\\ \\mathrm{m^2}\\] <b>(a)</b> \\[\\mu=NIA\\] \\[=(25)(15.0\\times10^{-3})(4.59\\times10^{-3})\\] \\[\\mu=1.72\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\] <b>(b)</b> The field is parallel to the plane, so \\(\\vec B\\perp\\vec\\mu\\) and \\(\\theta=90^\\circ\\): \\[\\tau=\\mu B=(1.72\\times10^{-3})(0.350)\\] \\[\\tau=6.02\\times10^{-4}\\ \\mathrm{N\\cdot m}\\]",
      "‡ In Example 6.4 (a) the book writes 0.35 in the place of the area. The printed result \\(1.72\\times10^{-3}\\) is right, but it comes only from the area \\(4.59\\times10^{-3}\\ \\mathrm{m^2}\\)."
     ],
     "formula": [
      "mu = I A            (one loop)",
      "mu = N I A          (coil of N loops)",
      "tau = mu B sin(theta)",
      "unit of mu: A.m^2     unit of tau: N.m"
     ],
     "fig": [
      "ph-coil-moment"
     ],
     "figAt": {
      "ph-coil-moment": 4
     },
     "figH": {
      "ph-coil-moment": "Example 6.4: turns, current and the thumb"
     }
    },
    {
     "h": "Solved problems: torque and magnetic moment (Sheet 6, Q8 to Q10)",
     "pts": [
      "<b>Sheet 6 Q8.</b> A small bar magnet is suspended in a uniform 0.250 T field. The maximum torque on it is \\(4.6\\times10^{-3}\\ \\mathrm{N\\cdot m}\\). Find its magnetic moment.<br><b>Law</b>: \\(\\tau=\\mu B\\sin\\theta\\), maximum at \\(\\theta=90^\\circ\\): \\[\\mu=\\frac{\\tau_{max}}{B}=\\frac{4.6\\times10^{-3}}{0.250}\\] \\[\\mu=1.84\\times10^{-2}\\ \\mathrm{A\\cdot m^2}\\] That is \\(18.4\\ \\mathrm{mA\\cdot m^2}\\).",
      "<b>Sheet 6 Q9.</b> A wire is formed into a circle having a diameter of 10.0 cm and placed in a uniform field of 3.0 mT. It carries 5.0 A. Find the maximum torque.<br><b>Radius</b> = half the diameter = 0.050 m. \\[A=\\pi r^2=\\pi(0.050)^2\\] \\[A=7.85\\times10^{-3}\\ \\mathrm{m^2}\\] \\[\\tau_{max}=NIAB\\] \\[=(1)(5.0)(7.85\\times10^{-3})(3.0\\times10^{-3})\\] \\[\\tau_{max}=1.18\\times10^{-4}\\ \\mathrm{N\\cdot m}\\] That is \\(118\\ \\mathrm{\\mu N\\cdot m}\\).",
      "‡ The sheet's hint line prints the area as \\(\\pi(0.5)^2\\). It is \\(\\pi(0.05)^2\\), as the next line of the same solution uses; the result \\(118\\ \\mathrm{\\mu N\\cdot m}\\) is right.",
      "<b>Sheet 6 Q10.</b> A current of 17.0 mA is maintained in a single circular loop of 2.0 m circumference. A field of 0.8 T is directed parallel to the plane of the loop. Find (a) the magnetic moment and (b) the torque.<br><b>Radius from the circumference</b>: \\[2\\pi r=2.0\\ \\Rightarrow\\ r=0.318\\ \\mathrm{m}\\] \\[A=\\pi r^2=0.318\\ \\mathrm{m^2}\\] <b>(a)</b> \\[\\mu=IA=(17.0\\times10^{-3})(0.318)\\] \\[\\mu=5.41\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\] <b>(b)</b> Field parallel to the plane, \\(\\theta=90^\\circ\\): \\[\\tau=\\mu B=(5.41\\times10^{-3})(0.8)\\] \\[\\tau=4.33\\times10^{-3}\\ \\mathrm{N\\cdot m}\\]",
      "In Q10 the numbers of \\(r\\) and \\(A\\) look equal (0.318) only because the circumference is 2 m: \\(A=\\pi r\\cdot r\\) and \\(\\pi r=1\\). Do not expect this in other problems."
     ]
    },
    {
     "h": "Question bank Q81 to Q89 and the book MCQs, explained",
     "pts": [
      "<b>Q82, wrong key.</b> \"In the formula \\(\\vec F=q\\vec v\\times\\vec B\\):\" the bank's key is D, \"all three vectors must be mutually perpendicular\". ‡ That is <b>not right</b>: \\(\\vec F\\) must be perpendicular to both \\(\\vec v\\) and \\(\\vec B\\), but \\(\\vec v\\) and \\(\\vec B\\) may make any angle (Sheet 6 Q1 has \\(37^\\circ\\)). The book prints the same question with the right choice, <b>E: \\(\\vec F\\) must be perpendicular to both \\(\\vec v\\) and \\(\\vec B\\)</b>; the bank left E out. If E is on the paper choose it. If only the bank's four choices are there, D is what the key wants.",
      "<b>Q85.</b> An electron moves at \\(3\\times10^5\\ \\mathrm{m/s}\\) in the \\(+x\\) direction; a field of 0.8 T is in the \\(+z\\) direction. \\[F=(1.6\\times10^{-19})(3\\times10^5)(0.8)\\] \\[F=3.84\\times10^{-14}\\approx4\\times10^{-14}\\ \\mathrm{N}\\] <b>Direction</b>: fingers right, curl out of the page, thumb down (\\(-y\\)) for a positive charge. The electron is negative, so reverse it: <b>\\(+y\\)</b>.",
      "<b>Q88.</b> A proton at \\(5\\times10^7\\ \\mathrm{m/s}\\) in a 1.0 T field, angle \\(30^\\circ\\): \\[F=(1.6\\times10^{-19})(5\\times10^7)(1.0)\\sin30^\\circ\\] \\[F=4\\times10^{-12}\\ \\mathrm{N}\\]",
      "<b>Q89.</b> A rectangular loop of 120 turns carries 6.0 A, dimensions 4.0 cm and 8.0 cm: \\[A=(0.040)(0.080)=3.2\\times10^{-3}\\ \\mathrm{m^2}\\] \\[\\mu=NIA=(120)(6.0)(3.2\\times10^{-3})\\] \\[\\mu=2.3\\ \\mathrm{A\\cdot m^2}\\]",
      "<b>Book MCQ 4.</b> A loop carrying 2.0 A is a right triangle with two equal sides of 15 cm; a 0.7 T field is parallel to the hypotenuse. The resultant force on the two equal sides is <b>0</b>. Each equal side makes \\(45^\\circ\\) with the field, so each force has the size \\[(2.0)(0.15)(0.7)\\sin45^\\circ=0.148\\ \\mathrm{N}\\] but by the right-hand rule one is out of the page and the other into it, so they cancel."
     ],
     "table": [
      [
       "Question",
       "Answer",
       "Reason"
      ],
      [
       "Q81 Unit of magnetic field",
       "kg/(C·s)",
       "same as \\(\\mathrm{N/(A\\cdot m)}\\)"
      ],
      [
       "Q83 Electron moving north, field south",
       "zero",
       "\\(\\sin180^\\circ=0\\)"
      ],
      [
       "Q84 Units of magnetic dipole moment",
       "ampere·meter²",
       "\\(\\mu=NIA\\)"
      ],
      [
       "Q86 Force on a wire strongest",
       "current perpendicular to the field lines",
       "\\(\\sin90^\\circ=1\\)"
      ],
      [
       "Q87 Force on a wire zero",
       "current parallel to the field lines",
       "\\(\\sin0=0\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Where does a magnetic field exist?",
     "Around any moving electric charge (in addition to its electric field) and around the material of a permanent magnet."
    ],
    [
     "Field lines of a bar magnet (outside)",
     "They leave the north pole and enter the south pole. They are traced with the aid of a compass."
    ],
    [
     "Like poles and opposite poles",
     "Like poles (N-N, S-S) repel, opposite poles (N-S) attract."
    ],
    [
     "Magnetic force on a moving charge",
     "\\(\\vec F_B=q\\vec v\\times\\vec B\\), magnitude \\(F_B=qvB\\sin\\theta\\), with θ the angle between v and B."
    ],
    [
     "When is the force on a charge zero?",
     "When v is parallel or antiparallel to B (θ = 0 or 180°), or when the charge is at rest."
    ],
    [
     "When is the force on a charge maximum?",
     "When v is perpendicular to B (θ = 90°): \\(F_B=qvB\\)."
    ],
    [
     "Right-hand rule for a charge",
     "Fingers along v, curl toward B, the thumb gives F for a positive charge. For a negative charge reverse the direction."
    ],
    [
     "Dot and cross symbols",
     "Dot = out of the page. Cross = into the page."
    ],
    [
     "Tesla in base form",
     "\\(1\\ \\mathrm{T}=1\\ \\mathrm{N/(C\\cdot m/s)}=1\\ \\mathrm{N/(A\\cdot m)}=1\\ \\mathrm{kg/(C\\cdot s)}\\)"
    ],
    [
     "Gauss and tesla",
     "\\(1\\ \\mathrm{T}=10^4\\ \\mathrm{G}\\). The gauss is a non-SI unit."
    ],
    [
     "Three differences between electric and magnetic forces",
     "1) Electric is along E, magnetic is perpendicular to B. 2) Electric acts on a charge at rest or moving, magnetic only on a moving charge. 3) Electric does work, a steady magnetic field does no work."
    ],
    [
     "Force on a straight current-carrying wire",
     "\\(\\vec F_B=I\\vec L\\times\\vec B\\), magnitude \\(F_B=ILB\\sin\\theta\\). Only for a straight segment in a uniform field."
    ],
    [
     "Wire force: zero and maximum",
     "Zero when the current is parallel or antiparallel to B. Maximum, \\(ILB\\), when it is perpendicular."
    ],
    [
     "Radius of the circular path",
     "\\(r=\\frac{mv}{qB}\\): proportional to the momentum mv, inversely proportional to q and B."
    ],
    [
     "Angular speed in a magnetic field",
     "\\(\\omega=\\frac vr=\\frac{qB}{m}\\)"
    ],
    [
     "Period and frequency",
     "\\(T=\\frac{2\\pi m}{qB}\\), \\(f=\\frac{qB}{2\\pi m}\\). They do not depend on the speed or on the radius."
    ],
    [
     "Torque (slide's words)",
     "\"Torque (τ) is the force to rotate an object about some axis\": \\(\\tau=Fr\\), r = distance between the axis of rotation and the line of action."
    ],
    [
     "Torque on a current loop",
     "\\(\\tau=IAB\\sin\\theta\\), with θ the angle between B and the normal to the loop."
    ],
    [
     "When is the loop torque maximum and when zero?",
     "Maximum \\(IAB\\) when B is parallel to the plane of the loop (θ = 90°). Zero when B is perpendicular to the plane (θ = 0)."
    ],
    [
     "Magnetic dipole moment",
     "\\(\\mu=IA\\) for one loop, \\(\\mu=NIA\\) for N loops. SI unit: A·m²."
    ],
    [
     "Torque with the magnetic moment",
     "\\(\\vec\\tau=\\vec\\mu\\times\\vec B\\), \\(\\tau=\\mu B\\sin\\theta\\), for a loop of any shape."
    ]
   ],
   "qa": [
    [
     "A proton travels with a speed of 3 × 10⁶ m/s at an angle of 37.0° with the direction of a magnetic field of 0.300 T in the +y direction. What are (a) the magnitude of the magnetic force on the proton and (b) its acceleration?",
     "(a) The law is \\(F_B=qvB\\sin\\theta\\). \\[F_B=(1.60\\times10^{-19})(3\\times10^6)\\] \\[\\times(0.300)\\sin37.0^\\circ\\] \\[F_B=8.67\\times10^{-14}\\ \\mathrm{N}\\] (b) Newton's second law: \\[a=\\frac{F_B}{m}=\\frac{8.67\\times10^{-14}}{1.67\\times10^{-27}}\\] \\[a=5.19\\times10^{13}\\ \\mathrm{m/s^2}\\]",
     "Sheet 6, Q1"
    ],
    [
     "An electron is accelerated through 2400 V from rest and then enters a uniform 1.70-T magnetic field. What are (a) the maximum and (b) the minimum values of the magnetic force this charge can experience?",
     "First the speed, from \\(\\frac12mv^2=q\\Delta V\\): \\[v=\\sqrt{\\frac{2(1.6\\times10^{-19})(2400)}{9.11\\times10^{-31}}}\\] \\[v=2.90\\times10^7\\ \\mathrm{m/s}\\] (a) Maximum at θ = 90°: \\[F_{max}=qvB=7.90\\times10^{-12}\\ \\mathrm{N}\\] (b) Minimum: \\(F_{min}=0\\), when the velocity is parallel or antiparallel to the field (θ = 0° or 180°).",
     "Sheet 6, Q3"
    ],
    [
     "A wire having a mass per unit length of 0.5 g/cm carries a 2.00-A current horizontally to the south. What is the magnitude of the minimum magnetic field needed to lift this wire vertically upward?",
     "Units: \\(0.5\\ \\mathrm{g/cm}=5.00\\times10^{-2}\\ \\mathrm{kg/m}\\). To lift the wire the magnetic force must equal the weight. The field is smallest when it is perpendicular to the wire, \\(\\sin90^\\circ=1\\): \\[ILB=mg\\] \\[B=\\frac{(m/L)g}{I}\\] \\[B=\\frac{(5.00\\times10^{-2})(9.80)}{2.00}=0.245\\ \\mathrm{T}\\]",
     "Sheet 6, Q5"
    ],
    [
     "A wire 2.80 m in length carries a current of 5.0 A in a region where a uniform magnetic field has a magnitude of 0.39 T. Calculate the magnitude of the magnetic force on the wire assuming the angle between the magnetic field and the current is (a) 60.0°, (b) 90.0°, (c) 120°.",
     "The law is \\(F_B=ILB\\sin\\theta\\), and \\(ILB=(5.0)(2.80)(0.39)=5.46\\ \\mathrm{N}\\). (a) \\(5.46\\sin60.0^\\circ=4.73\\ \\mathrm{N}\\). (b) \\(5.46\\sin90.0^\\circ=5.46\\ \\mathrm{N}\\), the maximum. (c) \\(5.46\\sin120^\\circ=4.73\\ \\mathrm{N}\\), equal to (a) because \\(\\sin120^\\circ=\\sin60^\\circ\\).",
     "Sheet 6, Q7"
    ],
    [
     "A current of 17.0 mA is maintained in a single circular loop of 2.0 m circumference. A magnetic field of 0.8 T is directed parallel to the plane of the loop. (a) Calculate the magnetic moment of the loop. (b) What is the magnitude of the torque exerted by the magnetic field on the loop?",
     "Radius: \\(2\\pi r=2.0\\ \\mathrm{m}\\), so \\(r=0.318\\ \\mathrm{m}\\). Area: \\(A=\\pi r^2=0.318\\ \\mathrm{m^2}\\). (a) \\[\\mu=IA=(17.0\\times10^{-3})(0.318)\\] \\[\\mu=5.41\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\] (b) The field is parallel to the plane, so the angle with the normal is 90°: \\[\\tau=\\mu B=(5.41\\times10^{-3})(0.8)\\] \\[\\tau=4.33\\times10^{-3}\\ \\mathrm{N\\cdot m}\\]",
     "Sheet 6, Q10"
    ],
    [
     "State the differences between electric and magnetic forces.",
     "1) The electric force is along the direction of the electric field, whereas the magnetic force acts perpendicular to the magnetic field. 2) The electric force acts on a charged particle regardless of whether the particle is moving, whereas the magnetic force acts on a charged particle only when the particle is in motion. 3) The electric force does work in displacing a charged particle, whereas the magnetic force associated with a steady magnetic field does no work when a particle is displaced, because the force is perpendicular to the displacement (\\(W=Fx\\cos90^\\circ=0\\)).",
     "Lecture"
    ],
    [
     "Derive the magnetic force on a straight wire of length L carrying a current I in a uniform field B.",
     "The force on one charge with drift velocity \\(v_d\\) is \\(q\\vec v_d\\times\\vec B\\). The segment has volume AL, so it holds nAL charges (n = number of charges per unit volume). The total force is \\[\\vec F_B=(q\\vec v_d\\times\\vec B)\\,nAL\\] The current is \\(I=nqv_dA\\), so \\[\\vec F_B=I\\vec L\\times\\vec B\\] \\[F_B=ILB\\sin\\theta\\] L points in the direction of the current. The result holds only for a straight segment in a uniform field.",
     "Lecture"
    ],
    [
     "A charged particle moves perpendicular to a uniform magnetic field. Derive the radius, angular speed, period and frequency of its motion. Which of them do not depend on the speed?",
     "The magnetic force is the centripetal force: \\[qvB=\\frac{mv^2}{r}\\ \\Rightarrow\\ r=\\frac{mv}{qB}\\] \\[\\omega=\\frac vr=\\frac{qB}{m}\\] \\[T=\\frac{2\\pi r}{v}=\\frac{2\\pi m}{qB}\\] \\[f=\\frac1T=\\frac{qB}{2\\pi m}\\] The angular speed, the period and the frequency do not depend on the linear speed or on the radius. The radius does depend on the speed.",
     "Lecture"
    ],
    [
     "Show that the maximum torque on a rectangular current loop is IAB, and write the torque at any angle.",
     "Let the field be parallel to the plane of the loop. Sides 1 and 3 are parallel to the field, so \\(F_1=F_3=0\\). Sides 2 and 4 (length a) are perpendicular to it, so \\(F_2=F_4=IaB\\). Each acts at a distance b/2 from the axis and both turn the loop the same way: \\[\\tau_{max}=IaB\\frac b2+IaB\\frac b2=IabB\\] With \\(A=ab\\): \\[\\tau_{max}=IAB\\] If the field makes an angle θ with the normal to the loop, the distance becomes \\(\\frac b2\\sin\\theta\\) and \\[\\tau=IAB\\sin\\theta\\] It is maximum at 90° and zero at 0°.",
     "Lecture"
    ],
    [
     "A rectangular coil of dimensions 5.40 cm × 8.50 cm consists of 25 turns of wire and carries a current of 15.0 mA. A 0.350-T magnetic field is applied parallel to the plane of the coil. (a) Calculate the magnitude of its magnetic dipole moment. (b) What is the magnitude of the torque acting on the loop?",
     "Area: \\(A=(0.0540)(0.0850)=4.59\\times10^{-3}\\ \\mathrm{m^2}\\). (a) \\[\\mu=NIA\\] \\[=(25)(15.0\\times10^{-3})(4.59\\times10^{-3})\\] \\[\\mu=1.72\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\] (b) The field is perpendicular to the moment, θ = 90°: \\[\\tau=\\mu B=(1.72\\times10^{-3})(0.350)\\] \\[\\tau=6.02\\times10^{-4}\\ \\mathrm{N\\cdot m}\\]",
     "Book Example 6.4"
    ]
   ],
   "quiz": [
    {
     "q": "Unit of magnetic field",
     "o": [
      [
       "C·m/s",
       "This is the unit of \\(qv\\), only the denominator of \\(B=F/(qv)\\). The force in newtons is missing."
      ],
      [
       "C·s/m",
       "Coulomb times second over metre has no mass or force in it, so it cannot come from \\(B=F/(qv)\\)."
      ],
      [
       "C/kg",
       "This is a charge-to-mass ratio, a property of a particle such as the electron, not of a field."
      ],
      [
       "kg/(C·s)",
       "Correct. \\(\\mathrm{N/(C\\cdot m/s)}\\) with \\(\\mathrm{N}=\\mathrm{kg\\cdot m/s^2}\\) becomes \\(\\mathrm{kg/(C\\cdot s)}\\), which is the tesla."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q81)"
    },
    {
     "q": "In the formula \\(\\vec F=q\\vec v\\times\\vec B\\):",
     "o": [
      [
       "\\(\\vec F\\) must be perpendicular to \\(\\vec v\\) but not necessarily to \\(\\vec B\\)",
       "A cross product is perpendicular to both of its vectors, so the force is always perpendicular to \\(\\vec B\\) too."
      ],
      [
       "\\(\\vec F\\) must be perpendicular to \\(\\vec B\\) but not necessarily to \\(\\vec v\\)",
       "The force is always perpendicular to the velocity too. That is why the magnetic force does no work."
      ],
      [
       "\\(\\vec v\\) must be perpendicular to \\(\\vec B\\) but not necessarily to \\(\\vec F\\)",
       "It is the reverse: \\(\\vec v\\) may make any angle with \\(\\vec B\\), but it is always perpendicular to \\(\\vec F\\)."
      ],
      [
       "all three vectors must be mutually perpendicular",
       "This is the bank's key, but it is wrong ‡: \\(\\vec v\\) and \\(\\vec B\\) may make any angle, for example \\(37^\\circ\\) in Sheet 6 Q1. It is true only at \\(\\theta=90^\\circ\\)."
      ],
      [
       "\\(\\vec F\\) must be perpendicular to both \\(\\vec v\\) and \\(\\vec B\\)",
       "Correct. It is the slide's sentence: by definition of the cross product, F is perpendicular to both v and B."
      ]
     ],
     "a": 4,
     "src": "Book Chapter 6 MCQ 2 (question bank Q82 without choice E)"
    },
    {
     "q": "An electron (charge = \\(-1.6\\times10^{-19}\\ \\mathrm{C}\\)) is moving at \\(3\\times10^5\\ \\mathrm{m/s}\\) in the positive x direction. A magnetic field of 0.8 T is in the positive z direction. The magnetic force on the electron is:",
     "o": [
      [
       "\\(4\\times10^{-14}\\ \\mathrm{N}\\), in the positive z direction",
       "The z axis is the direction of the field itself. The force is always perpendicular to the field, so it cannot be along z."
      ],
      [
       "\\(4\\times10^{-14}\\ \\mathrm{N}\\), in the negative z direction",
       "This is antiparallel to the field. A magnetic force has no part along the field line, in either sense."
      ],
      [
       "\\(4\\times10^{-14}\\ \\mathrm{N}\\), in the positive y direction",
       "Correct. \\(qvB=3.84\\times10^{-14}\\ \\mathrm{N}\\). The right hand gives \\(-y\\) for a positive charge, and the electron is negative, so \\(+y\\)."
      ],
      [
       "\\(4\\times10^{-14}\\ \\mathrm{N}\\), in the negative y direction",
       "This is the direction for a proton. The sign of the electron was forgotten, so the direction was not reversed."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q85)"
    },
    {
     "q": "The force on a current-carrying wire in a magnetic field is equal to zero when",
     "o": [
      [
       "the current is parallel to the field lines.",
       "Correct. The angle between the current and the field is then \\(\\theta=0\\), and \\(F_B=ILB\\sin0=0\\)."
      ],
      [
       "the current is at a 30° angle with respect to the field lines.",
       "\\(\\sin30^\\circ=0.5\\), so the wire still feels half of the maximum force."
      ],
      [
       "the current is at a 60° angle with respect to the field lines.",
       "\\(\\sin60^\\circ=0.87\\), so the force is 87% of the maximum, far from zero."
      ],
      [
       "the current is perpendicular to the field lines.",
       "This is the opposite case: \\(\\sin90^\\circ=1\\) gives the strongest force, \\(ILB\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q87)"
    },
    {
     "q": "A proton travels at a speed of \\(5\\times10^7\\ \\mathrm{m/s}\\) through a 1.0-T magnetic field. What is the magnitude of the magnetic force which acts on the proton if the angle between the proton's velocity and the magnetic field vector is 30°?",
     "o": [
      [
       "\\(2\\times10^{-14}\\ \\mathrm{N}\\)",
       "Both the digit and the power are off. The product \\(qvB\\sin30^\\circ\\) is \\(4\\times10^{-12}\\ \\mathrm{N}\\), 200 times larger."
      ],
      [
       "\\(4\\times10^{-14}\\ \\mathrm{N}\\)",
       "The digit 4 is right but the power is not: \\(10^{-19}\\times10^{7}=10^{-12}\\), and \\(1.6\\times5\\times0.5=4\\)."
      ],
      [
       "\\(2\\times10^{-12}\\ \\mathrm{N}\\)",
       "This halves the force twice. \\(qvB=8\\times10^{-12}\\ \\mathrm{N}\\) is multiplied by \\(\\sin30^\\circ=0.5\\) only once."
      ],
      [
       "\\(4\\times10^{-12}\\ \\mathrm{N}\\)",
       "Correct. \\(F_B=(1.6\\times10^{-19})(5\\times10^7)(1.0)(0.5)=4\\times10^{-12}\\ \\mathrm{N}\\), where 0.5 is the sine of 30°."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q88)"
    },
    {
     "q": "A loop of wire carrying a current of 2.0 A is in the shape of a right triangle with two equal sides, each 15 cm long. A 0.7 T uniform magnetic field is parallel to the hypotenuse. The resultant magnetic force on the two equal sides has a magnitude of:",
     "o": [
      [
       "0",
       "Correct. Each side feels \\(ILB\\sin45^\\circ=0.148\\ \\mathrm{N}\\), one out of the page and the other into it, so the two cancel."
      ],
      [
       "0.21 N",
       "This is \\(ILB=(2.0)(0.15)(0.7)\\) for one side perpendicular to the field. The sides are at \\(45^\\circ\\), and there are two of them."
      ],
      [
       "0.30 N",
       "This is \\(ILB\\) with the length of the hypotenuse, 0.212 m, as if the field were perpendicular to it. The field is parallel to it."
      ],
      [
       "0.41 N",
       "This is close to adding 0.21 N twice. The two forces are smaller than that, and they are opposite, so they do not add."
      ],
      [
       "0.51 N",
       "This is 0.21 N + 0.30 N, one equal side plus the hypotenuse, each taken as perpendicular to the field. The hypotenuse is parallel to the field and feels no force."
      ]
     ],
     "a": 0,
     "src": "Book Chapter 6 MCQ 4"
    },
    {
     "q": "A proton travels with a speed of \\(3\\times10^6\\ \\mathrm{m/s}\\) at an angle of 37.0° with the direction of a magnetic field of 0.300 T in the +y direction. What is the magnitude of the magnetic force on the proton?",
     "o": [
      [
       "\\(1.15\\times10^{-13}\\ \\mathrm{N}\\)",
       "This uses \\(\\cos37^\\circ\\). A cross product has the sine of the angle between the two vectors."
      ],
      [
       "\\(8.67\\times10^{-14}\\ \\mathrm{N}\\)",
       "Correct. The law is charge times speed times field times sine: \\((1.6\\times10^{-19})(3\\times10^6)(0.300)\\sin37^\\circ=8.67\\times10^{-14}\\ \\mathrm{N}\\)."
      ],
      [
       "\\(1.44\\times10^{-13}\\ \\mathrm{N}\\)",
       "This is \\(qvB\\), the maximum force at \\(90^\\circ\\). The factor \\(\\sin37^\\circ=0.602\\) is missing."
      ],
      [
       "\\(2.89\\times10^{-13}\\ \\mathrm{N}\\)",
       "This is \\(qv\\sin37^\\circ\\). The field, 0.300 T, was left out of the product."
      ]
     ],
     "a": 1,
     "src": "Sheet 6, Q1 (a)"
    },
    {
     "q": "A proton moving at \\(4\\times10^6\\ \\mathrm{m/s}\\) through a magnetic field of 1.70 T experiences a magnetic force of magnitude \\(8.2\\times10^{-13}\\ \\mathrm{N}\\). What is the angle between the proton's velocity and the field?",
     "o": [
      [
       "\\(37.0^\\circ\\)",
       "This is \\(\\tan^{-1}(0.754)\\). The force law gives the sine of the angle, not the tangent."
      ],
      [
       "\\(41.1^\\circ\\) or \\(139^\\circ\\)",
       "This starts from \\(\\cos^{-1}(0.754)=41.1^\\circ\\). It would be right only if the law were \\(qvB\\cos\\theta\\)."
      ],
      [
       "\\(48.9^\\circ\\) or \\(131^\\circ\\)",
       "Correct. \\(\\sin\\theta=F_B/(qvB)=0.754\\), and both \\(48.9^\\circ\\) and \\(180^\\circ-48.9^\\circ\\) have this sine."
      ],
      [
       "\\(75.4^\\circ\\)",
       "The number 0.754 is the sine of the angle. It was read as the angle itself instead of taking \\(\\sin^{-1}\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 6, Q4"
    },
    {
     "q": "A wire having a mass per unit length of 0.5 g/cm carries a 2.00-A current horizontally to the south. What is the magnitude of the magnetic field needed to lift this wire vertically upward?",
     "o": [
      [
       "2.45 T",
       "This takes \\(0.5\\ \\mathrm{g/cm}\\) as \\(0.5\\ \\mathrm{kg/m}\\). The right change gives \\(0.05\\ \\mathrm{kg/m}\\)."
      ],
      [
       "0.025 T",
       "This is \\((m/L)/I\\) without \\(g\\). The magnetic force must equal the weight \\(mg\\), not the mass."
      ],
      [
       "0.98 T",
       "This multiplies the weight per metre, 0.49 N/m, by the current. \\(ILB=mg\\) means that it is divided by the current."
      ],
      [
       "0.245 T",
       "Correct. \\(B=(m/L)g/I=(0.05)(9.80)/2.00=0.245\\ \\mathrm{T}\\), with the field perpendicular to the wire."
      ]
     ],
     "a": 3,
     "src": "Sheet 6, Q5"
    },
    {
     "q": "A wire carries a steady current of 2.40 A. A straight section of the wire is 0.750 m long and lies along the x-axis within a uniform magnetic field, \\(\\vec B=1.6\\,\\hat k\\ \\mathrm{T}\\). If the current is in the +x direction, what is the magnetic force on the section of the wire?",
     "o": [
      [
       "\\(+2.88\\,\\hat j\\ \\mathrm{N}\\)",
       "The size is right but the sign is reversed: \\(\\hat i\\times\\hat k=-\\hat j\\). It is \\(\\hat k\\times\\hat i\\) that gives \\(+\\hat j\\)."
      ],
      [
       "\\(-2.88\\,\\hat j\\ \\mathrm{N}\\)",
       "Correct. \\(ILB=2.88\\ \\mathrm{N}\\); fingers along \\(+x\\), curl out of the page, thumb down the page, \\(-y\\)."
      ],
      [
       "\\(-2.88\\,\\hat k\\ \\mathrm{N}\\)",
       "The z axis is the line of the field. The force on a wire is always perpendicular to the field."
      ],
      [
       "\\(+2.88\\,\\hat i\\ \\mathrm{N}\\)",
       "The x axis is the line of the current. The force on a wire is always perpendicular to the current."
      ]
     ],
     "a": 1,
     "src": "Sheet 6, Q6"
    },
    {
     "q": "A small bar magnet is suspended in a uniform 0.250-T magnetic field. The maximum torque experienced by the bar magnet is \\(4.6\\times10^{-3}\\ \\mathrm{N\\cdot m}\\). Calculate the magnetic moment of the bar magnet.",
     "o": [
      [
       "\\(1.84\\times10^{-2}\\ \\mathrm{A\\cdot m^2}\\)",
       "Correct. The torque is maximum when \\(\\sin\\theta=1\\), so the moment is \\(\\mu=\\tau_{max}/B=4.6\\times10^{-3}/0.250\\)."
      ],
      [
       "\\(1.15\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\)",
       "This multiplies the torque by the field. From \\(\\tau=\\mu B\\) the moment is the torque <b>divided</b> by the field."
      ],
      [
       "\\(54.3\\ \\mathrm{A\\cdot m^2}\\)",
       "This is the fraction upside down, field over torque: \\(B/\\tau=0.250/(4.6\\times10^{-3})\\)."
      ],
      [
       "\\(4.6\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\)",
       "This repeats the torque as if the field were 1 T. The field is 0.250 T, so the moment is four times this number."
      ]
     ],
     "a": 0,
     "src": "Sheet 6, Q8"
    },
    {
     "q": "A wire is formed into a circle having a diameter of 10.0 cm and placed in a uniform magnetic field of 3.0 mT. The wire carries a current of 5.0 A. Find the maximum torque on the wire.",
     "o": [
      [
       "\\(4.71\\times10^{-4}\\ \\mathrm{N\\cdot m}\\)",
       "This puts the diameter 0.10 m in the place of the radius, so the area and the torque are four times too large."
      ],
      [
       "\\(3.75\\times10^{-5}\\ \\mathrm{N\\cdot m}\\)",
       "The \\(\\pi\\) of the circle's area was forgotten: the area is \\(\\pi r^2\\), not \\(r^2\\)."
      ],
      [
       "\\(1.18\\times10^{-4}\\ \\mathrm{N\\cdot m}\\)",
       "Correct. The radius is 0.050 m and there is one turn: \\(\\tau_{max}=IAB=(5.0)\\,\\pi(0.050)^2(3.0\\times10^{-3})=118\\ \\mathrm{\\mu N\\cdot m}\\)."
      ],
      [
       "\\(1.18\\times10^{-2}\\ \\mathrm{N\\cdot m}\\)",
       "This uses the misprint \\(\\pi(0.5)^2\\) for the area. Half of 10.0 cm is 5.0 cm = 0.05 m."
      ]
     ],
     "a": 2,
     "src": "Sheet 6, Q9"
    },
    {
     "q": "A proton moves up the page (\\(+y\\)) in a field directed to the left (\\(-x\\)). What is the direction of the magnetic force?",
     "o": [
      [
       "\\(+z\\) (out of the page)",
       "Correct. Fingers up, curl to the left, the thumb points toward you. By the cycle, \\(\\hat j\\times(-\\hat i)=+\\hat k\\)."
      ],
      [
       "\\(-z\\) (into the page)",
       "This is the direction for an electron, or for a field to the right: \\(\\hat j\\times\\hat i=-\\hat k\\)."
      ],
      [
       "\\(+x\\) (to the right)",
       "This is opposite to the field, on the same line. The force must be perpendicular to the field."
      ],
      [
       "\\(-y\\) (down the page)",
       "This is opposite to the velocity. A magnetic force is perpendicular to the velocity and never slows the particle down."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "A charged particle moves in a circle perpendicular to a uniform field. Its speed is doubled and the field is the same. What happens to the radius r and the period T?",
     "o": [
      [
       "r stays the same and T is halved",
       "This would need a fixed circle. The radius \\(r=mv/(qB)\\) grows with the speed, so the circle does change."
      ],
      [
       "r doubles and T doubles",
       "The radius part is right, but \\(T=2\\pi m/(qB)\\) has no speed in it, so the period cannot double."
      ],
      [
       "r is halved and T stays the same",
       "The period part is right, but the speed is in the numerator of \\(r=mv/(qB)\\), so the radius grows."
      ],
      [
       "r doubles and T stays the same",
       "Correct. \\(r=mv/(qB)\\) is proportional to the speed, and \\(T=2\\pi m/(qB)\\) does not depend on it."
      ]
     ],
     "a": 3
    },
    {
     "q": "An electron (\\(m=9.11\\times10^{-31}\\ \\mathrm{kg}\\)) moves at \\(4.0\\times10^6\\ \\mathrm{m/s}\\) perpendicular to a uniform field of \\(2.0\\times10^{-3}\\ \\mathrm{T}\\). The radius of its circle is:",
     "o": [
      [
       "0.57 cm",
       "This is half of the right value, as if the formula had a 2 in the denominator. \\(r=mv/(qB)\\) has no 2."
      ],
      [
       "1.14 cm",
       "Correct. Put the electron mass in the radius law: \\(r=\\frac{(9.11\\times10^{-31})(4.0\\times10^6)}{(1.6\\times10^{-19})(2.0\\times10^{-3})}=0.0114\\ \\mathrm{m}\\)."
      ],
      [
       "7.16 cm",
       "This is the circumference \\(2\\pi r\\). The question asks for the radius only."
      ],
      [
       "20.9 m",
       "This uses the mass of a proton. An electron is about 1833 times lighter, so its circle is much smaller."
      ]
     ],
     "a": 1
    },
    {
     "q": "A coil of 50 turns, \\(0.20\\ \\mathrm{m}\\times0.10\\ \\mathrm{m}\\), carries 3.0 A in a 0.40 T field that makes 30° with the <b>plane</b> of the coil. The torque is:",
     "o": [
      [
       "\\(0.60\\ \\mathrm{N\\cdot m}\\)",
       "This uses \\(\\sin30^\\circ\\). The angle in the law is measured from the normal, and it is \\(90^\\circ-30^\\circ=60^\\circ\\)."
      ],
      [
       "\\(1.20\\ \\mathrm{N\\cdot m}\\)",
       "This is \\(NIAB\\), the maximum, which needs the field parallel to the plane. Here it is tilted by \\(30^\\circ\\)."
      ],
      [
       "\\(1.04\\ \\mathrm{N\\cdot m}\\)",
       "Correct. The angle from the normal is \\(\\theta=60^\\circ\\), and all 50 turns count: \\((50)(3.0)(0.020)(0.40)\\sin60^\\circ=1.04\\ \\mathrm{N\\cdot m}\\)."
      ],
      [
       "\\(0.021\\ \\mathrm{N\\cdot m}\\)",
       "This is the torque on a single turn. The coil has 50 turns, and N multiplies the result."
      ]
     ],
     "a": 2
    },
    {
     "q": "A steady magnetic field can increase the kinetic energy of a charged particle that moves in it.",
     "o": [
      [
       "True",
       "To gain kinetic energy the particle needs work done on it, and \\(W=Fx\\cos90^\\circ=0\\) for the magnetic force."
      ],
      [
       "False",
       "Correct. The force is perpendicular to the displacement, so it does no work. It changes the direction of the velocity, not its size."
      ]
     ],
     "a": 1
    },
    {
     "q": "A field of 0.02 T is the same as 200 G.",
     "o": [
      [
       "True",
       "Correct. One tesla is ten thousand gauss, \\(1\\ \\mathrm{T}=10^4\\ \\mathrm{G}\\), so \\(0.02\\times10^4=200\\ \\mathrm{G}\\)."
      ],
      [
       "False",
       "Check the conversion: multiply tesla by \\(10^4\\) to get gauss, and \\(0.02\\times10^4\\) is exactly 200."
      ]
     ],
     "a": 0
    },
    {
     "q": "An <b>electron</b> moves in the \\(+x\\) direction in a field directed along \\(+y\\). The magnetic force on it is along:",
     "o": [
      [
       "\\(+z\\) (out of the page)",
       "This is the force on a positive charge, \\(\\hat i\\times\\hat j=+\\hat k\\). The electron is negative, so it must be reversed."
      ],
      [
       "\\(+y\\) (up the page)",
       "This is the direction of the field. The force is perpendicular to the field for any charge."
      ],
      [
       "\\(-z\\) (into the page)",
       "Correct. The right hand gives \\(+z\\) for a positive charge; the electron's force is opposite, \\(-z\\)."
      ],
      [
       "\\(-x\\) (backward)",
       "This is opposite to the velocity. The magnetic force is always perpendicular to the velocity."
      ]
     ],
     "a": 2
    },
    {
     "q": "A straight wire 0.60 m long carries 4.0 A in a uniform field of 0.30 T. The magnetic force on it is 0.36 N. The angle between the current and the field is:",
     "o": [
      [
       "\\(0^\\circ\\)",
       "At \\(0^\\circ\\) the current is parallel to the field and the force is zero, but here it is 0.36 N."
      ],
      [
       "\\(30^\\circ\\)",
       "Correct. The maximum force would be \\(ILB=0.72\\ \\mathrm{N}\\), so \\(\\sin\\theta=0.36/0.72=0.5\\) and \\(\\theta=30^\\circ\\)."
      ],
      [
       "\\(60^\\circ\\)",
       "\\(\\cos60^\\circ=0.5\\), so this comes from using the cosine. With \\(\\sin60^\\circ\\) the force would be 0.62 N."
      ],
      [
       "\\(90^\\circ\\)",
       "At \\(90^\\circ\\) the force would be the full \\(ILB=0.72\\ \\mathrm{N}\\), twice the force given."
      ]
     ],
     "a": 1
    },
    {
     "q": "Unit of magnetic field is:",
     "o": [
      [
       "C.m/s",
       "Coulomb times metre per second is the unit of \\(qv\\), only the denominator of \\(B=F/(qv)\\). The newton is missing."
      ],
      [
       "C.s/m",
       "There is no newton in it, and the second and metre are in the wrong places. \\(B=F/(qv)\\) gives \\(\\mathrm{N\\,s/(C\\,m)}\\)."
      ],
      [
       "C/kg",
       "Coulomb per kilogram is a charge-to-mass ratio, a property of a particle and not a field."
      ],
      [
       "N/A.m",
       "Correct. From \\(F_B=ILB\\sin\\theta\\), \\(B=F/(IL)\\), so \\(1\\ \\mathrm{T}=1\\ \\mathrm{N/(A\\cdot m)}\\) (L7, unit of the magnetic field)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Magnetic force is zero when velocity v is parallel or antiparallel to magnetic field B.",
     "o": [
      [
       "True",
       "Correct. \\(F_B=|q|vB\\sin\\theta\\). For \\(\\theta=0\\) or \\(180^\\circ\\), \\(\\sin\\theta=0\\) and the force is zero (L7, magnetic force on a charge)."
      ],
      [
       "False",
       "The force would be different from zero only if \\(\\sin\\theta\\ne0\\), that is if the velocity had a part perpendicular to the field."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The force on a current-carrying wire in a magnetic field is the strongest when the current is parallel to the field lines.",
     "o": [
      [
       "True",
       "Parallel is the case of no force at all, because \\(\\sin0=0\\). The maximum \\(ILB\\) needs a right angle."
      ],
      [
       "False",
       "Correct. \\(F_B=ILB\\sin\\theta\\). Parallel means \\(\\theta=0\\) and the force is <b>zero</b>. It is strongest at \\(\\theta=90^\\circ\\), when the current is perpendicular to the field (L7, force on a wire; question bank Q86, Q87)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Magnetic force acts on a charged particle only when the particle is in motion.",
     "o": [
      [
       "True",
       "Correct. \\(F_B=|q|vB\\sin\\theta\\): with \\(v=0\\) the force is zero (L7, differences between electric and magnetic forces)."
      ],
      [
       "False",
       "The electric force acts on a charge at rest, the magnetic force does not. That is one of the differences listed in the lecture."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "A Tesla is the same as (N/A.m).",
     "o": [
      [
       "True",
       "Correct. \\(B=\\frac F{IL}\\) gives \\(1\\ \\mathrm{T}=1\\ \\mathrm{N/(A\\cdot m)}\\) (L7, unit of the magnetic field)."
      ],
      [
       "False",
       "The other form, \\(\\mathrm{N/(C\\cdot m/s)}\\), is the same unit, because a coulomb per second is an ampere."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The unit of magnetic field is:",
     "o": [
      [
       "\\(\\mathrm{N/(C\\,m/s^2)}\\)",
       "One second too many. From \\(B=F/(qv)\\) the unit is \\(\\mathrm{N/(C\\,m/s)}\\), with s and not s²."
      ],
      [
       "\\(\\mathrm{N/(A.m)}\\)",
       "Correct. \\(B=\\frac{F}{IL}\\), so the unit is \\(\\mathrm{N/(A\\cdot m)}\\), called the tesla (L7, unit of the magnetic field)."
      ],
      [
       "\\(\\mathrm{N.A/m}\\)",
       "The ampere must be in the denominator with the metre, since the force is divided by both I and L."
      ],
      [
       "\\(\\mathrm{N/(C^2.m/s)}\\)",
       "The charge appears once in \\(F=qvB\\), so the coulomb cannot be squared."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "An electron is accelerated through 2400 V from rest and then enters a uniform 1.9T magnetic field. The maximum value of the magnetic force is:",
     "o": [
      [
       "\\(7.9\\times10^{-12}\\ \\mathrm{N}\\)",
       "This is the answer of the lecture example, where the field is 1.70 T. In this question the field is 1.9 T."
      ],
      [
       "\\(8.8\\times10^{-12}\\ \\mathrm{N}\\)",
       "Correct. \\(\\frac12mv^2=e\\Delta V\\) gives \\(v=\\sqrt{\\frac{2e\\Delta V}{m}}=2.90\\times10^7\\ \\mathrm{m/s}\\). Then \\(F_{max}=evB=1.6\\times10^{-19}\\times2.90\\times10^7\\times1.9=8.8\\times10^{-12}\\ \\mathrm{N}\\) (L7, force on a moving charge, the 2400 V electron example)."
      ],
      [
       "\\(6.7\\times10^{-12}\\ \\mathrm{N}\\)",
       "This force would need \\(v=2.2\\times10^7\\ \\mathrm{m/s}\\), which matches about 1380 V and not 2400 V."
      ],
      [
       "\\(9.4\\times10^{-12}\\ \\mathrm{N}\\)",
       "This is above the maximum: with \\(\\sin\\theta=1\\) the force \\(evB\\) is only \\(8.8\\times10^{-12}\\ \\mathrm{N}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "An electron is moving north in a region where the magnetic field is south. The magnetic force exerted on the electron is zero.",
     "o": [
      [
       "True",
       "Correct. The velocity is antiparallel to the field, \\(\\theta=180^\\circ\\), so \\(F_B=|q|vB\\sin180^\\circ=0\\) (L7, magnetic force on a charge; question bank Q83)."
      ],
      [
       "False",
       "A force would appear only if the velocity had a part across the field, for example toward the east. North and south lie on one line."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The force on a current-carrying wire in a magnetic field is equal to zero when the current is perpendicular to the field lines.",
     "o": [
      [
       "True",
       "The statement gives the condition of the largest force, \\(ILB\\), and calls it zero."
      ],
      [
       "False",
       "Correct. \\(F_B=ILB\\sin\\theta\\). Perpendicular means \\(\\sin90^\\circ=1\\) and the force is <b>maximum</b>. It is zero when the current is parallel to the field (L7, force on a wire; question bank Q87)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The units of magnetic dipole moment are:",
     "o": [
      [
       "ampere",
       "The ampere is only the current. The area of the loop must be multiplied in."
      ],
      [
       "ampere·meter",
       "Ampere times metre is the unit of \\(IL\\) in the force on a wire. A loop needs an area, m²."
      ],
      [
       "ampere·meter²",
       "Correct. \\(\\mu=NIA\\): current times area, so the unit is \\(\\mathrm{A\\cdot m^2}\\) (L7, magnetic dipole moment; question bank Q84)."
      ],
      [
       "ampere/meter",
       "The area multiplies the current in the formula, so the metre cannot be in the denominator."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "An electron is moving north in a region where the magnetic field is south. The magnetic force exerted on the electron is:",
     "o": [
      [
       "zero",
       "Correct. North and south are antiparallel: \\(\\theta=180^\\circ\\) and \\(F_B=|q|vB\\sin180^\\circ=0\\) (L7, magnetic force on a charge; question bank Q83)."
      ],
      [
       "up",
       "An upward or downward force needs v and B to make an angle that is not 0 or 180° in the horizontal plane."
      ],
      [
       "down",
       "For an electron going north, down would need a field toward the west. Here \\(\\vec v\\times\\vec B=0\\), so no direction exists."
      ],
      [
       "east",
       "A force toward the east would need a vertical field. A field along the line of motion gives no force."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The force on a current-carrying wire in a magnetic field is the strongest when:",
     "o": [
      [
       "the current is parallel to the field lines.",
       "Here \\(\\sin0=0\\) and there is no force at all. It is the weakest case."
      ],
      [
       "the current is at a 30° angle with respect to the field lines.",
       "\\(\\sin30^\\circ=0.5\\), so the force is only half of the maximum."
      ],
      [
       "the current is at a 60° angle with respect to the field lines.",
       "\\(\\sin60^\\circ=0.87\\), so the force is 87% of the maximum, still not the strongest."
      ],
      [
       "the current is perpendicular to the field lines.",
       "Correct. \\(F_B=ILB\\sin\\theta\\) has its largest value \\(ILB\\) at \\(\\theta=90^\\circ\\) (L7, force on a wire; question bank Q86)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "What is the magnetic moment of a rectangular loop of 120 turns that carries 6A if its dimensions are 4 cm, and 8 cm?",
     "o": [
      [
       "\\(0.23\\ \\mathrm{A.m^2}\\)",
       "Ten times too small, a slip in changing square centimetres to square metres. \\(A=32\\ \\mathrm{cm^2}=3.2\\times10^{-3}\\ \\mathrm{m^2}\\), and \\(720\\times3.2\\times10^{-3}=2.3\\)."
      ],
      [
       "\\(2.3\\ \\mathrm{A.m^2}\\)",
       "Correct. \\(\\mu=NIA=120\\times6\\times(0.04\\times0.08)=2.3\\ \\mathrm{A\\cdot m^2}\\) (L7, magnetic dipole moment; question bank Q89)."
      ],
      [
       "\\(23\\ \\mathrm{A.m^2}\\)",
       "Ten times too large, a wrong change from cm² to m². One cm² is \\(10^{-4}\\ \\mathrm{m^2}\\)."
      ],
      [
       "\\(230\\ \\mathrm{A.m^2}\\)",
       "This comes from dividing the area in cm² by 100 instead of 10 000."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "Torque(τ) is the force to rotate an object about some axis.",
     "o": [
      [
       "True",
       "Correct. True as the course writes it: this is the slide's sentence word for word (L7, torque on a current loop). ‡ Strictly, torque is not a force but the turning effect of a force, \\(\\tau=Fr\\), measured in N·m, so another marker could argue for False. Follow the slide."
      ],
      [
       "False",
       "The statement is copied from the slide, so False goes against the course's wording, even though strict physics calls torque the turning effect of a force."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 8,
   "title": "Sources of the Magnetic Field and the Solenoid",
   "notes": [
    {
     "h": "What this lecture covers, and what the exam takes",
     "pts": [
      "The origin of the magnetic field is <b>moving charges</b>. Lecture 7 asked what a field does to a charge or a wire; this lecture asks what <b>makes</b> the field.",
      "<b>Core part (slides and every final):</b> the solenoid, \\(B=\\mu_0\\frac{N}{L}I\\). Each of the five final papers has exactly one choose question on this formula.",
      "<b>Book part (Chapter 7, not in the newer slides, not asked in the five papers):</b> moving charge, current element (Biot-Savart), straight wire, two parallel wires, circular loop. Learn the solenoid first, then these.",
      "The book's plan: the law of <b>Biot and Savart</b> gives the field at a point from a small current element; adding the elements gives the total field of a current distribution; then the force between two current-carrying conductors, which leads to the <b>definition of the ampere</b>.",
      "The introduction also names <b>Ampère's law</b>, useful for the field of a highly symmetric configuration carrying a steady current. The chapter never writes its equation; it is \\(\\oint \\vec B\\cdot d\\vec l=\\mu_0 I\\). ‡",
      "One constant is in every formula here: the <b>permeability of free space</b>, \\(\\mu_0=4\\pi\\times10^{-7}\\ \\mathrm{T\\,m/A}\\). The unit can also be written \\(\\mathrm{Wb/(A\\,m)}\\); the two are the same."
     ]
    },
    {
     "h": "The magnetic field of a solenoid",
     "pts": [
      "<b>Solenoid:</b> a coil of wire that acts as a magnet when an electric current flows through it. It is a <b>cylindrical coil of wire</b>.",
      "<b>Inside the solenoid, near the center:</b> \\[B_s=\\mu_0 nI=\\mu_0\\frac{N}{L}I\\]",
      "<b>Outside the solenoid:</b> \\(B_s=0\\). (This is the ideal long solenoid; a real one has a very weak field outside. ‡)",
      "<b>The symbols:</b> \\(B_s\\) is the magnetic field anywhere within the solenoid, in tesla (T). \\(\\mu_0\\) is the permeability of free space. \\(n\\) is the number of coils (turns) per meter. \\(N\\) is the total number of turns. \\(L\\) is the length of the solenoid in meters. \\(I\\) is the current passing through it in amperes.",
      "<b>The figure:</b> the field lines inside are straight, parallel and close together (strong, uniform field). They spread out at the ends and return around the outside, like the lines of a bar magnet.",
      "<b>Direction (right hand):</b> curl the fingers with the current around the turns; the thumb points along \\(\\vec B\\) inside. In the cut view, current goes into the page (×) on the left side and comes out (dot) on the right side, so \\(\\vec B\\) inside points down.",
      "<b>What changes B:</b> it grows with \\(N\\) and with \\(I\\), and falls when the same turns are spread over a longer \\(L\\). The radius of the coil is <b>not</b> in the formula."
     ],
     "formula": [
      "B = μ0 n I = μ0 (N / L) I      inside",
      "B = 0                          outside",
      "I = B L / (μ0 N)",
      "N = B L / (μ0 I)",
      "n = N / L      tight winding: n = 1 / d (d = wire diameter)",
      "μ0 = 4π × 10^-7 T.m/A"
     ],
     "fig": [
      "ph-solenoid-field",
      "ph-solenoid-calc"
     ],
     "figAt": {
      "ph-solenoid-field": 5,
      "ph-solenoid-calc": 6
     },
     "figH": {
      "ph-solenoid-field": "Inside a solenoid: the lines, the cut view and your right hand",
      "ph-solenoid-calc": "Turns, length, current: what changes B?"
     }
    },
    {
     "h": "Solenoid: the two lecture examples (7.1 and 7.2)",
     "pts": [
      "<b>Example 7.1.</b> What current in a solenoid 15 cm long wound with 100 turns would produce a magnetic field equal to that of the earth, which is \\(5.1\\times10^{-5}\\ \\mathrm{T}\\)?<br><b>Given:</b> \\(B=5.1\\times10^{-5}\\ \\mathrm{T}\\), \\(N=100\\), \\(L=0.15\\ \\mathrm{m}\\).",
      "<b>Solution 7.1.</b> Law: \\(B=\\mu_0\\frac{N}{L}I\\), so \\[I=\\frac{BL}{\\mu_0N}\\] \\[I=\\frac{5.1\\times10^{-5}\\times0.15}{4\\pi\\times10^{-7}\\times100}\\] \\[I=6.1\\times10^{-2}\\ \\mathrm{A}\\]",
      "<b>Example 7.2.</b> A solenoid is formed by tightly winding a single layer of wire. The wire is 1.0 mm in diameter. What is the magnitude of the magnetic field inside the solenoid when there is a current of 0.081 A in the windings?",
      "<b>The idea of 7.2:</b> no \\(N\\) and no \\(L\\) are given. The turns touch, so each turn takes a length equal to the wire diameter: \\[\\frac{N}{L}=\\frac{1}{d}=\\frac{1}{10^{-3}}=1000\\ \\text{turns/m}\\]",
      "<b>Solution 7.2.</b> \\[B=4\\pi\\times10^{-7}\\times1000\\times0.081\\] \\[B=1.02\\times10^{-4}\\ \\mathrm{T}\\] ‡ The slide and the book print \\(1.02\\times10^{-2}\\ \\mathrm{T}\\); the power of ten is a slip, their own numbers give \\(10^{-4}\\).",
      "<b>In the exam (January 2024/2025)</b> this question came with \\(1.02\\times10^{-2}\\ \\mathrm{T}\\) as the only choice that begins with 1.02. Mark it, because it is the slide's answer. If you write the solution yourself, or if \\(1.02\\times10^{-4}\\ \\mathrm{T}\\) is among the choices, the right value is \\(1.02\\times10^{-4}\\ \\mathrm{T}\\). ‡"
     ]
    },
    {
     "h": "Solenoid: Sheet 7 and the question bank, solved",
     "pts": [
      "<b>Sheet 7 (also in Sheet 6, and Q6 of the book's Sheet 7).</b> What current is required in the windings of a long solenoid that has 1000 turns uniformly distributed over a length of 0.400 m, to produce at the center of the solenoid a magnetic field of magnitude \\(1.00\\times10^{-4}\\ \\mathrm{T}\\)?<br>‡ The question prints \\(1.00\\times10^{4}\\ \\mathrm{T}\\), a lost minus sign: the sheet's own solution uses \\(10^{-4}\\). As printed it would need over 3 million amperes.",
      "<b>Solution.</b> Given \\(N=1000\\), \\(L=0.400\\ \\mathrm{m}\\), \\(B=1.00\\times10^{-4}\\ \\mathrm{T}\\). \\[I=\\frac{BL}{\\mu_0N}\\] \\[I=\\frac{1.00\\times10^{-4}\\times0.400}{4\\pi\\times10^{-7}\\times1000}\\] \\[I=0.0318\\ \\mathrm{A}=31.8\\ \\mathrm{mA}\\]",
      "<b>Question bank Q90.</b> 500 turns, 0.10 m long, 4.0 A. \\[B=4\\pi\\times10^{-7}\\times\\frac{500}{0.10}\\times4.0\\] \\[B=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\] Choice D. This question came in January 2025/2026, August 2022/2023 and January 2022/2023.",
      "<b>Question bank Q91.</b> 15 cm, 100 turns, \\(5.1\\times10^{-5}\\ \\mathrm{T}\\): it is Example 7.1, so \\(I=6.1\\times10^{-2}\\ \\mathrm{A}\\), <b>choice D</b>. ‡ The bank highlights D but prints \"ans A\" under it; the letter A is a misprint (A is \\(3.6\\times10^{-2}\\ \\mathrm{A}\\)). It came in January 2023/2024.",
      "<b>Three steps for every solenoid question:</b> (1) lengths to meters, mT to T; (2) write \\(B=\\mu_0\\frac{N}{L}I\\) and isolate the unknown; (3) substitute, and check the power of ten."
     ]
    },
    {
     "h": "Book 7.2: magnetic field of a moving charge",
     "pts": [
      "A charge creates a magnetic field <b>only when the charge is moving</b>.",
      "<b>Source point:</b> location of the moving charge. <b>Field point:</b> point P where we want to find the field.",
      "<b>Magnitude</b>, for a point charge moving with constant speed: \\[B=\\frac{\\mu_0}{4\\pi}\\frac{q\\,v\\sin\\varphi}{r^2}\\] \\(\\varphi\\) is the angle between \\(\\vec v\\) and \\(\\vec r\\); \\(r\\) is the distance from the charge to P.",
      "<b>Vector form:</b> \\[\\vec B=\\frac{\\mu_0}{4\\pi}\\frac{q\\,\\vec v\\times\\hat r}{r^2}\\] \\(\\hat r=\\vec r/r\\) is the <b>unit</b> vector from the source point to the field point. Handy value: \\(\\frac{\\mu_0}{4\\pi}=10^{-7}\\ \\mathrm{T\\,m/A}\\).",
      "<b>From the figure:</b> \\(\\vec B\\) is perpendicular to the plane that holds \\(\\vec r\\) and \\(\\vec v\\). On the line of motion itself, in front of or behind the charge, \\(\\sin\\varphi=0\\) so \\(B=0\\). At the side, \\(\\varphi=90^\\circ\\) and \\(B\\) is the largest for that distance.",
      "<b>Field lines:</b> circles centered on the line of \\(\\vec v\\) and lying in planes perpendicular to that line.",
      "<b>Right hand rule for a + charge:</b> point the right thumb in the direction of \\(\\vec v\\). Your fingers curl around the charge in the direction of the magnetic field lines. (For a negative charge the direction is opposite. ‡)"
     ],
     "fig": [
      "ph-charge-field"
     ],
     "figAt": {
      "ph-charge-field": 6
     },
     "figH": {
      "ph-charge-field": "Walk around a moving charge: where is B zero?"
     }
    },
    {
     "h": "Book 7.3: a current element and the Biot-Savart law",
     "pts": [
      "The total magnetic field caused by several moving charges is the <b>vector sum</b> of the fields caused by the individual charges.",
      "In a piece of wire of length \\(dl\\) and area \\(A\\), the total moving charge is \\(dQ=nqA\\,dl\\), where here \\(n\\) is the number of charges per unit volume. The moving charges in the element are equivalent to \\(dQ\\) moving with the drift velocity \\(v_d\\).",
      "Put \\(dQ\\) in the moving-charge formula: \\[dB=\\frac{\\mu_0}{4\\pi}\\frac{|dQ|\\,v_d\\sin\\varphi}{r^2}\\] \\[dB=\\frac{\\mu_0}{4\\pi}\\frac{n|q|v_dA\\,dl\\sin\\varphi}{r^2}\\] and since \\(I=nqv_dA\\): \\[dB=\\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\varphi}{r^2}\\]",
      "<b>The Biot-Savart law</b> (add all the elements): \\[\\vec B=\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\vec l\\times\\hat r}{r^2}\\]",
      "<b>Field lines of a current element:</b> the vectors \\(d\\vec B\\) and the lines are like those of a + charge \\(dQ\\) moving in the direction of \\(\\vec v_{drift}\\). They are circles in planes perpendicular to \\(d\\vec l\\) and centered on the line of \\(d\\vec l\\).",
      "<b>From the figure:</b> at a point on one side of the wire \\(d\\vec B\\) comes out of the page, and at a point on the other side it goes into the page."
     ]
    },
    {
     "h": "Book 7.4: magnetic field of a straight current-carrying conductor",
     "pts": [
      "<b>Set-up:</b> a wire of length \\(2a\\) on the y axis, from \\(-a\\) to \\(a\\), current \\(I\\) upward. P is on the x axis at distance \\(x\\). An element \\(dy\\) at height \\(y\\) is at \\(r=\\sqrt{x^2+y^2}\\), and \\[|d\\vec l\\times\\hat r|=dl\\sin\\varphi=dl\\sin(\\pi-\\varphi)=\\frac{x\\,dl}{\\sqrt{x^2+y^2}}\\]",
      "<b>Add the elements:</b> \\[B=\\frac{\\mu_0I}{4\\pi}\\int_{-a}^{a}\\frac{x\\,dy}{(x^2+y^2)^{3/2}}\\] \\[B=\\frac{\\mu_0I}{4\\pi}\\frac{2a}{x\\sqrt{x^2+a^2}}\\]",
      "<b>Long wire</b> (\\(2a\\gg x\\)): \\(\\sqrt{x^2+a^2}\\approx a\\), so \\[B=\\frac{\\mu_0I(2a)}{4\\pi xa}=\\frac{\\mu_0I}{2\\pi x}\\]",
      "<b>Field near a long, straight current-carrying conductor:</b> \\[B=\\frac{\\mu_0I}{2\\pi r}\\] \\(r\\) is the distance from the wire. \\(B\\) falls as \\(1/r\\), not \\(1/r^2\\). Handy: \\(\\frac{\\mu_0}{2\\pi}=2\\times10^{-7}\\).",
      "<b>Direction:</b> in the figure \\(\\vec B\\) at P is into the plane of the figure, perpendicular to the x-y plane. In general: right thumb along \\(I\\), the fingers curl with \\(\\vec B\\) around the wire.",
      "<b>The total magnetic flux through any closed surface is zero</b>, so there are no isolated magnetic charges (magnetic monopoles): any magnetic field line that enters a closed surface must also emerge from that surface."
     ],
     "table": [
      [
       "Electric field lines",
       "Magnetic field lines"
      ],
      [
       "Radiate outward from a + line charge",
       "Encircle the current that acts as their source"
      ],
      [
       "Begin and end at electric charges",
       "Form closed loops and never have end points"
      ]
     ],
     "fig": [
      "ph-wire-element",
      "ph-long-wire"
     ],
     "figAt": {
      "ph-wire-element": 2,
      "ph-long-wire": 4
     },
     "figH": {
      "ph-wire-element": "Add up a straight wire, element by element",
      "ph-long-wire": "Twice as far, half the field"
     }
    },
    {
     "h": "Book 7.5: the force between two parallel conductors, and the ampere",
     "pts": [
      "Two long, straight, parallel wires a distance \\(a\\) apart carry \\(I_1\\) and \\(I_2\\) in the same direction. Wire 2 is the <b>source wire</b>: it makes a field \\(B_2\\) at wire 1, the <b>test wire</b>. \\(\\vec B_2\\) is perpendicular to wire 1.",
      "<b>Derivation</b> (the book writes the separation as \\(r\\) here): \\[B_2=\\frac{\\mu_0I_2}{2\\pi r}\\] \\[F_1=I_1lB_2=\\frac{\\mu_0I_1I_2}{2\\pi r}\\,l\\]",
      "<b>Force per unit length:</b> \\[\\frac{F_B}{l}=\\frac{\\mu_0I_1I_2}{2\\pi r}\\] Both wires feel the same size of force, even when \\(I_1\\neq I_2\\), because the product \\(I_1I_2\\) is the same.",
      "Parallel conductors carrying currents in the <b>same direction attract</b> each other; carrying currents in <b>opposite directions</b> they <b>repel</b> each other.",
      "<b>Definition of the ampere:</b> one ampere is the unvarying current that, if present in each of the two parallel conductors of infinite length and one meter apart in empty space, causes each conductor to experience a force of exactly \\(2\\times10^{-7}\\ \\mathrm{N}\\) per meter of length.",
      "<b>Example 7.7.</b> Two long parallel conductors, \\(a=10\\ \\mathrm{cm}\\) apart, carry currents in the same direction, \\(I_1=5.0\\ \\mathrm{A}\\) and \\(I_2=8.0\\ \\mathrm{A}\\). Force per unit length on each? \\[\\frac FL=\\frac{\\mu_0I_1I_2}{2\\pi a}=\\frac{4\\pi\\times10^{-7}\\times5\\times8}{2\\pi\\times0.1}\\] \\[\\frac FL=8.0\\times10^{-5}\\ \\mathrm{N/m}\\] It is an <b>attractive</b> force."
     ],
     "fig": [
      "ph-two-wires"
     ],
     "figAt": {
      "ph-two-wires": 5
     },
     "figH": {
      "ph-two-wires": "Two parallel wires: attract or repel?"
     }
    },
    {
     "h": "Straight wires together: Examples 7.3 and 7.6",
     "pts": [
      "<b>Example 7.3.</b> Three long wires parallel to the x axis. Wire 1: current \\(4I\\) to the right at \\(y=2\\ \\mathrm{m}\\). Wire 2: \\(2I\\) to the left at \\(y=-1\\ \\mathrm{m}\\). Wire 3: \\(3I\\) to the right at \\(y=-3\\ \\mathrm{m}\\). If \\(I=20\\ \\mathrm{A}\\), what is the magnitude of the magnetic field at the origin?",
      "<b>Directions first (right hand).</b> Wire 1 is above the origin with current to the right: field <b>into</b> the page. Wire 2 is below with current to the left: <b>into</b> the page. Wire 3 is below with current to the right: <b>out of</b> the page. So the third one is subtracted.",
      "<b>Solution.</b> \\[B=\\frac{\\mu_0}{2\\pi}\\left[\\frac{4I}{2}+\\frac{2I}{1}-\\frac{3I}{3}\\right]=\\frac{3\\mu_0I}{2\\pi}\\] \\[B=2\\times10^{-7}\\times3\\times20=1.2\\times10^{-5}\\ \\mathrm{T}\\] into the page. ‡ The book writes the bracket with three plus signs, which would give 5, but its result 3 is right: the third term is negative.",
      "<b>Example 7.6.</b> Two long parallel wires, a distance \\(d\\) apart, carry currents \\(I\\) and \\(5I\\) in the same direction. Locate the point \\(r\\), from \\(I\\), at which their magnetic fields cancel each other.",
      "<b>Solution.</b> Same direction means the fields are opposite <b>between</b> the wires, so the point is there. Equal sizes: \\[\\frac{\\mu_0I}{2\\pi r}=\\frac{\\mu_0(5I)}{2\\pi(d-r)}\\] \\[d-r=5r\\;\\Rightarrow\\; r=\\frac d6\\] The point is near the <b>smaller</b> current.",
      "‡ The book writes \\(|F_1|=|F_2|\\) here and leaves an extra letter \\(a\\) in the first fraction. It means equal <b>fields</b>, \\(|B_1|=|B_2|\\); the answer \\(d/6\\) is right."
     ],
     "fig": [
      "ph-three-wires",
      "ph-cancel-point"
     ],
     "figAt": {
      "ph-three-wires": 2,
      "ph-cancel-point": 4
     },
     "figH": {
      "ph-three-wires": "Example 7.3: three wires, direction first",
      "ph-cancel-point": "Example 7.6: find the point where the fields cancel"
     }
    },
    {
     "h": "Book 7.6: magnetic field of a circular current loop",
     "pts": [
      "<b>Set-up:</b> a loop of radius \\(a\\), and a point P on its axis at distance \\(x\\) from the center. Every element is at the same distance, \\(r^2=x^2+a^2\\), and \\(d\\vec l\\perp\\hat r\\), so \\[dB=\\frac{\\mu_0I}{4\\pi}\\frac{dl}{x^2+a^2}\\]",
      "<b>Components:</b> \\[dB_x=dB\\cos\\theta\\] \\[=\\frac{\\mu_0I}{4\\pi}\\frac{dl}{x^2+a^2}\\frac{a}{(x^2+a^2)^{1/2}}\\] \\[dB_y=dB\\sin\\theta\\] \\[=\\frac{\\mu_0I}{4\\pi}\\frac{dl}{x^2+a^2}\\frac{x}{(x^2+a^2)^{1/2}}\\]",
      "<b>Rotational symmetry about the x axis:</b> there is no \\(\\vec B\\) component perpendicular to x. For \\(dl\\) on opposite sides of the loop, the \\(dB_x\\) are equal in magnitude and in the same direction, while the \\(dB_y\\) have the same magnitude but opposite direction, so they <b>cancel</b>.",
      "<b>Add the \\(dB_x\\)</b> around the loop (\\(\\int dl=2\\pi a\\)): \\[B_x=\\frac{\\mu_0I}{4\\pi}\\frac{a}{(x^2+a^2)^{3/2}}(2\\pi a)\\] \\[B_x=\\frac{\\mu_0Ia^2}{2(x^2+a^2)^{3/2}}\\] on the axis of one circular loop.",
      "<b>Coil of N loops, on the axis:</b> \\[B=\\frac{\\mu_0NIa^2}{2(x^2+a^2)^{3/2}}\\] <b>At the center</b> (\\(x=0\\)): \\[B=\\frac{\\mu_0NI}{2a}\\]",
      "<b>With the magnetic moment</b> \\(\\mu=NIA=NI(\\pi a^2)\\), on the axis of any number of loops: \\[B_x=\\frac{\\mu_0\\mu}{2\\pi(x^2+a^2)^{3/2}}\\]",
      "<b>Right-hand rule for a loop:</b> when the fingers of your right hand curl in the direction of \\(I\\), your right thumb points in the direction of \\(\\vec B\\). (For a wire it is the other way: thumb along \\(I\\), fingers along \\(\\vec B\\).)"
     ],
     "fig": [
      "ph-loop-axis"
     ],
     "figAt": {
      "ph-loop-axis": 3
     },
     "figH": {
      "ph-loop-axis": "On the axis of a loop: what cancels and what adds"
     }
    },
    {
     "h": "Circular wires: Examples 7.4 and 7.5",
     "pts": [
      "<b>Example 7.4.</b> A wire carrying \\(I\\) has three parts: (1) a straight part coming in from the left, along a line that points at P; (2) three quarters of a circle of radius \\(R\\) with center P, followed clockwise; (3) a straight part going down, along a line that passes through P. What is the resulting magnetic field at P?",
      "<b>Solution.</b> Parts 1 and 3 point along the line to P, so \\(\\sin\\varphi=0\\) and they give zero: \\(B=0+B_2+0\\). For an arc of angle \\(\\theta\\) (in radians): \\[B=\\frac{\\mu_0I}{4\\pi R}\\,\\theta\\] \\[B=\\frac{\\mu_0I}{4\\pi R}\\left(\\frac{3\\pi}{2}\\right)=\\frac{3\\mu_0I}{8R}\\] <b>into the page</b> (clockwise current).",
      "<b>Check:</b> a full circle gives \\(\\frac{\\mu_0I}{2R}\\), and \\(\\frac34\\times\\frac{\\mu_0I}{2R}=\\frac{3\\mu_0I}{8R}\\). The same result.",
      "<b>Example 7.5.</b> How many turns should be in a flat circular coil of radius 0.1 m in order for a current of 10 A to produce a magnetic field of \\(3\\times10^{-3}\\ \\mathrm{T}\\) at its center? \\[N=\\frac{2BR}{\\mu_0I}=\\frac{2\\times3\\times10^{-3}\\times0.1}{4\\pi\\times10^{-7}\\times10}\\] \\[N=47.7\\approx48\\ \\text{turns}\\]",
      "‡ The book writes \\(B=\\mu_0\\frac{NI}{2\\pi R}\\) for this example. That is the straight-wire shape and it would give 150 turns. The coil formula is \\(B=\\frac{\\mu_0NI}{2R}\\), and only this one gives the book's 48."
     ],
     "fig": [
      "ph-arc-wire"
     ],
     "figAt": {
      "ph-arc-wire": 2
     },
     "figH": {
      "ph-arc-wire": "Example 7.4: two parts give nothing"
     }
    },
    {
     "h": "The book's Sheet 7, questions 1 to 4, solved",
     "pts": [
      "<b>Q1.</b> In Bohr's 1913 model of the hydrogen atom, an electron circles the proton at a distance of \\(5.29\\times10^{-11}\\ \\mathrm{m}\\) with a speed of \\(2.19\\times10^{6}\\ \\mathrm{m/s}\\). Magnetic field at the proton? <b>Law:</b> moving charge, \\(\\varphi=90^\\circ\\) (velocity along the circle, \\(r\\) along the radius). \\[B=\\frac{\\mu_0}{4\\pi}\\frac{qv}{r^2}\\] \\[B=\\frac{10^{-7}\\times1.6\\times10^{-19}\\times2.19\\times10^{6}}{(5.29\\times10^{-11})^2}\\] \\[B=12.5\\ \\mathrm{T}\\]",
      "<b>Q2.</b> A lightning bolt carries \\(1.00\\times10^{4}\\ \\mathrm{A}\\). Field 100 m from the bolt (it extends far above and below)? <b>Law:</b> long straight wire. \\[B=\\frac{\\mu_0I}{2\\pi r}=\\frac{4\\pi\\times10^{-7}\\times1.00\\times10^{4}}{2\\pi\\times100}\\] \\[B=2.00\\times10^{-5}\\ \\mathrm{T}=20.0\\ \\mu\\mathrm{T}\\]",
      "<b>Q3.</b> Field at a point 100 cm from a long, thin conductor carrying 1.00 A? \\(r=1.00\\ \\mathrm{m}\\). \\[B=\\frac{4\\pi\\times10^{-7}\\times1.00}{2\\pi\\times1.00}=2.00\\times10^{-7}\\ \\mathrm{T}\\]",
      "<b>Q4.</b> Two long parallel conductors, \\(I_1=I_2=3.00\\ \\mathrm{A}\\), both into the page, 13.0 cm apart, \\(I_1\\) above \\(I_2\\). P is 5.00 cm from \\(I_1\\) and 12.0 cm from \\(I_2\\). Field at P? \\[B_1=\\frac{2\\times10^{-7}\\times3.00}{0.0500}=1.20\\times10^{-5}\\ \\mathrm{T}\\] \\[B_2=\\frac{2\\times10^{-7}\\times3.00}{0.120}=5.00\\times10^{-6}\\ \\mathrm{T}\\]",
      "<b>Q4, adding them:</b> \\(5^2+12^2=13^2\\), so the two distances meet at a <b>right angle</b> at P. Each field is perpendicular to its own distance, so \\(\\vec B_1\\perp\\vec B_2\\): \\[B=\\sqrt{(12.0)^2+(5.00)^2}\\ \\mu\\mathrm{T}=13.0\\ \\mu\\mathrm{T}\\] <b>Direction:</b> the sideways parts cancel (each is 4.62 μT, one to the left and one to the right) and both have a downward part (11.08 + 1.92 = 13.0 μT). The field is \\(1.30\\times10^{-5}\\ \\mathrm{T}\\) <b>toward the bottom of the page</b>, parallel to the line from \\(I_1\\) to \\(I_2\\)."
     ],
     "fig": [
      "ph-sheet7-q4"
     ],
     "figAt": {
      "ph-sheet7-q4": 4
     },
     "figH": {
      "ph-sheet7-q4": "Sheet 7, question 4: two fields at a right angle"
     }
    },
    {
     "h": "The book's Sheet 7, questions 5 to 7, solved",
     "pts": [
      "<b>Q5.</b> Two long, parallel conductors, separated by 10.0 cm, carry \\(I_1=5.00\\ \\mathrm{A}\\) and \\(I_2=8.00\\ \\mathrm{A}\\) in the same direction.<br><b>(a) Field of \\(I_1\\) at \\(I_2\\):</b> \\[B_1=\\frac{2\\times10^{-7}\\times5.00}{0.100}=1.00\\times10^{-5}\\ \\mathrm{T}\\]<b>(b) Force per length by \\(I_1\\) on \\(I_2\\):</b> \\[\\frac Fl=B_1I_2=1.00\\times10^{-5}\\times8.00=8.00\\times10^{-5}\\ \\mathrm{N/m}\\] toward \\(I_1\\) (attraction).",
      "<b>Q5 (c) Field of \\(I_2\\) at \\(I_1\\):</b> \\[B_2=\\frac{2\\times10^{-7}\\times8.00}{0.100}=1.60\\times10^{-5}\\ \\mathrm{T}\\]<b>(d) Force per length by \\(I_2\\) on \\(I_1\\):</b> \\[\\frac Fl=B_2I_1=1.60\\times10^{-5}\\times5.00=8.00\\times10^{-5}\\ \\mathrm{N/m}\\] toward \\(I_2\\). The <b>fields</b> differ, the <b>forces</b> are equal and opposite.",
      "<b>Q6.</b> The solenoid of 1000 turns and 0.400 m: \\(I=31.8\\ \\mathrm{mA}\\), solved above with \\(B=1.00\\times10^{-4}\\ \\mathrm{T}\\).",
      "<b>Q7.</b> A student needs a solenoid with an interior field of 0.0300 T, current 1.00 A, wire 0.500 mm in diameter, wound in layers on an insulating form 1.00 cm in diameter and 10.0 cm long. Number of layers and total length of wire?<br><b>Turns needed:</b> \\[N=\\frac{BL}{\\mu_0I}=\\frac{0.0300\\times0.100}{4\\pi\\times10^{-7}\\times1.00}=2.39\\times10^{3}\\]<b>Turns in one layer:</b> \\(\\frac{0.100}{0.500\\times10^{-3}}=200\\).<br><b>Layers:</b> \\(\\frac{2387}{200}=11.9\\), so <b>12 layers</b>.",
      "<b>Q7, length of wire:</b> the first layer has a mean diameter of 10.5 mm and the twelfth 21.5 mm (each layer adds 1.0 mm), so the average diameter is 16 mm. \\[\\ell=N\\pi d_{av}=2387\\times\\pi\\times0.0160\\approx120\\ \\mathrm{m}\\] (With all 12 layers completely full, 2400 turns, it is 121 m.)"
     ]
    },
    {
     "h": "All the formulas in one table, and how to choose",
     "pts": [
      "Ask first: <b>what is the source?</b> One moving particle, a long straight wire, a flat circular coil, or a long coil (solenoid). Each has its own formula.",
      "<b>Do not mix them:</b> \\(2\\pi r\\) belongs to the straight wire, \\(2a\\) (no \\(\\pi\\)) to the center of a circle, and only \\(L\\), with no 2 and no \\(\\pi\\), to the solenoid.",
      "When there is more than one source, find each field <b>with its direction</b> first, then add them as vectors."
     ],
     "table": [
      [
       "Source",
       "Field",
       "Example"
      ],
      [
       "Solenoid, inside",
       "\\(\\mu_0\\frac{N}{L}I\\)",
       "7.1, 7.2, Sheet 7"
      ],
      [
       "Solenoid, outside",
       "0",
       ""
      ],
      [
       "Moving charge",
       "\\(\\frac{\\mu_0}{4\\pi}\\frac{qv\\sin\\varphi}{r^2}\\)",
       "Book Sheet 7 Q1"
      ],
      [
       "Long straight wire",
       "\\(\\frac{\\mu_0I}{2\\pi r}\\)",
       "7.3, 7.6"
      ],
      [
       "N loops, at the center",
       "\\(\\frac{\\mu_0NI}{2a}\\)",
       "7.5"
      ],
      [
       "Arc of angle θ, at its center",
       "\\(\\frac{\\mu_0I\\theta}{4\\pi R}\\)",
       "7.4"
      ],
      [
       "Two parallel wires (force)",
       "\\(\\frac Fl=\\frac{\\mu_0I_1I_2}{2\\pi r}\\)",
       "7.7"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Solenoid (definition)",
     "A coil of wire (cylindrical) that acts as a magnet when an electric current flows through it."
    ],
    [
     "Magnetic field inside a solenoid, near the center",
     "\\(B=\\mu_0nI=\\mu_0\\frac{N}{L}I\\), in tesla"
    ],
    [
     "Magnetic field outside a solenoid",
     "Zero (ideal long solenoid)"
    ],
    [
     "\\(\\mu_0\\): name, value and unit",
     "Permeability of free space, \\(4\\pi\\times10^{-7}\\ \\mathrm{T\\,m/A}\\) (the same as \\(\\mathrm{Wb/(A\\,m)}\\))"
    ],
    [
     "What is n in the solenoid formula?",
     "The number of turns (coils) per meter: \\(n=N/L\\)"
    ],
    [
     "Tightly wound single layer of wire of diameter d: n = ?",
     "\\(n=\\frac1d\\) with d in meters. For 1.0 mm, \\(n=1000\\) turns/m"
    ],
    [
     "Current needed for a given field in a solenoid",
     "\\(I=\\frac{BL}{\\mu_0N}\\)"
    ],
    [
     "What is the origin of the magnetic field?",
     "Moving charges. A charge creates a magnetic field only when it is moving."
    ],
    [
     "Field of a point charge moving with constant speed",
     "\\(B=\\frac{\\mu_0}{4\\pi}\\frac{qv\\sin\\varphi}{r^2}\\)"
    ],
    [
     "Source point and field point",
     "Source point: location of the moving charge. Field point: the point P where we want to find the field."
    ],
    [
     "The Biot-Savart law",
     "\\(\\vec B=\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\vec l\\times\\hat r}{r^2}\\)"
    ],
    [
     "Field near a long straight wire",
     "\\(B=\\frac{\\mu_0I}{2\\pi r}\\)"
    ],
    [
     "Right-hand rule: straight wire",
     "Thumb along the current, fingers curl in the direction of B around the wire."
    ],
    [
     "Right-hand rule: loop or solenoid",
     "Fingers curl with the current, thumb points along B inside."
    ],
    [
     "Force per unit length between two parallel wires",
     "\\(\\frac{F}{l}=\\frac{\\mu_0I_1I_2}{2\\pi r}\\)"
    ],
    [
     "Parallel wires: when attract, when repel?",
     "Currents in the same direction attract; currents in opposite directions repel."
    ],
    [
     "Definition of the ampere",
     "The unvarying current that, if present in each of two parallel conductors of infinite length, one meter apart in empty space, causes each conductor to experience a force of exactly \\(2\\times10^{-7}\\ \\mathrm{N}\\) per meter of length."
    ],
    [
     "Field at the center of N circular loops of radius a",
     "\\(B=\\frac{\\mu_0NI}{2a}\\)"
    ],
    [
     "Field on the axis of N loops, at distance x from the center",
     "\\(B=\\frac{\\mu_0NIa^2}{2(x^2+a^2)^{3/2}}\\)"
    ],
    [
     "Field lines: electric and magnetic",
     "Electric field lines begin and end at electric charges. Magnetic field lines form closed loops around the current and never have end points."
    ],
    [
     "Total magnetic flux through any closed surface",
     "Zero: there are no isolated magnetic charges (monopoles); every line that enters also emerges."
    ]
   ],
   "qa": [
    [
     "What current is required in the windings of a long solenoid that has 1000 turns uniformly distributed over a length of 0.400 m, to produce at the center of the solenoid a magnetic field of magnitude \\(1.00\\times10^{-4}\\ \\mathrm{T}\\)? (The sheet prints \\(10^{4}\\), a lost minus sign ‡)",
     "Given: \\(N=1000\\), \\(L=0.400\\ \\mathrm{m}\\), \\(B=1.00\\times10^{-4}\\ \\mathrm{T}\\).\nLaw: \\(B=\\mu_0\\frac{N}{L}I\\), so \\(I=\\frac{BL}{\\mu_0N}\\).\nSubstitution: \\(I=\\frac{1.00\\times10^{-4}\\times0.400}{4\\pi\\times10^{-7}\\times1000}\\)\nResult: \\(I=0.0318\\ \\mathrm{A}=31.8\\ \\mathrm{mA}\\).\nNote: the sheet's own solution also uses \\(10^{-4}\\).",
     "Sheet 7"
    ],
    [
     "In Niels Bohr's 1913 model of the hydrogen atom, an electron circles the proton at a distance of \\(5.29\\times10^{-11}\\ \\mathrm{m}\\) with a speed of \\(2.19\\times10^{6}\\ \\mathrm{m/s}\\). Compute the magnitude of the magnetic field that this motion produces at the location of the proton.",
     "Given: \\(q=1.6\\times10^{-19}\\ \\mathrm{C}\\), \\(v=2.19\\times10^{6}\\ \\mathrm{m/s}\\), \\(r=5.29\\times10^{-11}\\ \\mathrm{m}\\), \\(\\varphi=90^\\circ\\).\nLaw: \\(B=\\frac{\\mu_0}{4\\pi}\\frac{qv\\sin\\varphi}{r^2}\\)\nSubstitution: \\(B=10^{-7}\\times\\frac{1.6\\times10^{-19}\\times2.19\\times10^{6}}{(5.29\\times10^{-11})^2}\\)\nResult: \\(B=12.5\\ \\mathrm{T}\\).",
     "Book Sheet 7, Q1"
    ],
    [
     "A lightning bolt may carry a current of \\(1.00\\times10^{4}\\ \\mathrm{A}\\) for a short period. What is the resulting magnetic field 100 m from the bolt? Suppose that the bolt extends far above and below the point of observation.",
     "Given: \\(I=1.00\\times10^{4}\\ \\mathrm{A}\\), \\(r=100\\ \\mathrm{m}\\).\nLaw (long straight conductor): \\(B=\\frac{\\mu_0I}{2\\pi r}\\)\nSubstitution: \\(B=\\frac{4\\pi\\times10^{-7}\\times1.00\\times10^{4}}{2\\pi\\times100}\\)\nResult: \\(B=2.00\\times10^{-5}\\ \\mathrm{T}\\) (20.0 μT).",
     "Book Sheet 7, Q2"
    ],
    [
     "Calculate the magnitude of the magnetic field at a point 100 cm from a long, thin conductor carrying a current of 1.00 A.",
     "Given: \\(I=1.00\\ \\mathrm{A}\\), \\(r=100\\ \\mathrm{cm}=1.00\\ \\mathrm{m}\\).\nLaw: \\(B=\\frac{\\mu_0I}{2\\pi r}\\)\nSubstitution: \\(B=\\frac{4\\pi\\times10^{-7}\\times1.00}{2\\pi\\times1.00}\\)\nResult: \\(B=2.00\\times10^{-7}\\ \\mathrm{T}\\).",
     "Book Sheet 7, Q3"
    ],
    [
     "Two long, parallel conductors carry currents \\(I_1=3.00\\ \\mathrm{A}\\) and \\(I_2=3.00\\ \\mathrm{A}\\), both directed into the page. \\(I_1\\) is 13.0 cm above \\(I_2\\); P is 5.00 cm from \\(I_1\\) and 12.0 cm from \\(I_2\\). Determine the magnitude and direction of the resultant magnetic field at P.",
     "Law: \\(B=\\frac{\\mu_0I}{2\\pi r}\\) for each wire.\n\\(B_1=\\frac{2\\times10^{-7}\\times3.00}{0.0500}=1.20\\times10^{-5}\\ \\mathrm{T}\\)\n\\(B_2=\\frac{2\\times10^{-7}\\times3.00}{0.120}=5.00\\times10^{-6}\\ \\mathrm{T}\\)\nSince \\(5^2+12^2=13^2\\), the angle at P is 90°, so the two fields are perpendicular.\n\\(B=\\sqrt{B_1^2+B_2^2}=1.30\\times10^{-5}\\ \\mathrm{T}\\)\nDirection: the sideways components cancel, both vertical components point down. The field is 13.0 μT toward the bottom of the page.",
     "Book Sheet 7, Q4"
    ],
    [
     "Two long, parallel conductors, separated by 10.0 cm, carry currents in the same direction: \\(I_1=5.00\\ \\mathrm{A}\\) and \\(I_2=8.00\\ \\mathrm{A}\\). (a) What is the magnitude of the magnetic field created by \\(I_1\\) at the location of \\(I_2\\)? (b) What is the force per unit length exerted by \\(I_1\\) on \\(I_2\\)? (c) What is the magnitude of the magnetic field created by \\(I_2\\) at the location of \\(I_1\\)? (d) What is the force per length exerted by \\(I_2\\) on \\(I_1\\)?",
     "Laws: \\(B=\\frac{\\mu_0I}{2\\pi r}\\) and \\(\\frac Fl=BI\\), with \\(r=0.100\\ \\mathrm{m}\\).\n(a) \\(B_1=\\frac{4\\pi\\times10^{-7}\\times5.00}{2\\pi\\times0.100}=1.00\\times10^{-5}\\ \\mathrm{T}\\)\n(b) \\(\\frac Fl=B_1I_2=1.00\\times10^{-5}\\times8.00=8.00\\times10^{-5}\\ \\mathrm{N/m}\\), toward \\(I_1\\)\n(c) \\(B_2=\\frac{4\\pi\\times10^{-7}\\times8.00}{2\\pi\\times0.100}=1.60\\times10^{-5}\\ \\mathrm{T}\\)\n(d) \\(\\frac Fl=B_2I_1=1.60\\times10^{-5}\\times5.00=8.00\\times10^{-5}\\ \\mathrm{N/m}\\), toward \\(I_2\\)\nThe wires attract, and the two forces are equal and opposite.",
     "Book Sheet 7, Q5"
    ],
    [
     "For a research project, a student needs a solenoid that produces an interior magnetic field of 0.0300 T. She decides to use a current of 1.00 A and a wire 0.500 mm in diameter. She winds the solenoid in layers on an insulating form 1.00 cm in diameter and 10.0 cm long. Determine the number of layers of wire needed and the total length of the wire.",
     "Given: \\(B=0.0300\\ \\mathrm{T}\\), \\(I=1.00\\ \\mathrm{A}\\), \\(L=0.100\\ \\mathrm{m}\\), \\(d=0.500\\ \\mathrm{mm}\\).\n(1) Turns: \\(N=\\frac{BL}{\\mu_0I}=\\frac{0.0300\\times0.100}{4\\pi\\times10^{-7}\\times1.00}=2387\\)\n(2) Turns per layer: \\(\\frac{0.100}{0.500\\times10^{-3}}=200\\)\n(3) Layers: \\(\\frac{2387}{200}=11.9\\), so 12 layers.\n(4) Mean diameter of the layers: first 10.5 mm, last 21.5 mm, average 16.0 mm.\n(5) Length: \\(\\ell=N\\pi d_{av}=2387\\times\\pi\\times0.0160\\approx120\\ \\mathrm{m}\\).",
     "Book Sheet 7, Q7"
    ],
    [
     "Define the solenoid, write the formula of the magnetic field inside it with the meaning and unit of every symbol, and give the field outside.",
     "A solenoid is a coil of wire that acts as a magnet when an electric current flows through it.\nInside, near the center: \\(B_s=\\mu_0nI=\\mu_0\\frac{N}{L}I\\)\n\\(B_s\\): magnetic field within the solenoid, in tesla (T).\n\\(\\mu_0\\): permeability of free space, \\(4\\pi\\times10^{-7}\\ \\mathrm{T\\,m/A}\\).\nn: number of coils per meter; N: number of turns; L: length of the solenoid (m); I: current passing through the solenoid (A).\nOutside the solenoid: \\(B_s=0\\)."
    ],
    [
     "Derive the force per unit length between two long parallel wires, say when it is attractive or repulsive, and use it to define the ampere.",
     "Wire 2 makes a field at wire 1: \\(B_2=\\frac{\\mu_0I_2}{2\\pi r}\\), perpendicular to wire 1.\nForce on a length l of wire 1: \\(F_1=I_1lB_2=\\frac{\\mu_0I_1I_2}{2\\pi r}l\\)\nPer unit length: \\(\\frac{F}{l}=\\frac{\\mu_0I_1I_2}{2\\pi r}\\)\nCurrents in the same direction attract; in opposite directions they repel.\nWith \\(I_1=I_2=1\\ \\mathrm{A}\\) and \\(r=1\\ \\mathrm{m}\\) this gives \\(2\\times10^{-7}\\ \\mathrm{N/m}\\).\nSo one ampere is the unvarying current that, if present in each of two parallel conductors of infinite length and one meter apart in empty space, causes each conductor to experience a force of exactly \\(2\\times10^{-7}\\ \\mathrm{N}\\) per meter of length."
    ]
   ],
   "quiz": [
    {
     "q": "What current is required in the windings of a long solenoid that has 1 000 turns uniformly distributed over a length of 0.400 m, to produce at the center of the solenoid a magnetic field of magnitude \\(1.00\\times10^{-4}\\ \\mathrm{T}\\)? (‡ the sheet prints \\(10^{4}\\))",
     "o": [
      [
       "79.6 mA",
       "This is \\(B/(\\mu_0N)\\): the length 0.400 m was forgotten, as if the solenoid were 1 m long."
      ],
      [
       "31.8 mA",
       "Correct. Solve the solenoid formula for the current: \\(I=\\frac{BL}{\\mu_0N}=\\frac{10^{-4}\\times0.400}{4\\pi\\times10^{-7}\\times1000}=0.0318\\ \\mathrm{A}\\)."
      ],
      [
       "12.7 mA",
       "The length was multiplied twice (0.400 squared). It appears only once in the formula."
      ],
      [
       "3.18 mA",
       "A power of ten was lost. Put 3.18 mA back in \\(B=\\mu_0NI/L\\) and you get only \\(10^{-5}\\ \\mathrm{T}\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 7"
    },
    {
     "q": "In Niels Bohr's 1913 model of the hydrogen atom, an electron circles the proton at a distance of \\(5.29\\times10^{-11}\\ \\mathrm{m}\\) with a speed of \\(2.19\\times10^{6}\\ \\mathrm{m/s}\\). Compute the magnitude of the magnetic field that this motion produces at the location of the proton.",
     "o": [
      [
       "\\(6.6\\times10^{-10}\\ \\mathrm{T}\\)",
       "The distance was not squared. The field of a moving charge goes as \\(1/r^2\\)."
      ],
      [
       "\\(157\\ \\mathrm{T}\\)",
       "The \\(4\\pi\\) in the denominator was forgotten: \\(\\mu_0\\) was used where \\(\\frac{\\mu_0}{4\\pi}=10^{-7}\\) belongs."
      ],
      [
       "\\(12.5\\ \\mathrm{T}\\)",
       "Correct. \\(B=10^{-7}\\times\\frac{1.6\\times10^{-19}\\times2.19\\times10^{6}}{(5.29\\times10^{-11})^2}=12.5\\ \\mathrm{T}\\): a moving charge, the velocity perpendicular to the radius, so \\(\\sin90^\\circ=1\\)."
      ],
      [
       "\\(1.25\\ \\mathrm{T}\\)",
       "Ten times too small: a slip in the powers of ten. The powers give \\(10^{-7-19+6+22}=10^{2}\\), times 0.125."
      ]
     ],
     "a": 2,
     "src": "Book Sheet 7, Q1"
    },
    {
     "q": "A lightning bolt may carry a current of \\(1.00\\times10^{4}\\ \\mathrm{A}\\) for a short period. What is the resulting magnetic field 100 m from the bolt? Suppose that the bolt extends far above and below the point of observation.",
     "o": [
      [
       "\\(2.00\\times10^{-5}\\ \\mathrm{T}\\)",
       "Correct. The bolt is a long straight current, so use the long-wire formula: \\(B=\\frac{\\mu_0I}{2\\pi r}=\\frac{2\\times10^{-7}\\times10^{4}}{100}=2.00\\times10^{-5}\\ \\mathrm{T}\\)."
      ],
      [
       "\\(2.00\\times10^{-7}\\ \\mathrm{T}\\)",
       "The distance was squared. For a long wire the field falls as \\(1/r\\), not \\(1/r^2\\)."
      ],
      [
       "\\(6.28\\times10^{-5}\\ \\mathrm{T}\\)",
       "This uses \\(\\frac{\\mu_0I}{2r}\\), the formula for the center of a circular loop, not for a straight current."
      ],
      [
       "\\(1.26\\times10^{-4}\\ \\mathrm{T}\\)",
       "This is \\(\\mu_0I/r\\): the \\(2\\pi\\) in the denominator was forgotten."
      ]
     ],
     "a": 0,
     "src": "Book Sheet 7, Q2"
    },
    {
     "q": "Calculate the magnitude of the magnetic field at a point 100 cm from a long, thin conductor carrying a current of 1.00 A.",
     "o": [
      [
       "\\(2.00\\times10^{-9}\\ \\mathrm{T}\\)",
       "The distance was put in as 100, in centimeters. It must be 1.00 m."
      ],
      [
       "\\(2.00\\times10^{-5}\\ \\mathrm{T}\\)",
       "Here 100 cm was turned into 0.01 m. 100 cm is exactly 1.00 m."
      ],
      [
       "\\(6.28\\times10^{-7}\\ \\mathrm{T}\\)",
       "This is \\(\\mu_0I/(2r)\\), the formula for the center of a loop. A long wire has \\(2\\pi r\\) below."
      ],
      [
       "\\(2.00\\times10^{-7}\\ \\mathrm{T}\\)",
       "Correct. Change 100 cm to 1.00 m and use the long-wire formula: \\(B=\\frac{4\\pi\\times10^{-7}\\times1.00}{2\\pi\\times1.00}=2.00\\times10^{-7}\\ \\mathrm{T}\\)."
      ]
     ],
     "a": 3,
     "src": "Book Sheet 7, Q3"
    },
    {
     "q": "Two long, parallel conductors carry currents \\(I_1=3.00\\ \\mathrm{A}\\) and \\(I_2=3.00\\ \\mathrm{A}\\), both directed into the page. In the figure \\(I_1\\) is 13.0 cm above \\(I_2\\), and P, to the right of them, is 5.00 cm from \\(I_1\\) and 12.0 cm from \\(I_2\\). Determine the magnitude and direction of the resultant magnetic field at P.",
     "o": [
      [
       "17.0 μT, toward the bottom of the page",
       "12.0 μT and 5.00 μT were added as plain numbers. The two fields are perpendicular, so they need Pythagoras."
      ],
      [
       "13.0 μT, toward the bottom of the page",
       "Correct. \\(\\sqrt{12.0^2+5.00^2}=13.0\\) and the sideways components cancel, leaving a field straight down."
      ],
      [
       "13.0 μT, toward the top of the page",
       "The size is right but the direction is reversed: it would be up only if both currents came out of the page."
      ],
      [
       "7.0 μT, toward the bottom of the page",
       "The two fields were subtracted. That is only for fields along one line in opposite directions."
      ]
     ],
     "a": 1,
     "src": "Book Sheet 7, Q4"
    },
    {
     "q": "Two long, parallel conductors, separated by 10.0 cm, carry currents in the same direction. The first wire carries current \\(I_1=5.00\\ \\mathrm{A}\\), and the second carries \\(I_2=8.00\\ \\mathrm{A}\\). What is the magnitude of the magnetic field created by \\(I_1\\) at the location of \\(I_2\\)?",
     "o": [
      [
       "\\(1.60\\times10^{-5}\\ \\mathrm{T}\\)",
       "This is the field created by \\(I_2\\) at the location of \\(I_1\\), which is part (c) of the same question."
      ],
      [
       "\\(2.60\\times10^{-5}\\ \\mathrm{T}\\)",
       "The fields of both wires were added. The question asks only for the field made by the first wire."
      ],
      [
       "\\(1.00\\times10^{-7}\\ \\mathrm{T}\\)",
       "The distance was left as 10.0 instead of 0.100 m, so the field is a hundred times too small."
      ],
      [
       "\\(1.00\\times10^{-5}\\ \\mathrm{T}\\)",
       "Correct. Use the current of the first wire only and 0.100 m: \\(B_1=\\frac{2\\times10^{-7}\\times5.00}{0.100}=1.00\\times10^{-5}\\ \\mathrm{T}\\)."
      ]
     ],
     "a": 3,
     "src": "Book Sheet 7, Q5(a)"
    },
    {
     "q": "For a research project, a student needs a solenoid that produces an interior magnetic field of 0.0300 T. She decides to use a current of 1.00 A and a wire 0.500 mm in diameter. She winds the solenoid in layers on an insulating form 1.00 cm in diameter and 10.0 cm long. Determine the number of layers of wire needed.",
     "o": [
      [
       "12",
       "Correct. \\(N=\\frac{BL}{\\mu_0I}=2387\\) turns, 200 turns fit in one layer, and \\(2387/200=11.9\\), so 12 layers."
      ],
      [
       "11",
       "11 layers hold only 2200 turns, less than the 2387 needed. The number must be rounded up."
      ],
      [
       "24",
       "The wire diameter was used as a radius, giving 100 turns per layer. A turn takes 0.500 mm of length, so 200 fit."
      ],
      [
       "120",
       "120 is close to the length of the wire in meters, not the number of layers."
      ]
     ],
     "a": 0,
     "src": "Book Sheet 7, Q7"
    },
    {
     "q": "Three long wires parallel to the x-axis carry currents: \\(4I\\) to the right at \\(y=2\\ \\mathrm{m}\\), \\(2I\\) to the left at \\(y=-1\\ \\mathrm{m}\\), and \\(3I\\) to the right at \\(y=-3\\ \\mathrm{m}\\). If \\(I=20\\ \\mathrm{A}\\), what is the magnitude of the magnetic field at the origin?",
     "o": [
      [
       "\\(2.0\\times10^{-5}\\ \\mathrm{T}\\)",
       "All three fields were added. The third wire is below the origin with current to the right, so its field is opposite to the other two."
      ],
      [
       "\\(1.6\\times10^{-5}\\ \\mathrm{T}\\)",
       "The third wire was left out. It is far, but its field is a quarter of the sum of the other two."
      ],
      [
       "\\(1.2\\times10^{-5}\\ \\mathrm{T}\\)",
       "Correct. Fields 1 and 2 go into the page and field 3 comes out: \\(\\frac{\\mu_0I}{2\\pi}\\left(\\frac42+\\frac21-\\frac33\\right)=2\\times10^{-7}\\times20\\times3\\)."
      ],
      [
       "\\(4.0\\times10^{-6}\\ \\mathrm{T}\\)",
       "The second field was taken as opposite to the first. Its current is reversed but it is also on the other side, so both go into the page."
      ]
     ],
     "a": 2,
     "src": "Book, Example 7.3"
    },
    {
     "q": "A wire carrying a current \\(I\\) comes straight in toward P, follows three quarters of a circle of radius \\(R\\) centered at P (clockwise), then leaves along a straight line that passes through P. What is the resulting magnetic field at the point P?",
     "o": [
      [
       "\\(\\frac{\\mu_0I}{2R}\\), into the page",
       "This is a full circle. Only three quarters of the circle is there."
      ],
      [
       "\\(\\frac{3\\mu_0I}{8R}\\), into the page",
       "Correct. The straight parts give zero and the arc gives \\(\\frac{\\mu_0I}{4\\pi R}\\cdot\\frac{3\\pi}{2}\\); clockwise current means into the page."
      ],
      [
       "\\(\\frac{\\mu_0I}{8R}\\), into the page",
       "This is one quarter of a circle, \\(\\theta=\\frac\\pi2\\). The missing quarter was used in place of the wire that exists."
      ],
      [
       "\\(\\frac{3\\mu_0I}{8R}\\), out of the page",
       "The size is right, but a clockwise current gives a field into the page by the right-hand rule."
      ]
     ],
     "a": 1,
     "src": "Book, Example 7.4"
    },
    {
     "q": "How many turns should be in a flat circular coil of radius 0.1 m in order for a current of 10 A to produce a magnetic field of \\(3\\times10^{-3}\\ \\mathrm{T}\\) at its center?",
     "o": [
      [
       "150 turns",
       "This uses \\(2\\pi R\\), the straight-wire denominator that the book prints by mistake. A coil has \\(2R\\)."
      ],
      [
       "24 turns",
       "The factor 2 was forgotten: this is \\(BR/(\\mu_0I)\\) and not \\(2BR/(\\mu_0I)\\)."
      ],
      [
       "48 turns",
       "Correct. From the field at the center of a coil, \\(B=\\frac{\\mu_0NI}{2R}\\): \\(N=\\frac{2BR}{\\mu_0I}=\\frac{2\\times3\\times10^{-3}\\times0.1}{4\\pi\\times10^{-7}\\times10}=47.7\\approx48\\)."
      ],
      [
       "477 turns",
       "The current of 10 A was left out of the denominator, as if the current were 1 A."
      ]
     ],
     "a": 2,
     "src": "Book, Example 7.5"
    },
    {
     "q": "Two long parallel wires, a distance \\(d\\) apart, carry currents of \\(I\\) and \\(5I\\) in the same direction. Locate the point \\(r\\), from \\(I\\), at which their magnetic fields cancel each other.",
     "o": [
      [
       "\\(r=\\frac d5\\)",
       "This sets \\(\\frac Ir=\\frac{5I}{d}\\), using the full distance \\(d\\) for the second wire. That wire is at \\(d-r\\) from the point."
      ],
      [
       "\\(r=\\frac{5d}{6}\\)",
       "This is the distance measured from the wire that carries \\(5I\\). The question measures from \\(I\\)."
      ],
      [
       "\\(r=\\frac d4\\)",
       "This is the answer for currents in opposite directions, where the point is outside the wires, on the side of the smaller current."
      ],
      [
       "\\(r=\\frac d6\\)",
       "Correct. \\(\\frac{I}{r}=\\frac{5I}{d-r}\\) gives \\(d-r=5r\\), so \\(r=\\frac d6\\), between the wires."
      ]
     ],
     "a": 3,
     "src": "Book, Example 7.6"
    },
    {
     "q": "Two long parallel conductors, separated by a distance \\(a=10\\ \\mathrm{cm}\\), carry currents in the same direction. If \\(I_1=5.0\\ \\mathrm{A}\\) and \\(I_2=8.0\\ \\mathrm{A}\\), what is the force per unit length exerted on each conductor by the other?",
     "o": [
      [
       "\\(8.0\\times10^{-5}\\ \\mathrm{N/m}\\), attraction",
       "Correct. \\(\\frac{\\mu_0I_1I_2}{2\\pi a}=\\frac{2\\times10^{-7}\\times5\\times8}{0.1}\\), and same-direction currents attract."
      ],
      [
       "\\(8.0\\times10^{-5}\\ \\mathrm{N/m}\\), repulsion",
       "The size is right, but currents in the same direction attract. Repulsion is for opposite directions."
      ],
      [
       "\\(8.0\\times10^{-7}\\ \\mathrm{N/m}\\), attraction",
       "The separation was used as 10 (centimeters) instead of 0.10 m."
      ],
      [
       "\\(8.0\\times10^{-4}\\ \\mathrm{N/m}\\), attraction",
       "The distance was squared, as in Coulomb's law. Between long wires the force goes as \\(1/a\\)."
      ]
     ],
     "a": 0,
     "src": "Book, Example 7.7"
    },
    {
     "q": "A solenoid has 800 turns wound over a length of 25 cm and carries 2.5 A. What is the magnetic field inside it, near the center?",
     "o": [
      [
       "2.5 mT",
       "The turns were not divided by the length: 800 was used as the number of turns per meter."
      ],
      [
       "5.0 mT",
       "A factor \\(\\frac12\\) was added, as in the loop formula. The solenoid formula has none."
      ],
      [
       "10 mT",
       "Correct. First the turns per meter, \\(n=800/0.25=3200\\), then \\(B=4\\pi\\times10^{-7}\\times3200\\times2.5=0.0101\\ \\mathrm{T}\\)."
      ],
      [
       "4.0 mT",
       "The current was left out: this is \\(\\mu_0N/L\\), the field for 1 A."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the magnetic field outside a long (ideal) solenoid, according to the lecture?",
     "o": [
      [
       "\\(\\mu_0nI\\)",
       "This is the field inside the solenoid, near the center, not outside it."
      ],
      [
       "0",
       "Correct. The lecture gives \\(B_s=0\\) outside the solenoid; the field is concentrated inside."
      ],
      [
       "\\(\\frac{\\mu_0I}{2\\pi r}\\)",
       "This is the field around one long straight wire. A solenoid is a coil with many turns."
      ],
      [
       "\\(\\frac12\\mu_0nI\\)",
       "Half the inside field is not what the lecture gives for the outside; the outside value is zero."
      ]
     ],
     "a": 1
    },
    {
     "q": "In \\(B_s=\\mu_0nI\\), the symbol \\(n\\) is:",
     "o": [
      [
       "the number of coils (turns) per meter",
       "Correct. \\(n=\\frac NL\\), the total number of turns divided by the length of the solenoid."
      ],
      [
       "the total number of turns in the whole solenoid",
       "That is \\(N\\). It must be divided by the length \\(L\\) to give \\(n\\)."
      ],
      [
       "the number of layers of wire around the form",
       "Layers are used only to count turns, as in the wire-winding problem. They are not n."
      ],
      [
       "the length of the solenoid in meters",
       "The length is \\(L\\). It appears in the denominator of \\(\\frac NL\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "A charge is at rest in the laboratory. The magnetic field that it creates at a point 1 cm away is:",
     "o": [
      [
       "very large, because the distance is small",
       "A small distance makes the field large only if the charge is moving. Here v = 0."
      ],
      [
       "equal to \\(kq/r^2\\)",
       "\\(kq/r^2\\) is the electric field of the charge. The question is about the magnetic field."
      ],
      [
       "equal to \\(\\frac{\\mu_0q}{4\\pi r^2}\\)",
       "The speed is missing from this expression. The real formula has the factor \\(qv\\sin\\varphi\\)."
      ],
      [
       "zero",
       "Correct. A charge creates a magnetic field only when the charge is moving."
      ]
     ],
     "a": 3
    },
    {
     "q": "Magnetic field lines begin at one end and stop at another, like electric field lines on charges.",
     "o": [
      [
       "True",
       "This describes electric field lines, which begin and end at electric charges. Magnetic lines have no end points."
      ],
      [
       "False",
       "Correct. Magnetic field lines encircle the current that acts as their source; they form closed loops and never have end points."
      ]
     ],
     "a": 1
    },
    {
     "q": "The total magnetic flux through any closed surface is zero.",
     "o": [
      [
       "True",
       "Correct. There are no magnetic monopoles, so every field line that enters the surface also comes out of it."
      ],
      [
       "False",
       "A non-zero total is possible for the electric flux (Gauss's law, \\(q/\\varepsilon_0\\)), but never for the magnetic flux."
      ]
     ],
     "a": 0
    },
    {
     "q": "A solenoid with 500 turns is 0.1 m long and carries a current of 4 A. What strength of magnetic field will it have at its center?",
     "o": [
      [
       "3.1 mT",
       "This is \\(\\mu_0 NI/L\\) divided by 8. With 500 turns on 0.1 m, \\(n=5000\\) turns per metre gives 25 mT."
      ],
      [
       "6.2 mT",
       "This is a quarter of the right value, as if the current were 1 A. Here \\(I=4\\ \\mathrm{A}\\)."
      ],
      [
       "13 mT",
       "This is half the right value: a factor \\(\\tfrac12\\) was put in. The solenoid formula has no \\(\\tfrac12\\) at its center."
      ],
      [
       "25 mT",
       "Correct. \\(B=\\mu_0\\frac{N}{L}I=4\\pi\\times10^{-7}\\times\\frac{500}{0.1}\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\) (L8, field of a solenoid; question bank Q90)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "A solenoid is formed by tightly winding a single layer of wire. The wire is 1×10⁻³m. What is the magnitude of the magnetic field inside the solenoid when there is a current of 0.081 A?",
     "o": [
      [
       "\\(3.1\\times10^{-3}\\ \\mathrm{T}\\)",
       "The digits do not match: \\(4\\pi\\times0.081=1.02\\), so the answer must begin with 1.02 whatever the power of ten."
      ],
      [
       "\\(6.2\\times10^{-3}\\ \\mathrm{T}\\)",
       "This is a distractor taken from the 500-turn solenoid question. The product \\(4\\pi\\times0.081\\) never gives 6.2."
      ],
      [
       "\\(25\\times10^{-3}\\ \\mathrm{T}\\)",
       "This is the answer of the other solenoid question (500 turns, 0.1 m, 4 A), not of this one."
      ],
      [
       "\\(1.02\\times10^{-2}\\ \\mathrm{T}\\)",
       "Correct. The turns touch, so \\(N/L=1/(1\\times10^{-3})=1000\\) turns per metre and \\(B=\\mu_0\\frac NL I\\). The slides and the book (Example 7.2) print \\(1.02\\times10^{-2}\\ \\mathrm{T}\\), and that is the choice to mark. ‡ The slide's own numbers give \\(4\\pi\\times10^{-7}\\times1000\\times0.081=1.02\\times10^{-4}\\ \\mathrm{T}\\), so the printed power of ten is a slip and no choice is exactly right."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "A solenoid 15-cm long wound with 100 turns would produce a magnetic field that is 5.1×10⁻⁵ T. The current is:",
     "o": [
      [
       "\\(3.6\\times10^{-2}\\ \\mathrm{A}\\)",
       "This current would give \\(B=\\mu_0NI/L=3.0\\times10^{-5}\\ \\mathrm{T}\\), less than the field asked for."
      ],
      [
       "\\(4.1\\times10^{-2}\\ \\mathrm{A}\\)",
       "This current would give \\(B=3.4\\times10^{-5}\\ \\mathrm{T}\\) in this solenoid, not \\(5.1\\times10^{-5}\\ \\mathrm{T}\\)."
      ],
      [
       "\\(8.1\\times10^{-5}\\ \\mathrm{A}\\)",
       "The power of ten is about a thousand times too small: such a current gives only \\(6.8\\times10^{-8}\\ \\mathrm{T}\\)."
      ],
      [
       "\\(6.1\\times10^{-2}\\ \\mathrm{A}\\)",
       "Correct. \\(I=\\frac{BL}{\\mu_0N}=\\frac{5.1\\times10^{-5}\\times0.15}{4\\pi\\times10^{-7}\\times100}=6.1\\times10^{-2}\\ \\mathrm{A}\\) (L8, Example 7.1; the bank prints the key letter of another choice at Q91, but its own example gives this value ‡)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "A solenoid with 500 turns is 0.1 m long and carries a current of 4.0 A. What strength of magnetic field will it have at its center?",
     "o": [
      [
       "3.1 MT",
       "This is \\(\\mu_0NI/L\\) divided by 8 (the paper prints MT, a slip for mT). With \\(n=5000\\) turns per metre the field is 25 mT."
      ],
      [
       "6.2 mT",
       "This is a quarter of the right value, as if the current were 1 A. Here \\(I=4\\ \\mathrm{A}\\)."
      ],
      [
       "13 mT",
       "This is half the right value: a factor \\(\\tfrac12\\) was put in. The solenoid formula has no \\(\\tfrac12\\) at its center."
      ],
      [
       "25 mT",
       "Correct. \\(B=\\mu_0\\frac{N}{L}I=4\\pi\\times10^{-7}\\times\\frac{500}{0.1}\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\) (L8, field of a solenoid; question bank Q90)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "A solenoid with 500 turns is 0.10 m long and carries a current of 4.0 A. What strength of the magnetic field will it have at its center?",
     "o": [
      [
       "\\(3.1\\times10^{-3}\\ \\mathrm{T}\\)",
       "This is \\(\\mu_0 NI/L\\) divided by 8. With 500 turns on 0.1 m, \\(n=5000\\) turns per metre gives 25 mT."
      ],
      [
       "\\(6.2\\times10^{-3}\\ \\mathrm{T}\\)",
       "This is a quarter of the right value, as if the current were 1 A. Here \\(I=4\\ \\mathrm{A}\\)."
      ],
      [
       "\\(13\\times10^{-3}\\ \\mathrm{mT}\\)",
       "Even read as \\(13\\times10^{-3}\\ \\mathrm{T}\\) (the paper prints mT, a slip) it is half the right value. The formula has no factor \\(\\tfrac12\\)."
      ],
      [
       "\\(25\\times10^{-3}\\ \\mathrm{T}\\)",
       "Correct. \\(B=\\mu_0\\frac{N}{L}I=4\\pi\\times10^{-7}\\times\\frac{500}{0.1}\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\) (L8, field of a solenoid; question bank Q90)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 9,
   "title": "Faraday's Law, Lenz's Law and Inductance",
   "notes": [
    {
     "h": "Faraday's experiment",
     "pts": [
      "This lecture is about magnetic fields that <b>vary in time</b>. Michael Faraday in England in <b>1831</b>, and independently Joseph Henry in the United States that same year, showed that an emf can be induced in a circuit by a changing magnetic field.",
      "<b>The setup:</b> a loop of wire connected to a galvanometer (a sensitive ammeter). There is no battery in the circuit.",
      "The figure has three pictures. (a) The hand moves the magnet, N pole first, toward the loop: the needle goes to one side. (b) The magnet rests: the needle is at zero. (c) The hand moves the magnet away: the needle goes to the other side and the current I in the loop is reversed.",
      "If the magnet is held stationary and the <b>loop</b> is moved toward or away from it, the needle also deflects."
     ],
     "table": [
      [
       "What is done",
       "What the galvanometer needle does"
      ],
      [
       "Magnet moved toward the loop",
       "Deflects in one direction"
      ],
      [
       "Magnet at rest, held stationary relative to the loop",
       "No deflection"
      ],
      [
       "Magnet moved away from the loop",
       "Deflects in the opposite direction"
      ],
      [
       "Loop moved toward or away from a fixed magnet",
       "Deflects"
      ]
     ],
     "fig": [
      "ph-faraday-loop"
     ],
     "figAt": {
      "ph-faraday-loop": 2
     },
     "figH": {
      "ph-faraday-loop": "Move the magnet and watch the needle"
     }
    },
    {
     "h": "Remarks: induced current and induced emf",
     "pts": [
      "Current is set up in the circuit <b>as long as there is relative motion</b> between the magnet and the loop. It does not matter which one of them moves.",
      "Current is set up even though <b>no batteries</b> are present in the circuit.",
      "This current is called an <b>induced current</b>, and we say that it is produced by an <b>induced emf</b>.",
      "An emf (and therefore a current as well) can be induced in various processes that involve a <b>change in a magnetic flux</b>. A strong field that does not change induces nothing."
     ]
    },
    {
     "h": "Faraday's law of induction",
     "pts": [
      "<b>Statement (learn it word for word):</b> The emf induced in a circuit is directly proportional to the time rate of change of the magnetic flux through the circuit.",
      "For one loop: \\[\\varepsilon=-\\frac{d\\Phi_B}{dt}\\]",
      "For a coil of N loops of the same area, the loops are in series, so their emfs add: \\[\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\] Here \\(\\Phi_B\\) is the flux through <b>one</b> loop.",
      "<b>Magnetic flux</b> through the loop: \\[\\Phi_B=\\int\\vec B\\cdot d\\vec A\\] The slide and the book print a closed integral \\(\\oint\\). The loop's surface is open, so the right sign is \\(\\int\\); over a closed surface the magnetic flux is always zero ‡. Its unit is the weber, \\(1\\ \\mathrm{Wb}=1\\ \\mathrm{T\\cdot m^2}\\) ‡.",
      "<b>Exam trap:</b> the law says magnetic <b>flux</b>. The sentence \"an induced emf is proportional to the rate of change of the magnetic <b>field</b>\" is <b>False</b>: flux also contains the area and the angle, so a loop that turns in a constant field has an emf although the field never changes. The question bank also counts \"magnetic field\" as a wrong choice. Both sets of slides and both editions of the book state the law with the word <b>flux</b>. They also say \"an emf can be induced by a changing magnetic field\": that is true, but it is the introduction, not the law. Some student copies mark the exam sentence True.",
      "Units check: \\(1\\ \\mathrm{T\\cdot m^2/s}=1\\ \\mathrm{V}\\), as the lecture example uses. The minus sign gives the direction (Lenz's law). When a problem asks for the magnitude, drop it."
     ]
    },
    {
     "h": "Flux BA cos θ and the ways to induce an emf",
     "pts": [
      "For a loop of area A in a uniform field: \\[\\Phi_B=BA\\cos\\theta\\] θ is the angle between B and the <b>normal</b> (the perpendicular) to the loop, not the angle with its plane. The figure shows a tilted loop of area A, the field arrows, and θ marked between the arrows and the dashed normal.",
      "So the induced emf is \\[\\varepsilon=-N\\frac{d}{dt}(BA\\cos\\theta)\\]",
      "An emf can be induced in the circuit in several ways:<br>• The magnitude of <b>B</b> can change with time.<br>• The <b>area</b> enclosed by the loop can change with time.<br>• The <b>angle θ</b> between B and the normal to the loop can change with time.<br>Any combination of these also works ‡.",
      "Field perpendicular to the plane of the coil: \\(\\theta=0\\), \\(\\cos\\theta=1\\), the flux is the largest, \\(BA\\). Field parallel to the plane: \\(\\theta=90^\\circ\\), the flux is zero."
     ],
     "table": [
      [
       "What changes",
       "Formula for the size of the emf"
      ],
      [
       "B only",
       "\\(\\frac{NA\\cos\\theta\\,\\Delta B}{\\Delta t}\\)"
      ],
      [
       "Area only",
       "\\(\\frac{NB\\cos\\theta\\,\\Delta A}{\\Delta t}\\)"
      ],
      [
       "Angle only",
       "\\(\\frac{NBA\\,|\\cos\\theta_f-\\cos\\theta_i|}{\\Delta t}\\)"
      ]
     ],
     "fig": [
      "ph-flux-angle",
      "ph-three-ways"
     ],
     "figAt": {
      "ph-flux-angle": 0,
      "ph-three-ways": 2
     },
     "figH": {
      "ph-flux-angle": "Turn the loop: Φ = BA cos θ",
      "ph-three-ways": "Three ways to induce an emf, and one that fails"
     }
    },
    {
     "h": "Lecture example (Example 8.1): square coil of 200 turns",
     "pts": [
      "<b>Question:</b> A coil consists of 200 turns of wire. Each turn is a square of side 18 cm, and a uniform magnetic field directed perpendicular to the plane of the coil is turned on. If the field changes linearly from 0 to 0.50 T in 0.80 s, what is the magnitude of the induced emf in the coil while the field is changing?",
      "Area of one turn: \\[A=(0.18)^2=0.0324\\ \\mathrm{m^2}\\]",
      "The flux at \\(t=0\\) is zero because \\(B=0\\). At \\(t=0.8\\ \\mathrm{s}\\), through one turn: \\[\\Phi_B=BA=0.50\\times0.0324\\] \\[\\Phi_B=0.0162\\ \\mathrm{T\\cdot m^2}\\]",
      "Faraday's law: \\[\\varepsilon=-N\\frac{\\Delta\\Phi_B}{\\Delta t}=-200\\times\\frac{0.0162-0}{0.8}\\] \\[\\varepsilon=-4.05\\ \\mathrm{V}\\] The slide rounds it to 4.1 V, so the magnitude is \\(|\\varepsilon|=4.1\\ \\mathrm{V}\\).",
      "<b>Method for every problem of this kind:</b> 1. Change cm² and mT and ms to m², T and s. 2. Find the area of one turn. 3. See what changes (B, A or θ) and write the change of flux. 4. Multiply by N and divide by the time. 5. If the current is asked, divide the emf by R."
     ],
     "fig": [
      "ph-flux-rate"
     ],
     "figAt": {
      "ph-flux-rate": 3
     },
     "figH": {
      "ph-flux-rate": "Example 8.1 as a graph: the emf is minus the slope of the flux"
     }
    },
    {
     "h": "Lenz's law",
     "pts": [
      "<b>Statement (word for word):</b> Lenz's law states that the induced current in a loop is in the direction that creates a magnetic field that <b>opposes the change in magnetic flux</b> through the area enclosed by the loop.",
      "The <b>negative sign</b> in Faraday's law is a consequence of Lenz's law: the induced emf opposes the change in the magnetic flux in the circuit. The induced emf and the change in flux have opposite algebraic signs.",
      "The induced current <b>tends to keep the original magnetic flux through the circuit from changing</b>. The law is a consequence of the <b>law of conservation of energy</b>.",
      "It opposes the <b>change</b>, not the flux itself. If the flux is growing, the induced field is opposite to the original field. If the flux is shrinking, the induced field is in the <b>same</b> direction as the original field.",
      "<b>How to find the direction ‡:</b> 1. Which way does the original field pass through the loop? 2. Is the flux increasing or decreasing? 3. Choose the induced field against that change. 4. Right hand: thumb along the induced field, the fingers curl along the induced current."
     ],
     "table": [
      [
       "Field through the loop",
       "Flux",
       "Induced field",
       "Induced current"
      ],
      [
       "Into the page",
       "Increasing",
       "Out of the page",
       "Counterclockwise"
      ],
      [
       "Into the page",
       "Decreasing",
       "Into the page",
       "Clockwise"
      ],
      [
       "Out of the page",
       "Increasing",
       "Into the page",
       "Clockwise"
      ],
      [
       "Out of the page",
       "Decreasing",
       "Out of the page",
       "Counterclockwise"
      ]
     ],
     "fig": [
      "ph-lenz"
     ],
     "figAt": {
      "ph-lenz": 4
     },
     "figH": {
      "ph-lenz": "Lenz's law: all four cases"
     }
    },
    {
     "h": "Motional emf (book only)",
     "pts": [
      "A straight conductor of length l moves with constant velocity v, <b>perpendicular to a uniform magnetic field</b> (into the page in the figure), pushed by an external agent. The figure shows a vertical rod moving to the right, with + at its upper end and − at its lower end.",
      "The electrons feel \\(\\vec F_B=q\\,\\vec v\\times\\vec B\\) along the length of the rod. They move to the <b>lower</b> end and leave a net <b>positive</b> charge at the <b>upper</b> end. This charge separation makes an electric field E inside the conductor.",
      "Charge collects until the two forces balance: \\[qE=qvB\\ \\Rightarrow\\ E=vB\\] The potential difference between the ends is then \\[\\Delta V=E\\ell=B\\ell v\\]",
      "The upper end is at a higher potential than the lower end. The potential difference lasts as long as the conductor keeps moving through the field. If the motion is reversed, the <b>polarity is also reversed</b>.",
      "<b>From Faraday's law:</b> a bar slides on two rails joined by a resistor R. If x is the position of the bar, the enclosed area is \\(\\ell x\\) (the book prints only \"=x\" ‡), so \\(\\Phi_B=B\\ell x\\). With \\(dx/dt=v\\): \\[\\varepsilon=-\\frac{d}{dt}(B\\ell x)=-B\\ell v\\]",
      "Size of the induced current in a circuit of resistance R: \\[I=\\frac{|\\varepsilon|}{R}=\\frac{B\\ell v}{R}\\]",
      "The bar carries a current in a field, so it feels a magnetic force \\(F=BI\\ell\\) against its motion. To keep a constant speed the applied force must equal it, and its power \\(Fv\\) all goes to the resistor as \\(I^2R\\) ‡. Problems 10 and 11 of the book use this."
     ],
     "fig": [
      "ph-motional-rod",
      "ph-sliding-bar"
     ],
     "figAt": {
      "ph-motional-rod": 3,
      "ph-sliding-bar": 6
     },
     "figH": {
      "ph-motional-rod": "Why the two ends of a moving rod are charged",
      "ph-sliding-bar": "The bar on two rails: emf, current, force and power"
     }
    },
    {
     "h": "Sheet 8, solved step by step",
     "pts": [
      "<b>Q1.</b> A 50-turn rectangular coil of dimensions 5 cm × 10 cm is allowed to fall from a position where B = 0 to a new position where B = 0.5 T, and the field is perpendicular to the plane of the coil. Calculate the magnitude of the average emf if the displacement occurs in 0.25 s.<br>Given: \\(N=50,\\ \\Delta B=0.5\\ \\mathrm{T},\\ \\Delta t=0.25\\ \\mathrm{s}\\)<br>Area of one turn: \\(A=0.05\\times0.10=0.005\\ \\mathrm{m^2}\\)<br>Law: \\(|\\varepsilon|=\\frac{NA\\,\\Delta B}{\\Delta t}\\)<br>Substitute: \\(|\\varepsilon|=\\frac{50\\times0.005\\times0.5}{0.25}\\)<br>Result: \\(|\\varepsilon|=0.5\\ \\mathrm{V}=500\\ \\mathrm{mV}\\)",
      "<b>Q2.</b> A flat loop of wire consisting of a single turn of cross-sectional area 8 cm² is perpendicular to a magnetic field that increases uniformly in magnitude from 0.5 T to 2.5 T in 1 s. What is the resulting induced current if the loop has a resistance of 2 Ω?<br>Given: \\(N=1,\\ A=8\\times10^{-4}\\ \\mathrm{m^2},\\ R=2\\ \\Omega\\)<br>Change of field: \\(\\Delta B=2.5-0.5=2\\ \\mathrm{T}\\)<br>Faraday's law: \\(|\\varepsilon|=\\frac{A\\,\\Delta B}{\\Delta t}=\\frac{8\\times10^{-4}\\times2}{1}\\)<br>So: \\(|\\varepsilon|=1.6\\times10^{-3}\\ \\mathrm{V}=1.6\\ \\mathrm{mV}\\)<br>Ohm's law: \\(I=\\frac{|\\varepsilon|}{R}=\\frac{1.6\\ \\mathrm{mV}}{2\\ \\Omega}=0.8\\ \\mathrm{mA}\\)",
      "<b>Q3.</b> A 25-turn circular coil of wire has diameter 1 m. It is placed with its axis along the direction of the Earth's magnetic field of 50 µT, and then in 0.2 s it is flipped 180°. An average emf of what magnitude is generated in the coil?<br>Given: \\(N=25,\\ r=0.5\\ \\mathrm{m},\\ B=50\\times10^{-6}\\ \\mathrm{T}\\)<br>Area: \\(A=\\pi(0.5)^2=0.785\\ \\mathrm{m^2}\\)<br>Law (only the angle changes): \\(\\varepsilon=-NBA\\,\\frac{\\cos\\theta_f-\\cos\\theta_i}{\\Delta t}\\)<br>Angles: \\(\\cos180^\\circ-\\cos0^\\circ=-1-1=-2\\)<br>Substitute: \\(\\varepsilon=\\frac{25\\times50\\times10^{-6}\\times0.785\\times2}{0.2}\\)<br>Result: \\(\\varepsilon=9.82\\times10^{-3}\\ \\mathrm{V}=9.82\\ \\mathrm{mV}\\)",
      "<b>Q4.</b> A magnetic field of 0.2 T exists within a solenoid of 500 turns and a diameter of 10.0 cm. How rapidly (that is, within what period of time) must the field be reduced to zero, if the average induced emf within the coil during this time interval is to be 10.0 kV?<br>Given: \\(N=500,\\ r=0.05\\ \\mathrm{m},\\ \\Delta B=0.2\\ \\mathrm{T}\\)<br>Required emf: \\(|\\varepsilon|=10\\ \\mathrm{kV}=10^4\\ \\mathrm{V}\\)<br>Area: \\(A=\\pi(0.05)^2=7.85\\times10^{-3}\\ \\mathrm{m^2}\\)<br>Faraday's law solved for the time: \\(\\Delta t=\\frac{NA\\,\\Delta B}{|\\varepsilon|}\\)<br>Substitute: \\(\\Delta t=\\frac{500\\times7.85\\times10^{-3}\\times0.2}{10^4}\\)<br>Result: \\(\\Delta t=7.85\\times10^{-5}\\ \\mathrm{s}=78.5\\ \\mathrm{\\mu s}\\)",
      "<b>Q5.</b> A 30-turn circular coil of radius 4.0 cm and resistance 1.0 Ω is placed in a magnetic field directed perpendicular to the plane of the coil. The magnitude of the field varies in time according to B = 0.01t + 0.04t², where t is in seconds and B is in tesla. Calculate the induced emf in the coil at t = 5.0 s.<br>Given: \\(N=30,\\ r=0.04\\ \\mathrm{m},\\ t=5\\ \\mathrm{s}\\)<br>Area: \\(A=\\pi(0.04)^2=5.03\\times10^{-3}\\ \\mathrm{m^2}\\)<br>Differentiate: \\(\\frac{dB}{dt}=0.01+0.08t\\)<br>At 5 s: \\(\\frac{dB}{dt}=0.01+0.4=0.41\\ \\mathrm{T/s}\\)<br>Law: \\(|\\varepsilon|=NA\\frac{dB}{dt}=30\\times5.03\\times10^{-3}\\times0.41\\)<br>Result: \\(|\\varepsilon|=0.0618\\ \\mathrm{V}=61.8\\ \\mathrm{mV}\\)",
      "<b>Slip in the sheet, Q5 ‡:</b> the solution prints \\(dB/dt=410\\) and \\(30\\times410\\times\\pi(0.04)^2\\). The right rate is \\(0.41\\ \\mathrm{T/s}\\). With 410 the emf would be 61.8 V; the sheet's final answer, 61.8 mV, is right.",
      "<b>Q6.</b> A coil formed by wrapping 50 turns of wire in the shape of a square is positioned in a magnetic field so that the normal to the plane of the coil makes an angle of 30.0° with the direction of the field. When the field is increased uniformly from 200 µT to 600 µT in 0.400 s, an emf of magnitude 80.0 mV is induced in the coil. What is the total length of the wire?<br>Given: \\(N=50,\\ \\theta=30^\\circ,\\ \\Delta B=400\\times10^{-6}\\ \\mathrm{T}\\)<br>Law, with a square of side l: \\(|\\varepsilon|=\\frac{N\\ell^2\\,\\Delta B\\cos\\theta}{\\Delta t}\\)<br>Solve for the area: \\(\\ell^2=\\frac{80\\times10^{-3}\\times0.4}{50\\times400\\times10^{-6}\\cos30^\\circ}\\)<br>So: \\(\\ell^2=1.85\\ \\mathrm{m^2},\\quad\\ell=1.36\\ \\mathrm{m}\\)<br>Length of wire (4 sides, 50 turns): \\(4\\ell N=4\\times1.36\\times50=272\\ \\mathrm{m}\\)"
     ]
    },
    {
     "h": "Book sheet of Chapter 8: the problems that are not in Sheet 8",
     "pts": [
      "The book's Sheet 8 has 11 problems. Its Q1, 2, 3, 5, 6 and 7 are the six problems of Sheet 8 above. The other five have no solution in the course files; we solved them here.",
      "<b>Book Q4.</b> A strong electromagnet produces a uniform magnetic field of 1.60 T over a cross-sectional area of 0.2 m². A coil having 200 turns and a total resistance of 20 Ω is placed around the electromagnet. The current in the electromagnet is smoothly reduced until it reaches zero in 20 ms. What is the current induced in the coil?<br>Given: \\(N=200,\\ A=0.2\\ \\mathrm{m^2},\\ \\Delta t=0.02\\ \\mathrm{s}\\)<br>Faraday's law: \\(|\\varepsilon|=\\frac{NA\\,\\Delta B}{\\Delta t}=\\frac{200\\times0.2\\times1.6}{0.02}\\)<br>So: \\(|\\varepsilon|=3200\\ \\mathrm{V}\\)<br>Ohm's law: \\(I=\\frac{|\\varepsilon|}{R}=\\frac{3200}{20}=160\\ \\mathrm{A}\\)",
      "<b>Book Q8.</b> An automobile has a vertical radio antenna 1.20 m long. It travels at 65.0 km/h on a horizontal road where the Earth's magnetic field is 50.0 µT directed toward the north and downward at an angle of 65.0° below the horizontal. (a) Specify the direction that the automobile should move in order to generate the maximum motional emf in the antenna, with the top of the antenna positive relative to the bottom. (b) Calculate the magnitude of this induced emf.<br>(a) The horizontal part of B points north. For the top to be positive, the force on positive charge must point up. East × north = up, so the car must move east: \\(\\vec F=q\\,\\vec v\\times\\vec B\\)<br>(b) Speed: \\(v=\\frac{65}{3.6}=18.1\\ \\mathrm{m/s}\\)<br>Horizontal field: \\(B_h=50\\times10^{-6}\\cos65^\\circ=2.11\\times10^{-5}\\ \\mathrm{T}\\)<br>Law: \\(\\varepsilon=B_h\\,\\ell v=2.11\\times10^{-5}\\times1.2\\times18.06\\)<br>Result: \\(\\varepsilon=4.58\\times10^{-4}\\ \\mathrm{V}=0.458\\ \\mathrm{mV}\\)",
      "<b>Figure of problem 9:</b> two horizontal rails, a resistor R joining their left ends, and a vertical bar of length l lying across them, pulled to the right by the force F<sub>app</sub>.",
      "<b>Book Q9.</b> A bar slides on two rails joined by a resistor. R = 6 Ω, l = 1.2 m, and a uniform 2.50 T magnetic field is directed into the page. At what speed should the bar be moved to produce a current of 0.500 A in the resistor?<br>Law: \\(I=\\frac{B\\ell v}{R}\\ \\Rightarrow\\ v=\\frac{IR}{B\\ell}\\)<br>Substitute: \\(v=\\frac{0.5\\times6}{2.5\\times1.2}=\\frac{3}{3}\\)<br>Result: \\(v=1.00\\ \\mathrm{m/s}\\)",
      "<b>Book Q10.</b> A conducting rod of length l moves on two horizontal, frictionless rails, as in the figure of problem 9. If a constant force of 1.0 N moves the bar at 2.00 m/s through a magnetic field B directed into the page, (a) what is the current through the 8 Ω resistor R? (b) What is the rate at which energy is delivered to the resistor?<br>Constant speed, no friction, so all the power of the force goes to the resistor: \\(P=Fv=1.0\\times2.00=2.00\\ \\mathrm{W}\\)<br>(a) Current: \\(P=I^2R\\ \\Rightarrow\\ I=\\sqrt{\\tfrac{2}{8}}=0.500\\ \\mathrm{A}\\)<br>(b) Rate of energy delivered: \\(P=I^2R=2.00\\ \\mathrm{W}\\)",
      "<b>Book Q11.</b> A bar can slide without friction (figure of problem 9; the book prints \"problem 8\" ‡). The resistor is 6.00 Ω, and a 2.50 T magnetic field is directed into the paper. Let l = 1.20 m. (a) Calculate the applied force required to move the bar to the right at a constant speed of 2.00 m/s. (b) At what rate is energy delivered to the resistor?<br>Motional emf: \\(|\\varepsilon|=B\\ell v=2.5\\times1.2\\times2=6\\ \\mathrm{V}\\)<br>Current: \\(I=\\frac{|\\varepsilon|}{R}=\\frac{6}{6}=1\\ \\mathrm{A}\\)<br>(a) Constant speed, so the applied force equals the magnetic force: \\(F=BI\\ell=2.5\\times1\\times1.2=3.00\\ \\mathrm{N}\\)<br>(b) Power: \\(P=I^2R=1^2\\times6=6.00\\ \\mathrm{W}\\)<br>Check: \\(P=Fv=3\\times2=6\\ \\mathrm{W}\\)"
     ]
    },
    {
     "h": "Inductance and self-inductance (book, Chapter 9)",
     "pts": [
      "<b>Inductance</b> is the electrical property that <b>opposes any change in the magnitude of current</b> in a circuit. Its symbol is the letter <b>L</b>. Devices used to provide inductance are called <b>inductors</b>, also known as <b>chokes, reactors, and coils</b>.",
      "A time-varying current in a circuit produces an induced emf opposing the emf that initially set up that current. This is the basis of the inductor. <b>Energy is stored in the magnetic field</b> of an inductor.",
      "<b>Terminology:</b> use \"emf\" and \"current\" when they are caused by batteries or other sources. Use \"induced emf\" and \"induced current\" when they are caused by changing magnetic fields.",
      "<b>What happens when the switch is closed:</b><br>1. The current does not immediately reach its maximum value.<br>2. Faraday's law can be used to describe the effect.<br>3. As the current increases with time, the magnetic flux through the loop due to this current also increases.<br>4. This increasing flux creates an induced emf in the circuit.<br>5. The induced emf would cause a current whose magnetic field opposes the change in the original field.<br>6. So its direction is opposite the direction of the emf of the battery. The current increases <b>gradually</b> to its final equilibrium value. This effect is called <b>self-inductance</b>.",
      "The changing flux and the emf arise from the circuit itself, so \\(\\varepsilon_L\\) is called a <b>self-induced emf</b>. It is always proportional to the time rate of change of the current: \\[\\varepsilon_L=-L\\frac{dI}{dt}\\]",
      "L is the constant of proportionality, the <b>inductance of the coil</b>. It depends on the <b>geometry</b> of the coil and other physical characteristics. The voltage drop across an inductor is \\[V_L=L\\frac{\\Delta I}{\\Delta t}\\]",
      "Whenever the current through an inductor changes, a voltage is induced that <b>opposes this change</b>. A steady current gives zero induced emf.",
      "<b>Book wording ‡:</b> the book writes \"the emf is proportional to the flux\". It should say the rate of change of the flux; the flux is proportional to the field, and the field to the current."
     ],
     "fig": [
      "ph-self-induction"
     ],
     "figAt": {
      "ph-self-induction": 3
     },
     "figH": {
      "ph-self-induction": "Close the switch: why the current grows gradually"
     }
    },
    {
     "h": "Inductance of a coil and of a solenoid",
     "pts": [
      "A closely spaced coil of N turns carrying current I: \\[L=\\frac{N\\Phi_B}{I}=-\\frac{\\varepsilon_L}{dI/dt}\\] The inductance is a measure of the <b>opposition to a change in current</b>.",
      "SI unit: the <b>henry (H)</b>, named for Joseph Henry: \\[1\\ \\mathrm{H}=1\\ \\frac{\\mathrm{V\\cdot s}}{\\mathrm{A}}\\] The symbol of an inductor is a small row of coil loops on a wire.",
      "<b>In a solenoid:</b> closing the switch makes a current flow and produce a magnetic field; the field changes the flux through the solenoid; the changing flux induces an emf to oppose the change. This induced emf acts like a battery pushing current in the opposite direction. The changing current induces a current <b>in the same coil</b>, which is why it is called self-inductance.",
      "The book's figures A to E show: the open circuit with I = 0; the field and current after closing; the induced current against the original current; the induced emf drawn as a battery in the circuit; and the flux through the loops. The book says the induced current opposes the original current: that is while the current is growing. When it is falling, the induced current helps it ‡. Figure E labels the <b>total</b> flux as \\(\\Phi_B=NBA\\), but in \\(L=N\\Phi_B/I\\) the symbol \\(\\Phi_B\\) is the flux of <b>one</b> turn, \\(BA\\) ‡. Do not multiply by N twice.",
      "Solenoid with \\(\\ell\\) much greater than its radius, flux through each turn of area A: \\[\\Phi_B=BA=\\mu_0\\frac{N}{\\ell}IA\\]",
      "Put it in \\(L=N\\Phi_B/I\\); the current cancels: \\[L=\\frac{\\mu_0N^2A}{\\ell}=\\mu_0n^2V\\] with \\(n=N/\\ell\\) turns per metre and \\(V=A\\ell\\) the <b>volume</b> inside the solenoid (not a voltage).",
      "So L depends on the geometry only, <b>not on the current</b>. Twice the turns (same length and area) gives 4 times L; twice the area gives 2 times L; twice the length gives half of L."
     ],
     "formula": [
      "L = N * Phi / I            (Phi = flux of ONE turn)",
      "L = mu0 * N^2 * A / l      mu0 = 4*pi*10^-7 T.m/A",
      "emf = - L * dI/dt"
     ],
     "fig": [
      "ph-solenoid-inductance"
     ],
     "figAt": {
      "ph-solenoid-inductance": 6
     },
     "figH": {
      "ph-solenoid-inductance": "What changes L, and what does not"
     }
    },
    {
     "h": "Examples 9.1 and 9.2",
     "pts": [
      "<b>Example 9.1 (A).</b> Calculate the inductance of an air-core solenoid containing 300 turns if the length of the solenoid is 25.0 cm and its cross-sectional area is 4.00 cm².",
      "\\[L=\\frac{\\mu_0N^2A}{\\ell}\\] \\[L=\\frac{4\\pi\\times10^{-7}\\times300^2\\times4\\times10^{-4}}{0.25}\\] \\[L=1.81\\times10^{-4}\\ \\mathrm{H}=0.181\\ \\mathrm{mH}\\]",
      "<b>(B)</b> Calculate the self-induced emf if the current is <b>decreasing</b> at the rate of 50.0 A/s. Decreasing means \\(dI/dt=-50\\): \\[\\varepsilon_L=-L\\frac{dI}{dt}=-(1.81\\times10^{-4})(-50)\\] \\[\\varepsilon_L=9.05\\times10^{-3}\\ \\mathrm{V}=9.05\\ \\mathrm{mV}\\]",
      "<b>Example 9.2.</b> A coil has an inductance of 3.00 mH, and the current in it changes from 0.200 A to 1.50 A in a time of 0.200 s. Find the magnitude of the average induced emf. \\[|\\varepsilon|=L\\frac{\\Delta I}{\\Delta t}=3\\times10^{-3}\\times\\frac{1.50-0.200}{0.200}\\] \\[|\\varepsilon|=1.95\\times10^{-2}\\ \\mathrm{V}=19.5\\ \\mathrm{mV}\\]"
     ]
    },
    {
     "h": "Inductors in series and in parallel",
     "pts": [
      "<b>Series:</b> the inductors have the <b>same current</b> through them, and the voltages add: \\[v_L=(L_1+L_2+L_3)\\frac{di_L}{dt}\\] \\[L_{eq}=L_1+L_2+L_3+\\dots\\]",
      "<b>Parallel:</b> the inductors have the <b>same voltage</b> across them. Kirchhoff's rule gives \\(i_L=i_1+i_2+i_3\\), and each current is \\(i=\\frac1L\\int v\\,dt\\), so \\[\\frac1{L_{eq}}=\\frac1{L_1}+\\frac1{L_2}+\\frac1{L_3}+\\dots\\]",
      "Two inductors in parallel: \\[L_{eq}=\\frac{L_1L_2}{L_1+L_2}\\] These are the same rules as for <b>resistors</b>, and the opposite of capacitors ‡.",
      "<b>Example 9.3.</b> Find the equivalent inductance of the circuit: 4 H on the top wire, then a 7 H inductor going down, and beyond it 20 H (top), 12 H (right side) and 10 H (bottom); 8 H on the bottom wire back to the source.",
      "Start from the far end. 12, 10 and 20 are in series: \\[12+10+20=42\\ \\mathrm{H}\\] 42 H is in parallel with 7 H: \\[\\frac{42\\times7}{42+7}=6\\ \\mathrm{H}\\] 6 H is in series with 8 H and 4 H: \\[L_{eq}=6+8+4=18\\ \\mathrm{H}\\]"
     ],
     "fig": [
      "ph-inductor-reduce"
     ],
     "figAt": {
      "ph-inductor-reduce": 4
     },
     "figH": {
      "ph-inductor-reduce": "Example 9.3: reduce the circuit from the far end"
     }
    },
    {
     "h": "Sheet 9 (inductance), solved, and the book's MCQs",
     "pts": [
      "These are the nine problems of <b>Sheet 9</b>, which is in the book (the 2023-24 edition prints its number; there is no separate solved file). The book gives no solutions, so these are ours. Q3 and Q4 are printed copies of Q1 and Q2.",
      "<b>Q1 (and Q3).</b> A 2.00 H inductor carries a steady current of 0.500 A. When the switch in the circuit is opened, the current is effectively zero after 10.0 ms. What is the average induced emf in the inductor during this time?<br>Given: \\(L=2\\ \\mathrm{H},\\ \\Delta I=0-0.5=-0.5\\ \\mathrm{A}\\)<br>Law: \\(\\varepsilon_L=-L\\frac{\\Delta I}{\\Delta t}\\)<br>Substitute: \\(\\varepsilon_L=-2\\times\\frac{-0.5}{10\\times10^{-3}}\\)<br>Result: \\(\\varepsilon_L=100\\ \\mathrm{V}\\)",
      "<b>Q2 (and Q4).</b> Calculate the magnetic flux through the area enclosed by a 300-turn, 7.20 mH coil when the current in the coil is 10.0 mA.<br>Law: \\(L=\\frac{N\\Phi_B}{I}\\ \\Rightarrow\\ \\Phi_B=\\frac{LI}{N}\\)<br>Substitute: \\(\\Phi_B=\\frac{7.2\\times10^{-3}\\times10\\times10^{-3}}{300}\\)<br>Result: \\(\\Phi_B=2.40\\times10^{-7}\\ \\mathrm{Wb}\\ (\\mathrm{T\\cdot m^2})\\)",
      "<b>Q5.</b> A 40.0 mA current is carried by a uniformly wound air-core solenoid with 450 turns, a 15.0 mm diameter, and 12.0 cm length. Compute (a) the magnetic field inside the solenoid, (b) the magnetic flux through each turn, and (c) the inductance of the solenoid. (d) If the current were different, which of these quantities would change?<br>(a) Field: \\(B=\\frac{\\mu_0NI}{\\ell}=\\frac{4\\pi\\times10^{-7}\\times450\\times0.04}{0.12}\\)<br>So: \\(B=1.88\\times10^{-4}\\ \\mathrm{T}=188\\ \\mathrm{\\mu T}\\)<br>Area (radius 7.5 mm): \\(A=\\pi(7.5\\times10^{-3})^2=1.77\\times10^{-4}\\ \\mathrm{m^2}\\)<br>(b) Flux through each turn: \\(\\Phi_B=BA=3.33\\times10^{-8}\\ \\mathrm{Wb}\\)<br>(c) Inductance: \\(L=\\frac{N\\Phi_B}{I}=\\frac{450\\times3.33\\times10^{-8}}{0.04}\\)<br>So: \\(L=3.75\\times10^{-4}\\ \\mathrm{H}=0.375\\ \\mathrm{mH}\\)<br>(d) The field and the flux are proportional to the current, so they change. The inductance depends only on the geometry, so it stays the same: \\(L=\\frac{\\mu_0N^2A}{\\ell}\\)",
      "<b>Q6.</b> The current in a 90.0 mH inductor changes with time as I = 1.00t² − 6.00t (in SI units). Find the magnitude of the induced emf at (a) t = 1.00 s and (b) t = 4.00 s. (c) At what time is the emf zero?<br>Differentiate: \\(\\frac{dI}{dt}=2t-6\\)<br>Law: \\(|\\varepsilon_L|=L\\left|\\frac{dI}{dt}\\right|=0.09\\,|2t-6|\\)<br>(a) At 1 s: \\(|\\varepsilon_L|=0.09\\times4=0.36\\ \\mathrm{V}=360\\ \\mathrm{mV}\\)<br>(b) At 4 s: \\(|\\varepsilon_L|=0.09\\times2=0.18\\ \\mathrm{V}=180\\ \\mathrm{mV}\\)<br>(c) The emf is zero when the current stops changing: \\(2t-6=0\\ \\Rightarrow\\ t=3.00\\ \\mathrm{s}\\)",
      "<b>Q7.</b> A solenoid has 120 turns uniformly wrapped around a wooden core, which has a diameter of 10.0 mm and a length of 9.00 cm. Calculate the inductance of the solenoid.<br>Wood is not magnetic, so use the air value ‡: \\(\\mu_0=4\\pi\\times10^{-7}\\ \\mathrm{T\\cdot m/A}\\)<br>Area (radius 5 mm): \\(A=\\pi(5\\times10^{-3})^2=7.85\\times10^{-5}\\ \\mathrm{m^2}\\)<br>Law: \\(L=\\frac{\\mu_0N^2A}{\\ell}\\)<br>Substitute: \\(L=\\frac{4\\pi\\times10^{-7}\\times120^2\\times7.85\\times10^{-5}}{0.09}\\)<br>Result: \\(L=1.58\\times10^{-5}\\ \\mathrm{H}=15.8\\ \\mathrm{\\mu H}\\)",
      "<b>Q8.</b> If a 1.5 mH inductor is connected in series with a 680 µH inductor, what is the total inductance?<br>Same unit: \\(680\\ \\mathrm{\\mu H}=0.68\\ \\mathrm{mH}\\)<br>Series, add: \\(L_{eq}=1.5+0.68=2.18\\ \\mathrm{mH}\\)",
      "<b>Q9.</b> If a 1.5 mH inductor is connected in parallel with a 680 µH inductor, what is the total inductance?<br>Law: \\(L_{eq}=\\frac{L_1L_2}{L_1+L_2}\\)<br>Substitute: \\(L_{eq}=\\frac{1.5\\times0.68}{1.5+0.68}=\\frac{1.02}{2.18}\\)<br>Result: \\(L_{eq}=0.468\\ \\mathrm{mH}=468\\ \\mathrm{\\mu H}\\)",
      "<b>Book MCQs (no key in the book, solved by us):</b><br>1. The henry = volt·second/ampere (A).<br>2. Induced emf to the right in an inductor: the current is increasing and leftward (D), because the emf opposes the growth.<br>3. 10 turns, 3.5 mH, 2.0 A: \\(\\Phi_B=LI/N=7.0\\times10^{-4}\\ \\mathrm{Wb}\\) (C).<br>4. Long solenoid: \\(\\mu_0N^2A/\\ell\\) (B).<br>5. 3.5 mH and 4.5 mH in series: 8.0 mH (E).<br>6. Same two in series, total emf 16 V, emf of the larger: \\(16\\times4.5/8=9.0\\ \\mathrm{V}\\) (B).<br>7. Same two in parallel: \\(3.5\\times4.5/8=1.97\\approx2.0\\ \\mathrm{mH}\\) (A)."
     ],
     "fig": [
      "ph-inductor-emf"
     ],
     "figAt": {
      "ph-inductor-emf": 4
     },
     "figH": {
      "ph-inductor-emf": "Problem 6: the emf follows the slope of the current"
     }
    }
   ],
   "cards": [
    [
     "Faraday's law of induction (statement)",
     "The emf induced in a circuit is directly proportional to the time rate of change of the magnetic flux through the circuit."
    ],
    [
     "Faraday's law for a coil of N loops",
     "\\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\), where \\(\\Phi_B\\) is the flux through one loop."
    ],
    [
     "Magnetic flux through a flat loop",
     "\\(\\Phi_B=BA\\cos\\theta\\), θ is between B and the normal to the loop."
    ],
    [
     "Three ways to induce an emf in a circuit",
     "1. The magnitude of B changes with time. 2. The area enclosed by the loop changes with time. 3. The angle θ between B and the normal to the loop changes with time."
    ],
    [
     "Lenz's law (statement)",
     "The induced current in a loop is in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop."
    ],
    [
     "Why is there a minus sign in Faraday's law?",
     "It is a consequence of Lenz's law: the induced emf opposes the change in the magnetic flux in the circuit."
    ],
    [
     "Lenz's law is a consequence of which law?",
     "The law of conservation of energy."
    ],
    [
     "Faraday's experiment: magnet toward, at rest, away",
     "Toward: the needle deflects in one direction. At rest: no deflection. Away: it deflects in the opposite direction."
    ],
    [
     "Induced current",
     "A current set up with no battery in the circuit, as long as there is relative motion between magnet and loop. It is produced by an induced emf."
    ],
    [
     "Motional emf",
     "\\(|\\varepsilon|=B\\ell v\\), for a conductor of length l moving perpendicular to the field with speed v."
    ],
    [
     "Current in the sliding bar circuit",
     "\\(I=\\frac{B\\ell v}{R}\\)"
    ],
    [
     "Average emf when a coil is flipped 180° in a field",
     "\\(|\\varepsilon|=\\frac{2NBA}{\\Delta t}\\), because \\(\\cos\\theta\\) goes from 1 to −1."
    ],
    [
     "Inductance (definition)",
     "The electrical property that opposes any change in the magnitude of current in a circuit. Symbol L."
    ],
    [
     "Other names of inductors",
     "Chokes, reactors, and coils."
    ],
    [
     "Self-induced emf",
     "\\(\\varepsilon_L=-L\\frac{dI}{dt}\\). It is zero when the current is steady."
    ],
    [
     "Unit of inductance",
     "The henry (H): \\(1\\ \\mathrm{H}=1\\ \\mathrm{V\\cdot s/A}\\)."
    ],
    [
     "Inductance of a coil from its flux",
     "\\(L=\\frac{N\\Phi_B}{I}\\)"
    ],
    [
     "Inductance of a solenoid",
     "\\(L=\\frac{\\mu_0N^2A}{\\ell}=\\mu_0n^2V\\), V is the volume. It does not depend on the current."
    ],
    [
     "Where is energy stored in an inductor?",
     "In its magnetic field."
    ],
    [
     "Inductors in series and in parallel",
     "Series (same current): \\(L_{eq}=L_1+L_2+\\dots\\) Parallel (same voltage): \\(\\frac1{L_{eq}}=\\frac1{L_1}+\\frac1{L_2}+\\dots\\)"
    ]
   ],
   "qa": [
    [
     "A magnetic field of 0.2 T exists within a solenoid of 500 turns and a diameter of 10.0 cm. How rapidly (that is, within what period of time) must the field be reduced to zero, if the average induced emf within the coil during this time interval is to be 10.0 kV?",
     "Given: \\(N=500,\\ r=0.05\\ \\mathrm{m},\\ \\Delta B=0.2\\ \\mathrm{T}\\)\nRequired emf: \\(|\\varepsilon|=10\\ \\mathrm{kV}=10^4\\ \\mathrm{V}\\)\nArea: \\(A=\\pi(0.05)^2=7.85\\times10^{-3}\\ \\mathrm{m^2}\\)\nFaraday's law solved for the time: \\(\\Delta t=\\frac{NA\\,\\Delta B}{|\\varepsilon|}\\)\nSubstitute: \\(\\Delta t=\\frac{500\\times7.85\\times10^{-3}\\times0.2}{10^4}\\)\nResult: \\(\\Delta t=7.85\\times10^{-5}\\ \\mathrm{s}=78.5\\ \\mathrm{\\mu s}\\)",
     "Sheet 8 Q4"
    ],
    [
     "A coil formed by wrapping 50 turns of wire in the shape of a square is positioned in a magnetic field so that the normal to the plane of the coil makes an angle of 30.0° with the direction of the field. When the field is increased uniformly from 200 µT to 600 µT in 0.400 s, an emf of magnitude 80.0 mV is induced in the coil. What is the total length of the wire?",
     "Given: \\(N=50,\\ \\theta=30^\\circ,\\ \\Delta B=400\\times10^{-6}\\ \\mathrm{T}\\)\nLaw, with a square of side l: \\(|\\varepsilon|=\\frac{N\\ell^2\\,\\Delta B\\cos\\theta}{\\Delta t}\\)\nSolve for the area: \\(\\ell^2=\\frac{80\\times10^{-3}\\times0.4}{50\\times400\\times10^{-6}\\cos30^\\circ}\\)\nSo: \\(\\ell^2=1.85\\ \\mathrm{m^2},\\quad\\ell=1.36\\ \\mathrm{m}\\)\nLength of wire (4 sides, 50 turns): \\(4\\ell N=4\\times1.36\\times50=272\\ \\mathrm{m}\\)",
     "Sheet 8 Q6"
    ],
    [
     "A 30-turn circular coil of radius 4.0 cm and resistance 1.0 Ω is placed in a magnetic field directed perpendicular to the plane of the coil. The magnitude of the field varies in time according to B = 0.01t + 0.04t², where t is in seconds and B is in tesla. Calculate the induced emf in the coil at t = 5.0 s.",
     "Given: \\(N=30,\\ r=0.04\\ \\mathrm{m},\\ t=5\\ \\mathrm{s}\\)\nArea: \\(A=\\pi(0.04)^2=5.03\\times10^{-3}\\ \\mathrm{m^2}\\)\nDifferentiate: \\(\\frac{dB}{dt}=0.01+0.08t\\)\nAt 5 s: \\(\\frac{dB}{dt}=0.01+0.4=0.41\\ \\mathrm{T/s}\\)\nLaw: \\(|\\varepsilon|=NA\\frac{dB}{dt}=30\\times5.03\\times10^{-3}\\times0.41\\)\nResult: \\(|\\varepsilon|=0.0618\\ \\mathrm{V}=61.8\\ \\mathrm{mV}\\)",
     "Sheet 8 Q5"
    ],
    [
     "A 25-turn circular coil of wire has diameter 1 m. It is placed with its axis along the direction of the Earth's magnetic field of 50 µT, and then in 0.2 s it is flipped 180°. An average emf of what magnitude is generated in the coil?",
     "Given: \\(N=25,\\ r=0.5\\ \\mathrm{m},\\ B=50\\times10^{-6}\\ \\mathrm{T}\\)\nArea: \\(A=\\pi(0.5)^2=0.785\\ \\mathrm{m^2}\\)\nLaw (only the angle changes): \\(\\varepsilon=-NBA\\,\\frac{\\cos\\theta_f-\\cos\\theta_i}{\\Delta t}\\)\nAngles: \\(\\cos180^\\circ-\\cos0^\\circ=-1-1=-2\\)\nSubstitute: \\(\\varepsilon=\\frac{25\\times50\\times10^{-6}\\times0.785\\times2}{0.2}\\)\nResult: \\(\\varepsilon=9.82\\times10^{-3}\\ \\mathrm{V}=9.82\\ \\mathrm{mV}\\)",
     "Sheet 8 Q3"
    ],
    [
     "A bar can slide without friction (figure of problem 9; the book prints \"problem 8\" ‡). The resistor is 6.00 Ω, and a 2.50 T magnetic field is directed into the paper. Let l = 1.20 m. (a) Calculate the applied force required to move the bar to the right at a constant speed of 2.00 m/s. (b) At what rate is energy delivered to the resistor?",
     "Motional emf: \\(|\\varepsilon|=B\\ell v=2.5\\times1.2\\times2=6\\ \\mathrm{V}\\)\nCurrent: \\(I=\\frac{|\\varepsilon|}{R}=\\frac{6}{6}=1\\ \\mathrm{A}\\)\n(a) Constant speed, so the applied force equals the magnetic force: \\(F=BI\\ell=2.5\\times1\\times1.2=3.00\\ \\mathrm{N}\\)\n(b) Power: \\(P=I^2R=1^2\\times6=6.00\\ \\mathrm{W}\\)\nCheck: \\(P=Fv=3\\times2=6\\ \\mathrm{W}\\)",
     "Book sheet 8 Q11"
    ],
    [
     "An automobile has a vertical radio antenna 1.20 m long. It travels at 65.0 km/h on a horizontal road where the Earth's magnetic field is 50.0 µT directed toward the north and downward at an angle of 65.0° below the horizontal. (a) Specify the direction that the automobile should move in order to generate the maximum motional emf in the antenna, with the top of the antenna positive relative to the bottom. (b) Calculate the magnitude of this induced emf.",
     "(a) The horizontal part of B points north. For the top to be positive, the force on positive charge must point up. East × north = up, so the car must move east: \\(\\vec F=q\\,\\vec v\\times\\vec B\\)\n(b) Speed: \\(v=\\frac{65}{3.6}=18.1\\ \\mathrm{m/s}\\)\nHorizontal field: \\(B_h=50\\times10^{-6}\\cos65^\\circ=2.11\\times10^{-5}\\ \\mathrm{T}\\)\nLaw: \\(\\varepsilon=B_h\\,\\ell v=2.11\\times10^{-5}\\times1.2\\times18.06\\)\nResult: \\(\\varepsilon=4.58\\times10^{-4}\\ \\mathrm{V}=0.458\\ \\mathrm{mV}\\)",
     "Book sheet 8 Q8"
    ],
    [
     "A 40.0 mA current is carried by a uniformly wound air-core solenoid with 450 turns, a 15.0 mm diameter, and 12.0 cm length. Compute (a) the magnetic field inside the solenoid, (b) the magnetic flux through each turn, and (c) the inductance of the solenoid. (d) If the current were different, which of these quantities would change?",
     "(a) Field: \\(B=\\frac{\\mu_0NI}{\\ell}=\\frac{4\\pi\\times10^{-7}\\times450\\times0.04}{0.12}\\)\nSo: \\(B=1.88\\times10^{-4}\\ \\mathrm{T}=188\\ \\mathrm{\\mu T}\\)\nArea (radius 7.5 mm): \\(A=\\pi(7.5\\times10^{-3})^2=1.77\\times10^{-4}\\ \\mathrm{m^2}\\)\n(b) Flux through each turn: \\(\\Phi_B=BA=3.33\\times10^{-8}\\ \\mathrm{Wb}\\)\n(c) Inductance: \\(L=\\frac{N\\Phi_B}{I}=\\frac{450\\times3.33\\times10^{-8}}{0.04}\\)\nSo: \\(L=3.75\\times10^{-4}\\ \\mathrm{H}=0.375\\ \\mathrm{mH}\\)\n(d) The field and the flux are proportional to the current, so they change. The inductance depends only on the geometry, so it stays the same: \\(L=\\frac{\\mu_0N^2A}{\\ell}\\)",
     "Book inductance sheet Q5"
    ],
    [
     "The current in a 90.0 mH inductor changes with time as I = 1.00t² − 6.00t (in SI units). Find the magnitude of the induced emf at (a) t = 1.00 s and (b) t = 4.00 s. (c) At what time is the emf zero?",
     "Differentiate: \\(\\frac{dI}{dt}=2t-6\\)\nLaw: \\(|\\varepsilon_L|=L\\left|\\frac{dI}{dt}\\right|=0.09\\,|2t-6|\\)\n(a) At 1 s: \\(|\\varepsilon_L|=0.09\\times4=0.36\\ \\mathrm{V}=360\\ \\mathrm{mV}\\)\n(b) At 4 s: \\(|\\varepsilon_L|=0.09\\times2=0.18\\ \\mathrm{V}=180\\ \\mathrm{mV}\\)\n(c) The emf is zero when the current stops changing: \\(2t-6=0\\ \\Rightarrow\\ t=3.00\\ \\mathrm{s}\\)",
     "Book inductance sheet Q6"
    ],
    [
     "State Faraday's law of induction, write it for one loop and for a coil of N loops, and list the ways in which an emf can be induced.",
     "Statement: the emf induced in a circuit is directly proportional to the time rate of change of the magnetic flux through the circuit.\nOne loop: \\(\\varepsilon=-\\frac{d\\Phi_B}{dt}\\)\nCoil of N loops: \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\)\nWith \\(\\Phi_B=BA\\cos\\theta\\): \\(\\varepsilon=-N\\frac{d}{dt}(BA\\cos\\theta)\\)\nWays to induce an emf: 1. the magnitude of B changes with time; 2. the area enclosed by the loop changes with time; 3. the angle θ between B and the normal to the loop changes with time."
    ],
    [
     "State Lenz's law. Which sign in Faraday's law comes from it, and which conservation law is behind it?",
     "Lenz's law: the induced current in a loop is in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop.\nThe negative sign in \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\) is its consequence: the induced emf and the change in flux have opposite signs.\nThe induced current tends to keep the original flux from changing. The law is a consequence of the law of conservation of energy."
    ]
   ],
   "quiz": [
    {
     "q": "A 50-turn rectangular coil of dimensions 5cm ×10cm is allowed to fall from a position where B = 0 to a new position where B =0.5 T and the magnetic field is directed perpendicular to the plane of the coil. Calculate the magnitude of the average emf that is induced in the coil if the displacement occurs in 0.25 s.",
     "o": [
      [
       "10 mV",
       "This is the emf of one turn, \\(0.005\\times0.5/0.25\\). It still has to be multiplied by the 50 turns."
      ],
      [
       "125 mV",
       "This is \\(N\\,\\Delta\\Phi_B=50\\times0.0025\\). The division by the time 0.25 s was forgotten."
      ],
      [
       "500 mV",
       "Correct. Faraday's law with 50 turns and the area in m²: \\(|\\varepsilon|=\\frac{NA\\Delta B}{\\Delta t}=\\frac{50\\times0.005\\times0.5}{0.25}=0.5\\ \\mathrm{V}\\)."
      ],
      [
       "31.25 mV",
       "Here the change of flux was multiplied by 0.25 s. Faraday's law divides by the time."
      ]
     ],
     "a": 2,
     "src": "Sheet 8 Q1"
    },
    {
     "q": "A 25-turn circular coil of wire has diameter 1m. It is placed with its axis along the direction of the Earth’s magnetic field of 50µT, and then in 0.2 s it is flipped 180°. An average emf of what magnitude is generated in the coil?",
     "o": [
      [
       "9.82 mV",
       "Correct. Turning by 180° takes \\(\\cos\\theta\\) from 1 to −1, so the flux changes by \\(2BA\\): \\(|\\varepsilon|=\\frac{2NBA}{\\Delta t}=\\frac{2\\times25\\times50\\times10^{-6}\\times0.785}{0.2}=9.82\\ \\mathrm{mV}\\)."
      ],
      [
       "4.91 mV",
       "This uses a change of flux of \\(BA\\) only, which is a turn of 90°. A turn of 180° changes the flux by \\(2BA\\)."
      ],
      [
       "39.3 mV",
       "This uses the diameter 1 m as the radius, so the area comes out four times too large."
      ],
      [
       "Zero, because the field is constant",
       "The field and area are constant, but the angle changes, so the flux changes and an emf is induced."
      ]
     ],
     "a": 0,
     "src": "Sheet 8 Q3"
    },
    {
     "q": "A 30-turn circular coil of radius 4.0 cm and resistance 1.0 Ω is placed in a magnetic field directed perpendicular to the plane of the coil. The magnitude of the magnetic field varies in time according to the expression B = 0.01t + 0.04t², where t is in seconds and B is in tesla. Calculate the induced emf in the coil at t = 5.0 s.",
     "o": [
      [
       "158 mV",
       "This puts the field itself, \\(B(5)=1.05\\ \\mathrm{T}\\), in the law. The law needs the rate \\(dB/dt\\)."
      ],
      [
       "2.06 mV",
       "This is the emf of a single turn. The coil has 30 turns in series, so multiply by 30."
      ],
      [
       "61.8 V",
       "This comes from the misprint \\(dB/dt=410\\) in the sheet's solution. The real rate is 0.41 T/s."
      ],
      [
       "61.8 mV",
       "Correct. Differentiate first: \\(dB/dt=0.01+0.08(5)=0.41\\ \\mathrm{T/s}\\). Then the emf is \\(30\\times0.41\\times\\pi(0.04)^2=0.0618\\ \\mathrm{V}\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 8 Q5"
    },
    {
     "q": "A strong electromagnet produces a uniform magnetic field of 1.60 T over a cross-sectional area of 0.2 m². We place a coil having 200 turns and a total resistance of 20 Ω is placed around the electromagnet. The current in the electromagnet is smoothly reduced until it reaches zero in 20ms. What is the current induced in the coil?",
     "o": [
      [
       "3200 A",
       "3200 is the induced emf in volts. Dividing by the 20 Ω gives the current."
      ],
      [
       "160 A",
       "Correct. First the emf, then Ohm's law with 20 Ω: \\(|\\varepsilon|=\\frac{200\\times0.2\\times1.6}{0.02}=3200\\ \\mathrm{V}\\) and \\(I=3200/20=160\\ \\mathrm{A}\\)."
      ],
      [
       "0.8 A",
       "This is the current for a coil of one turn. The 200 turns were left out of Faraday's law."
      ],
      [
       "3.2 A",
       "This is \\(N\\Delta\\Phi_B/R=64/20\\). The division by the time 0.02 s is missing."
      ]
     ],
     "a": 1,
     "src": "Book Sheet 8 Q4"
    },
    {
     "q": "Consider the arrangement shown in Figure below (a bar sliding on two rails joined by a resistor). Assume that R =6Ω, l=1.2 m, and a uniform 2.50-T magnetic field is directed into the page. At what speed should the bar be moved to produce a current of 0.500 A in the resistor?",
     "o": [
      [
       "0.25 m/s",
       "This is \\(I\\,B\\ell/R\\), the fraction turned upside down. Solving \\(I=B\\ell v/R\\) puts R on top."
      ],
      [
       "1.2 m/s",
       "This is \\(IR/B\\). The length of the bar, 1.2 m, is missing from the bottom."
      ],
      [
       "2.5 m/s",
       "This is \\(IR/\\ell\\). The field, 2.50 T, is missing from the bottom."
      ],
      [
       "1.00 m/s",
       "Correct. Solve the motional current formula for the speed: \\(v=\\frac{IR}{B\\ell}=\\frac{0.5\\times6}{2.5\\times1.2}=\\frac33=1.00\\ \\mathrm{m/s}\\)."
      ]
     ],
     "a": 3,
     "src": "Book Sheet 8 Q9"
    },
    {
     "q": "A 2.00-H inductor carries a steady current of 0.500 A. When the switch in the circuit is opened, the current is effectively zero after 10.0 ms. What is the average induced emf in the inductor during this time?",
     "o": [
      [
       "100 V",
       "Correct. The current changes by 0.5 A in 0.01 s: \\(|\\varepsilon_L|=L\\frac{\\Delta I}{\\Delta t}=2\\times\\frac{0.5}{0.01}=100\\ \\mathrm{V}\\)."
      ],
      [
       "50 V",
       "This is only the rate of change, \\(0.5/0.01=50\\ \\mathrm{A/s}\\). It must be multiplied by L = 2 H."
      ],
      [
       "0.1 V",
       "This uses 10 s for the time. The 10.0 ms must be changed to 0.01 s first."
      ],
      [
       "0.01 V",
       "This multiplies L, the change of current and the time. The law divides by the time."
      ]
     ],
     "a": 0,
     "src": "Book inductance sheet Q1"
    },
    {
     "q": "Calculate the magnetic flux through the area enclosed by a 300-turn, 7.20-mH coil when the current in the coil is 10.0 mA.",
     "o": [
      [
       "\\(7.20\\times10^{-5}\\ \\mathrm{Wb}\\)",
       "This is \\(LI=N\\Phi_B\\), the flux of all the turns together. Divide it by 300 for the area of the coil."
      ],
      [
       "\\(2.16\\times10^{-2}\\ \\mathrm{Wb}\\)",
       "This multiplies \\(LI\\) by N. From \\(L=N\\Phi_B/I\\) the number of turns goes to the bottom."
      ],
      [
       "\\(2.40\\times10^{-7}\\ \\mathrm{Wb}\\)",
       "Correct. Solve the definition of L for the flux of one turn: \\(\\Phi_B=\\frac{LI}{N}=\\frac{7.2\\times10^{-3}\\times0.01}{300}=2.40\\times10^{-7}\\ \\mathrm{Wb}\\)."
      ],
      [
       "\\(2.40\\times10^{-3}\\ \\mathrm{Wb}\\)",
       "This is \\(L/(NI)\\): the current was divided instead of multiplied. A larger current gives a larger flux."
      ]
     ],
     "a": 2,
     "src": "Book inductance sheet Q2"
    },
    {
     "q": "If a 1.5mH inductor is connected in parallel with an 680µH inductor, what is the total inductance",
     "o": [
      [
       "2.18 mH",
       "This is the sum 1.5 + 0.68, the rule for inductors in series, not in parallel."
      ],
      [
       "0.468 mH",
       "Correct. \\(L_{eq}=\\frac{1.5\\times0.68}{1.5+0.68}=0.468\\ \\mathrm{mH}\\), smaller than the smaller one, as it must be in parallel."
      ],
      [
       "2.14 mH",
       "This is \\(\\frac1{1.5}+\\frac1{0.68}\\). It equals \\(1/L_{eq}\\), so it still has to be inverted."
      ],
      [
       "0.82 mH",
       "This is the difference 1.5 − 0.68. No connection of two inductors here subtracts them."
      ]
     ],
     "a": 1,
     "src": "Book inductance sheet Q9"
    },
    {
     "q": "The unit “henry” is equivalent to:",
     "o": [
      [
       "volt·second/ampere",
       "Correct. From \\(\\varepsilon=L\\,dI/dt\\), L is volts divided by (A/s), which is V·s/A."
      ],
      [
       "volt/second",
       "The ampere is missing. This would be a rate of change of voltage, not an inductance."
      ],
      [
       "ohm",
       "The ohm is volt/ampere. The henry has one more factor of seconds: 1 H = 1 Ω·s."
      ],
      [
       "ampere·volt/second",
       "Ampere times volt is a watt, so this is power per second and not an inductance."
      ],
      [
       "ampere·second/volt",
       "Ampere·second is a coulomb, so this is C/V, the farad, the unit of capacitance."
      ]
     ],
     "a": 0,
     "src": "Book MCQ Ch. 9 Q1"
    },
    {
     "q": "The diagram shows an inductor that is part of a circuit. The direction of the emf induced in the inductor is indicated (the arrow points to the right). Which of the following is possible?",
     "o": [
      [
       "The current is constant and rightward",
       "A constant current has dI/dt = 0, so there would be no induced emf at all."
      ],
      [
       "The current is constant and leftward",
       "The direction does not matter here: with a constant current the induced emf is zero."
      ],
      [
       "The current is increasing and rightward",
       "The emf opposes the growth, so for a growing rightward current it would point left."
      ],
      [
       "The current is increasing and leftward",
       "Correct. The emf opposes the change. A leftward current that grows gives an emf that points to the right."
      ],
      [
       "None of the above",
       "One of the cases does fit Lenz's law, the leftward current that is growing."
      ]
     ],
     "a": 3,
     "src": "Book MCQ Ch. 9 Q2"
    },
    {
     "q": "A 10-turn ideal solenoid has an inductance of 3.5mH. When the solenoid carries a current of 2.0A the magnetic flux through each turn is:",
     "o": [
      [
       "0",
       "The flux is zero only when the current is zero. Here 2.0 A flows, so there is a field and a flux."
      ],
      [
       "\\(3.5\\times10^{-4}\\ \\mathrm{Wb}\\)",
       "This is \\(L/N\\). The current of 2.0 A was left out."
      ],
      [
       "\\(7.0\\times10^{-4}\\ \\mathrm{Wb}\\)",
       "Correct. Solve the definition of L for the flux of one turn: \\(\\Phi_B=\\frac{LI}{N}=\\frac{3.5\\times10^{-3}\\times2}{10}=7.0\\times10^{-4}\\ \\mathrm{Wb}\\)."
      ],
      [
       "\\(7.0\\times10^{-3}\\ \\mathrm{Wb}\\)",
       "This is \\(LI\\), the flux of the 10 turns together. The question asks for each turn."
      ],
      [
       "\\(7.0\\times10^{-2}\\ \\mathrm{Wb}\\)",
       "This is \\(LI\\) multiplied by 10. The number of turns must divide."
      ]
     ],
     "a": 2,
     "src": "Book MCQ Ch. 9 Q3"
    },
    {
     "q": "A long narrow solenoid has length l and a total of N turns, each of which has cross-sectional area A. Its inductance is:",
     "o": [
      [
       "\\(\\mu_0N^2A\\ell\\)",
       "The length must be in the bottom: a longer solenoid with the same turns has a weaker field."
      ],
      [
       "\\(\\mu_0N^2A/\\ell\\)",
       "Correct. Put the flux of one turn \\(\\Phi_B=\\mu_0NIA/\\ell\\) into \\(L=N\\Phi_B/I\\), and the current cancels."
      ],
      [
       "\\(\\mu_0NA/\\ell\\)",
       "N must be squared: once from the field of the solenoid and once from the flux of all the turns."
      ],
      [
       "\\(\\mu_0N^2\\ell/A\\)",
       "Area and length have changed places. A larger area gives more flux and a larger L."
      ],
      [
       "none of these",
       "The standard result for a long solenoid is in the list, so this choice does not hold."
      ]
     ],
     "a": 1,
     "src": "Book MCQ Ch. 9 Q4"
    },
    {
     "q": "A 3.5-mH inductor and a 4.5-mH inductor are connected in series. The equivalent inductance is:",
     "o": [
      [
       "2.0mH",
       "This is the value for the two in parallel, \\(3.5\\times4.5/8=1.97\\ \\mathrm{mH}\\)."
      ],
      [
       "0.51mH",
       "This is \\(\\frac1{3.5}+\\frac1{4.5}=0.51\\), the reciprocal of the parallel value."
      ],
      [
       "0.13mH",
       "This is \\(1/8\\), the reciprocal of the right sum."
      ],
      [
       "1.0mH",
       "This is the difference 4.5 − 3.5. In series the inductances are added."
      ],
      [
       "8.0mH",
       "Correct. In series the inductances are simply added: \\(L_{eq}=L_1+L_2=3.5+4.5=8.0\\ \\mathrm{mH}\\)."
      ]
     ],
     "a": 4,
     "src": "Book MCQ Ch. 9 Q5"
    },
    {
     "q": "A 3.5-mH inductor and a 4.5-mH inductor are connected in series and a time varying current is established in them. When the total emf of the combination is 16V, the emf of the larger inductor is:",
     "o": [
      [
       "7.0V",
       "This is the emf of the smaller one, \\(16\\times3.5/8\\). The larger inductance takes the larger share."
      ],
      [
       "9.0V",
       "Correct. Same \\(dI/dt\\) in both, so the emf divides like L: \\(16\\times\\frac{4.5}{8}=9.0\\ \\mathrm{V}\\)."
      ],
      [
       "2.3V",
       "One part of the series pair must be 9 V and the other 7 V; 2.3 V fits neither of them."
      ],
      [
       "28V",
       "A part of a series combination cannot have more than the total emf of 16 V."
      ],
      [
       "36V",
       "This is larger than the total of 16 V, which is impossible for one of two inductors in series."
      ]
     ],
     "a": 1,
     "src": "Book MCQ Ch. 9 Q6"
    },
    {
     "q": "A 3.5-mH inductor and a 4.5-mH inductor are connected in parallel. The equivalent inductance is:",
     "o": [
      [
       "2.0mH",
       "Correct. For two in parallel, product over sum: \\(\\frac{3.5\\times4.5}{3.5+4.5}=\\frac{15.75}{8}=1.97\\approx2.0\\ \\mathrm{mH}\\)."
      ],
      [
       "0.51mH",
       "This is \\(\\frac1{3.5}+\\frac1{4.5}\\), which is \\(1/L_{eq}\\). It must be inverted."
      ],
      [
       "0.13mH",
       "This is \\(1/(3.5+4.5)\\). The product on top was left out."
      ],
      [
       "1.0mH",
       "This is the difference between the two values, which is not the parallel rule."
      ],
      [
       "8.0mH",
       "This is the sum, the rule for inductors in series."
      ]
     ],
     "a": 0,
     "src": "Book MCQ Ch. 9 Q7"
    },
    {
     "q": "In which case is <b>no</b> emf induced in a flat loop?",
     "o": [
      [
       "The loop is pulled out of a uniform field",
       "The area inside the field shrinks, so the flux changes and an emf is induced."
      ],
      [
       "The loop turns about its diameter in a uniform field",
       "The angle θ between B and the normal changes, so the flux changes."
      ],
      [
       "The loop rests in a very strong field that is constant",
       "Correct. B, A and θ are all fixed, so the flux does not change, however strong the field is."
      ],
      [
       "The loop rests while the field through it dies away",
       "The magnitude of B changes with time, the first way to induce an emf."
      ]
     ],
     "a": 2
    },
    {
     "q": "A magnet is left at rest inside a loop connected to a galvanometer. The needle stays deflected as long as the magnet is inside.",
     "o": [
      [
       "True",
       "The needle deflects only while the magnet and loop move relative to each other. At rest the flux is constant."
      ],
      [
       "False",
       "Correct. With the magnet held stationary relative to the loop the flux does not change, so no deflection is observed."
      ]
     ],
     "a": 1
    },
    {
     "q": "A flat loop of area 0.04 m² lies in a uniform field of 0.3 T. The angle between the field and the normal to the loop is 60°. The magnetic flux through the loop is:",
     "o": [
      [
       "0.0104 Wb",
       "This uses \\(\\sin60^\\circ\\). The angle is given with the normal, so the cosine is needed."
      ],
      [
       "0.012 Wb",
       "This is \\(BA\\) without the angle, true only when the field is along the normal."
      ],
      [
       "3.75 Wb",
       "This is \\(B\\cos\\theta/A\\). The area multiplies the field, it does not divide it."
      ],
      [
       "0.006 Wb",
       "Correct. The angle is already with the normal, so use the cosine: \\(\\Phi_B=BA\\cos\\theta=0.3\\times0.04\\times0.5=0.006\\ \\mathrm{Wb}\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The magnetic field made by an induced current is always opposite to the original magnetic field.",
     "o": [
      [
       "True",
       "It is opposite only when the flux is increasing. When the flux decreases, the induced field is along the original field."
      ],
      [
       "False",
       "Correct. Lenz's law says it opposes the change in flux. When the flux is falling, the induced field points the same way as the original."
      ]
     ],
     "a": 1
    },
    {
     "q": "The number of turns of a solenoid is doubled while its length and cross-sectional area stay the same. Its inductance:",
     "o": [
      [
       "becomes 4 times as large",
       "Correct. The number of turns is squared in \\(L=\\mu_0N^2A/\\ell\\), and \\(2^2=4\\)."
      ],
      [
       "becomes 2 times as large",
       "This would be right if L contained N to the first power. It contains N squared."
      ],
      [
       "does not change",
       "L does not depend on the current, but it does depend on the number of turns."
      ],
      [
       "becomes half as large",
       "L falls to half when the length is doubled, not when the turns are doubled."
      ]
     ],
     "a": 0
    },
    {
     "q": "Faraday's law states that an induced emf is proportional to the rate of change of the magnetic flux.",
     "o": [
      [
       "True",
       "Correct. \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\): the emf is proportional to the time rate of change of the magnetic flux (L9, Faraday's law)."
      ],
      [
       "False",
       "This is the law in its right wording. The usual trap is the version that says \"magnetic field\" in place of \"magnetic flux\"."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Faraday's law states that an induced emf is proportional to the rate of change of the magnetic field.",
     "o": [
      [
       "True",
       "Flux also depends on the area and the angle. A loop that turns in a constant field has an emf although the field never changes, so the word \"field\" breaks the law."
      ],
      [
       "False",
       "Correct. The law says the rate of change of the magnetic <b>flux</b>, \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\) (L9, Faraday's law). The slides and both editions of the book print \"flux\" in the law. The question bank (Q92) lists \"magnetic field\" as a wrong choice. Doubtful item: student copies mark it True, because when the area and the angle are fixed a changing field does change the flux, but as a statement of the law it is False."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "Lenz's law states that the induced current in a loop is in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop.",
     "o": [
      [
       "True",
       "Correct. This is Lenz's law word for word from the lecture. It explains the minus sign in Faraday's law (L9, Lenz's law)."
      ],
      [
       "False",
       "Pay attention to the wording: the induced field opposes the change in the flux, not the flux itself. The statement says it correctly."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The induced current in a loop is in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop. This is:",
     "o": [
      [
       "Lenz's law",
       "Correct. This is the statement of Lenz's law, which gives the direction of the induced current (L9, Lenz's law)."
      ],
      [
       "Gauss's law",
       "Gauss's law is about electric flux through a closed surface and the charge inside. It has no induced current."
      ],
      [
       "Coulomb's law",
       "Coulomb's law gives the electric force between two charges at rest, with no loop and no flux."
      ],
      [
       "Faraday's law",
       "Faraday's law gives the size of the induced emf from the rate of change of flux. The direction rule in words is Lenz's."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "A flat loop of wire consisting of a single turn of crosss sectional area 8×10⁻⁴m² is perpendicular to a magnetic field that increases uniformly in magnitude from 0.5 T to 2.5 T in 1s. What is the resulting induced current if the loop has a resistance of 2 Ω?",
     "o": [
      [
       "\\(0.8\\times10^{-3}\\ \\mathrm{A}\\)",
       "Correct. \\(\\varepsilon=A\\frac{\\Delta B}{\\Delta t}=8\\times10^{-4}\\times\\frac{2.5-0.5}{1}=1.6\\times10^{-3}\\ \\mathrm{V}\\), then \\(I=\\frac{\\varepsilon}{R}=\\frac{1.6\\times10^{-3}}2=0.8\\times10^{-3}\\ \\mathrm{A}\\) (L9, Faraday's law; Sheet 8)."
      ],
      [
       "\\(1.6\\times10^{-3}\\ \\mathrm{A}\\)",
       "1.6 mV is the induced emf. The question asks for the current, so divide by the 2 Ω."
      ],
      [
       "\\(8\\times10^{-3}\\ \\mathrm{A}\\)",
       "Ten times too large, a slip in the power of ten of \\(1.6\\times10^{-3}/2\\)."
      ],
      [
       "\\(1.8\\times10^{-3}\\ \\mathrm{A}\\)",
       "No correct step gives 1.8. The change of field is \\(2.5-0.5=2\\ \\mathrm{T}\\), and \\(8\\times2/2=8\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "A coil is placed in a changing magnetic field and an emf is induced. The induced emf is doubles if the rate of change of magnetic field is quadruples.",
     "o": [
      [
       "True",
       "Doubling would need a square-root relation between the emf and the rate. The relation in Faraday's law is linear."
      ],
      [
       "False",
       "Correct. \\(|\\varepsilon|=NA\\frac{dB}{dt}\\) is directly proportional to the rate, so four times the rate gives <b>four</b> times the emf (L9, Faraday's law; question bank Q93)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "A coil is placed in a changing magnetic field and an emf is induced. What happens to the induced emf if the rate of change of magnetic field quadruples?",
     "o": [
      [
       "There is no change.",
       "The emf exists only because the field changes, so a faster change must give a larger emf."
      ],
      [
       "The emf doubles.",
       "Doubling would mean a square-root relation. Faraday's law is linear in the rate of change."
      ],
      [
       "The emf quadruples.",
       "Correct. \\(|\\varepsilon|=NA\\frac{dB}{dt}\\) is directly proportional to the rate, so it also becomes four times as large (L9, Faraday's law; question bank Q93)."
      ],
      [
       "The emf increases by a factor of 16.",
       "16 is \\(4^2\\), which would need the rate to be squared in the law. It appears to the first power."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "Faraday's law states that an induced emf is proportional to:",
     "o": [
      [
       "the rate of change of the magnetic field",
       "Close, but the law uses the flux, which also contains the area and the angle. A loop turning in a constant field has an emf."
      ],
      [
       "the rate of change of the electric field",
       "No electric field is changed from outside in the induction experiments. The magnet or the coil changes the magnetic flux."
      ],
      [
       "the rate of change of the magnetic flux",
       "Correct. \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\): the rate of change of the magnetic flux (L9, Faraday's law; question bank Q92, with the same choices)."
      ],
      [
       "the rate of change of the electric flux",
       "Electric flux belongs to Gauss's law. The induced emf comes from the magnetic flux through the loop."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 10,
   "title": "Electromagnetic Waves",
   "notes": [
    {
     "h": "Mechanical waves and electromagnetic waves (book 10.1)",
     "pts": [
      "<b>Mechanical waves</b> are the propagation of mechanical disturbances, such as <b>sound waves, water waves, and waves on a string</b>. They <b>require the presence of a medium</b>.",
      "<b>Electromagnetic waves</b>, unlike mechanical waves, <b>can propagate through empty space</b>. They need no medium.",
      "They are <b>generated by oscillating electric charges</b>.",
      "They consist of <b>oscillating electric and magnetic fields at right angles to each other and to the direction of wave propagation</b>. Thus, electromagnetic waves are <b>transverse waves</b>.",
      "The waves radiated from the oscillating charges can be <b>detected at great distances</b>.",
      "They <b>carry energy and momentum</b>, and hence can <b>exert pressure on a surface</b>."
     ],
     "table": [
      [
       "",
       "Mechanical waves",
       "Electromagnetic waves"
      ],
      [
       "Needs a medium?",
       "Yes",
       "No, travels through empty space"
      ],
      [
       "What oscillates",
       "The medium (a mechanical disturbance)",
       "Electric and magnetic fields"
      ],
      [
       "Examples",
       "Sound, water waves, waves on a string",
       "Light, radio waves"
      ]
     ],
     "fig": [
      "ph-em-medium"
     ],
     "figAt": {
      "ph-em-medium": 1
     },
     "figH": {
      "ph-em-medium": "Take the air away: who still arrives?"
     }
    },
    {
     "h": "Propagation of an electromagnetic wave",
     "pts": [
      "Electromagnetic waves are <b>created by the vibration of an electric charge</b>. This vibration creates a wave that has <b>both an electric and a magnetic field</b>.",
      "The <b>changes in electric and magnetic fields, coupled together</b>, propagate through space as an electromagnetic wave.",
      "In the lecture's wave the electric field \\(\\vec E\\) is along the <b>y</b> direction, the magnetic field \\(\\vec B\\) is along the <b>z</b> direction, and the wave travels at velocity c in the <b>positive x</b> direction. The fields depend only on x and t.",
      "<b>Figure 10.1, left picture</b>: along the x axis the E arrows (pink) rise and fall in the vertical xy plane, and the B arrows (blue) swing in the horizontal xz plane. Both reach their maximum at the same places and are zero at the same places. The green arrow c shows the travel along +x.",
      "<b>Figure 10.1, right picture</b>: at two points of the x axis, E points up (+y), B points along +z and c points along +x. The three are always perpendicular to each other."
     ],
     "fig": [
      "ph-em-wave"
     ],
     "figAt": {
      "ph-em-wave": 3
     },
     "figH": {
      "ph-em-wave": "Figure 10.1, moving: E up and down, B sideways"
     }
    },
    {
     "h": "The wave equations and their symbols",
     "pts": [
      "The magnitudes E and B vary with x and t according to the expressions \\[E=E_{max}\\cos(kx-\\omega t)\\] \\[B=B_{max}\\cos(kx-\\omega t)\\] (Eq. 10.1 and 10.2)",
      "\\(E_{max}\\) and \\(B_{max}\\) are the <b>maximum values (amplitudes)</b> of the fields.",
      "The <b>angular wave number</b> is \\(k=\\frac{2\\pi}{\\lambda}\\), where \\(\\lambda\\) is the wavelength. Unit: rad/m (the sheet writes \\(\\mathrm{m^{-1}}\\), the same thing).",
      "The <b>angular frequency</b> is \\(\\omega=2\\pi f\\), where f is the wave frequency. Unit: rad/s.",
      "The <b>period</b> is the inverse of the frequency: \\(T=\\frac1f\\), in seconds.",
      "<b>Reading an equation</b>: the number before cos is the amplitude, the number multiplied by x is k, and the number multiplied by t is \\(\\omega\\). A wave written with sin instead of cos (as in the question bank) is read in the same way."
     ],
     "table": [
      [
       "Symbol",
       "Name",
       "Relation",
       "Unit"
      ],
      [
       "\\(E_{max}\\)",
       "Electric field amplitude",
       "\\(E_{max}=cB_{max}\\)",
       "V/m = N/C"
      ],
      [
       "\\(B_{max}\\)",
       "Magnetic field amplitude",
       "\\(B_{max}=E_{max}/c\\)",
       "T"
      ],
      [
       "\\(\\lambda\\)",
       "Wavelength",
       "\\(\\lambda=c/f=2\\pi/k\\)",
       "m"
      ],
      [
       "f",
       "Frequency",
       "\\(f=c/\\lambda=1/T\\)",
       "Hz"
      ],
      [
       "T",
       "Period",
       "\\(T=1/f\\)",
       "s"
      ],
      [
       "k",
       "Angular wave number",
       "\\(k=2\\pi/\\lambda=\\omega/c\\)",
       "rad/m"
      ],
      [
       "\\(\\omega\\)",
       "Angular frequency",
       "\\(\\omega=2\\pi f=ck\\)",
       "rad/s"
      ]
     ],
     "fig": [
      "ph-em-two-graphs"
     ],
     "figAt": {
      "ph-em-two-graphs": 4
     },
     "figH": {
      "ph-em-two-graphs": "Wavelength on x, period on t: do not mix them"
     }
    },
    {
     "h": "The speed of the wave, c",
     "pts": [
      "The ratio \\(\\frac{\\omega}{k}\\) equals the <b>speed of an electromagnetic wave</b>, c (Eq. 10.3): \\[c=\\frac{\\omega}{k}=\\frac{2\\pi f}{2\\pi/\\lambda}=\\lambda f\\]",
      "The speed is also given by the permittivity and permeability of free space (Eq. 10.4): \\[c=\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}\\]",
      "The constants: \\[\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/N\\cdot m^2}\\] \\[\\mu_0=4\\pi\\times10^{-7}\\ \\mathrm{T\\cdot m/A}\\] ‡ The book prints \\(\\mu_0=4\\pi\\times\\) with the \\(10^{-7}\\) missing. The slide has it right.",
      "<b>Check</b>: \\[\\varepsilon_0\\mu_0=1.112\\times10^{-17}\\] \\[c=\\frac{1}{\\sqrt{1.112\\times10^{-17}}}\\approx3\\times10^8\\ \\mathrm{m/s}\\]",
      "Because this speed is the same as the speed of light in empty space, we are led to believe (correctly) that <b>light is an electromagnetic wave</b>.",
      "c is the same for every electromagnetic wave in vacuum. So a higher frequency means a <b>shorter</b> wavelength: doubling f halves \\(\\lambda\\), and c does not change."
     ]
    },
    {
     "h": "The ratio E/B and the direction of travel",
     "pts": [
      "The ratio of the electric field to the magnetic field <b>at any point in the wave</b> has a constant value, equal to the wave speed (Eq. 10.5 and 10.6): \\[\\frac{E_{max}}{B_{max}}=\\frac{\\omega}{k}=c\\] \\[c=\\frac EB\\]",
      "In words: at every instant the ratio of the magnitude of the electric field to the magnitude of the magnetic field in an electromagnetic wave equals the <b>speed of light</b>.",
      "So \\(B_{max}=E_{max}/c\\) is always a very small number, and \\(E_{max}=cB_{max}\\). The ratio does not depend on the frequency (question bank Q95, asked in the exams).",
      "<b>Direction</b>: \\(\\vec E\\), \\(\\vec B\\) and the motion are perpendicular to each other, and the vector \\(\\vec E\\times\\vec B\\) points along the <b>direction of wave propagation</b> (question bank Q98, asked in the exams).",
      "<b>How to use it</b>: \\(\\hat i\\times\\hat j=\\hat k\\), \\(\\hat j\\times\\hat k=\\hat i\\), \\(\\hat k\\times\\hat i=\\hat j\\), and reversing the order changes the sign. With \\(\\vec E\\) along \\(+\\hat j\\) and \\(\\vec B\\) along \\(+\\hat k\\) the wave moves along \\(+\\hat i\\) (the lecture's wave).",
      "If \\(\\vec E\\) flips to \\(-\\hat j\\) while the wave still moves along \\(+\\hat i\\), \\(\\vec B\\) must flip too, to \\(-\\hat k\\), because \\((-\\hat j)\\times(-\\hat k)=+\\hat i\\). This is the trap in Sheet 10, question 3.",
      "Do not mix the two k's: \\(\\hat k\\) with a hat is the unit vector along z, and k without a hat is the angular wave number."
     ],
     "fig": [
      "ph-em-ratio",
      "ph-em-cross"
     ],
     "figAt": {
      "ph-em-ratio": 2,
      "ph-em-cross": 4
     },
     "figH": {
      "ph-em-ratio": "The fields change, their ratio does not",
      "ph-em-cross": "Point E, point B, and see where the wave goes"
     }
    },
    {
     "h": "Frequency units",
     "pts": [
      "The unit \"cycles per second\", 1/s (or \\(\\mathrm{s^{-1}}\\)), is called the <b>hertz</b>, abbreviated Hz.",
      "Always change kHz, MHz and GHz to Hz before you substitute. The exam gave frequencies in GHz and as \\(30\\times10^6\\ \\mathrm{Hz}\\).",
      "<b>Question bank Q94</b> (also in the exams): radio waves of wavelength 300 m. \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{300}=1\\times10^6\\ \\mathrm{Hz}\\] That is <b>1 MHz</b>."
     ],
     "table": [
      [
       "Unit",
       "Frequency (cycles/sec)"
      ],
      [
       "Hertz, Hz",
       "1"
      ],
      [
       "Kilohertz, kHz",
       "\\(10^3\\)"
      ],
      [
       "Megahertz, MHz",
       "\\(10^6\\)"
      ],
      [
       "Gigahertz, GHz",
       "\\(10^9\\)"
      ]
     ]
    },
    {
     "h": "Example 10.1: the full wave problem",
     "pts": [
      "<b>Question</b>: a sinusoidal electromagnetic wave of frequency 40.0 MHz travels in free space in the x direction. (a) Determine the wavelength and period of the wave. (b) At some point and at some instant, the electric field has its maximum value of 750 N/C and is along the y axis. Calculate the magnitude and direction of the magnetic field at this position and time. (c) Write expressions for the space-time variation of the components of the electric and magnetic fields.",
      "<b>(a) Wavelength</b>: \\[\\lambda=\\frac cf=\\frac{3\\times10^8}{40\\times10^6}=7.5\\ \\mathrm{m}\\] <b>Period</b>, the inverse of the frequency: \\[T=\\frac1f=\\frac{1}{40\\times10^6}=2.5\\times10^{-8}\\ \\mathrm{s}\\]",
      "<b>(b) Magnitude</b>: \\[B_{max}=\\frac{E_{max}}{c}=\\frac{750}{3\\times10^8}=2.5\\times10^{-6}\\ \\mathrm{T}\\] <b>Direction</b>: because E and B must be perpendicular to each other and perpendicular to the direction of wave propagation (x in this case), we conclude that B is in the <b>z direction</b>.",
      "<b>(c) First \\(\\omega\\) and k</b>: \\[\\omega=2\\pi f=2\\pi(40\\times10^6)\\] \\[\\omega=2.51\\times10^8\\ \\mathrm{rad/s}\\] \\[k=\\frac{2\\pi}{\\lambda}=\\frac{2\\pi}{7.5}=0.838\\ \\mathrm{rad/m}\\]",
      "<b>Then the expressions</b>, E in N/C and B in tesla: \\[E=750\\cos(0.838x-2.51\\times10^8t)\\] \\[B=2.5\\times10^{-6}\\cos(0.838x-2.51\\times10^8t)\\]",
      "<b>Quick check of any answer</b>: \\(\\omega/k\\) must give c. Here \\(\\frac{2.51\\times10^8}{0.838}=3.0\\times10^8\\ \\mathrm{m/s}\\)."
     ]
    },
    {
     "h": "Sheet 10, solved step by step",
     "pts": [
      "<b>Question 1</b> (also the last example of the lecture): an electromagnetic wave in a vacuum has an electric field amplitude of 220 V/m. Calculate the amplitude of the corresponding magnetic field. <br><b>Law</b>: \\(c=\\frac EB\\). \\[B=\\frac Ec=\\frac{220}{3\\times10^8}=7.33\\times10^{-7}\\ \\mathrm{T}\\] This is 733 nT.",
      "<b>Question 2</b>: write expressions for the electric and magnetic fields of a sinusoidal plane wave of frequency 3.00 GHz traveling in the positive x direction, with electric amplitude 300 V/m. \\[\\omega=2\\pi f=2\\pi(3\\times10^9)\\] \\[\\omega=1.88\\times10^{10}\\ \\mathrm{rad/s}\\] \\[k=\\frac{\\omega}{c}=\\frac{6\\pi\\times10^9}{3\\times10^8}=20\\pi\\] \\[k=62.8\\ \\mathrm{rad/m}\\] \\[B_{max}=\\frac{300}{3\\times10^8}=1.00\\times10^{-6}\\ \\mathrm{T}\\]",
      "<b>Answer of question 2</b>, E in V/m and B in \\(\\mathrm{\\mu T}\\): \\[E=300\\cos(62.8x-1.88\\times10^{10}t)\\] \\[B=1.00\\cos(62.8x-1.88\\times10^{10}t)\\]",
      "<b>Question 3</b>: a wave propagates in the x direction with wavelength 50.0 m. The electric field vibrates in the xy plane with amplitude 22.0 V/m. <br><b>(a) Frequency</b>: \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{50}=6.00\\times10^6\\ \\mathrm{Hz}\\] That is 6.00 MHz.",
      "<b>(b) B when E has its maximum value in the negative y direction</b>: \\[B_{max}=\\frac{22.0}{3\\times10^8}=7.33\\times10^{-8}\\ \\mathrm{T}\\] That is 73.3 nT. Direction: \\((-\\hat j)\\times(-\\hat k)=+\\hat i\\), so B is along <b>negative z</b>: \\(\\vec B=-73.3\\,\\hat k\\ \\mathrm{nT}\\).",
      "<b>(c) Expression for B</b>: \\[k=\\frac{2\\pi}{50}=0.126\\ \\mathrm{rad/m}\\] \\[\\omega=2\\pi(6\\times10^6)=3.77\\times10^7\\ \\mathrm{rad/s}\\] \\[B=-73.3\\cos(0.126x-3.77\\times10^7t)\\] in nT, along \\(\\hat k\\).",
      "<b>Question 4</b> (asked in Exam 2024/25 and Exam 2023/24): \\(E_y=100\\cos(1\\times10^7x-\\omega t)\\) in SI units. Read \\(E_{max}=100\\ \\mathrm{V/m}\\) and \\(k=1\\times10^7\\ \\mathrm{rad/m}\\). \\[B_{max}=\\frac{100}{3\\times10^8}=3.33\\times10^{-7}\\ \\mathrm{T}\\] \\[\\lambda=\\frac{2\\pi}{k}=\\frac{2\\pi}{10^7}=6.28\\times10^{-7}\\ \\mathrm{m}\\] \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{6.28\\times10^{-7}}\\] \\[f=4.77\\times10^{14}\\ \\mathrm{Hz}\\]",
      "The 2023/24 paper also asked for the expression of B in question 4: \\(\\omega=ck=3\\times10^{15}\\ \\mathrm{rad/s}\\), so, in tesla, \\[B=3.33\\times10^{-7}\\cos(10^7x-3\\times10^{15}t)\\]"
     ],
     "fig": [
      "ph-em-sheet10-q3",
      "ph-em-sheet10-q4"
     ],
     "figAt": {
      "ph-em-sheet10-q3": 4,
      "ph-em-sheet10-q4": 7
     },
     "figH": {
      "ph-em-sheet10-q3": "Sheet 10, question 3: why B is along negative z",
      "ph-em-sheet10-q4": "Sheet 10, question 4: read everything from the equation"
     }
    },
    {
     "h": "Question bank Q96 and Q97 (Q96 has a printing error)",
     "pts": [
      "<b>Q97</b>: electric amplitude 100 V/m. \\[B_{max}=\\frac{100}{3\\times10^8}=3.3\\times10^{-7}\\ \\mathrm{T}\\] The key (A) is right. ‡ The same question in the book prints choice A as \\(3.3\\times10^7\\ \\mathrm{T}\\); the minus sign of the power is missing.",
      "<b>Q96</b>: the wave is \\(E_{max}\\sin[(3\\times10^{-3}\\ \\mathrm{m^{-1}})x-\\omega t]\\), find \\(\\omega\\). With the printed number: \\[\\omega=ck=3\\times10^8\\times3\\times10^{-3}\\] \\[\\omega=9\\times10^5\\ \\mathrm{rad/s}\\] ‡ This is not in the choices (0.01, 10, 100, \\(9\\times10^{14}\\)).",
      "‡ The key is D, \\(9\\times10^{14}\\ \\mathrm{rad/s}\\). It is right only for \\(k=3\\times10^6\\ \\mathrm{m^{-1}}\\), since \\(3\\times10^8\\times3\\times10^6=9\\times10^{14}\\). In the exam, if the question comes as printed, show \\(\\omega=ck\\) and choose D, the choice of the doctors' key."
     ]
    },
    {
     "h": "Energy carried by electromagnetic waves: the Poynting vector (book 10.3)",
     "pts": [
      "Electromagnetic waves <b>carry energy</b>, and as they propagate through space they can transfer energy to objects placed in their path. (Sections 10.3 and 10.4 are in the book only, not in the slides.)",
      "The rate of flow of energy in the wave is described by a vector \\(\\vec S\\), called the <b>Poynting vector</b> (Eq. 10.7): \\[\\vec S=\\frac{1}{\\mu_0}\\vec E\\times\\vec B\\] It indicates both the <b>direction of the energy flow</b> and its <b>magnitude per unit area</b>. Unit: \\(\\mathrm{W/m^2}\\).",
      "Since E and B are at \\(90^\\circ\\) to each other, the magnitude is (Eq. 10.8) \\[S=\\frac{EB}{\\mu_0}\\] and because \\(B=\\frac Ec\\) (Eq. 10.9): \\[S=\\frac{E^2}{\\mu_0c}=\\frac{c}{\\mu_0}B^2\\]",
      "The <b>intensity I</b> is the <b>average value of S</b> (Eq. 10.10): \\[I=\\bar S=\\frac{E_{max}B_{max}}{2\\mu_0}\\] \\[I=\\frac{E_{max}^2}{2\\mu_0c}=\\frac{c}{2\\mu_0}B_{max}^2\\]",
      "The 2 in the denominator appears because the average of \\(\\cos^2\\) over a full cycle is \\(\\frac12\\) ‡. Use it whenever you are given amplitudes and asked for the intensity.",
      "Intensity is also power per unit area (Eq. 10.13): \\[I=\\bar S=\\frac{power}{area}\\] For a source that broadcasts <b>isotropically</b> (the same in all directions) the area is a sphere of radius r: \\[I=\\frac{power}{4\\pi r^2}\\] For a beam it is the circular cross-section, \\(\\pi r^2\\).",
      "To get the field from the intensity: \\[E_{max}=\\sqrt{2\\mu_0cI}\\] with \\(\\mu_0c=377\\) in SI units."
     ],
     "fig": [
      "ph-em-average",
      "ph-em-sphere"
     ],
     "figAt": {
      "ph-em-average": 4,
      "ph-em-sphere": 5
     },
     "figH": {
      "ph-em-average": "Where the 2 comes from: peak against average",
      "ph-em-sphere": "Farther away: the same power on a bigger sphere"
     }
    },
    {
     "h": "Momentum and radiation pressure (book 10.4)",
     "pts": [
      "Electromagnetic waves transport <b>linear momentum p</b> as well as <b>energy U</b>. As this momentum is absorbed by some surface, a <b>pressure P</b> is exerted on the surface.",
      "The total momentum transported to the surface (Eq. 10.11 and 10.12): \\[p=\\frac Uc\\quad\\text{(complete absorption)}\\] \\[p=\\frac{2U}{c}\\quad\\text{(complete reflection)}\\]",
      "Pressure is force per unit area, and force is the rate of change of momentum: \\[P=\\frac FA=\\frac1A\\frac{dp}{dt}\\] For complete absorption \\(p=U/c\\), so \\[P=\\frac1A\\frac{d}{dt}\\left(\\frac Uc\\right)=\\frac1c\\,\\frac{dU/dt}{A}\\]",
      "\\((dU/dt)/A\\) is the rate at which energy arrives at the surface per unit area, which is the magnitude of the Poynting vector. So \\(P=\\frac Sc\\).",
      "<b>Radiation pressure</b> is the force per unit area that the wave exerts on the object during the collision. In general (Eq. 10.14): \\[P=\\alpha\\frac{\\bar S}{c}\\]",
      "\\(\\alpha\\) is a number <b>between 1 and 2</b> that depends on the portion of the wave absorbed during the collision. Fully absorbed: \\(\\alpha=1\\). Perfectly reflected: \\(\\alpha=2\\).",
      "The unit of radiation pressure is \\(\\mathrm{N/m^2}\\) (Pa), not W and not \\(\\mathrm{W/m^2}\\). The force on the surface is \\(F=PA\\)."
     ],
     "fig": [
      "ph-em-pressure"
     ],
     "figAt": {
      "ph-em-pressure": 5
     },
     "figH": {
      "ph-em-pressure": "Black surface or mirror: who feels more pressure?"
     }
    },
    {
     "h": "Examples 10.2 and 10.3 (book)",
     "pts": [
      "<b>Example 10.2</b>: a television station on Earth has a power of 1.0 MW and broadcasts isotropically. (a) What is the intensity of this signal on the moon? (b) What total power would be received by a 20 cm radius \"satellite\" dish on the moon? (c) What is the maximum electric field strength of this signal on the moon? The distance to the moon is \\(3.82\\times10^8\\ \\mathrm{m}\\).",
      "<b>(a)</b> The signal spreads over the surface of a sphere, so the intensity decreases as that area increases: \\[I=\\frac{power}{area}=\\frac{1\\times10^6}{4\\pi(3.82\\times10^8)^2}\\] \\[I=5.5\\times10^{-13}\\ \\mathrm{W/m^2}\\]",
      "<b>(b)</b> Power = intensity × area of the dish: \\[A=\\pi(20\\times10^{-2})^2=0.126\\ \\mathrm{m^2}\\] \\[power=5.5\\times10^{-13}\\times0.126\\] \\[power=6.9\\times10^{-14}\\ \\mathrm{W}\\]",
      "<b>(c)</b> From \\(\\bar S=\\frac{E_{max}^2}{2\\mu_0c}\\): \\[E_{max}=\\sqrt{2\\bar S\\mu_0c}\\] \\[E_{max}=2\\times10^{-5}\\ \\mathrm{V/m}\\] ‡ The book writes \\(\\bar S=E_{max}^2/(\\mu_0c)\\) here, without the 2, and gives the unit as N/m. The next line of the book does have the 2, and the unit must be V/m (or N/C).",
      "<b>Example 10.3</b>: a laser generating pulses of power 1.5 GW is focused isotropically onto a hydrogen pellet of radius 0.5 mm. What is the pressure exerted on the pellet if it absorbs the incident light? <br>Absorbed, so \\(\\alpha=1\\), and the light falls on the whole sphere: \\[\\bar S=\\frac{1.5\\times10^9}{4\\pi(0.0005)^2}\\] \\[\\bar S=4.77\\times10^{14}\\ \\mathrm{W/m^2}\\]",
      "<b>The pressure</b>: \\[P_{rad}=\\alpha\\frac{\\bar S}{c}=\\frac{4.77\\times10^{14}}{3\\times10^8}\\] \\[P_{rad}=1.59\\times10^6\\ \\mathrm{N/m^2}\\] ‡ The book prints the unit as W. A pressure is in \\(\\mathrm{N/m^2}\\)."
     ]
    },
    {
     "h": "Book Sheet 10, problems 5 to 9 (energy and intensity)",
     "pts": [
      "Book problems 1 to 4 are the same four questions as Sheet 10 above. The book gives no solutions for 5 to 14; the solutions here are ours, computed with \\(c=3\\times10^8\\ \\mathrm{m/s}\\) and \\(\\mu_0=4\\pi\\times10^{-7}\\).",
      "<b>Problem 5</b>: an AM station broadcasts isotropically with average power 4.00 kW. A dipole antenna 65.0 cm long is 4.00 miles away (1 mi = 1609 m). Find \\(E_{max}\\). \\[r=4\\times1609=6436\\ \\mathrm{m}\\] \\[I=\\frac{4000}{4\\pi(6436)^2}\\] \\[I=7.68\\times10^{-6}\\ \\mathrm{W/m^2}\\] \\[E_{max}=\\sqrt{2\\mu_0cI}=0.0761\\ \\mathrm{V/m}\\] The antenna length is not needed for \\(E_{max}\\).",
      "<b>Problem 6</b>: the average magnitude of the Poynting vector 5 miles from a transmitter broadcasting isotropically with average power 250 kW. \\[r=5\\times1609=8045\\ \\mathrm{m}\\] \\[\\bar S=\\frac{250\\times10^3}{4\\pi(8045)^2}\\] \\[\\bar S=3.07\\times10^{-4}\\ \\mathrm{W/m^2}\\]",
      "<b>Problem 7</b>: electric breakdown of dry air occurs for amplitudes above about 3.0 MV/m. (a) What laser intensity produces such a field? (b) What power can be delivered in a cylindrical beam of diameter 5.0 mm? \\[I=\\frac{E_{max}^2}{2\\mu_0c}=\\frac{(3\\times10^6)^2}{2(377)}\\] \\[I=1.19\\times10^{10}\\ \\mathrm{W/m^2}\\] \\[A=\\pi(2.5\\times10^{-3})^2=1.96\\times10^{-5}\\ \\mathrm{m^2}\\] \\[power=IA=2.34\\times10^5\\ \\mathrm{W}\\]",
      "<b>Problem 8</b>: a magnetron gives 700 W of microwaves for an input of 1.40 kW, through a waveguide 6.83 cm by 3.81 cm. <br>(a) Efficiency: \\[\\frac{700}{1400}=0.50=50\\%\\] (b) \\[A=0.0683\\times0.0381=2.60\\times10^{-3}\\ \\mathrm{m^2}\\] \\[\\bar S=\\frac{700}{2.60\\times10^{-3}}=2.69\\times10^5\\ \\mathrm{W/m^2}\\] Direction: along the waveguide, toward the oven chamber. <br>(c) \\[E_{max}=\\sqrt{2\\mu_0c\\bar S}=1.42\\times10^4\\ \\mathrm{V/m}\\]",
      "<b>Problem 9</b>: a cutting laser has beam diameter 1 mm and electric amplitude 0.7 MV/m. Find (a) the magnetic amplitude, (b) the intensity, (c) the power. \\[B_{max}=\\frac{0.7\\times10^6}{3\\times10^8}=2.33\\times10^{-3}\\ \\mathrm{T}\\] \\[I=\\frac{(0.7\\times10^6)^2}{2(377)}\\] \\[I=6.50\\times10^8\\ \\mathrm{W/m^2}\\] \\[power=I\\,\\pi(0.5\\times10^{-3})^2=510\\ \\mathrm{W}\\]"
     ]
    },
    {
     "h": "Book Sheet 10, problems 10 to 14 (momentum and pressure)",
     "pts": [
      "<b>Problem 10</b>: a 100 mW laser beam is reflected back upon itself by a mirror. Find the force on the mirror. Reflected, so \\(\\alpha=2\\), and \\(F=PA=\\frac{2\\bar SA}{c}=\\frac{2(power)}{c}\\): \\[F=\\frac{2(0.100)}{3\\times10^8}=6.67\\times10^{-10}\\ \\mathrm{N}\\]",
      "<b>Problem 11</b>: a radio wave transmits \\(25.0\\ \\mathrm{W/m^2}\\) onto a flat perpendicular surface that is a perfect absorber. \\[P=\\frac{\\bar S}{c}=\\frac{25.0}{3\\times10^8}=8.33\\times10^{-8}\\ \\mathrm{N/m^2}\\]",
      "<b>Problem 12</b>: a perfectly reflecting solar sail of area \\(6\\times10^5\\ \\mathrm{m^2}\\) and mass 6000 kg faces the Sun. Find the force and the acceleration. ‡ The book does not give the intensity of sunlight; near the Earth it is about \\(1370\\ \\mathrm{W/m^2}\\). \\[F=\\frac{2\\bar SA}{c}=\\frac{2(1370)(6\\times10^5)}{3\\times10^8}\\] \\[F=5.48\\ \\mathrm{N}\\] \\[a=\\frac Fm=\\frac{5.48}{6000}=9.13\\times10^{-4}\\ \\mathrm{m/s^2}\\]",
      "<b>Problem 13</b>: a 15 mW helium-neon laser (\\(\\lambda=632.8\\ \\mathrm{nm}\\)) has a circular beam of diameter 2 mm. (a) Maximum electric field: \\[I=\\frac{15\\times10^{-3}}{\\pi(1\\times10^{-3})^2}=4.77\\times10^3\\ \\mathrm{W/m^2}\\] \\[E_{max}=\\sqrt{2\\mu_0cI}=1.90\\times10^3\\ \\mathrm{V/m}\\]",
      "<b>13 (b)</b> Energy in a 1 m length: the light covers 1 m in \\(t=\\frac Lc\\), so \\[U=power\\times\\frac Lc=\\frac{15\\times10^{-3}\\times1}{3\\times10^8}\\] \\[U=5.0\\times10^{-11}\\ \\mathrm{J}\\] <b>(c)</b> Momentum of this length: \\[p=\\frac Uc=\\frac{5.0\\times10^{-11}}{3\\times10^8}\\] \\[p=1.67\\times10^{-19}\\ \\mathrm{kg\\cdot m/s}\\]",
      "<b>Problem 14</b>: a 50.0 Hz AC power line radiates a wave of maximum electric field 13.0 kV/m. Find the wavelength and the maximum magnetic field. \\[\\lambda=\\frac cf=\\frac{3\\times10^8}{50}=6.00\\times10^6\\ \\mathrm{m}\\] \\[B_{max}=\\frac{13.0\\times10^3}{3\\times10^8}=4.33\\times10^{-5}\\ \\mathrm{T}\\]"
     ]
    }
   ],
   "cards": [
    [
     "How are electromagnetic waves created?",
     "By the vibration (oscillation) of an electric charge. The vibration creates a wave that has both an electric and a magnetic field."
    ],
    [
     "Mechanical waves and electromagnetic waves: the main difference",
     "Mechanical waves (sound, water waves, waves on a string) require a medium. Electromagnetic waves can propagate through empty space."
    ],
    [
     "Why are electromagnetic waves called transverse?",
     "Because the oscillating electric and magnetic fields are at right angles to each other and to the direction of wave propagation."
    ],
    [
     "The two wave equations",
     "\\(E=E_{max}\\cos(kx-\\omega t)\\) and \\(B=B_{max}\\cos(kx-\\omega t)\\), where \\(E_{max}\\) and \\(B_{max}\\) are the maximum values."
    ],
    [
     "Angular wave number k",
     "\\(k=\\frac{2\\pi}{\\lambda}=\\frac{\\omega}{c}\\), in rad/m."
    ],
    [
     "Angular frequency",
     "\\(\\omega=2\\pi f=ck\\), in rad/s."
    ],
    [
     "Period of the wave",
     "\\(T=\\frac1f\\), the inverse of the frequency, in seconds."
    ],
    [
     "Speed of the wave from k, ω, λ and f",
     "\\(c=\\frac{\\omega}{k}=\\lambda f=3\\times10^8\\ \\mathrm{m/s}\\)"
    ],
    [
     "Speed of the wave from the constants of free space",
     "\\(c=\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}\\), with \\(\\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{C^2/N\\cdot m^2}\\) and \\(\\mu_0=4\\pi\\times10^{-7}\\ \\mathrm{T\\cdot m/A}\\)."
    ],
    [
     "Why do we believe that light is an electromagnetic wave?",
     "Because the calculated speed of electromagnetic waves, \\(3\\times10^8\\ \\mathrm{m/s}\\), is the same as the speed of light in empty space."
    ],
    [
     "Ratio of the electric field to the magnetic field in the wave",
     "\\(\\frac{E_{max}}{B_{max}}=\\frac EB=c\\) at any point and at every instant."
    ],
    [
     "What does the direction of E × B give?",
     "The direction of wave propagation. For the lecture's wave: E along y, B along z, motion along +x."
    ],
    [
     "kHz, MHz and GHz in Hz",
     "1 kHz = 10³ Hz, 1 MHz = 10⁶ Hz, 1 GHz = 10⁹ Hz. One hertz is one cycle per second."
    ],
    [
     "Poynting vector",
     "\\(\\vec S=\\frac{1}{\\mu_0}\\vec E\\times\\vec B\\). It gives the direction of the energy flow and its magnitude per unit area, in \\(\\mathrm{W/m^2}\\)."
    ],
    [
     "Intensity from the amplitudes",
     "\\(I=\\bar S=\\frac{E_{max}B_{max}}{2\\mu_0}=\\frac{E_{max}^2}{2\\mu_0c}=\\frac{c}{2\\mu_0}B_{max}^2\\)"
    ],
    [
     "Intensity from the power",
     "\\(I=\\frac{power}{area}\\). For an isotropic source at distance r: \\(I=\\frac{power}{4\\pi r^2}\\). For a beam of radius r the area is \\(\\pi r^2\\)."
    ],
    [
     "Maximum electric field from the intensity",
     "\\(E_{max}=\\sqrt{2\\mu_0cI}\\), with \\(\\mu_0c=377\\) in SI units."
    ],
    [
     "Momentum delivered to a surface by energy U",
     "\\(p=\\frac Uc\\) for complete absorption, and \\(p=\\frac{2U}{c}\\) for complete reflection."
    ],
    [
     "Radiation pressure: definition and formula",
     "The force per unit area that the wave exerts on the object during the collision: \\(P=\\alpha\\frac{\\bar S}{c}\\), in \\(\\mathrm{N/m^2}\\)."
    ],
    [
     "Values of α in the radiation pressure",
     "A number between 1 and 2: α = 1 if the wave is fully absorbed, α = 2 if it is perfectly reflected."
    ]
   ],
   "qa": [
    [
     "An electromagnetic wave in a vacuum has an electric field amplitude of 220 V/m. Calculate the amplitude of the corresponding magnetic field.",
     "Given: \\(E_{max}=220\\ \\mathrm{V/m}\\), \\(c=3\\times10^8\\ \\mathrm{m/s}\\). Law: \\(\\frac EB=c\\), so \\(B=\\frac Ec\\). \\[B=\\frac{220}{3\\times10^8}=7.33\\times10^{-7}\\ \\mathrm{T}\\] This is 733 nT.",
     "Sheet 10, question 1 and lecture example"
    ],
    [
     "Write down expressions for the electric and magnetic fields of a sinusoidal plane electromagnetic wave having a frequency of 3.00 GHz and traveling in the positive x direction. The amplitude of the electric field is 300 V/m.",
     "Given: \\(f=3\\times10^9\\ \\mathrm{Hz}\\), \\(E_{max}=300\\ \\mathrm{V/m}\\). Angular frequency: \\[\\omega=2\\pi f=1.88\\times10^{10}\\ \\mathrm{rad/s}\\] Wave number: \\[k=\\frac{\\omega}{c}=20\\pi=62.8\\ \\mathrm{rad/m}\\] Magnetic amplitude: \\[B_{max}=\\frac{300}{3\\times10^8}=1.00\\times10^{-6}\\ \\mathrm{T}\\] Expressions, E in V/m and B in tesla: \\[E=300\\cos(62.8x-1.88\\times10^{10}t)\\] \\[B=1.00\\times10^{-6}\\cos(62.8x-1.88\\times10^{10}t)\\]",
     "Sheet 10, question 2"
    ],
    [
     "An electromagnetic sinusoidal wave propagates in the x direction. The wavelength is 50.0 m, and the electric field vibrates in the xy plane with amplitude of 22.0 V/m. Calculate (a) the frequency of the wave and (b) the magnitude and direction of B when the electric field has its maximum value in the negative y direction. (c) Write an expression for B with the correct unit vector.",
     "(a) \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{50.0}=6.00\\times10^6\\ \\mathrm{Hz}\\] (b) \\[B_{max}=\\frac{22.0}{3\\times10^8}=7.33\\times10^{-8}\\ \\mathrm{T}=73.3\\ \\mathrm{nT}\\] E is along \\(-\\hat j\\) and the motion is along \\(+\\hat i\\). Since \\((-\\hat j)\\times(-\\hat k)=+\\hat i\\), B is in the negative z direction: \\(\\vec B=-73.3\\,\\hat k\\ \\mathrm{nT}\\). (c) \\[k=\\frac{2\\pi}{50.0}=0.126\\ \\mathrm{rad/m}\\] \\[\\omega=2\\pi f=3.77\\times10^7\\ \\mathrm{rad/s}\\] So, in nT: \\[\\vec B=-73.3\\cos(0.126x-3.77\\times10^7t)\\,\\hat k\\]",
     "Sheet 10, question 3"
    ],
    [
     "In SI units, the electric field in an electromagnetic wave is described by \\(E_y=100\\cos(1\\times10^7x-\\omega t)\\). Find (a) the amplitude of the corresponding magnetic field oscillations, (b) the wavelength λ, and (c) the frequency f.",
     "Compare with \\(E=E_{max}\\cos(kx-\\omega t)\\): \\(E_{max}=100\\ \\mathrm{V/m}\\) and \\(k=1\\times10^7\\ \\mathrm{rad/m}\\). (a) \\[B_{max}=\\frac{100}{3\\times10^8}=3.33\\times10^{-7}\\ \\mathrm{T}\\] (b) \\[\\lambda=\\frac{2\\pi}{k}=6.28\\times10^{-7}\\ \\mathrm{m}\\] (c) \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{6.28\\times10^{-7}}\\] \\[f=4.77\\times10^{14}\\ \\mathrm{Hz}\\]",
     "Sheet 10, question 4"
    ],
    [
     "High-power lasers in factories are used to cut through cloth and metal. One such laser has a beam diameter of 1 mm and generates an electric field having an amplitude of 0.7 MV/m at the target. Find (a) the amplitude of the magnetic field produced, (b) the intensity of the laser, and (c) the power delivered by the laser.",
     "(a) \\[B_{max}=\\frac{0.7\\times10^6}{3\\times10^8}=2.33\\times10^{-3}\\ \\mathrm{T}\\] (b) \\[I=\\frac{E_{max}^2}{2\\mu_0c}=\\frac{(0.7\\times10^6)^2}{2(377)}\\] \\[I=6.50\\times10^8\\ \\mathrm{W/m^2}\\] (c) The radius is 0.5 mm, so \\(A=\\pi(0.5\\times10^{-3})^2=7.85\\times10^{-7}\\ \\mathrm{m^2}\\) and \\[power=IA=510\\ \\mathrm{W}\\]",
     "Book Sheet 10, problem 9"
    ],
    [
     "What are electromagnetic waves, and how do they differ from mechanical waves?",
     "Electromagnetic waves are generated by oscillating electric charges. They consist of oscillating electric and magnetic fields at right angles to each other and to the direction of wave propagation, so they are transverse waves. They travel in empty space at \\(c=3\\times10^8\\ \\mathrm{m/s}\\), and they carry energy and momentum, so they can exert pressure on a surface. Mechanical waves, such as sound, water waves and waves on a string, are the propagation of mechanical disturbances and require the presence of a medium, while electromagnetic waves can propagate through empty space."
    ],
    [
     "Starting from the definitions of k and ω, show that c = λf, and state what the ratio of the fields equals.",
     "The speed is the ratio of \\(\\omega\\) to k. With \\(\\omega=2\\pi f\\) and \\(k=\\frac{2\\pi}{\\lambda}\\): \\[c=\\frac{\\omega}{k}=\\frac{2\\pi f}{2\\pi/\\lambda}=\\lambda f\\] The ratio of the fields has the same value at any point in the wave: \\[\\frac{E_{max}}{B_{max}}=\\frac EB=\\frac{\\omega}{k}=c\\]"
    ],
    [
     "Define the Poynting vector and write the three forms of the intensity in terms of the amplitudes.",
     "The Poynting vector describes the rate of flow of energy in an electromagnetic wave. It gives the direction of the energy flow and its magnitude per unit area: \\[\\vec S=\\frac{1}{\\mu_0}\\vec E\\times\\vec B\\] The intensity is the average value of S, in \\(\\mathrm{W/m^2}\\): \\[I=\\bar S=\\frac{E_{max}B_{max}}{2\\mu_0}\\] \\[I=\\frac{E_{max}^2}{2\\mu_0c}=\\frac{c}{2\\mu_0}B_{max}^2\\]"
    ],
    [
     "Derive the radiation pressure on a surface that absorbs the wave completely. How does it change if the surface reflects the wave completely?",
     "Pressure is force per unit area and force is the rate of change of momentum: \\[P=\\frac FA=\\frac1A\\frac{dp}{dt}\\] For complete absorption \\(p=\\frac Uc\\), so \\[P=\\frac1c\\,\\frac{dU/dt}{A}\\] The quantity \\((dU/dt)/A\\) is the rate at which energy arrives per unit area, which is S. So \\[P=\\frac{\\bar S}{c}\\] For complete reflection \\(p=\\frac{2U}{c}\\), so the pressure is doubled: \\(P=\\frac{2\\bar S}{c}\\). In general \\(P=\\alpha\\frac{\\bar S}{c}\\), with \\(\\alpha\\) between 1 and 2."
    ],
    [
     "An AM radio station broadcasts isotropically (equally in all directions) with an average power of 4.00 kW. A dipole receiving antenna 65.0 cm long is at a location 4.00 miles from the transmitter. Calculate the maximum electric field (1 mi = 1609 m).",
     "Distance: \\(r=4\\times1609=6436\\ \\mathrm{m}\\). The power spreads over a sphere: \\[I=\\frac{4000}{4\\pi(6436)^2}=7.68\\times10^{-6}\\ \\mathrm{W/m^2}\\] From \\(I=\\frac{E_{max}^2}{2\\mu_0c}\\): \\[E_{max}=\\sqrt{2(377)(7.68\\times10^{-6})}\\] \\[E_{max}=0.0761\\ \\mathrm{V/m}\\] The antenna length is not needed.",
     "Book Sheet 10, problem 5"
    ]
   ],
   "quiz": [
    {
     "q": "The speed of light in a vacuum is about:",
     "o": [
      [
       "1100 ft/s",
       "This is only about 335 m/s, the speed of sound in air ‡. Light is almost a million times faster."
      ],
      [
       "\\(93\\times10^6\\) m/s",
       "This is smaller than \\(3\\times10^8\\ \\mathrm{m/s}\\) by about three times. 93 million is the distance to the Sun in miles, not a speed ‡."
      ],
      [
       "\\(6\\times10^{23}\\) m/s",
       "\\(6\\times10^{23}\\) is Avogadro's number from chemistry ‡. No wave moves at such a speed."
      ],
      [
       "\\(3\\times10^{10}\\) cm/s",
       "Correct. \\(3\\times10^8\\ \\mathrm{m/s}\\) is \\(3\\times10^{10}\\ \\mathrm{cm/s}\\), because 1 m = 100 cm. The unit is the trick here."
      ],
      [
       "186,000 mph",
       "The number 186,000 is right in miles per second. Written as miles per hour it is 3600 times too small ‡."
      ]
     ],
     "a": 3,
     "src": "Book Sheet 10, MCQ 1"
    },
    {
     "q": "Radio waves of wavelength 3 cm have a frequency of:",
     "o": [
      [
       "1MHz",
       "A frequency of 1 MHz has a wavelength of 300 m, the other question of the bank, not 3 cm."
      ],
      [
       "9MHz",
       "A frequency of 9 MHz has a wavelength of about 33 m, more than a thousand times longer than 3 cm."
      ],
      [
       "100MHz",
       "This comes from using 3 m in place of 3 cm: \\(3\\times10^8/3=10^8\\ \\mathrm{Hz}\\). The change to metres was forgotten."
      ],
      [
       "10,000MHz",
       "Correct. \\(\\lambda=0.03\\ \\mathrm{m}\\), so \\(f=\\frac{3\\times10^8}{0.03}=1\\times10^{10}\\ \\mathrm{Hz}\\), which is 10,000 MHz."
      ],
      [
       "900MHz",
       "This comes from multiplying \\(3\\times10^8\\) by 3 in place of dividing by the wavelength in metres."
      ]
     ],
     "a": 3,
     "src": "Book Sheet 10, MCQ 2"
    },
    {
     "q": "If the electric field in a plane electromagnetic wave is given by \\(E_{max}\\sin[(3\\times10^6\\ \\mathrm{m^{-1}})x-\\omega t]\\), the value of ω is: (‡ the bank prints \\(3\\times10^{-3}\\), a misprint: with it \\(\\omega=9\\times10^5\\ \\mathrm{rad/s}\\) and no choice is right)",
     "o": [
      [
       "0.01 rad/s",
       "With \\(\\omega=ck\\) this needs k of about \\(3\\times10^{-11}\\ \\mathrm{m^{-1}}\\), which is far from the given wave number."
      ],
      [
       "10 rad/s",
       "This is far too small. Any wave with this value would have \\(k=\\omega/c=3.3\\times10^{-8}\\ \\mathrm{m^{-1}}\\)."
      ],
      [
       "100 rad/s",
       "Dividing by c gives \\(k=3.3\\times10^{-7}\\ \\mathrm{m^{-1}}\\), not the wave number written in front of x."
      ],
      [
       "\\(9\\times10^{14}\\) rad/s",
       "Correct. The number in front of x is k, so \\(\\omega=ck=3\\times10^8\\times3\\times10^6=9\\times10^{14}\\ \\mathrm{rad/s}\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet (question bank Q96, misprint corrected)"
    },
    {
     "q": "If the amplitude of the electric field in a plane electromagnetic wave is 100V/m then the amplitude of the magnetic field is:",
     "o": [
      [
       "\\(3.3\\times10^{-7}\\) T",
       "Correct. The magnetic amplitude is the electric one divided by c: \\(B_{max}=\\frac{E_{max}}{c}=\\frac{100}{3\\times10^8}=3.3\\times10^{-7}\\ \\mathrm{T}\\)."
      ],
      [
       "\\(6.7\\times10^{-7}\\) T",
       "This is twice the right value, \\(2E_{max}/c\\). There is no factor 2 between the two amplitudes."
      ],
      [
       "0.27T",
       "This is E divided by \\(\\mu_0c=377\\), which appears in the intensity. The magnetic amplitude is E divided by c only."
      ],
      [
       "\\(8.0\\times10^7\\) T",
       "No field like this exists in a wave of 100 V/m. The power of ten must be negative, since we divide by \\(3\\times10^8\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet (question bank Q97)"
    },
    {
     "q": "A point source emits electromagnetic energy at a rate of 100 W. The intensity 10 m from the source is:",
     "o": [
      [
       "\\(10\\ \\mathrm{W/m^2}\\)",
       "This is the power divided by the distance, 100/10. Intensity is power divided by an area."
      ],
      [
       "\\(1.6\\ \\mathrm{W/m^2}\\)",
       "This divides by \\(2\\pi r=62.8\\), the circumference of a circle. The energy spreads over a sphere."
      ],
      [
       "\\(1\\ \\mathrm{W/m^2}\\)",
       "This divides by \\(r^2=100\\) only. The factor \\(4\\pi\\) of the area of the sphere was forgotten."
      ],
      [
       "\\(0.024\\ \\mathrm{W/m^2}\\)",
       "This divides by \\(\\frac43\\pi r^3\\), the volume of the sphere. The surface area is \\(4\\pi r^2\\)."
      ],
      [
       "\\(0.080\\ \\mathrm{W/m^2}\\)",
       "Correct. The power spreads over the surface of a sphere: \\(I=\\frac{power}{4\\pi r^2}=\\frac{100}{4\\pi(10)^2}=0.080\\ \\mathrm{W/m^2}\\)."
      ]
     ],
     "a": 4,
     "src": "Book Sheet 10, MCQ 7"
    },
    {
     "q": "The magnetic field in a sinusoidal light wave has an amplitude of \\(3.3\\times10^{-7}\\) T. The intensity of the wave is:",
     "o": [
      [
       "\\(1.7\\times10^{-4}\\ \\mathrm{W/m^2}\\)",
       "This intensity needs a magnetic amplitude of only about \\(1.2\\times10^{-9}\\ \\mathrm{T}\\), much weaker than the given one."
      ],
      [
       "\\(13\\ \\mathrm{W/m^2}\\)",
       "Correct. Use the form of the average intensity with B: \\(I=\\frac{cB_{max}^2}{2\\mu_0}=\\frac{3\\times10^8(3.3\\times10^{-7})^2}{2(4\\pi\\times10^{-7})}=13\\ \\mathrm{W/m^2}\\)."
      ],
      [
       "\\(27\\ \\mathrm{W/m^2}\\)",
       "This is about \\(cB_{max}^2/\\mu_0\\), the peak value of S. The intensity is the average, so divide by 2."
      ],
      [
       "\\(1.0\\times10^5\\ \\mathrm{W/m^2}\\)",
       "This intensity needs a magnetic amplitude of about \\(2.9\\times10^{-5}\\ \\mathrm{T}\\), almost a hundred times the given one."
      ]
     ],
     "a": 1,
     "src": "Book Sheet 10, MCQ 8"
    },
    {
     "q": "A sinusoidal electromagnetic wave with an electric field amplitude of 100V/m is incident normally on a surface with an area of \\(1\\ \\mathrm{cm^2}\\) and is completely absorbed. The energy absorbed in 10 s is:",
     "o": [
      [
       "1.3mJ",
       "This is the energy of one second. It must be multiplied by the time, 10 s."
      ],
      [
       "13mJ",
       "Correct. The intensity is \\(I=\\frac{100^2}{2(377)}=13.3\\ \\mathrm{W/m^2}\\), then the energy is \\(U=IAt=13.3\\times10^{-4}\\times10=0.0133\\ \\mathrm{J}\\)."
      ],
      [
       "27mJ",
       "This uses \\(E_{max}^2/(\\mu_0c)\\) without the 2. That is the peak of S, not its average."
      ],
      [
       "130mJ",
       "This is ten times too large, as if the area were \\(10\\ \\mathrm{cm^2}\\). Use \\(1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}\\)."
      ],
      [
       "270mJ",
       "Two mistakes together: the 2 in the average was forgotten, and the power of ten is wrong too."
      ]
     ],
     "a": 1,
     "src": "Book Sheet 10, MCQ 9"
    },
    {
     "q": "A wave propagates in the positive x direction with electric amplitude 22.0 V/m. What are the magnitude and direction of B when the electric field has its maximum value in the negative y direction?",
     "o": [
      [
       "73.3 nT, along positive z",
       "The size is right, but with E along \\(-\\hat j\\) and B along \\(+\\hat k\\) the product points along \\(-\\hat i\\), so the wave would move backwards."
      ],
      [
       "73.3 nT, along positive y",
       "B can never be on the same axis as E. The two fields are perpendicular to each other."
      ],
      [
       "73.3 nT, along negative z",
       "Correct. \\(B=\\frac{22.0}{3\\times10^8}=7.33\\times10^{-8}\\ \\mathrm{T}\\), and \\((-\\hat j)\\times(-\\hat k)=+\\hat i\\), the direction of motion."
      ],
      [
       "\\(6.6\\times10^9\\) T, along negative z",
       "This multiplies E by c. The magnetic amplitude is E divided by c, a very small number."
      ]
     ],
     "a": 2,
     "src": "Sheet 10, question 3 (b)"
    },
    {
     "q": "Which of these waves can travel through empty space?",
     "o": [
      [
       "Light from the Sun",
       "Correct. Light is an electromagnetic wave, and electromagnetic waves need no medium."
      ],
      [
       "Sound from a loudspeaker",
       "Sound is a mechanical wave. It needs a medium such as air, so it cannot cross empty space."
      ],
      [
       "A wave on a stretched string",
       "This is a mechanical disturbance of the string itself. Without the string there is no wave."
      ],
      [
       "A wave on the surface of water",
       "Water waves are mechanical. The water is the medium, and they need it to exist."
      ]
     ],
     "a": 0
    },
    {
     "q": "Electromagnetic waves are transverse waves.",
     "o": [
      [
       "True",
       "Correct. Both fields oscillate at right angles to the direction of wave propagation, and this is what transverse means."
      ],
      [
       "False",
       "It would be false only if the fields oscillated along the direction of travel. In the lecture E is on y and B is on z while the wave moves on x."
      ]
     ],
     "a": 0
    },
    {
     "q": "An FM station transmits at 100 MHz. The wavelength of its waves is:",
     "o": [
      [
       "0.33 m",
       "This is f/c, the fraction upside down. The wavelength is the speed divided by the frequency."
      ],
      [
       "3.0 m",
       "Correct. The wavelength is the speed divided by the frequency: \\(\\lambda=\\frac cf=\\frac{3\\times10^8}{100\\times10^6}=3.0\\ \\mathrm{m}\\)."
      ],
      [
       "3000 m",
       "This treats mega as \\(10^3\\). A frequency of 100 kHz would give this wavelength."
      ],
      [
       "\\(3.0\\times10^{16}\\) m",
       "This is the product of c and f. The relation is \\(c=\\lambda f\\), so we must divide."
      ]
     ],
     "a": 1
    },
    {
     "q": "A wave has a wavelength of 0.25 m. Its angular wave number k is:",
     "o": [
      [
       "4.0 rad/m",
       "This is only \\(1/\\lambda\\). The factor \\(2\\pi\\) of the angular wave number is missing."
      ],
      [
       "1.57 rad/m",
       "This is \\(2\\pi\\lambda\\). The wavelength goes in the denominator, so it must divide and not multiply."
      ],
      [
       "0.040 rad/m",
       "This is \\(\\lambda/2\\pi\\), the answer turned upside down."
      ],
      [
       "25.1 rad/m",
       "Correct. Divide \\(2\\pi\\) by the wavelength in metres: \\(k=\\frac{2\\pi}{\\lambda}=\\frac{2\\pi}{0.25}=25.1\\ \\mathrm{rad/m}\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The magnetic amplitude of a wave in vacuum is \\(4.0\\times10^{-7}\\) T. The electric amplitude is:",
     "o": [
      [
       "\\(1.3\\times10^{-15}\\) V/m",
       "This divides B by c. The electric field is the larger number, \\(E=cB\\), so multiply."
      ],
      [
       "60 V/m",
       "This puts a 2 in the denominator. The 2 belongs to the average intensity, not to the ratio of the fields."
      ],
      [
       "120 V/m",
       "Correct. The electric amplitude is c times the magnetic one: \\(E_{max}=cB_{max}=3\\times10^8\\times4.0\\times10^{-7}=120\\ \\mathrm{V/m}\\)."
      ],
      [
       "\\(7.5\\times10^{14}\\) V/m",
       "This is c divided by B. The ratio is \\(E/B=c\\), which gives E as a product."
      ]
     ],
     "a": 2
    },
    {
     "q": "The unit of the Poynting vector is:",
     "o": [
      [
       "\\(\\mathrm{J/m^2}\\)",
       "This is energy per unit area. The Poynting vector is a rate, so the energy must also be divided by time."
      ],
      [
       "\\(\\mathrm{W/m^2}\\)",
       "Correct. It is the rate of flow of energy (power) per unit area."
      ],
      [
       "\\(\\mathrm{N/m^2}\\)",
       "This is the unit of pressure. You get it only after dividing the intensity by c."
      ],
      [
       "W",
       "Watt is total power. The Poynting vector gives the power through each square metre."
      ]
     ],
     "a": 1
    },
    {
     "q": "A wave travels along \\(+\\hat i\\). At one instant its electric field points along \\(+\\hat k\\) (positive z). The magnetic field points along:",
     "o": [
      [
       "\\(-\\hat j\\)",
       "Correct. \\(\\hat k\\times(-\\hat j)=-(\\hat k\\times\\hat j)=+\\hat i\\), which is the direction of motion."
      ],
      [
       "\\(+\\hat j\\)",
       "\\(\\hat k\\times\\hat j=-\\hat i\\), so this wave would travel backwards, along negative x."
      ],
      [
       "\\(+\\hat k\\)",
       "This is the direction of E itself. E and B are at right angles, so their directions cannot be the same."
      ],
      [
       "\\(+\\hat i\\)",
       "This is the direction of travel. Both fields are perpendicular to it in a transverse wave."
      ]
     ],
     "a": 0
    },
    {
     "q": "For the same intensity, a perfectly reflecting surface feels half the radiation pressure of a perfectly absorbing surface.",
     "o": [
      [
       "True",
       "This is the relation turned upside down. Reflection sends the momentum back, so it gives more pressure, not less."
      ],
      [
       "False",
       "Correct. In \\(P=\\alpha\\bar S/c\\), reflection has \\(\\alpha=2\\) and absorption has \\(\\alpha=1\\), so the reflector feels double the pressure."
      ]
     ],
     "a": 1
    },
    {
     "q": "For an electromagnetic wave the direction of the vector \\(\\vec E\\times\\vec B\\) gives:",
     "o": [
      [
       "the direction of the electric field",
       "A cross product is perpendicular to both of its vectors, so \\(\\vec E\\times\\vec B\\) can never point along \\(\\vec E\\) itself."
      ],
      [
       "the direction of the magnetic field",
       "A cross product is perpendicular to both of its vectors. In the lecture's wave \\(\\vec B\\) is along z, while \\(\\vec E\\times\\vec B\\) is along x."
      ],
      [
       "the direction of wave propagation",
       "Correct. With \\(\\vec E\\) along y and \\(\\vec B\\) along z, \\(\\hat j\\times\\hat k=\\hat i\\), and the wave travels along +x."
      ],
      [
       "the direction of the electromagnetic force on a proton",
       "The electric force on a proton is \\(q\\vec E\\), along \\(\\vec E\\), and the magnetic force depends on the proton's velocity. Neither is given by \\(\\vec E\\times\\vec B\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet (question bank Q98)"
    },
    {
     "q": "In a plane electromagnetic wave in vacuum, the ratio E/B of the amplitudes in SI units of the two fields is:",
     "o": [
      [
       "the speed of light",
       "Correct. \\(\\frac{E_{max}}{B_{max}}=c=3\\times10^8\\ \\mathrm{m/s}\\), the speed of light (L10, plane electromagnetic waves; question bank Q95)."
      ],
      [
       "an increasing function of frequency",
       "The ratio is the constant c for every electromagnetic wave in vacuum. Raising the frequency only shortens the wavelength."
      ],
      [
       "a decreasing function of frequency",
       "Radio waves and light have very different frequencies but the same speed in vacuum, so the ratio does not fall with frequency."
      ],
      [
       "\\(\\sqrt2\\)",
       "\\(\\sqrt2\\) links an amplitude to its rms value ‡. It is not the ratio between the electric and the magnetic amplitude."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2022/23"
    },
    {
     "q": "For an electromagnetic wave the direction of the vector E×B gives the direction of wave propagation.",
     "o": [
      [
       "True",
       "Correct. \\(\\vec E\\) and \\(\\vec B\\) are perpendicular to each other and to the motion, and \\(\\vec E\\times\\vec B\\) points along the propagation (L10, properties of electromagnetic waves; question bank Q98)."
      ],
      [
       "False",
       "Check with the lecture's wave: \\(\\vec E\\) along y and \\(\\vec B\\) along z give \\(\\hat y\\times\\hat z=\\hat x\\), the direction of travel."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "Radio waves of wavelength 300 m have a frequency of:",
     "o": [
      [
       "\\(10^{-3}\\ \\mathrm{kHz}\\)",
       "This is \\(1\\ \\mathrm{Hz}\\). The power of ten of \\(c\\) was lost in the division."
      ],
      [
       "500 kHz",
       "A frequency of 500 kHz has a wavelength of 600 m, twice the given one."
      ],
      [
       "1MHz",
       "Correct. \\(f=\\frac c\\lambda=\\frac{3\\times10^8}{300}=1\\times10^6\\ \\mathrm{Hz}=1\\ \\mathrm{MHz}\\) (L10, speed of the wave; question bank Q94)."
      ],
      [
       "9MHz",
       "A frequency of 9 MHz has a wavelength of 33 m, much shorter than 300 m."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam January 2025/2026",
   "meta": "January · 2 hrs · 60 marks · BS121 · calculator allowed · Dr. Doaa Mohammed Ibrahiem and Dr. Tamer Rizk · 6 questions, 4 pages",
   "note": "Transcribed word for word from the photos of all 4 pages. Figures are described in words inside each question. There is no official answer key. Every answer is solved here from the lectures and the question bank, and every number was recomputed. Question 1 item 14 prints the choice \"9\" without its unit (N). You choose three of Questions 3 to 6; all four are solved.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "To charge a 1F capacitor with 2C requires a potential difference of:",
       "o": [
        "5V",
        "0.2V",
        "2V",
        "none of these"
       ],
       "a": 2,
       "why": "\\(C=Q/\\Delta V\\), so \\(\\Delta V=Q/C=2/1=2\\ \\mathrm{V}\\) (L4, definition of capacitance).",
       "ow": [
        "5 V would put \\(Q=C\\Delta V=5\\ \\mathrm{C}\\) on a 1 F capacitor, more than the 2 C that the question gives.",
        "0.2 V stores only \\(0.2\\ \\mathrm{C}\\) on 1 F. It comes from a slip of the decimal point in \\(Q/C\\).",
        null,
        "The value 2 V is printed in the list, so there is no need for \"none of these\"."
       ]
      },
      {
       "type": "mcq",
       "q": "Electrical force exerted by two-point charges on each other is inversely proportional to:",
       "o": [
        "sum of their charges",
        "product of their charge",
        "distance between them",
        "square of distance between them"
       ],
       "a": 3,
       "why": "Coulomb's law: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\). The distance is in the denominator and it is squared (L1, Coulomb's law).",
       "ow": [
        "The sum of the charges does not appear in Coulomb's law at all. The law uses the product of the two magnitudes.",
        "The product of the charges is in the numerator, so the force is directly proportional to it, not inversely.",
        "The power is missing: doubling \\(r\\) divides the force by 4, not by 2, so it is not inverse to \\(r\\) itself.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A solenoid with 500 turns is 0.1 m long and carries a current of 4 A. What strength of magnetic field will it have at its center?",
       "o": [
        "3.1 mT",
        "6.2 mT",
        "13 mT",
        "25 mT"
       ],
       "a": 3,
       "why": "\\(B=\\mu_0\\frac{N}{L}I=4\\pi\\times10^{-7}\\times\\frac{500}{0.1}\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\) (L8, field of a solenoid; question bank Q90).",
       "ow": [
        "This is \\(\\mu_0 NI/L\\) divided by 8. With 500 turns on 0.1 m, \\(n=5000\\) turns per metre gives 25 mT.",
        "This is a quarter of the right value, as if the current were 1 A. Here \\(I=4\\ \\mathrm{A}\\).",
        "This is half the right value: a factor \\(\\tfrac12\\) was put in. The solenoid formula has no \\(\\tfrac12\\) at its center.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A coulomb is the same as:",
       "o": [
        "an ampere. Second",
        "a newton·meter²",
        "an ampere/meter²",
        "an ampere/ second"
       ],
       "a": 0,
       "why": "\\(I=\\Delta Q/\\Delta t\\), so \\(Q=It\\) and \\(1\\ \\mathrm{C}=1\\ \\mathrm{A}\\cdot1\\ \\mathrm{s}\\): an ampere times a second (L5, electric current).",
       "ow": [
        null,
        "Newton and metre squared appear in the unit of \\(k_e\\), \\(\\mathrm{N\\,m^2/C^2}\\). They do not make a unit of charge.",
        "Ampere per square metre is a current divided by an area (current density), not a charge.",
        "Charge is current multiplied by time. Dividing by the second turns the relation upside down."
       ]
      },
      {
       "type": "mcq",
       "q": "If a 500 W heater carries a current of 4 A, what is the voltage across the ends of the heating element?",
       "o": [
        "2000 V",
        "125 V",
        "250 V",
        "0.008 V"
       ],
       "a": 1,
       "why": "\\(P=I\\Delta V\\), so \\(\\Delta V=P/I=500/4=125\\ \\mathrm{V}\\) (L5, electric power; question bank Q65).",
       "ow": [
        "This is \\(500\\times4\\): the power was multiplied by the current instead of divided by it.",
        null,
        "250 V with 4 A would mean \\(P=1000\\ \\mathrm{W}\\), twice the power of this heater.",
        "This is \\(4/500\\): the division is upside down. The power must be on top."
       ]
      },
      {
       "type": "mcq",
       "q": "Let Q denote charge, V denote potential difference, and U denote stored energy. Of these quantities, capacitors in parallel must have the same:",
       "o": [
        "Q only",
        "U only",
        "V only",
        "Q and U only"
       ],
       "a": 2,
       "why": "Capacitors in parallel are joined to the same two points, so \\(\\Delta V_1=\\Delta V_2=\\Delta V\\). The charges add: \\(Q=Q_1+Q_2\\) (L4, parallel combination; question bank Q45).",
       "ow": [
        "Equal charge is the property of capacitors in series. In parallel \\(Q_i=C_i\\Delta V\\), so a larger \\(C\\) takes more charge.",
        "The stored energy depends on \\(C\\) as well as on \\(V\\) (\\(U=\\tfrac12CV^2\\) ‡), so it differs when the capacitances differ.",
        null,
        "Both Q and U change with the capacitance of each branch. Only the voltage is forced to be common."
       ]
      },
      {
       "type": "mcq",
       "q": "A current of 0.5A exists in a 60-ohm lamp. The applied potential difference is:",
       "o": [
        "30V",
        "15V",
        "120V",
        "none of these"
       ],
       "a": 0,
       "why": "Ohm's law: \\(\\Delta V=IR=0.5\\times60=30\\ \\mathrm{V}\\) (L5, Ohm's law; question bank Q56).",
       "ow": [
        null,
        "This is \\(0.5^2\\times60\\), which is \\(I^2R\\): the power in watts, not the voltage.",
        "This is \\(60/0.5\\). Ohm's law multiplies the current by the resistance and does not divide.",
        "30 V is printed as a choice and it is exactly what Ohm's law gives."
       ]
      },
      {
       "type": "mcq",
       "q": "Unit of magnetic field is:",
       "o": [
        "C.m/s",
        "C.s/m",
        "C/kg",
        "N/A.m"
       ],
       "a": 3,
       "why": "From \\(F_B=ILB\\sin\\theta\\), \\(B=F/(IL)\\), so \\(1\\ \\mathrm{T}=1\\ \\mathrm{N/(A\\cdot m)}\\) (L7, unit of the magnetic field).",
       "ow": [
        "Coulomb times metre per second is the unit of \\(qv\\), only the denominator of \\(B=F/(qv)\\). The newton is missing.",
        "There is no newton in it, and the second and metre are in the wrong places. \\(B=F/(qv)\\) gives \\(\\mathrm{N\\,s/(C\\,m)}\\).",
        "Coulomb per kilogram is a charge-to-mass ratio, a property of a particle and not a field.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If both the plate area and the plate separation of a parallel-plate capacitor are doubled, the capacitance is:",
       "o": [
        "doubled",
        "halved",
        "unchanged",
        "tripled"
       ],
       "a": 2,
       "why": "\\(C=\\varepsilon_0\\frac{A}{d}\\). The new value is \\(\\varepsilon_0\\frac{2A}{2d}=\\varepsilon_0\\frac{A}{d}\\), so nothing changes (L4, parallel-plate capacitor; question bank Q38).",
       "ow": [
        "It would double if only the area were doubled. Doubling the separation cancels that gain.",
        "It would halve if only the separation were doubled. The doubled area makes up for it.",
        null,
        "No combination of factors of 2 in \\(A/d\\) can give a factor of 3."
       ]
      },
      {
       "type": "mcq",
       "q": "\"The Total electric flux through any closed surface is equal to the charge inside the surface divided by permittivity\". This is:",
       "o": [
        "Lenz's law",
        "Gauss's law",
        "Coulomb's law",
        "Faraday's law"
       ],
       "a": 1,
       "why": "This is the statement of Gauss's law, \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law).",
       "ow": [
        "Lenz's law is about the direction of an induced current that opposes a change in magnetic flux, not electric flux.",
        null,
        "Coulomb's law gives the force between two point charges, \\(k_e|q_1||q_2|/r^2\\). It has no closed surface in it.",
        "Faraday's law relates an induced emf to the rate of change of magnetic flux through a loop."
       ]
      },
      {
       "type": "mcq",
       "q": "Two capacitors, C1=5µF and C2=12µF, are connected in parallel, and the resulting combination is connected to a 9.00-V battery, the total charge is:",
       "o": [
        "\\(17\\times10^{-6}\\ \\mathrm{C}\\)",
        "\\(3.52\\times10^{-6}\\ \\mathrm{C}\\)",
        "\\(153\\times10^{-6}\\ \\mathrm{C}\\)",
        "\\(531\\times10^{-6}\\ \\mathrm{C}\\)"
       ],
       "a": 2,
       "why": "Parallel: \\(C_{eq}=5+12=17\\,\\mu\\mathrm{F}\\). Then \\(Q=C_{eq}\\Delta V=17\\times10^{-6}\\times9=153\\times10^{-6}\\ \\mathrm{C}\\), that is 45 µC + 108 µC (L4, Example 3.5).",
       "ow": [
        "17 is the equivalent capacitance in microfarads. It still has to be multiplied by the 9 V.",
        "3.53 is the series equivalent \\(\\frac{5\\times12}{17}\\) in microfarads. The capacitors are in parallel, and it is not a charge.",
        null,
        "This has the digits of 153 in another order. It would need 59 V across the 17 µF."
       ]
      },
      {
       "type": "mcq",
       "q": "The units of the electric field are:",
       "o": [
        "N/C",
        "C/N",
        "N·C²",
        "N"
       ],
       "a": 0,
       "why": "\\(\\vec E=\\vec F/q_0\\): force divided by charge, so the unit is N/C (it is also V/m) (L2, definition of the electric field; question bank).",
       "ow": [
        null,
        "This is upside down: it is charge divided by force. The field is the force on each coulomb.",
        "Newton times coulomb squared multiplies the units. The definition divides the force by the charge once.",
        "The newton is the unit of the force \\(F=qE\\) itself, before dividing by the charge."
       ]
      },
      {
       "type": "mcq",
       "q": "A battery has an emf of 12.0 V and an internal resistance of 0.05Ω. Its terminals are connected to a load resistance of 3.00 Ω. the current in the circuit is:",
       "o": [
        "3.93 A",
        "6.93 A",
        "13.39 A",
        "2.39 A"
       ],
       "a": 0,
       "why": "\\(I=\\frac{\\varepsilon}{R+r}=\\frac{12.0}{3.00+0.05}=3.93\\ \\mathrm{A}\\) (L5, Example 4.1; question bank Q99). The internal resistance is in series with the load, so the two are added before dividing.",
       "ow": [
        null,
        "This would need a total resistance of \\(12/6.93=1.73\\,\\Omega\\), less than the 3 Ω load alone.",
        "This would need only \\(0.9\\,\\Omega\\) in the whole circuit, but the load is already 3 Ω.",
        "This would need \\(5.02\\,\\Omega\\) in total, while the circuit has only \\(3.05\\,\\Omega\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The magnitude of the force of a 300-N/C electric field on a 0.03-C point charge is:",
       "o": [
        "0.09N",
        "\\(9\\times10^{-5}\\ \\mathrm{N}\\)",
        "\\(9\\times10^{-3}\\ \\mathrm{N}\\)",
        "9"
       ],
       "a": 3,
       "why": "\\(F=qE=0.03\\times300=9\\ \\mathrm{N}\\) (L2, force in an electric field). The paper prints this choice as 9, without its unit N.",
       "ow": [
        "This is 100 times too small, a slip of the decimal point in \\(0.03\\times300\\).",
        "This is what \\(F=qE\\) gives for \\(q=0.3\\,\\mu\\mathrm{C}\\). The charge here is 0.03 C.",
        "This treats the charge as \\(0.03\\ \\mathrm{mC}\\). The question gives 0.03 C, so there is no \\(10^{-3}\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The rate at which electrical energy is used may be measured in:",
       "o": [
        "watt/second",
        "watt·second",
        "watt",
        "joule·second"
       ],
       "a": 2,
       "why": "The rate of using energy is the power, \\(P=I\\Delta V\\), and its SI unit is the watt, 1 W = 1 J/s (L5, power; question bank Q52).",
       "ow": [
        "The watt is already a rate (joule per second). Dividing by the second again gives a rate of change of power.",
        "Watt times second is power multiplied by time, which is an energy (one joule), not a rate.",
        null,
        "Energy must be divided by time to give a rate. Here it is multiplied by time."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Put true or false",
     "marks": "15 marks",
     "items": [
      {
       "type": "tf",
       "q": "If the permittivity of the material of a parallel-plate capacitor is doubled, the capacitance is doubled.",
       "a": 0,
       "why": "\\(C=\\varepsilon\\frac{A}{d}\\): the capacitance is directly proportional to the permittivity, so doubling one doubles the other (L4, parallel-plate capacitor).",
       "ow": [
        null,
        "False would mean that \\(C\\) does not follow \\(\\varepsilon\\). In \\(C=\\varepsilon A/d\\) the permittivity multiplies the whole expression."
       ]
      },
      {
       "type": "tf",
       "q": "Faraday's law states that an induced emf is proportional to the rate of change of the magnetic flux.",
       "a": 0,
       "why": "\\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\): the emf is proportional to the time rate of change of the magnetic flux (L9, Faraday's law).",
       "ow": [
        null,
        "This is the law in its right wording. The usual trap is the version that says \"magnetic field\" in place of \"magnetic flux\"."
       ]
      },
      {
       "type": "tf",
       "q": "Conductivity is the same as resistivity.",
       "a": 1,
       "why": "They are inverses: \\(\\rho=\\frac1\\sigma\\). A good conductor has a high conductivity and a low resistivity (L5, resistance).",
       "ow": [
        "They cannot be the same: their units are different, \\(\\Omega\\cdot\\mathrm m\\) for resistivity and \\((\\Omega\\cdot\\mathrm m)^{-1}\\) for conductivity.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An electric field is most directly related to the charge carried by a test charge.",
       "a": 1,
       "why": "The field is defined by the force acting on the test charge, \\(\\vec E=\\vec F/q_0\\). It exists because of the source charge and does not depend on the size of \\(q_0\\) (L2, definition of the electric field; question bank Q13, key B: the force).",
       "ow": [
        "The value of the test charge cancels in the ratio F/q, so the field is not decided by it. The words that make it true are \"the force acting on a test charge\".",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Ohm's law states that the potential difference ΔV across a resistor is directly proportional to the current I flowing through the resistor.",
       "a": 0,
       "why": "This is the law word for word: \\(\\Delta V\\propto I\\), so \\(\\Delta V=IR\\) (L5, Ohm's law).",
       "ow": [
        null,
        "For an ohmic resistor the current-voltage graph is a straight line through the origin, which is what directly proportional means."
       ]
      },
      {
       "type": "tf",
       "q": "The diagram shows the electric field lines in a region of space containing two small charged spheres (Y and Z). Then: Y is positive and Z is negative. (Figure: Y is on the left and Z on the right. The lines between them carry arrows that go from Y to Z; the outer lines at Z point into Z.)",
       "a": 0,
       "why": "Field lines begin on positive charge and end on negative charge. The lines leave Y and arrive at Z, so Y is positive and Z is negative (L2, electric field lines).",
       "ow": [
        null,
        "For False the arrows would have to run from Z to Y. In the figure the lines between the spheres go from Y into Z."
       ]
      },
      {
       "type": "tf",
       "q": "Adding more resistors to a parallel circuit decrease the current.",
       "a": 1,
       "why": "In parallel \\(\\frac1{R_{eq}}=\\frac1{R_1}+\\frac1{R_2}+\\dots\\), so every added resistor lowers \\(R_{eq}\\) and the total current \\(I=\\Delta V/R_{eq}\\) increases (L5, resistors in parallel).",
       "ow": [
        "A decrease happens when resistors are added in series, because then the equivalent resistance grows. In parallel each new branch is one more path.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "As per Coulomb's law, the force of attraction or repulsion between two point charges is directly proportional to the sum of the magnitude of charges.",
       "a": 1,
       "why": "The force is proportional to the <b>product</b> of the charges, \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\), not to their sum (L1, Coulomb's law).",
       "ow": [
        "Test it: with charges 1 and 3 the sum is 4 and the product 3, with 2 and 2 the sum is still 4 but the product 4. The force follows the product.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A charge +q is placed at (0,1) and a charge −q is placed at (0,−1) the direction of the field at (1,0) is in the negative y axis.",
       "a": 0,
       "why": "The field of +q points away from it (right and down) and the field of −q points toward it (left and down). The magnitudes are equal, so the x parts cancel and the y parts add downward (L2, superposition; electric dipole).",
       "ow": [
        null,
        "The horizontal parts are equal and opposite, so no x direction is left, and both vertical parts point down. No other direction is possible."
       ]
      },
      {
       "type": "tf",
       "q": "Magnetic force is zero when velocity v is parallel or antiparallel to magnetic field B.",
       "a": 0,
       "why": "\\(F_B=|q|vB\\sin\\theta\\). For \\(\\theta=0\\) or \\(180^\\circ\\), \\(\\sin\\theta=0\\) and the force is zero (L7, magnetic force on a charge).",
       "ow": [
        null,
        "The force would be different from zero only if \\(\\sin\\theta\\ne0\\), that is if the velocity had a part perpendicular to the field."
       ]
      },
      {
       "type": "tf",
       "q": "The equivalent unit of Farad is (C/V).",
       "a": 0,
       "why": "\\(C=\\frac{Q}{\\Delta V}\\), so \\(1\\ \\mathrm{F}=1\\ \\mathrm{C/V}\\) (L4, definition of capacitance; question bank Q29, Q30).",
       "ow": [
        null,
        "Capacitance is charge divided by voltage, so its unit must be coulomb per volt. V/C would be the inverse of a farad."
       ]
      },
      {
       "type": "tf",
       "q": "The equivalent capacitance of two capacitors in a parallel combination is always less than the capacitance of either capacitor by itself.",
       "a": 1,
       "why": "In parallel \\(C_{eq}=C_1+C_2\\), which is always <b>greater</b> than either one (L4, parallel combination).",
       "ow": [
        "\"Always less than either\" is the property of the series combination, where the inverses are added.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The net electric flux through a closed surface depends on the shape or size of the surface and is independent on the net charge inside the surface.",
       "a": 1,
       "why": "It is the other way round: \\(\\Phi_E=q_{in}/\\varepsilon_0\\) depends only on the net charge inside, and not on the shape or size of the surface (L3, Gauss's law).",
       "ow": [
        "The statement swaps the two halves of the rule. A sphere and a cube around the same charge have exactly the same flux.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The direction of the flow of the electric field can be determined by the sign of the charge.",
       "a": 0,
       "why": "The field points outward from a positive charge and inward to a negative charge, so the sign of the charge gives its direction (L2, electric field lines).",
       "ow": [
        null,
        "If the sign did not matter, the lines of + and − charges would look the same. In fact they leave the positive and enter the negative."
       ]
      },
      {
       "type": "tf",
       "q": "The force on a current-carrying wire in a magnetic field is the strongest when the current is parallel to the field lines.",
       "a": 1,
       "why": "\\(F_B=ILB\\sin\\theta\\). Parallel means \\(\\theta=0\\) and the force is <b>zero</b>. It is strongest at \\(\\theta=90^\\circ\\), when the current is perpendicular to the field (L7, force on a wire; question bank Q86, Q87).",
       "ow": [
        "Parallel is the case of no force at all, because \\(\\sin0=0\\). The maximum \\(ILB\\) needs a right angle.",
        null
       ]
      }
     ]
    },
    {
     "title": "Questions 3 to 6 · Answer three questions only",
     "marks": "30 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "A magnetic field of 0.2T exists within a solenoid of 500 turns and a diameter of 10 cm. How rapidly (that is, within what period of time) must the field be reduced to zero, if the average induced emf within the coil during this time interval is to be 10 kV?",
       "ans": "<b>Given:</b> \\(B_i=0.2\\ \\mathrm{T}\\), \\(B_f=0\\), \\(N=500\\), \\(r=5\\ \\mathrm{cm}=0.05\\ \\mathrm{m}\\), \\(\\varepsilon=10\\ \\mathrm{kV}=10^4\\ \\mathrm{V}\\).<br><b>Step 1, area of one turn:</b> \\[A=\\pi r^2=\\pi(0.05)^2\\] \\[A=7.85\\times10^{-3}\\ \\mathrm{m^2}\\] <b>Step 2, Faraday's law</b> (the field is perpendicular to the turns, \\(\\cos\\theta=1\\)): \\[|\\varepsilon|=N\\frac{\\Delta\\Phi_B}{\\Delta t}=\\frac{NA\\,\\Delta B}{\\Delta t}\\] <b>Step 3, solve for the time:</b> \\[\\Delta t=\\frac{NA\\,\\Delta B}{|\\varepsilon|}\\] \\[\\Delta t=\\frac{500\\times7.85\\times10^{-3}\\times0.2}{10^4}\\] \\[\\Delta t=7.85\\times10^{-5}\\ \\mathrm{s}\\] <b>Answer:</b> the field must fall to zero in about \\(7.85\\times10^{-5}\\ \\mathrm{s}=78.5\\,\\mu\\mathrm s\\)."
      },
      {
       "type": "written",
       "q": "The ammeter shown in Figure below reads 2.00 A. Find I1, I2 and ε. (Figure: three horizontal branches join the left node to the right node. Top branch: \\(7.00\\,\\Omega\\) in series with a 15.0 V cell whose positive plate faces left. Middle branch: \\(5.00\\,\\Omega\\) in series with the ammeter A. Bottom branch: \\(2.00\\,\\Omega\\) in series with the cell \\(\\varepsilon\\), positive plate facing left. \\(I_1\\) flows from the top branch and \\(I_2\\) from the bottom branch into the left node, and the ammeter current flows through the middle branch from left to right.)",
       "ans": "<b>Junction rule</b> at the left node, with the ammeter current \\(I_3=2.00\\ \\mathrm{A}\\): \\[I_1+I_2=2.00\\quad(1)\\] <b>Loop rule, upper loop</b> (cell 15.0 V, top resistor, middle resistor): \\[15.0-7.00I_1-5.00(2.00)=0\\] \\[I_1=\\frac{15.0-10.0}{7.00}=0.714\\ \\mathrm{A}\\] <b>From (1):</b> \\[I_2=2.00-0.714=1.29\\ \\mathrm{A}\\] <b>Loop rule, lower loop:</b> \\[\\varepsilon-2.00I_2-5.00(2.00)=0\\] \\[\\varepsilon=2.00(1.29)+10.0=12.6\\ \\mathrm{V}\\] <b>Answer:</b> \\(I_1=0.714\\ \\mathrm{A}\\), \\(I_2=1.29\\ \\mathrm{A}\\), \\(\\varepsilon=12.6\\ \\mathrm{V}\\). Both currents are positive, so the directions drawn are the real ones. (Same circuit as Sheet 5, Q1.)"
      },
      {
       "type": "written",
       "q": "Find (i) the equivalent capacitance of the capacitors in the Figure below, (ii) the charge on each capacitor. (Figure: one loop fed by a 9.00 V battery. Going around it: 8.00 µF on the left side, then at the top 6.00 µF in parallel with 2.00 µF, then 8.00 µF on the right side, back to the battery.)",
       "ans": "<b>(i) Parallel pair at the top:</b> \\[C_p=6.00+2.00=8.00\\,\\mu\\mathrm F\\] Now three 8.00 µF capacitors are in series: \\[\\frac1{C_{eq}}=\\frac18+\\frac18+\\frac18=\\frac38\\] \\[C_{eq}=\\frac83=2.67\\,\\mu\\mathrm F\\] <b>(ii) Total charge.</b> In series every capacitor carries the same charge: \\[Q=C_{eq}\\Delta V=2.67\\times9.00=24.0\\,\\mu\\mathrm C\\] So each 8.00 µF capacitor has 24.0 µC. Voltage across the parallel pair: \\[\\Delta V_p=\\frac{Q}{C_p}=\\frac{24.0}{8.00}=3.00\\ \\mathrm{V}\\] \\[Q_6=6.00\\times3.00=18.0\\,\\mu\\mathrm C\\] \\[Q_2=2.00\\times3.00=6.00\\,\\mu\\mathrm C\\] <b>Check:</b> 18.0 + 6.00 = 24.0 µC, and the voltages 3 + 3 + 3 = 9 V. (Same circuit as Sheet 3, book version Q7.)"
      },
      {
       "type": "written",
       "q": "A spherical Gaussian surface surrounds a point charge q. Describe what happen to the total flux through the surface and why if (a) the charge is tripled, (b) the radius of the sphere is doubled, (c) the surface is changed to a cube, and (d) the charge is moved to another location inside the surface. (e) the charge is moved to another location outside the surface.",
       "ans": "The rule for all parts is Gauss's law, where \\(q_{in}\\) is the net charge inside the closed surface: \\[\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\] <b>(a) The flux is tripled,</b> because the flux is directly proportional to the charge inside: \\(\\Phi=3q/\\varepsilon_0\\).<br><b>(b) The flux does not change.</b> All the field lines of the charge pass through the sphere whatever its radius: \\(E\\) falls as \\(1/r^2\\) while the area grows as \\(r^2\\).<br><b>(c) The flux does not change.</b> The flux does not depend on the shape of the closed surface. The same lines pass through the cube.<br><b>(d) The flux does not change.</b> Gauss's law uses the total charge enclosed, wherever it is inside the surface.<br><b>(e) The flux becomes zero,</b> because \\(q_{in}=0\\). Every line that enters the surface also leaves it. (Example 2.6 of the book gives parts a to d.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam January 2024/2025",
   "meta": "January · 2 hrs · 60 marks · BS121 · calculator allowed · Dr. Doaa Mohammed Ibrahiem and Dr. Tamer Rizk · 7 questions, 4 pages",
   "note": "Transcribed word for word from the photos of all 4 pages. Figures are described in words inside each question. There is no official answer key. The photo has a student's pencil answers; they agree with the solutions here except Question 2 item 2 (Faraday). Question 1 item 5 prints W where it means ohms, and its current 4 A is written over by pen. Question 1 item 6 has no exactly right choice, see its explanation. You choose four of Questions 3 to 7; all five are solved.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "In a plane electromagnetic wave in vacuum, the ratio E/B of the amplitudes in SI units of the two fields is:",
       "o": [
        "the speed of light",
        "an increasing function of frequency",
        "a decreasing function of frequency",
        "\\(\\sqrt2\\)"
       ],
       "a": 0,
       "why": "\\(\\frac{E_{max}}{B_{max}}=c=3\\times10^8\\ \\mathrm{m/s}\\), the speed of light (L10, plane electromagnetic waves; question bank Q95).",
       "ow": [
        null,
        "The ratio is the constant c for every electromagnetic wave in vacuum. Raising the frequency only shortens the wavelength.",
        "Radio waves and light have very different frequencies but the same speed in vacuum, so the ratio does not fall with frequency.",
        "\\(\\sqrt2\\) links an amplitude to its rms value ‡. It is not the ratio between the electric and the magnetic amplitude."
       ],
       "key": "Student's pencil mark on the photo (not an official key): a"
      },
      {
       "type": "mcq",
       "q": "To charge a 2-F capacitor with 10C requires a potential difference of:",
       "o": [
        "2V",
        "0.2V",
        "5V",
        "none of these"
       ],
       "a": 2,
       "why": "\\(C=Q/\\Delta V\\), so \\(\\Delta V=Q/C=10/2=5\\ \\mathrm{V}\\) (L4, definition of capacitance).",
       "ow": [
        "2 V would store only \\(Q=C\\Delta V=4\\ \\mathrm{C}\\) on the 2 F capacitor, not the 10 C that is asked for.",
        "This is \\(2/10\\): the capacitance was divided by the charge, so the fraction is upside down.",
        null,
        "The value 5 V is printed in the list, so \"none of these\" cannot be the answer."
       ],
       "key": "Student's pencil mark on the photo (not an official key): c"
      },
      {
       "type": "mcq",
       "q": "The force applied to a conductor is 15N if the charge in the conductor is 5C, what is the magnitude of the electric field?",
       "o": [
        "10V/m",
        "3V/m",
        "2V/m",
        "15V/m"
       ],
       "a": 1,
       "why": "\\(E=F/q=15/5=3\\ \\mathrm{N/C}=3\\ \\mathrm{V/m}\\) (L2, definition of the electric field).",
       "ow": [
        "This is \\(15-5\\). The field is the force divided by the charge, not the difference between them.",
        null,
        "A field of 2 V/m would push a 5 C charge with only \\(qE=10\\ \\mathrm{N}\\), but the force is 15 N.",
        "15 is the force itself in newtons. It must still be divided by the 5 C."
       ],
       "key": "Student's pencil mark on the photo (not an official key): b"
      },
      {
       "type": "mcq",
       "q": "An ampere (A) is the same as:",
       "o": [
        "coulomb/second",
        "coulomb. second",
        "coulomb/meter²",
        "coulomb/second²"
       ],
       "a": 0,
       "why": "\\(I=\\Delta Q/\\Delta t\\), so 1 A is one coulomb of charge passing each second, C/s (L5, electric current).",
       "ow": [
        null,
        "Charge must be divided by time to give a current. Here it is multiplied by time.",
        "Coulomb per square metre is a surface charge density, used for charged sheets in Gauss's law.",
        "One second too many: this is the rate at which a current changes (A/s), not a current."
       ],
       "key": "Student's pencil mark on the photo (not an official key): a"
      },
      {
       "type": "mcq",
       "q": "If a 600-W heater carries a current of 4A, what is the resistance of the heating element?",
       "o": [
        "85.7 W",
        "37.5 W",
        "31.3 W",
        "11.2 W"
       ],
       "a": 1,
       "why": "\\(P=I^2R\\), so \\(R=P/I^2=600/4^2=37.5\\,\\Omega\\) (L5, electric power). The paper prints W after the choices where it means \\(\\Omega\\), and the 4 of 4 A is written over by pen.",
       "ow": [
        "With 4 A this resistance would use \\(16\\times85.7=1371\\ \\mathrm{W}\\), far more than 600 W.",
        null,
        "This is \\(500/4^2\\), the answer of the similar bank question about a 500 W heater. Here \\(P=600\\ \\mathrm{W}\\).",
        "With 4 A it would use only \\(16\\times11.2=179\\ \\mathrm{W}\\), much less than the 600 W of the heater."
       ],
       "key": "Student's pencil mark on the photo (not an official key): b"
      },
      {
       "type": "mcq",
       "q": "A solenoid is formed by tightly winding a single layer of wire. The wire is 1×10⁻³m. What is the magnitude of the magnetic field inside the solenoid when there is a current of 0.081 A?",
       "o": [
        "\\(3.1\\times10^{-3}\\ \\mathrm{T}\\)",
        "\\(6.2\\times10^{-3}\\ \\mathrm{T}\\)",
        "\\(25\\times10^{-3}\\ \\mathrm{T}\\)",
        "\\(1.02\\times10^{-2}\\ \\mathrm{T}\\)"
       ],
       "a": 3,
       "why": "The turns touch, so \\(N/L=1/(1\\times10^{-3})=1000\\) turns per metre and \\(B=\\mu_0\\frac NL I\\). The slides and the book (Example 7.2) print \\(1.02\\times10^{-2}\\ \\mathrm{T}\\), and that is the choice to mark. ‡ The slide's own numbers give \\(4\\pi\\times10^{-7}\\times1000\\times0.081=1.02\\times10^{-4}\\ \\mathrm{T}\\), so the printed power of ten is a slip and no choice is exactly right.",
       "ow": [
        "The digits do not match: \\(4\\pi\\times0.081=1.02\\), so the answer must begin with 1.02 whatever the power of ten.",
        "This is a distractor taken from the 500-turn solenoid question. The product \\(4\\pi\\times0.081\\) never gives 6.2.",
        "This is the answer of the other solenoid question (500 turns, 0.1 m, 4 A), not of this one.",
        null
       ],
       "key": "Student's pencil mark on the photo (not an official key): d"
      },
      {
       "type": "mcq",
       "q": "\"The Total electric flux through any closed surface is equal to the charge inside the surface divided by permittivity\". This is:",
       "o": [
        "Lenz's law",
        "Coulomb's law",
        "Gauss's law",
        "Faraday's law"
       ],
       "a": 2,
       "why": "This is the statement of Gauss's law, \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law).",
       "ow": [
        "Lenz's law is about the direction of an induced current that opposes a change in magnetic flux, not electric flux.",
        "Coulomb's law gives the force between two point charges, \\(k_e|q_1||q_2|/r^2\\). It has no closed surface in it.",
        null,
        "Faraday's law relates an induced emf to the rate of change of magnetic flux through a loop."
       ],
       "key": "Student's pencil mark on the photo (not an official key): c"
      },
      {
       "type": "mcq",
       "q": "Two capacitors, C1=5µF and C2=12µF, are connected in parallel, and the resulting combination is connected to a 9.00-V battery, the total charge is:",
       "o": [
        "\\(17\\times10^{-6}\\ \\mathrm{C}\\)",
        "\\(3.52\\times10^{-6}\\ \\mathrm{C}\\)",
        "\\(153\\times10^{-6}\\ \\mathrm{C}\\)",
        "\\(531\\times10^{-6}\\ \\mathrm{C}\\)"
       ],
       "a": 2,
       "why": "Parallel: \\(C_{eq}=5+12=17\\,\\mu\\mathrm{F}\\). Then \\(Q=C_{eq}\\Delta V=17\\times10^{-6}\\times9=153\\times10^{-6}\\ \\mathrm{C}\\), that is 45 µC + 108 µC (L4, Example 3.5).",
       "ow": [
        "17 is the equivalent capacitance in microfarads. It still has to be multiplied by the 9 V.",
        "3.53 is the series equivalent \\(\\frac{5\\times12}{17}\\) in microfarads. The capacitors are in parallel, and it is not a charge.",
        null,
        "This has the digits of 153 in another order. It would need 59 V across the 17 µF."
       ],
       "key": "Student's pencil mark on the photo (not an official key): c"
      },
      {
       "type": "mcq",
       "q": "A solid sphere of radius 0.4 m has a total positive charge of 26µC uniformly distributed throughout its volume. the magnitude of the electric field at 0.6 m is:",
       "o": [
        "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
        "\\(1.46\\times10^6\\ \\mathrm{N/C}\\)",
        "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
        "\\(649\\times10^3\\ \\mathrm{N/C}\\)"
       ],
       "a": 3,
       "why": "0.6 m is outside the sphere (\\(r>a\\)), so \\(E=k_e\\frac Q{r^2}=\\frac{8.99\\times10^9\\times26\\times10^{-6}}{0.6^2}=649\\times10^3\\ \\mathrm{N/C}\\) (L3, Example 2.8 d; the book and the bank print 469, with the digits swapped ‡).",
       "ow": [
        "This is the field inside, at \\(r=0.1\\ \\mathrm{m}\\), from \\(E=k_eQr/a^3\\) (part b of the example).",
        "This is the field at the surface, \\(r=a=0.4\\ \\mathrm{m}\\), where it has its greatest value.",
        "This is larger than the surface field \\(1.46\\times10^6\\). Outside the sphere the field can only be weaker.",
        null
       ],
       "key": "Student's pencil mark on the photo (not an official key): d"
      },
      {
       "type": "mcq",
       "q": "Electrical force exerted by two point charges on each other is directly proportional to:",
       "o": [
        "sum of their charges",
        "product of their charge",
        "distance between them",
        "square of distance between them"
       ],
       "a": 1,
       "why": "\\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\): the product of the charges is in the numerator (L1, Coulomb's law).",
       "ow": [
        "Coulomb's law multiplies the two charges. Their sum does not appear in the law.",
        null,
        "A larger distance makes the force weaker, so the relation with distance cannot be direct.",
        "The force is <b>inversely</b> proportional to \\(r^2\\), because it is in the denominator."
       ],
       "key": "Student's pencil mark on the photo (not an official key): b"
      }
     ]
    },
    {
     "title": "Question 2 · Put true or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "Conductivity is equal to 1/resistance.",
       "a": 1,
       "why": "Conductivity is the inverse of the <b>resistivity</b>: \\(\\sigma=\\frac1\\rho\\) (L5, resistance). Resistance also depends on the length and the area, \\(R=\\rho\\frac lA\\).",
       "ow": [
        "1/R has the unit \\(\\Omega^{-1}\\), but conductivity has the unit \\((\\Omega\\cdot\\mathrm m)^{-1}\\), so they cannot be equal.",
        null
       ],
       "key": "Student's pencil mark on the photo (not an official key): False"
      },
      {
       "type": "tf",
       "q": "Faraday's law states that an induced emf is proportional to the rate of change of the magnetic field.",
       "a": 1,
       "why": "The law says the rate of change of the magnetic <b>flux</b>, \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\) (L9, Faraday's law). The slides and both editions of the book print \"flux\" in the law. The question bank (Q92) lists \"magnetic field\" as a wrong choice. Doubtful item: student copies mark it True, because when the area and the angle are fixed a changing field does change the flux, but as a statement of the law it is False.",
       "ow": [
        "Flux also depends on the area and the angle. A loop that turns in a constant field has an emf although the field never changes, so the word \"field\" breaks the law.",
        null
       ],
       "key": "Student's pencil mark on the photo (not an official key): True. The lectures support False: the law is about the flux"
      },
      {
       "type": "tf",
       "q": "Magnetic force acts on a charged particle only when the particle is in motion.",
       "a": 0,
       "why": "\\(F_B=|q|vB\\sin\\theta\\): with \\(v=0\\) the force is zero (L7, differences between electric and magnetic forces).",
       "ow": [
        null,
        "The electric force acts on a charge at rest, the magnetic force does not. That is one of the differences listed in the lecture."
       ],
       "key": "Student's pencil mark on the photo (not an official key): True"
      },
      {
       "type": "tf",
       "q": "Capacitance is the ratio of the charge on one plate of a capacitor to the voltage difference between the two plates, measured in farads.",
       "a": 0,
       "why": "This is the definition: \\(C=\\frac Q{\\Delta V}\\) in farads, \\(1\\ \\mathrm{F}=1\\ \\mathrm{C/V}\\) (L4, definition of capacitance).",
       "ow": [
        null,
        "Every part agrees with the definition: the charge of one plate, the voltage between the plates, and the farad as unit."
       ],
       "key": "Student's pencil mark on the photo (not an official key): True"
      },
      {
       "type": "tf",
       "q": "The net electric flux through a closed surface depends on the net charge inside the surface and is independent of the shape or size of the surface.",
       "a": 0,
       "why": "\\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) contains the inside charge only, no radius and no shape (L3, Gauss's law, Example 2.6).",
       "ow": [
        null,
        "A larger or differently shaped surface around the same charge is crossed by the same number of field lines, so the flux does not change."
       ],
       "key": "Student's pencil mark on the photo (not an official key): True"
      },
      {
       "type": "tf",
       "q": "The equivalent capacitance of two capacitors in a series combination is always greater than the capacitance of either capacitor by itself.",
       "a": 1,
       "why": "In series \\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}\\), and the result is always <b>less</b> than any individual capacitance (L4, series combination).",
       "ow": [
        "\"Always greater\" is true for the parallel combination, where the capacitances are added directly.",
        null
       ],
       "key": "Student's pencil mark on the photo (not an official key): False"
      },
      {
       "type": "tf",
       "q": "Ohm's law states that the potential difference ΔV across a resistor is inversely proportional to the current I flowing through the resistor.",
       "a": 1,
       "why": "The relation is <b>direct</b>: \\(\\Delta V=IR\\), so a larger voltage goes with a larger current (L5, Ohm's law).",
       "ow": [
        "One word was changed in the law, \"directly\" to \"inversely\". An inverse relation holds between current and resistance at a fixed voltage.",
        null
       ],
       "key": "Student's pencil mark on the photo (not an official key): False"
      },
      {
       "type": "tf",
       "q": "If the plate area of a parallel-plate capacitor is doubled, the capacitance is doubled.",
       "a": 0,
       "why": "\\(C=\\varepsilon_0\\frac Ad\\) is directly proportional to the area, so \\(2A\\) gives \\(2C\\) (L4, parallel-plate capacitor).",
       "ow": [
        null,
        "Nothing else changes in \\(C=\\varepsilon_0A/d\\), so the factor 2 of the area passes straight to the capacitance."
       ],
       "key": "Student's pencil mark on the photo (not an official key): True"
      },
      {
       "type": "tf",
       "q": "Lenz's law states that the induced current in a loop is in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop.",
       "a": 0,
       "why": "This is Lenz's law word for word from the lecture. It explains the minus sign in Faraday's law (L9, Lenz's law).",
       "ow": [
        null,
        "Pay attention to the wording: the induced field opposes the change in the flux, not the flux itself. The statement says it correctly."
       ],
       "key": "Student's pencil mark on the photo (not an official key): True"
      },
      {
       "type": "tf",
       "q": "A Tesla is the same as (N/A.m).",
       "a": 0,
       "why": "\\(B=\\frac F{IL}\\) gives \\(1\\ \\mathrm{T}=1\\ \\mathrm{N/(A\\cdot m)}\\) (L7, unit of the magnetic field).",
       "ow": [
        null,
        "The other form, \\(\\mathrm{N/(C\\cdot m/s)}\\), is the same unit, because a coulomb per second is an ampere."
       ],
       "key": "Student's pencil mark on the photo (not an official key): True"
      }
     ]
    },
    {
     "title": "Questions 3 to 7 · Answer four questions only",
     "marks": "40 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "In SI units, the electric field in an electromagnetic wave is described by \\(E_y=100\\cos(1\\times10^7x-\\omega t)\\). Find (a) the amplitude of the corresponding magnetic field oscillations, (b) the wavelength λ, and (c) the frequency f.",
       "ans": "<b>Compare</b> with \\(E_y=E_{max}\\cos(kx-\\omega t)\\): \\(E_{max}=100\\ \\mathrm{V/m}\\) and \\(k=1\\times10^7\\ \\mathrm{rad/m}\\).<br><b>(a) Amplitude of the magnetic field:</b> \\[B_{max}=\\frac{E_{max}}{c}=\\frac{100}{3\\times10^8}\\] \\[B_{max}=3.33\\times10^{-7}\\ \\mathrm{T}\\] <b>(b) Wavelength,</b> from \\(k=2\\pi/\\lambda\\): \\[\\lambda=\\frac{2\\pi}{k}=\\frac{2\\pi}{10^7}=6.28\\times10^{-7}\\ \\mathrm{m}\\] <b>(c) Frequency:</b> \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{6.28\\times10^{-7}}\\] \\[f=4.77\\times10^{14}\\ \\mathrm{Hz}\\] The wavelength is 628 nm, which is visible red light ‡. (Similar to the Sheet 10 question.)"
      },
      {
       "type": "written",
       "q": "Under steady-state conditions, (a) find the unknown currents I1, I2, and I3 in the multiloop circuit shown in Figure (b) What is the charge on the capacitor? (Figure: left nodes from top to bottom d, c, b, a; right nodes e, f, g, h. Branch d to e: a 4.00 V cell, negative side at d and positive side at e. d to c: 5.00 Ω, with \\(I_3\\) going up from c to d. e to f: a wire, \\(I_3\\) going down. c to f: 3.00 Ω, with \\(I_2\\) going from f to c. f to g: 5.00 Ω, with \\(I_1\\) going down. b to c: a wire, \\(I_1\\) going up. b to g: an 8.00 V cell, positive side at b and negative side at g. a to b and g to h: wires. a to h: a 3.00 V cell, negative side at a, in series with a 6.00 µF capacitor.)",
       "ans": "<b>(a)</b> In the steady state the capacitor is full, so no current flows in branch a to h.<br><b>Junction c</b> (\\(I_1\\) and \\(I_2\\) enter, \\(I_3\\) leaves): \\[I_1+I_2=I_3\\quad(1)\\] <b>Loop defcd</b> (clockwise): \\[4.00-3.00I_2-5.00I_3=0\\quad(2)\\] <b>Loop cfgbc</b> (clockwise): \\[3.00I_2-5.00I_1+8.00=0\\quad(3)\\] <b>From (3)</b> \\(I_1=1.60+0.600I_2\\). Put it with (1) in (2): \\[4-3I_2-5(1.60+1.60I_2)=0\\] \\[-4-11I_2=0\\] \\[I_2=-\\frac4{11}=-0.364\\ \\mathrm{A}\\] \\[I_1=1.60+0.6(-0.364)=1.38\\ \\mathrm{A}\\] \\[I_3=1.38-0.364=1.02\\ \\mathrm{A}\\] The minus sign means that \\(I_2\\) really flows from c to f, with size 0.364 A.<br><b>(b)</b> Loop bghab, the lower loop, with \\(I=0\\) in it: \\[-8.00+\\Delta V_{cap}-3.00=0\\] \\[\\Delta V_{cap}=11.0\\ \\mathrm{V}\\] \\[Q=C\\Delta V_{cap}=6.00\\times11.0=66.0\\,\\mu\\mathrm C\\] <b>Answer:</b> \\(I_1=1.38\\ \\mathrm{A}\\), \\(I_2=-0.364\\ \\mathrm{A}\\), \\(I_3=1.02\\ \\mathrm{A}\\), \\(Q=66.0\\,\\mu\\mathrm C\\) (L6, Example 5.5)."
      },
      {
       "type": "written",
       "q": "Three-point charges are arranged as shown in Figure below. Find the vector force on the −3.00 nC charge. (Figure: 5.00 nC at the origin, 6.00 nC on the +x axis 0.300 m from the origin, −3.00 nC on the −y axis 0.100 m below the origin.)",
       "ans": "<b>Force from the 5.00 nC charge</b> (distance 0.100 m, attraction, so straight up): \\[F_1=\\frac{8.99\\times10^9(5\\times10^{-9})(3\\times10^{-9})}{(0.100)^2}\\] \\[F_1=1.35\\times10^{-5}\\ \\mathrm{N}\\ (+y)\\] <b>Distance to the 6.00 nC charge:</b> \\[r=\\sqrt{0.300^2+0.100^2}=0.316\\ \\mathrm{m}\\] <b>Force from it</b> (attraction, so toward it, right and up): \\[F_2=\\frac{8.99\\times10^9(6\\times10^{-9})(3\\times10^{-9})}{0.100}\\] \\[F_2=1.62\\times10^{-6}\\ \\mathrm{N}\\] \\[F_{2x}=F_2\\frac{0.300}{0.316}=1.54\\times10^{-6}\\ \\mathrm{N}\\] \\[F_{2y}=F_2\\frac{0.100}{0.316}=0.51\\times10^{-6}\\ \\mathrm{N}\\] <b>Add the components:</b> \\[F_x=1.54\\times10^{-6}\\ \\mathrm{N}\\] \\[F_y=13.5\\times10^{-6}+0.51\\times10^{-6}\\] \\[F_y=1.40\\times10^{-5}\\ \\mathrm{N}\\] \\[\\vec F=(1.54\\times10^{-6}\\hat i+1.40\\times10^{-5}\\hat j)\\ \\mathrm{N}\\] <b>Magnitude and direction:</b> \\(1.41\\times10^{-5}\\ \\mathrm{N}\\), at \\(83.7^\\circ\\) above the +x axis. (Sheet 1 has the same figure but asks for the force on the 5.00 nC charge.)"
      },
      {
       "type": "written",
       "q": "A proton moves perpendicular to a uniform magnetic field B at 1×10⁷ m/s and experiences an acceleration of 2×10¹³ m/s² in the +x direction when its velocity is in the +z direction. Determine the magnitude and direction of the magnetic field.",
       "ans": "<b>Magnitude.</b> The magnetic force gives the acceleration, and \\(\\theta=90^\\circ\\): \\[ma=qvB\\] \\[B=\\frac{ma}{qv}=\\frac{1.67\\times10^{-27}\\times2\\times10^{13}}{1.6\\times10^{-19}\\times10^7}\\] \\[B=2.09\\times10^{-2}\\ \\mathrm{T}\\] <b>Direction.</b> The charge is positive, so \\(\\vec F\\) has the direction of \\(\\vec v\\times\\vec B\\). We need \\[\\hat k\\times\\hat B=\\hat i\\] Try \\(\\hat B=-\\hat j\\): since \\(\\hat k\\times\\hat j=-\\hat i\\), we get \\(\\hat k\\times(-\\hat j)=+\\hat i\\), which fits.<br><b>Answer:</b> \\(B=2.09\\times10^{-2}\\ \\mathrm{T}\\) in the <b>−y</b> direction. The right-hand rule gives the same: fingers along +z curling to −y, thumb along +x."
      },
      {
       "type": "written",
       "q": "A positive charge +q and a negative charge −q are located on the x-axis separated by a distance 2a. +q located at x=−a and −q is at x=+a from the origin, find the electric field E at point P due to the dipole, where P is a distance y≫a from the origin. (Figure: P is on the +y axis at height y; r is its distance from each charge, and θ is the angle at each charge between the x-axis and the line to P.)",
       "ans": "P is at the same distance \\(r=\\sqrt{y^2+a^2}\\) from both charges, so the two fields are equal in size: \\[E_1=E_2=\\frac{k_eq}{y^2+a^2}\\] \\(\\vec E_1\\) points away from +q (right and up) and \\(\\vec E_2\\) points toward −q (right and down).<br><b>y components cancel:</b> \\[E_y=E_1\\sin\\theta-E_2\\sin\\theta=0\\] <b>x components add:</b> \\[E=E_x=2\\,\\frac{k_eq}{y^2+a^2}\\cos\\theta\\] From the figure \\(\\cos\\theta=\\dfrac{a}{r}\\): \\[\\cos\\theta=\\frac{a}{(y^2+a^2)^{1/2}}\\] \\[E=k_e\\frac{2qa}{(y^2+a^2)^{3/2}}\\] For \\(y\\gg a\\) we can neglect \\(a^2\\) beside \\(y^2\\): \\[E\\approx k_e\\frac{2qa}{y^3}\\] <b>Direction:</b> along +x, from the side of +q toward the side of −q. The dipole field falls as \\(1/y^3\\), faster than the \\(1/r^2\\) of one charge (L2, Example 2.3)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam January 2023/2024",
   "meta": "January · 2 hrs · 60 marks · BS121 · calculator allowed · Dr. Doaa Mohammed Ibrahiem and Dr. Tamer Rizk · 4 questions, 4 pages",
   "note": "Transcribed word for word from the photos of all 4 pages. Figures are described in words inside each question. There is no official answer key and there are no marks on the photo. Every answer is solved here from the lectures and the question bank, and every circuit was checked by a script.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Electrical force exerted by two point charges on each other is inversely proportional to:",
       "o": [
        "the sum of their charges",
        "square of the distance between them",
        "distance between them",
        "the product of their charge"
       ],
       "a": 1,
       "why": "Coulomb's law: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\). The distance is in the denominator and it is squared (L1, Coulomb's law).",
       "ow": [
        "The sum of the charges does not appear in Coulomb's law at all. The law uses the product of the two magnitudes.",
        null,
        "The power is missing: doubling \\(r\\) divides the force by 4, not by 2, so it is not inverse to \\(r\\) itself.",
        "The product of the charges is in the numerator, so the force is directly proportional to it, not inversely."
       ]
      },
      {
       "type": "mcq",
       "q": "As used in the definition of electric field, a \"test charge\":",
       "o": [
        "has zero charge",
        "has charge of magnitude 1C",
        "has charge of magnitude \\(1.6\\times10^{-19}\\ \\mathrm{C}\\)",
        "none of the above"
       ],
       "a": 3,
       "why": "The test charge \\(q_0\\) is a very small positive charge, so small that it does not disturb the charges that make the field. No fixed value is given for it, so none of the first three fits (L2, definition of the electric field; question bank).",
       "ow": [
        "With \\(q_0=0\\) there would be no force to measure and \\(E=F/q_0\\) would divide by zero.",
        "One coulomb is enormous and would push the source charges out of place. The test charge has to be small.",
        "This is the charge of a proton. It may be used as a test charge, but the definition does not demand this value.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A solenoid 15-cm long wound with 100 turns would produce a magnetic field that is 5.1×10⁻⁵ T. The current is:",
       "o": [
        "\\(3.6\\times10^{-2}\\ \\mathrm{A}\\)",
        "\\(4.1\\times10^{-2}\\ \\mathrm{A}\\)",
        "\\(8.1\\times10^{-5}\\ \\mathrm{A}\\)",
        "\\(6.1\\times10^{-2}\\ \\mathrm{A}\\)"
       ],
       "a": 3,
       "why": "\\(I=\\frac{BL}{\\mu_0N}=\\frac{5.1\\times10^{-5}\\times0.15}{4\\pi\\times10^{-7}\\times100}=6.1\\times10^{-2}\\ \\mathrm{A}\\) (L8, Example 7.1; the bank prints the key letter of another choice at Q91, but its own example gives this value ‡).",
       "ow": [
        "This current would give \\(B=\\mu_0NI/L=3.0\\times10^{-5}\\ \\mathrm{T}\\), less than the field asked for.",
        "This current would give \\(B=3.4\\times10^{-5}\\ \\mathrm{T}\\) in this solenoid, not \\(5.1\\times10^{-5}\\ \\mathrm{T}\\).",
        "The power of ten is about a thousand times too small: such a current gives only \\(6.8\\times10^{-8}\\ \\mathrm{T}\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The unit of magnetic field is:",
       "o": [
        "\\(\\mathrm{N/(C\\,m/s^2)}\\)",
        "\\(\\mathrm{N/(A.m)}\\)",
        "\\(\\mathrm{N.A/m}\\)",
        "\\(\\mathrm{N/(C^2.m/s)}\\)"
       ],
       "a": 1,
       "why": "\\(B=\\frac{F}{IL}\\), so the unit is \\(\\mathrm{N/(A\\cdot m)}\\), called the tesla (L7, unit of the magnetic field).",
       "ow": [
        "One second too many. From \\(B=F/(qv)\\) the unit is \\(\\mathrm{N/(C\\,m/s)}\\), with s and not s².",
        null,
        "The ampere must be in the denominator with the metre, since the force is divided by both I and L.",
        "The charge appears once in \\(F=qvB\\), so the coulomb cannot be squared."
       ]
      },
      {
       "type": "mcq",
       "q": "The Opposite figure shows the electric field lines for two point charges separated by a small distance, the ratio q1/q2 is: (Figure: q2 is on top with 18 lines leaving it; 12 of them go away outward and 6 curve down into q1. The lower charge q1 receives only these 6 lines.)",
       "o": [
        "1/3",
        "1/2",
        "2",
        "1/4"
       ],
       "a": 0,
       "why": "The number of lines is proportional to the size of the charge: \\(\\frac{|q_1|}{|q_2|}=\\frac{6}{18}=\\frac13\\) (L2, rules for field lines; Sheet 2, Q7). With the signs it is \\(-\\frac13\\), since the lines leave \\(q_2\\) (+) and end on \\(q_1\\) (−). The choices give the size only.",
       "ow": [
        null,
        "This would need 9 lines on the lower charge for 18 on the upper one, but only 6 lines end there.",
        "This would make the lower charge the larger one, but it has fewer lines than the upper charge.",
        "This would need 24 lines on the upper charge for the 6 on the lower one. The figure shows 18."
       ]
      },
      {
       "type": "mcq",
       "q": "The magnitude of the force of a 300-N/C electric field on a 0.03-C point charge is:",
       "o": [
        "\\(9\\times10^{-3}\\ \\mathrm{N}\\)",
        "\\(9\\times10^{-5}\\ \\mathrm{N}\\)",
        "9 N",
        "0.09N"
       ],
       "a": 2,
       "why": "\\(F=qE=0.03\\times300=9\\ \\mathrm{N}\\) (L2, force in an electric field). The charge is already in coulombs, so no change of unit is needed.",
       "ow": [
        "This treats the charge as \\(0.03\\ \\mathrm{mC}\\). The question gives 0.03 C, so there is no \\(10^{-3}\\).",
        "This is what \\(F=qE\\) gives for \\(q=0.3\\,\\mu\\mathrm{C}\\). The charge here is 0.03 C.",
        null,
        "This is 100 times too small, a slip of the decimal point in \\(0.03\\times300\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The induced current in a loop is in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop. This is:",
       "o": [
        "Lenz's law",
        "Gauss's law",
        "Coulomb's law",
        "Faraday's law"
       ],
       "a": 0,
       "why": "This is the statement of Lenz's law, which gives the direction of the induced current (L9, Lenz's law).",
       "ow": [
        null,
        "Gauss's law is about electric flux through a closed surface and the charge inside. It has no induced current.",
        "Coulomb's law gives the electric force between two charges at rest, with no loop and no flux.",
        "Faraday's law gives the size of the induced emf from the rate of change of flux. The direction rule in words is Lenz's."
       ]
      },
      {
       "type": "mcq",
       "q": "A solid sphere of radius 0.3m has a total positive charge of 20 µC uniformly distributed throughout its volume. The magnitude of the electric field at 0.3 m:",
       "o": [
        "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
        "\\(1.46\\times10^5\\ \\mathrm{N/C}\\)",
        "\\(2\\times10^6\\ \\mathrm{N/C}\\)",
        "\\(649\\times10^3\\ \\mathrm{N/C}\\)"
       ],
       "a": 2,
       "why": "\\(r=a\\), the surface: \\(E=k_e\\frac{Q}{a^2}=\\frac{8.99\\times10^9\\times20\\times10^{-6}}{0.3^2}=2.0\\times10^6\\ \\mathrm{N/C}\\) (L3, field at the surface of the sphere).",
       "ow": [
        "This is a number from the book example (26 µC, a = 0.4 m, at 0.1 m). It does not belong to these data.",
        "The book example gives \\(1.46\\times10^6\\) at the surface of its sphere. Here the digits and the power of ten are both different.",
        null,
        "This is the book example's field outside its sphere, at 0.6 m from 26 µC, not the present case."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the total charge entering a terminal between t=1s and t=2s if the current passing the terminal is i=(3t²−t)A is:",
       "o": [
        "3.2C",
        "5.5C",
        "2.6C",
        "8.5C"
       ],
       "a": 1,
       "why": "\\(Q=\\int_1^2(3t^2-t)\\,dt=\\left[t^3-\\frac{t^2}2\\right]_1^2=(8-2)-(1-0.5)=5.5\\ \\mathrm{C}\\) (L5, \\(i=dq/dt\\)). The charge is the area under the current-time curve, so the current is integrated.",
       "ow": [
        "The integral of \\(3t^2\\) alone from 1 to 2 is 7, and only 1.5 is taken from it, so 3.2 is too small.",
        null,
        "The current is already 2 A at t = 1 s and 10 A at t = 2 s, so more than 2.6 C must pass in this second.",
        "This adds the two parts, \\(7+1.5\\). The minus sign of the \\(-t\\) term was lost."
       ]
      },
      {
       "type": "mcq",
       "q": "A kiloampere·hour is a unit of:",
       "o": [
        "current",
        "charge per time",
        "power",
        "charge"
       ],
       "a": 3,
       "why": "Current times time is charge, \\(Q=It\\): \\(1\\ \\mathrm{kA\\cdot h}=1000\\ \\mathrm{A}\\times3600\\ \\mathrm{s}=3.6\\times10^6\\ \\mathrm{C}\\) (L5, electric current; similar to bank Q48).",
       "ow": [
        "The kiloampere alone is a unit of current. The hour multiplies it and turns it into charge.",
        "Charge per time is the ampere itself. Here the current is multiplied by a time, not divided.",
        "Power is measured in watts and needs a voltage as well as a current. No volt appears here.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If the charge on a parallel-plate capacitor is doubled:",
       "o": [
        "the capacitance is halved",
        "the capacitance is doubled",
        "the electric field is halved",
        "the electric field is doubled"
       ],
       "a": 3,
       "why": "\\(E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0A}\\), so doubling \\(Q\\) doubles the electric field. \\(C\\) depends only on the geometry and stays the same (L4, parallel-plate capacitor; question bank Q40).",
       "ow": [
        "\\(C=\\varepsilon_0A/d\\) has no charge in it. When \\(Q\\) doubles, \\(\\Delta V\\) doubles too and their ratio is unchanged.",
        "The capacitance is fixed by area, separation and material. Adding charge does not change any of them.",
        "The field is directly proportional to the charge on the plates, so it cannot become smaller.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "An electron is accelerated through 2400 V from rest and then enters a uniform 1.9T magnetic field. The maximum value of the magnetic force is:",
       "o": [
        "\\(7.9\\times10^{-12}\\ \\mathrm{N}\\)",
        "\\(8.8\\times10^{-12}\\ \\mathrm{N}\\)",
        "\\(6.7\\times10^{-12}\\ \\mathrm{N}\\)",
        "\\(9.4\\times10^{-12}\\ \\mathrm{N}\\)"
       ],
       "a": 1,
       "why": "\\(\\frac12mv^2=e\\Delta V\\) gives \\(v=\\sqrt{\\frac{2e\\Delta V}{m}}=2.90\\times10^7\\ \\mathrm{m/s}\\). Then \\(F_{max}=evB=1.6\\times10^{-19}\\times2.90\\times10^7\\times1.9=8.8\\times10^{-12}\\ \\mathrm{N}\\) (L7, force on a moving charge, the 2400 V electron example).",
       "ow": [
        "This is the answer of the lecture example, where the field is 1.70 T. In this question the field is 1.9 T.",
        null,
        "This force would need \\(v=2.2\\times10^7\\ \\mathrm{m/s}\\), which matches about 1380 V and not 2400 V.",
        "This is above the maximum: with \\(\\sin\\theta=1\\) the force \\(evB\\) is only \\(8.8\\times10^{-12}\\ \\mathrm{N}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The resistance of an aluminum cylinder that has a length of 20cm, resistivity of 2.82×10⁻⁸Ωm and a cross-sectional area of 3×10⁻⁴ m² is:",
       "o": [
        "\\(2.4\\times10^{-3}\\,\\Omega\\)",
        "\\(1.8\\times10^{-5}\\,\\Omega\\)",
        "\\(1.9\\times10^{-5}\\,\\Omega\\)",
        "\\(2.4\\times10^{13}\\,\\Omega\\)"
       ],
       "a": 2,
       "why": "\\(R=\\rho\\frac lA=2.82\\times10^{-8}\\times\\frac{0.2}{3\\times10^{-4}}=1.88\\times10^{-5}\\approx1.9\\times10^{-5}\\,\\Omega\\) (L5, resistance, like Example 4.3). The length is changed to metres first.",
       "ow": [
        "Over a hundred times too large. Check that 20 cm was changed to 0.2 m and that \\(A\\) is in the denominator.",
        "The exact value is 1.88, and 1.88 rounds up to 1.9, not down to 1.8.",
        null,
        "Such a huge resistance belongs to an insulator like glass, not to a metal such as aluminum."
       ]
      },
      {
       "type": "mcq",
       "q": "The rate at which electrical energy is used may be measured in:",
       "o": [
        "watt/second",
        "watt·second",
        "watt",
        "joule·second"
       ],
       "a": 2,
       "why": "The rate of using energy is the power, \\(P=I\\Delta V\\), and its SI unit is the watt, 1 W = 1 J/s (L5, power; question bank Q52).",
       "ow": [
        "The watt is already a rate (joule per second). Dividing by the second again gives a rate of change of power.",
        "Watt times second is power multiplied by time, which is an energy (one joule), not a rate.",
        null,
        "Energy must be divided by time to give a rate. Here it is multiplied by time."
       ]
      },
      {
       "type": "mcq",
       "q": "A flat loop of wire consisting of a single turn of crosss sectional area 8×10⁻⁴m² is perpendicular to a magnetic field that increases uniformly in magnitude from 0.5 T to 2.5 T in 1s. What is the resulting induced current if the loop has a resistance of 2 Ω?",
       "o": [
        "\\(0.8\\times10^{-3}\\ \\mathrm{A}\\)",
        "\\(1.6\\times10^{-3}\\ \\mathrm{A}\\)",
        "\\(8\\times10^{-3}\\ \\mathrm{A}\\)",
        "\\(1.8\\times10^{-3}\\ \\mathrm{A}\\)"
       ],
       "a": 0,
       "why": "\\(\\varepsilon=A\\frac{\\Delta B}{\\Delta t}=8\\times10^{-4}\\times\\frac{2.5-0.5}{1}=1.6\\times10^{-3}\\ \\mathrm{V}\\), then \\(I=\\frac{\\varepsilon}{R}=\\frac{1.6\\times10^{-3}}2=0.8\\times10^{-3}\\ \\mathrm{A}\\) (L9, Faraday's law; Sheet 8).",
       "ow": [
        null,
        "1.6 mV is the induced emf. The question asks for the current, so divide by the 2 Ω.",
        "Ten times too large, a slip in the power of ten of \\(1.6\\times10^{-3}/2\\).",
        "No correct step gives 1.8. The change of field is \\(2.5-0.5=2\\ \\mathrm{T}\\), and \\(8\\times2/2=8\\)."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Put true or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "The capacitance of a parallel-plate capacitor can be increased by decreasing the plate separation.",
       "a": 0,
       "why": "\\(C=\\varepsilon_0\\frac Ad\\): \\(d\\) is in the denominator, so a smaller \\(d\\) gives a larger \\(C\\) (L4, parallel-plate capacitor; question bank Q37).",
       "ow": [
        null,
        "The capacitance falls only when the separation is increased or the area is made smaller."
       ]
      },
      {
       "type": "tf",
       "q": "Faraday's law states that an induced emf is proportional to the rate of change of the magnetic field.",
       "a": 1,
       "why": "The law says the rate of change of the magnetic <b>flux</b>, \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\) (L9, Faraday's law). The slides and both editions of the book print \"flux\" in the law. The question bank (Q92) lists \"magnetic field\" as a wrong choice. Doubtful item: student copies mark it True, because when the area and the angle are fixed a changing field does change the flux, but as a statement of the law it is False.",
       "ow": [
        "Flux also depends on the area and the angle. A loop that turns in a constant field has an emf although the field never changes, so the word \"field\" breaks the law.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Two Particles A and B have identical charge Q. For a net force of zero to be exerted on a third charged particle it must be placed midway between A and B.",
       "a": 0,
       "why": "Equal charges give equal forces only at equal distances, and the two forces are opposite only on the line between them, so the point is the midpoint (L1, resultant force; question bank).",
       "ow": [
        null,
        "At any other point on the line the nearer charge wins, and off the line the two forces do not lie along one line, so they cannot cancel."
       ]
      },
      {
       "type": "tf",
       "q": "An electron is moving north in a region where the magnetic field is south. The magnetic force exerted on the electron is zero.",
       "a": 0,
       "why": "The velocity is antiparallel to the field, \\(\\theta=180^\\circ\\), so \\(F_B=|q|vB\\sin180^\\circ=0\\) (L7, magnetic force on a charge; question bank Q83).",
       "ow": [
        null,
        "A force would appear only if the velocity had a part across the field, for example toward the east. North and south lie on one line."
       ]
      },
      {
       "type": "tf",
       "q": "The force on a current-carrying wire in a magnetic field is equal to zero when the current is perpendicular to the field lines.",
       "a": 1,
       "why": "\\(F_B=ILB\\sin\\theta\\). Perpendicular means \\(\\sin90^\\circ=1\\) and the force is <b>maximum</b>. It is zero when the current is parallel to the field (L7, force on a wire; question bank Q87).",
       "ow": [
        "The statement gives the condition of the largest force, \\(ILB\\), and calls it zero.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Gauss's law states that the total electric flux through any closed surface is equal to the net electric charge inside the surface divided by the permittivity.",
       "a": 0,
       "why": "This is the law: \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law). The flux depends on the enclosed charge only.",
       "ow": [
        null,
        "All its parts are right: closed surface, net charge inside, and division by \\(\\varepsilon_0\\) and not by \\(4\\pi\\varepsilon_0\\)."
       ]
      },
      {
       "type": "tf",
       "q": "Magnetic force acts on a charged particle only when the particle is in motion.",
       "a": 0,
       "why": "\\(F_B=|q|vB\\sin\\theta\\): with \\(v=0\\) the force is zero (L7, differences between electric and magnetic forces).",
       "ow": [
        null,
        "The electric force acts on a charge at rest, the magnetic force does not. That is one of the differences listed in the lecture."
       ]
      },
      {
       "type": "tf",
       "q": "A coil is placed in a changing magnetic field and an emf is induced. The induced emf is doubles if the rate of change of magnetic field is quadruples.",
       "a": 1,
       "why": "\\(|\\varepsilon|=NA\\frac{dB}{dt}\\) is directly proportional to the rate, so four times the rate gives <b>four</b> times the emf (L9, Faraday's law; question bank Q93).",
       "ow": [
        "Doubling would need a square-root relation between the emf and the rate. The relation in Faraday's law is linear.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The resistance of resistor (1) is twice the resistance of resistor (2). The two are connected in series and a potential difference is maintained across the combination. Then the potential difference across (1) is half that across (2).",
       "a": 1,
       "why": "In series the current is the same, so \\(\\Delta V=IR\\) is larger on the larger resistor: \\(\\Delta V_1=2\\Delta V_2\\), twice and not half (L5, resistors in series; question bank Q62).",
       "ow": [
        "Half would be the ratio of the currents in the parallel case. In series the larger resistance takes the larger share of the voltage.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The equivalent capacitance of a parallel combination of capacitors is always less than any individual capacitance.",
       "a": 1,
       "why": "In parallel \\(C_{eq}=C_1+C_2+\\dots\\), which is <b>greater</b> than any individual capacitance (L4, parallel combination).",
       "ow": [
        "The sentence belongs to the series combination. The book gives the two properties one after the other, and the exam swaps them.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 3 · Capacitors and electromagnetic waves",
     "marks": "20 marks: (A) 10, (B) 10",
     "items": [
      {
       "type": "written",
       "q": "Four capacitors are connected as shown in Figure below. (i) Find the equivalent capacitance between points a and b. (ii) Calculate the charge on each capacitor if ΔV_ab=15.0V. (Figure: from a the wire splits into two parallel branches. Upper branch: 15.0 µF in series with 3.00 µF. Lower branch: 6.00 µF. The branches join again, then 20.0 µF in series leads to b.)",
       "ans": "<b>(i) Upper branch</b> (series): \\[C_s=\\frac{15.0\\times3.00}{15.0+3.00}=2.50\\,\\mu\\mathrm F\\] In parallel with 6.00 µF: \\[C_p=2.50+6.00=8.50\\,\\mu\\mathrm F\\] In series with 20.0 µF: \\[C_{eq}=\\frac{8.50\\times20.0}{8.50+20.0}=5.96\\,\\mu\\mathrm F\\] <b>(ii) Total charge,</b> which is the charge on the 20.0 µF: \\[Q=5.965\\times15.0=89.5\\,\\mu\\mathrm C\\] Voltage across the parallel part: \\[\\Delta V_p=\\frac{89.5}{8.50}=10.5\\ \\mathrm{V}\\] \\[Q_6=6.00\\times10.53=63.2\\,\\mu\\mathrm C\\] The 15.0 and 3.00 µF are in series, so they carry the same charge: \\[Q_{15}=Q_3=2.50\\times10.53=26.3\\,\\mu\\mathrm C\\] <b>Check:</b> 63.2 + 26.3 = 89.5 µC (Sheet 3, Q3)."
      },
      {
       "type": "written",
       "q": "In SI units, the electric field in an electromagnetic wave is described by \\(E_y=100\\cos(1\\times10^7x-\\omega t)\\). Find (i) the amplitude of the corresponding magnetic field oscillations, (ii) the wavelength λ, and the frequency f. (iii) Write an expression for B, with numerical values for \\(B_{max}\\), k, and ω.",
       "ans": "<b>Compare</b> with \\(E_y=E_{max}\\cos(kx-\\omega t)\\): \\(E_{max}=100\\ \\mathrm{V/m}\\) and \\(k=1\\times10^7\\ \\mathrm{rad/m}\\).<br><b>(i) Amplitude of the magnetic field:</b> \\[B_{max}=\\frac{E_{max}}{c}=\\frac{100}{3\\times10^8}\\] \\[B_{max}=3.33\\times10^{-7}\\ \\mathrm{T}\\] <b>(ii) Wavelength,</b> from \\(k=2\\pi/\\lambda\\): \\[\\lambda=\\frac{2\\pi}{k}=\\frac{2\\pi}{10^7}=6.28\\times10^{-7}\\ \\mathrm{m}\\] <b>Frequency:</b> \\[f=\\frac c\\lambda=\\frac{3\\times10^8}{6.28\\times10^{-7}}\\] \\[f=4.77\\times10^{14}\\ \\mathrm{Hz}\\] <b>(iii) Expression for B.</b> First the angular frequency: \\[\\omega=2\\pi f=ck=3\\times10^8\\times10^7\\] \\[\\omega=3\\times10^{15}\\ \\mathrm{rad/s}\\] The wave travels along +x and \\(\\vec E\\) is along y, so \\(\\vec B\\) is along z: \\[B_z=B_{max}\\cos(kx-\\omega t)\\] \\[B_{max}=3.33\\times10^{-7}\\ \\mathrm{T}\\] \\[kx-\\omega t=10^7x-3\\times10^{15}t\\] So \\(B_z=3.33\\times10^{-7}\\cos(1\\times10^7x-3\\times10^{15}t)\\) in tesla, with x in metres and t in seconds."
      }
     ]
    },
    {
     "title": "Question 4 · Electric field and circuit power",
     "marks": "15 marks: (A) 10, (B) 5",
     "items": [
      {
       "type": "written",
       "q": "(i) Determine the electric field strength at a point 1.00 cm to the left of the middle charge as shown in Figure. (ii) If a charge of −2 µC is placed at this point, what is the magnitude of the force on it? (Figure: three charges on one line. From left to right: +6.00 µC, then 3.00 cm further +1.50 µC, then 2.00 cm further −2.00 µC.)",
       "ans": "<b>Distances to the point:</b> 2.00 cm from the 6.00 µC, 1.00 cm from the 1.50 µC, 3.00 cm from the −2.00 µC.<br><b>(i)</b> Field of 6.00 µC, away from it (to the right): \\[E_1=\\frac{8.99\\times10^9\\times6\\times10^{-6}}{(0.02)^2}\\] \\[E_1=1.35\\times10^8\\ \\mathrm{N/C}\\] Field of 1.50 µC, away from it (to the left): \\[E_2=\\frac{8.99\\times10^9\\times1.5\\times10^{-6}}{(0.01)^2}\\] \\[E_2=1.35\\times10^8\\ \\mathrm{N/C}\\] Field of −2.00 µC, toward it (to the right): \\[E_3=\\frac{8.99\\times10^9\\times2\\times10^{-6}}{(0.03)^2}\\] \\[E_3=2.00\\times10^7\\ \\mathrm{N/C}\\] \\(E_1\\) and \\(E_2\\) are exactly equal and opposite, so only \\(E_3\\) is left: \\[E=E_1-E_2+E_3=2.00\\times10^7\\ \\mathrm{N/C}\\] directed to the right.<br><b>(ii)</b> Force on the −2 µC charge: \\[F=|q|E=2\\times10^{-6}\\times2.00\\times10^7\\] \\[F=40.0\\ \\mathrm{N}\\] Its direction is to the left, because the charge is negative."
      },
      {
       "type": "written",
       "q": "Calculate the power delivered to each resistor shown in Figure below. (Figure: left branch: a 50 V battery, positive plate on top, \\(I_1\\) upward. Top wire: 2.0 Ω. Middle branch: 2.0 Ω, \\(I_2\\) downward. Right branch: a 20 V battery, negative plate on top and positive plate at the bottom, \\(I_3\\) downward, then 2.0 Ω in the bottom wire back to the middle branch.)",
       "ans": "<b>Junction</b> at the top of the middle branch: \\[I_1=I_2+I_3\\quad(1)\\] <b>Left loop:</b> \\[50-2.0I_1-2.0I_2=0\\quad(2)\\] <b>Right loop.</b> Going down through the 20 V battery we pass from − to +, a rise of 20 V: \\[20-2.0I_3+2.0I_2=0\\quad(3)\\] From (3) \\(I_3=10+I_2\\), so (1) gives \\(I_1=10+2I_2\\). Put it in (2): \\[50-2(10+2I_2)-2I_2=0\\] \\[30=6I_2,\\quad I_2=5.0\\ \\mathrm{A}\\] \\[I_1=20\\ \\mathrm{A},\\quad I_3=15\\ \\mathrm{A}\\] <b>Power</b> \\(P=I^2R\\): \\[P_{top}=20^2\\times2.0=800\\ \\mathrm{W}\\] \\[P_{middle}=5.0^2\\times2.0=50\\ \\mathrm{W}\\] \\[P_{bottom}=15^2\\times2.0=450\\ \\mathrm{W}\\] <b>Check:</b> the batteries supply \\(50\\times20+20\\times15=1300\\ \\mathrm{W}\\), equal to 800 + 50 + 450. (Sheet 5, Q5 is the same circuit with two 4.0 Ω in parallel in the middle.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam August 2022/2023",
   "meta": "August · 2 hrs · 60 marks · BS121 · calculator allowed · Dr. Doaa Mohammed Ibrahiem and Dr. Sheren Magdy · 4 questions, 4 pages",
   "note": "Transcribed word for word from the photos of all 4 pages. Figures are described in words inside each question. There is no official answer key. A student's handwritten answers exist; where they are wrong the item says so. Printing slips kept as printed: item 1 (MT for mT), item 8 (I1 printed twice), item 11 (W for ohms). In Question 4 (C) the 15.0 V label is faint and was read as 15.0 V.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "A solenoid with 500 turns is 0.1 m long and carries a current of 4.0 A. What strength of magnetic field will it have at its center?",
       "o": [
        "3.1 MT",
        "6.2 mT",
        "13 mT",
        "25 mT"
       ],
       "a": 3,
       "why": "\\(B=\\mu_0\\frac{N}{L}I=4\\pi\\times10^{-7}\\times\\frac{500}{0.1}\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\) (L8, field of a solenoid; question bank Q90).",
       "ow": [
        "This is \\(\\mu_0NI/L\\) divided by 8 (the paper prints MT, a slip for mT). With \\(n=5000\\) turns per metre the field is 25 mT.",
        "This is a quarter of the right value, as if the current were 1 A. Here \\(I=4\\ \\mathrm{A}\\).",
        "This is half the right value: a factor \\(\\tfrac12\\) was put in. The solenoid formula has no \\(\\tfrac12\\) at its center.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The capacitance of a parallel-plate capacitor with plate area A and plate separation d is given by:",
       "o": [
        "\\(\\varepsilon_0d/A\\)",
        "\\(\\varepsilon_0d/2A\\)",
        "\\(\\varepsilon_0A/d\\)",
        "\\(\\varepsilon_0A/2d\\)"
       ],
       "a": 2,
       "why": "\\(C=\\varepsilon_0\\frac Ad\\): larger plates store more, and a larger gap lowers the capacitance (L4, parallel-plate capacitor; question bank Q34).",
       "ow": [
        "The fraction is upside down. It says that larger plates store less charge, which is the opposite of the truth.",
        "It is upside down and also has a factor 2 that does not appear in \\(C=Q/\\Delta V\\) for two plates.",
        null,
        "The factor 2 belongs to the field of one sheet, \\(\\sigma/2\\varepsilon_0\\). Between two plates the field is \\(\\sigma/\\varepsilon_0\\), so there is no 2."
       ]
      },
      {
       "type": "mcq",
       "q": "In a plane electromagnetic wave in vacuum, the ratio E/B of the amplitudes in SI units of the two fields is:",
       "o": [
        "the speed of light",
        "an increasing function of frequency",
        "a decreasing function of frequency",
        "\\(\\sqrt2\\)"
       ],
       "a": 0,
       "why": "\\(\\frac{E_{max}}{B_{max}}=c=3\\times10^8\\ \\mathrm{m/s}\\), the speed of light (L10, plane electromagnetic waves; question bank Q95).",
       "ow": [
        null,
        "The ratio is the constant c for every electromagnetic wave in vacuum. Raising the frequency only shortens the wavelength.",
        "Radio waves and light have very different frequencies but the same speed in vacuum, so the ratio does not fall with frequency.",
        "\\(\\sqrt2\\) links an amplitude to its rms value ‡. It is not the ratio between the electric and the magnetic amplitude."
       ]
      },
      {
       "type": "mcq",
       "q": "A 6.00 MΩ resistor and a 4.00-µF capacitor are connected in series with a 12.0-V power supply. What is the time constant for the circuit?",
       "o": [
        "12.0 s",
        "24.0 s",
        "1.20 s",
        "48.0 s"
       ],
       "a": 1,
       "why": "\\(\\tau=RC=6.00\\times10^6\\times4.00\\times10^{-6}=24.0\\ \\mathrm{s}\\). The 12 V is not needed (L6, RC circuit).",
       "ow": [
        "12 is the voltage of the supply. The time constant depends on R and C only.",
        null,
        "Neither \\(6\\times4\\) nor its power of ten gives 1.2. The mega and micro prefixes cancel exactly.",
        "This is \\(2RC\\). The time constant is one \\(RC\\), the time to reach 63.2% of the maximum charge."
       ]
      },
      {
       "type": "mcq",
       "q": "A coil is placed in a changing magnetic field and an emf is induced. What happens to the induced emf if the rate of change of magnetic field quadruples?",
       "o": [
        "There is no change.",
        "The emf doubles.",
        "The emf quadruples.",
        "The emf increases by a factor of 16."
       ],
       "a": 2,
       "why": "\\(|\\varepsilon|=NA\\frac{dB}{dt}\\) is directly proportional to the rate, so it also becomes four times as large (L9, Faraday's law; question bank Q93).",
       "ow": [
        "The emf exists only because the field changes, so a faster change must give a larger emf.",
        "Doubling would mean a square-root relation. Faraday's law is linear in the rate of change.",
        null,
        "16 is \\(4^2\\), which would need the rate to be squared in the law. It appears to the first power."
       ]
      },
      {
       "type": "mcq",
       "q": "A car battery is rated at 80 A.h. An ampere-hour is a unit of:",
       "o": [
        "power",
        "energy",
        "current",
        "charge"
       ],
       "a": 3,
       "why": "\\(Q=It\\): an ampere multiplied by a time is a charge. \\(1\\ \\mathrm{A\\cdot h}=3600\\ \\mathrm{C}\\) (L5, electric current; question bank Q48).",
       "ow": [
        "Power needs a voltage: it is measured in volt times ampere, the watt.",
        "The energy is the charge multiplied by the voltage, so the unit would be \\(\\mathrm{A\\cdot h\\cdot V}\\) (watt-hour).",
        "The ampere alone is the unit of current. Multiplying it by the hour changes the quantity.",
        null
       ],
       "key": "Student's handwritten answer (not an official key): c, current. It is wrong: ampere times hour is a charge (question bank Q48)"
      },
      {
       "type": "mcq",
       "q": "Faraday's law states that an induced emf is proportional to:",
       "o": [
        "the rate of change of the magnetic field",
        "the rate of change of the electric field",
        "the rate of change of the magnetic flux",
        "the rate of change of the electric flux"
       ],
       "a": 2,
       "why": "\\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\): the rate of change of the magnetic flux (L9, Faraday's law; question bank Q92, with the same choices).",
       "ow": [
        "Close, but the law uses the flux, which also contains the area and the angle. A loop turning in a constant field has an emf.",
        "No electric field is changed from outside in the induction experiments. The magnet or the coil changes the magnetic flux.",
        null,
        "Electric flux belongs to Gauss's law. The induced emf comes from the magnetic flux through the loop."
       ]
      },
      {
       "type": "mcq",
       "q": "What is Kirchhoff's 1st equation for this junction? (Figure: one junction with three wires; the arrows of \\(I_1\\), \\(I_2\\) and \\(I_3\\) all point away from the junction.)",
       "o": [
        "\\(I_1=I_2+I_3\\)",
        "\\(I_2=I_1+I_2\\)",
        "\\(I_3=I_1+I_2\\)",
        "\\(I_1+I_1+I_3=0\\)"
       ],
       "a": 3,
       "why": "The junction rule is \\(\\sum I_{in}=\\sum I_{out}\\). Nothing enters and all three leave, so \\(I_1+I_2+I_3=0\\) (L6, Kirchhoff's junction rule; question bank Q78). The paper prints the last choice as \\(I_1+I_1+I_3=0\\), a printing slip for \\(I_1+I_2+I_3=0\\). At least one of the currents then comes out negative, which means its real direction is into the junction.",
       "ow": [
        "This is right only if \\(I_1\\) enters the junction. In the figure its arrow points away.",
        "This gives \\(I_1=0\\) and leaves \\(I_3\\) out completely, so it cannot describe three currents at a junction.",
        "This needs \\(I_1\\) and \\(I_2\\) to enter while \\(I_3\\) leaves. All three arrows leave here.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Two Particles A and B have identical charge Q. For a net force of zero to be exerted on a third charged particle it must be placed:",
       "o": [
        "midway between A and B",
        "on the perpendicular bisector of the line joining A and B but away from the line",
        "on the line joining A and B, not between the particles",
        "on the line joining A and B, closer to one of them than the other"
       ],
       "a": 0,
       "why": "The two forces are equal only at equal distances and opposite only between the charges, so the point is midway between A and B (L1, resultant force; question bank).",
       "ow": [
        null,
        "There the distances are equal, but the two forces are tilted and their parts away from the line add up instead of cancelling.",
        "Outside the segment both forces point the same way (both push or both pull), so they can only add.",
        "The closer charge gives the larger force. This would be right only if the two charges were different."
       ]
      },
      {
       "type": "mcq",
       "q": "If a lamp has a resistance of 120 Ω when it operates at 100 W, what current does it carry?",
       "o": [
        "2.10 A",
        "1.2 A",
        "0.91 A",
        "0.83 A"
       ],
       "a": 2,
       "why": "\\(P=I^2R\\), so \\(I=\\sqrt{P/R}=\\sqrt{100/120}=0.91\\ \\mathrm{A}\\) (L5, electric power; question bank Q67).",
       "ow": [
        "This current would give \\(I^2R=529\\ \\mathrm{W}\\), more than five times the power of the lamp.",
        "This is \\(120/100\\), resistance over power, which has no meaning as a current.",
        null,
        "This is \\(P/R=100/120=I^2\\). The square root was forgotten."
       ]
      },
      {
       "type": "mcq",
       "q": "Three resistors, with values of 2.0, 4.0 and 8.0 W, respectively, are connected in parallel. What is the overall resistance of this combination? (The paper prints W where it means Ω.)",
       "o": [
        "0.58 W",
        "1.1 W",
        "7.0 W",
        "14.0 W"
       ],
       "a": 1,
       "why": "\\(\\frac1{R_{eq}}=\\frac12+\\frac14+\\frac18=\\frac78\\), so \\(R_{eq}=\\frac87=1.14\\approx1.1\\,\\Omega\\) (L5, resistors in parallel; question bank Q73).",
       "ow": [
        "This is about half the right value. The sum of the inverses is \\(\\frac78\\), and its inverse is 1.14.",
        null,
        "7 is the numerator of 7/8 only. A parallel combination must be smaller than its smallest resistor, 2 Ω.",
        "This is \\(2+4+8\\), the rule for resistors in series, not in parallel."
       ]
      },
      {
       "type": "mcq",
       "q": "The units of magnetic dipole moment are:",
       "o": [
        "ampere",
        "ampere·meter",
        "ampere·meter²",
        "ampere/meter"
       ],
       "a": 2,
       "why": "\\(\\mu=NIA\\): current times area, so the unit is \\(\\mathrm{A\\cdot m^2}\\) (L7, magnetic dipole moment; question bank Q84).",
       "ow": [
        "The ampere is only the current. The area of the loop must be multiplied in.",
        "Ampere times metre is the unit of \\(IL\\) in the force on a wire. A loop needs an area, m².",
        null,
        "The area multiplies the current in the formula, so the metre cannot be in the denominator."
       ]
      },
      {
       "type": "mcq",
       "q": "A wire carries a steady current of 2 A. The charge that passes a cross-section in 2 s is:",
       "o": [
        "\\(3.2\\times10^{-19}\\ \\mathrm{C}\\)",
        "4 C",
        "\\(6.4\\times10^{-19}\\ \\mathrm{C}\\)",
        "2 C"
       ],
       "a": 1,
       "why": "\\(Q=It=2\\times2=4\\ \\mathrm{C}\\) (L5, electric current). A steady current means the same charge passes every second.",
       "ow": [
        "This is the charge of two electrons, \\(2e\\). A current of 2 A carries far more than two electrons.",
        null,
        "This is \\(4e\\). The answer 4 is already in coulombs and must not be multiplied by \\(e\\).",
        "This charge passes in one second. In two seconds twice as much passes."
       ]
      },
      {
       "type": "mcq",
       "q": "An electron is moving north in a region where the magnetic field is south. The magnetic force exerted on the electron is:",
       "o": [
        "zero",
        "up",
        "down",
        "east"
       ],
       "a": 0,
       "why": "North and south are antiparallel: \\(\\theta=180^\\circ\\) and \\(F_B=|q|vB\\sin180^\\circ=0\\) (L7, magnetic force on a charge; question bank Q83).",
       "ow": [
        null,
        "An upward or downward force needs v and B to make an angle that is not 0 or 180° in the horizontal plane.",
        "For an electron going north, down would need a field toward the west. Here \\(\\vec v\\times\\vec B=0\\), so no direction exists.",
        "A force toward the east would need a vertical field. A field along the line of motion gives no force."
       ]
      },
      {
       "type": "mcq",
       "q": "The Total electric flux through any closed surface is equal to the charge enclosed by that surface divided by permittivity\". This is:",
       "o": [
        "Lenz's law",
        "Maxwell's law",
        "Gauss's law",
        "Faraday's law"
       ],
       "a": 2,
       "why": "This is the statement of Gauss's law, \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law).",
       "ow": [
        "Lenz's law is about the direction of an induced current that opposes a change in magnetic flux, not electric flux.",
        "Maxwell collected the laws of electricity and magnetism into one set, but this single statement carries the name of Gauss.",
        null,
        "Faraday's law relates an induced emf to the rate of change of magnetic flux through a loop."
       ],
       "key": "Student's handwritten answer (not an official key): d, Faraday's law. It is wrong: this is Gauss's law"
      },
      {
       "type": "mcq",
       "q": "A current of 0.5A exists in a 60-ohm lamp. The applied potential difference is:",
       "o": [
        "15V",
        "30V",
        "120V",
        "none of these"
       ],
       "a": 1,
       "why": "Ohm's law: \\(\\Delta V=IR=0.5\\times60=30\\ \\mathrm{V}\\) (L5, Ohm's law; question bank Q56).",
       "ow": [
        "This is \\(0.5^2\\times60\\), which is \\(I^2R\\): the power in watts, not the voltage.",
        null,
        "This is \\(60/0.5\\). Ohm's law multiplies the current by the resistance and does not divide.",
        "30 V is printed as a choice and it is exactly what Ohm's law gives."
       ]
      },
      {
       "type": "mcq",
       "q": "Let Q denote charge, V denote potential difference, and U denote stored energy. Of these quantities, capacitors in series must have the same:",
       "o": [
        "Q only",
        "V only",
        "U only",
        "Q and U only"
       ],
       "a": 0,
       "why": "In series the charge leaving one plate arrives at the next, so \\(Q_1=Q_2=Q\\). The voltages add: \\(\\Delta V=\\Delta V_1+\\Delta V_2\\) (L4, series combination).",
       "ow": [
        null,
        "The same voltage belongs to capacitors in parallel. In series the battery voltage is shared between them.",
        "The energies \\(Q^2/2C\\) ‡ are equal only when the capacitances are equal, so it is not a must.",
        "Q is common, but the energy still depends on each capacitance, so U differs from one to the other."
       ],
       "key": "Student's handwritten answer (not an official key): b, V only. It is wrong: equal voltage is the parallel case"
      },
      {
       "type": "mcq",
       "q": "The magnitude of the force of a 400-N/C electric field on a 0.02-C point charge is:",
       "o": [
        "\\(8\\times10^{-3}\\ \\mathrm{N}\\)",
        "\\(8\\times10^{-5}\\ \\mathrm{N}\\)",
        "8 N",
        "0.08N"
       ],
       "a": 2,
       "why": "\\(F=qE=0.02\\times400=8\\ \\mathrm{N}\\) (L2, force in an electric field). The charge is already in coulombs, so no change of unit is needed.",
       "ow": [
        "This treats the charge as \\(0.02\\ \\mathrm{mC}\\). It is given in coulombs, so no \\(10^{-3}\\) appears.",
        "This would be the force on \\(0.2\\,\\mu\\mathrm{C}\\). The charge here is a hundred thousand times larger.",
        null,
        "A slip of the decimal point: \\(0.02\\times400\\) is 8, a hundred times this value."
       ]
      },
      {
       "type": "mcq",
       "q": "The rate at which electrical energy is used may be measured in:",
       "o": [
        "watt/second",
        "watt·second",
        "watt",
        "joule·second"
       ],
       "a": 2,
       "why": "The rate of using energy is the power, \\(P=I\\Delta V\\), and its SI unit is the watt, 1 W = 1 J/s (L5, power; question bank Q52).",
       "ow": [
        "The watt is already a rate (joule per second). Dividing by the second again gives a rate of change of power.",
        "Watt times second is power multiplied by time, which is an energy (one joule), not a rate.",
        null,
        "Energy must be divided by time to give a rate. Here it is multiplied by time."
       ]
      },
      {
       "type": "mcq",
       "q": "The diagram shows the electric field lines in a region of space containing two small charged spheres (Y and Z). Then: (Figure: the lines leave Y, the arrows go from Y to Z, and the lines end on Z.)",
       "o": [
        "Y is negative and Z is positive",
        "the electric field is strongest midway between Y and Z",
        "Y and Z must have the same sign",
        "Y is positive and Z is negative"
       ],
       "a": 3,
       "why": "Lines begin on positive and end on negative charge. They leave Y and enter Z, so Y is positive and Z is negative (L2, electric field lines).",
       "ow": [
        "This reverses the rule. The arrows would then have to leave Z and enter Y.",
        "The field is strongest where the lines are closest together, which is near each sphere and not in the middle.",
        "Lines of two like charges bend away from each other and never run from one to the other.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Put true or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "An electric field is most directly related to the charge carried by a test charge.",
       "a": 1,
       "why": "The field is defined by the force acting on the test charge, \\(\\vec E=\\vec F/q_0\\). It exists because of the source charge and does not depend on the size of \\(q_0\\) (L2, definition of the electric field; question bank Q13, key B: the force).",
       "ow": [
        "The value of the test charge cancels in the ratio F/q, so the field is not decided by it. The words that make it true are \"the force acting on a test charge\".",
        null
       ],
       "key": "Student's handwritten answer (not an official key): True. The lectures and the question bank (Q13) support False"
      },
      {
       "type": "tf",
       "q": "The capacitance of a parallel-plate capacitor is proportional to the plate area.",
       "a": 0,
       "why": "\\(C=\\varepsilon_0\\frac Ad\\): the area is in the numerator to the first power (L4, parallel-plate capacitor; question bank Q35).",
       "ow": [
        null,
        "It would be false for the plate separation, because the capacitance is inversely proportional to the separation."
       ]
      },
      {
       "type": "tf",
       "q": "The force on a current-carrying wire in a magnetic field is the strongest when the current is parallel to the field lines.",
       "a": 1,
       "why": "\\(F_B=ILB\\sin\\theta\\). Parallel means \\(\\theta=0\\) and the force is <b>zero</b>. It is strongest at \\(\\theta=90^\\circ\\), when the current is perpendicular to the field (L7, force on a wire; question bank Q86, Q87).",
       "ow": [
        "Parallel is the case of no force at all, because \\(\\sin0=0\\). The maximum \\(ILB\\) needs a right angle.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "For an electromagnetic wave the direction of the vector E×B gives the direction of wave propagation.",
       "a": 0,
       "why": "\\(\\vec E\\) and \\(\\vec B\\) are perpendicular to each other and to the motion, and \\(\\vec E\\times\\vec B\\) points along the propagation (L10, properties of electromagnetic waves; question bank Q98).",
       "ow": [
        null,
        "Check with the lecture's wave: \\(\\vec E\\) along y and \\(\\vec B\\) along z give \\(\\hat y\\times\\hat z=\\hat x\\), the direction of travel."
       ]
      },
      {
       "type": "tf",
       "q": "Gauss's law states that the net electric flux ϕ_E through any closed Gaussian surface is equal to the net charge inside the surface divided by 4πε.",
       "a": 1,
       "why": "The division is by \\(\\varepsilon_0\\) only: \\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) (L3, Gauss's law).",
       "ow": [
        "The \\(4\\pi\\) belongs to \\(k_e=\\frac1{4\\pi\\varepsilon_0}\\) in Coulomb's law. In the flux it cancels with the area \\(4\\pi r^2\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Adding more resistors to a parallel circuit decrease the current.",
       "a": 1,
       "why": "In parallel \\(\\frac1{R_{eq}}=\\frac1{R_1}+\\frac1{R_2}+\\dots\\), so every added resistor lowers \\(R_{eq}\\) and the total current \\(I=\\Delta V/R_{eq}\\) increases (L5, resistors in parallel).",
       "ow": [
        "A decrease happens when resistors are added in series, because then the equivalent resistance grows. In parallel each new branch is one more path.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The net electric flux through a closed surface depends on the net charge enclosed by the surface and is independent of the shape or size of the surface.",
       "a": 0,
       "why": "\\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) contains the inside charge only, no radius and no shape (L3, Gauss's law, Example 2.6).",
       "ow": [
        null,
        "A larger or differently shaped surface around the same charge is crossed by the same number of field lines, so the flux does not change."
       ],
       "key": "Student's handwritten answer (not an official key): False. The lectures (Example 2.6) support True"
      },
      {
       "type": "tf",
       "q": "The electromotive force (emf) ε of a battery is the maximum possible voltage that the battery can provide between its terminals.",
       "a": 0,
       "why": "This is the definition in the lecture. Under load the terminal voltage is smaller, \\(\\Delta V=\\varepsilon-Ir\\) (L5, electromotive force).",
       "ow": [
        null,
        "With no current, \\(I=0\\) and \\(\\Delta V=\\varepsilon\\), the largest value. Any current lowers the terminal voltage by \\(Ir\\)."
       ]
      },
      {
       "type": "tf",
       "q": "Magnetic force acts on a charged particle only when the particle is in motion.",
       "a": 0,
       "why": "\\(F_B=|q|vB\\sin\\theta\\): with \\(v=0\\) the force is zero (L7, differences between electric and magnetic forces).",
       "ow": [
        null,
        "The electric force acts on a charge at rest, the magnetic force does not. That is one of the differences listed in the lecture."
       ]
      },
      {
       "type": "tf",
       "q": "Coulomb's Law state that the electric force is proportional to the product of the charges, q1 and q2, on the two particles and inversely proportional to the square of the separation r between the charges.",
       "a": 0,
       "why": "This is the law as the lecture writes it: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\), along the line joining the charges (L1, Coulomb's law).",
       "ow": [
        null,
        "Both parts are right: product of the charges on top, square of the distance below. The false versions say \"sum\" or drop the square."
       ]
      }
     ]
    },
    {
     "title": "Question 3 · Capacitors and electromagnetic waves",
     "marks": "12 marks: (A) 6, (B) 6",
     "items": [
      {
       "type": "written",
       "q": "Find (i) the equivalent capacitance of the capacitors in Figure below, (ii) the charge on each capacitor. (Figure: one loop fed by a 9.00 V battery. Going around it: 17.40 µF on the left side, then at the top 6.00 µF in parallel with 11.40 µF, then 17.40 µF on the right side.)",
       "ans": "<b>(i) Parallel pair:</b> \\[C_p=6.00+11.40=17.40\\,\\mu\\mathrm F\\] Three equal capacitors in series: \\[C_{eq}=\\frac{17.40}3=5.80\\,\\mu\\mathrm F\\] <b>(ii) Total charge,</b> the same on each 17.40 µF: \\[Q=5.80\\times9.00=52.2\\,\\mu\\mathrm C\\] Voltage across the parallel pair: \\[\\Delta V_p=\\frac{52.2}{17.40}=3.00\\ \\mathrm{V}\\] \\[Q_6=6.00\\times3.00=18.0\\,\\mu\\mathrm C\\] \\[Q_{11.4}=11.40\\times3.00=34.2\\,\\mu\\mathrm C\\] <b>Check:</b> 18.0 + 34.2 = 52.2 µC."
      },
      {
       "type": "written",
       "q": "A sinusoidal electromagnetic wave of frequency 30×10⁶ Hz travels in free space in the x direction. (i) Determine the wavelength and period of the wave. (ii) At some point and at some instant, the electric field has its maximum value of 550 N/C and is along the y axis. Calculate the magnitude of the magnetic field at this position and time. (iii) Write expressions for the space-time variation of the components of the electric and magnetic fields for this wave.",
       "ans": "<b>(i) Wavelength and period:</b> \\[\\lambda=\\frac cf=\\frac{3\\times10^8}{30\\times10^6}=10\\ \\mathrm{m}\\] \\[T=\\frac1f=\\frac1{30\\times10^6}=3.33\\times10^{-8}\\ \\mathrm{s}\\] <b>(ii) Magnetic field:</b> \\[B_{max}=\\frac{E_{max}}c=\\frac{550}{3\\times10^8}\\] \\[B_{max}=1.83\\times10^{-6}\\ \\mathrm{T}\\] It is along the z axis, perpendicular to \\(\\vec E\\) (y) and to the motion (x).<br><b>(iii) Constants of the wave:</b> \\[\\omega=2\\pi f=1.88\\times10^8\\ \\mathrm{rad/s}\\] \\[k=\\frac{2\\pi}\\lambda=\\frac{2\\pi}{10}=0.628\\ \\mathrm{rad/m}\\] <b>Expressions:</b> \\[E_y=550\\cos(kx-\\omega t)\\ \\mathrm{N/C}\\] \\[B_z=1.83\\times10^{-6}\\cos(kx-\\omega t)\\ \\mathrm{T}\\] with \\(k=0.628\\ \\mathrm{rad/m}\\) and \\(\\omega=1.88\\times10^8\\ \\mathrm{rad/s}\\) (like Example 10.1)."
      }
     ]
    },
    {
     "title": "Question 4 · Coulomb's law, Faraday's law, circuits",
     "marks": "18 marks: (A) 6, (B) 6, (C) 6",
     "items": [
      {
       "type": "written",
       "q": "Three charges are at the corners of an equilateral triangle as shown in Figure below. Calculate the electric force on the 2µC charge. (Figure: +2.00 µC at the origin, −4.00 µC on the +x axis, +7.00 µC at the top corner. The side is 0.50 m and the angle at the origin is 60°.)",
       "ans": "<b>Force from the +7.00 µC</b> (repulsion, away from it: left and down): \\[F_1=\\frac{8.99\\times10^9(7\\times10^{-6})(2\\times10^{-6})}{(0.50)^2}\\] \\[F_1=0.503\\ \\mathrm{N}\\] <b>Force from the −4.00 µC</b> (attraction, toward it: right): \\[F_2=\\frac{8.99\\times10^9(4\\times10^{-6})(2\\times10^{-6})}{(0.50)^2}\\] \\[F_2=0.288\\ \\mathrm{N}\\] <b>Components:</b> \\[F_x=0.288-0.503\\cos60^\\circ=0.036\\ \\mathrm{N}\\] \\[F_y=-0.503\\sin60^\\circ=-0.436\\ \\mathrm{N}\\] \\[\\vec F=(0.036\\hat i-0.436\\hat j)\\ \\mathrm{N}\\] \\[F=\\sqrt{0.036^2+0.436^2}=0.437\\ \\mathrm{N}\\] <b>Direction:</b> about \\(85^\\circ\\) below the +x axis. ‡ The solved Sheet 1 (Q6) writes cos 60° in \\(F_y\\) and gets −0.25 N. The y component needs sin 60°, so −0.436 N is right."
      },
      {
       "type": "written",
       "q": "A coil consists of 300 turns of wire. Each turn is a square of side 12 cm, and a uniform magnetic field directed perpendicular to the plane of the coil is turned on. If the field changes linearly from 0 to 0.6 T in 0.9 s, what is the magnitude of the induced emf in the coil while the field is changing?",
       "ans": "<b>Area of one turn:</b> \\[A=(0.12)^2=0.0144\\ \\mathrm{m^2}\\] <b>Change of flux through one turn:</b> \\[\\Delta\\Phi_B=A\\Delta B=0.0144\\times0.6\\] \\[\\Delta\\Phi_B=8.64\\times10^{-3}\\ \\mathrm{T\\cdot m^2}\\] <b>Faraday's law:</b> \\[|\\varepsilon|=N\\frac{\\Delta\\Phi_B}{\\Delta t}=300\\times\\frac{8.64\\times10^{-3}}{0.9}\\] \\[|\\varepsilon|=2.88\\ \\mathrm{V}\\] (Same method as Example 8.1.)"
      },
      {
       "type": "written",
       "q": "The ammeter shown in Figure below reads 3.00 A. Find I1, I2 and ε. (Figure: three horizontal branches join the left node to the right node. Top branch: \\(5.00\\,\\Omega\\) in series with a 15.0 V cell whose positive plate faces left. Middle branch: \\(4.00\\,\\Omega\\) in series with the ammeter A. Bottom branch: \\(1.00\\,\\Omega\\) in series with the cell \\(\\varepsilon\\), positive plate facing left. \\(I_1\\) flows from the top branch and \\(I_2\\) from the bottom branch into the left node, and the ammeter current flows through the middle branch from left to right.)",
       "ans": "<b>Junction rule</b> at the left node, with the ammeter current \\(I_3=3.00\\ \\mathrm{A}\\): \\[I_1+I_2=3.00\\quad(1)\\] <b>Loop rule, upper loop</b> (cell 15.0 V, top resistor, middle resistor): \\[15.0-5.00I_1-4.00(3.00)=0\\] \\[I_1=\\frac{15.0-12.0}{5.00}=0.600\\ \\mathrm{A}\\] <b>From (1):</b> \\[I_2=3.00-0.600=2.40\\ \\mathrm{A}\\] <b>Loop rule, lower loop:</b> \\[\\varepsilon-1.00I_2-4.00(3.00)=0\\] \\[\\varepsilon=1.00(2.40)+12.0=14.4\\ \\mathrm{V}\\] <b>Answer:</b> \\(I_1=0.600\\ \\mathrm{A}\\), \\(I_2=2.40\\ \\mathrm{A}\\), \\(\\varepsilon=14.4\\ \\mathrm{V}\\). Both currents are positive, so the directions drawn are the real ones."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam January 2022/2023",
   "meta": "January · 2 hrs · 60 marks · BS121 · no aids · Dr. Doaa Mohammed Ibrahiem and Dr. Sheren Magdy · 4 questions, 4 pages",
   "note": "Transcribed word for word from the photos of all 4 pages. Figures are described in words inside each question. There is no official answer key. The photo has faint pencil marks and there is a separate student solution; where they are wrong the item says so. Question 1 item 18 prints mT in one choice where the others have T. Question 2 item 5 (torque) follows the wording of the slide.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Each plate of a capacitor stores a charge of magnitude 1mC when a 100-V potential difference is applied. The capacitance is:",
       "o": [
        "5 µF",
        "10 µF",
        "50 µF",
        "none of these"
       ],
       "a": 1,
       "why": "\\(C=\\frac Q{\\Delta V}=\\frac{1\\times10^{-3}}{100}=1\\times10^{-5}\\ \\mathrm{F}=10\\,\\mu\\mathrm F\\) (L4, definition of capacitance; question bank Q32).",
       "ow": [
        "This takes half of the charge. Each plate carries 1 mC, and the charge of one plate is what goes into the formula.",
        null,
        "With 100 V this capacitor would hold \\(5\\ \\mathrm{mC}\\), five times the given charge.",
        "The value 10 µF is one of the choices, so this option is not needed."
       ]
      },
      {
       "type": "mcq",
       "q": "A solid sphere of radius 40 cm has a total positive charge of 26µC uniformly distributed throughout its volume. the magnitude of the electric field at 60 cm:",
       "o": [
        "\\(365\\times10^3\\ \\mathrm{N/C}\\)",
        "\\(1.46\\times10^6\\ \\mathrm{N/C}\\)",
        "\\(649\\times10^3\\ \\mathrm{N/C}\\)",
        "\\(2\\times10^6\\ \\mathrm{N/C}\\)"
       ],
       "a": 2,
       "why": "0.6 m is outside the sphere (\\(r>a\\)), so \\(E=k_e\\frac Q{r^2}=\\frac{8.99\\times10^9\\times26\\times10^{-6}}{0.6^2}=649\\times10^3\\ \\mathrm{N/C}\\) (L3, Example 2.8 d; the book and the bank print 469, with the digits swapped ‡).",
       "ow": [
        "This is the field inside, at \\(r=0.1\\ \\mathrm{m}\\), from \\(E=k_eQr/a^3\\) (part b of the example).",
        "This is the field at the surface, \\(r=a=0.4\\ \\mathrm{m}\\), where it has its greatest value.",
        null,
        "This is larger than the surface field \\(1.46\\times10^6\\). Outside the sphere the field can only be weaker."
       ],
       "key": "Separate student solution (not an official key): c. The photo has no pencil mark on a choice here"
      },
      {
       "type": "mcq",
       "q": "An electric field is most directly related to:",
       "o": [
        "the charge carried by a test charge",
        "the force acting on a test charge",
        "the potential energy of a test charge",
        "the kinetic energy of a test charge"
       ],
       "a": 1,
       "why": "\\(\\vec E=\\frac{\\vec F}{q_0}\\): the field is defined by the force on a test charge (L2, definition of the electric field; question bank Q13, key B).",
       "ow": [
        "The test charge only measures the field. If it is doubled, the force doubles too and E stays the same.",
        null,
        "Potential energy per charge gives the electric potential ‡, a different quantity from the field.",
        "The field exists even for a test charge at rest, whose kinetic energy is zero."
       ],
       "key": "Pencil mark on the photo and the student solution (not official) both say a. The question bank's key and the definition E = F/q support b"
      },
      {
       "type": "mcq",
       "q": "The magnitude of the force of a 400-N/C electric field on a 0.02-C point charge is:",
       "o": [
        "8 N",
        "\\(8\\times10^{-5}\\ \\mathrm{N}\\)",
        "\\(8\\times10^{-3}\\ \\mathrm{N}\\)",
        "0.08N"
       ],
       "a": 0,
       "why": "\\(F=qE=0.02\\times400=8\\ \\mathrm{N}\\) (L2, force in an electric field). The charge is already in coulombs, so no change of unit is needed.",
       "ow": [
        null,
        "This would be the force on \\(0.2\\,\\mu\\mathrm{C}\\). The charge here is a hundred thousand times larger.",
        "This treats the charge as \\(0.02\\ \\mathrm{mC}\\). It is given in coulombs, so no \\(10^{-3}\\) appears.",
        "A slip of the decimal point: \\(0.02\\times400\\) is 8, a hundred times this value."
       ]
      },
      {
       "type": "mcq",
       "q": "The capacitance of a parallel-plate capacitor can be increased by:",
       "o": [
        "increasing the charge",
        "decreasing the plate area",
        "increasing the plate separation",
        "decreasing the plate separation"
       ],
       "a": 3,
       "why": "\\(C=\\varepsilon_0\\frac Ad\\): a smaller separation \\(d\\) gives a larger capacitance (L4, parallel-plate capacitor; question bank Q37).",
       "ow": [
        "More charge raises \\(\\Delta V\\) in the same ratio, so \\(C=Q/\\Delta V\\) does not change.",
        "The area is in the numerator, so smaller plates give a smaller capacitance.",
        "The separation is in the denominator, so moving the plates apart lowers the capacitance.",
        null
       ],
       "key": "Pencil mark on the photo and the student solution (not official) both say c. The formula and the question bank (Q37) support d"
      },
      {
       "type": "mcq",
       "q": "A 60-watt light bulb carries a current of 0.5A. The total charge passing through it in one hour is:",
       "o": [
        "120C",
        "3600C",
        "1800C",
        "2400C"
       ],
       "a": 2,
       "why": "\\(Q=It=0.5\\times3600=1800\\ \\mathrm{C}\\). The 60 W is not needed (L5, electric current; question bank Q54).",
       "ow": [
        "This is \\(60/0.5\\), power over current, which is the voltage of the bulb (120 V).",
        "3600 is the number of seconds in an hour. It still has to be multiplied by 0.5 A.",
        null,
        "This would need a current of \\(2400/3600=0.67\\ \\mathrm{A}\\), more than the 0.5 A given."
       ]
      },
      {
       "type": "mcq",
       "q": "Let Q denote charge, V denote potential difference, and U denote stored energy. Of these quantities, capacitors in parallel must have the same:",
       "o": [
        "Q only",
        "V only",
        "U only",
        "Q and U only"
       ],
       "a": 1,
       "why": "Capacitors in parallel are joined to the same two points, so \\(\\Delta V_1=\\Delta V_2=\\Delta V\\). The charges add: \\(Q=Q_1+Q_2\\) (L4, parallel combination; question bank Q45).",
       "ow": [
        "Equal charge is the property of capacitors in series. In parallel \\(Q_i=C_i\\Delta V\\), so a larger \\(C\\) takes more charge.",
        null,
        "The stored energy depends on \\(C\\) as well as on \\(V\\) (\\(U=\\tfrac12CV^2\\) ‡), so it differs when the capacitances differ.",
        "Both Q and U change with the capacitance of each branch. Only the voltage is forced to be common."
       ]
      },
      {
       "type": "mcq",
       "q": "Four 20-Ω resistors are connected in parallel and the combination is connected to a 20-V emf device. The current in the device is:",
       "o": [
        "0.25A",
        "1.0A",
        "4.0A",
        "5.0A"
       ],
       "a": 2,
       "why": "\\(R_{eq}=\\frac{20}4=5\\,\\Omega\\), so \\(I=\\frac{20}5=4.0\\ \\mathrm{A}\\): 1 A in each resistor (L5, resistors in parallel; question bank Q58).",
       "ow": [
        "This is the current for four resistors in series, not in parallel: \\(R_{eq}=80\\,\\Omega\\) and \\(20/80=0.25\\ \\mathrm{A}\\).",
        "This is the current in each resistor. The device supplies all four of them together.",
        null,
        "5 is the equivalent resistance in ohms, not the current. Divide the 20 V by it."
       ]
      },
      {
       "type": "mcq",
       "q": "Electrical force exerted by two point charges on each other is inversely proportional to:",
       "o": [
        "the sum of their charges",
        "the product of their charge",
        "distance between them",
        "square of the distance between them"
       ],
       "a": 3,
       "why": "Coulomb's law: \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\). The distance is in the denominator and it is squared (L1, Coulomb's law).",
       "ow": [
        "The sum of the charges does not appear in Coulomb's law at all. The law uses the product of the two magnitudes.",
        "The product of the charges is in the numerator, so the force is directly proportional to it, not inversely.",
        "The power is missing: doubling \\(r\\) divides the force by 4, not by 2, so it is not inverse to \\(r\\) itself.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the applied voltage if a lamp has a resistance of 120 Ω when it operates at 100 W?",
       "o": [
        "110 V",
        "120 V",
        "125 V",
        "220 V"
       ],
       "a": 0,
       "why": "\\(P=\\frac{\\Delta V^2}R\\), so \\(\\Delta V=\\sqrt{PR}=\\sqrt{100\\times120}=109.5\\approx110\\ \\mathrm{V}\\) (L5, electric power; question bank Q66).",
       "ow": [
        null,
        "120 is the resistance. A voltage of 120 V on it would give \\(120^2/120=120\\ \\mathrm{W}\\), not 100 W.",
        "This would give \\(125^2/120=130\\ \\mathrm{W}\\), above the 100 W of the lamp.",
        "This would give \\(220^2/120=403\\ \\mathrm{W}\\), about four times the power of the lamp."
       ]
      },
      {
       "type": "mcq",
       "q": "The electric field at a distance of 10 cm from an isolated point particle with a charge of 2×10⁻⁹ C is:",
       "o": [
        "1.8N/C",
        "180N/C",
        "18N/C",
        "1800N/C"
       ],
       "a": 3,
       "why": "\\(E=k_e\\frac q{r^2}=\\frac{8.99\\times10^9\\times2\\times10^{-9}}{(0.1)^2}=1798\\approx1800\\ \\mathrm{N/C}\\) (L2, field of a point charge). The distance must be put in metres and squared.",
       "ow": [
        "This is \\(18/10\\): the distance was put in the numerator, or used as 10 without changing cm to m.",
        "This is \\(18/0.1\\): the distance was not squared.",
        "18 is only \\(k_eq\\). It must still be divided by \\(r^2=0.01\\ \\mathrm{m^2}\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The time constant RC has units of:",
       "o": [
        "second/farad",
        "second/ohm",
        "1/second",
        "none of these"
       ],
       "a": 3,
       "why": "\\(\\Omega\\cdot\\mathrm F=\\frac{\\mathrm V}{\\mathrm A}\\cdot\\frac{\\mathrm C}{\\mathrm V}=\\frac{\\mathrm C}{\\mathrm A}=\\mathrm s\\). The unit is the <b>second</b>, which is not in the list (L6, RC circuit; question bank Q74).",
       "ow": [
        "Second per farad is the unit of a resistance, since \\(R=\\tau/C\\). It is not the unit of RC.",
        "Second per ohm is the unit of a capacitance, since \\(C=\\tau/R\\).",
        "This is the unit of \\(1/RC\\), which multiplies \\(t\\) in the exponent.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The units of magnetic dipole moment are:",
       "o": [
        "ampere",
        "ampere·meter",
        "ampere·meter²",
        "ampere/meter"
       ],
       "a": 2,
       "why": "\\(\\mu=NIA\\): current times area, so the unit is \\(\\mathrm{A\\cdot m^2}\\) (L7, magnetic dipole moment; question bank Q84).",
       "ow": [
        "The ampere is only the current. The area of the loop must be multiplied in.",
        "Ampere times metre is the unit of \\(IL\\) in the force on a wire. A loop needs an area, m².",
        null,
        "The area multiplies the current in the formula, so the metre cannot be in the denominator."
       ]
      },
      {
       "type": "mcq",
       "q": "A 4 MΩ resistor and a 3 µF capacitor are connected in series with a 12V power supply. What is the time constant for the circuit?",
       "o": [
        "12 s",
        "24 s",
        "1.2 s",
        "4.8 s"
       ],
       "a": 0,
       "why": "\\(\\tau=RC=4\\times10^6\\times3\\times10^{-6}=12\\ \\mathrm{s}\\) (L6, RC circuit). The mega and the micro cancel, and the 12 V is not needed.",
       "ow": [
        null,
        "This is \\(2RC\\), or the answer of the other version with 6 MΩ and 4 µF.",
        "A slip of the power of ten: mega and micro cancel exactly, so \\(4\\times3=12\\) stays as it is.",
        "This is \\(0.4\\times12\\): the voltage was brought in. It has no place in \\(\\tau=RC\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The force on a current-carrying wire in a magnetic field is the strongest when:",
       "o": [
        "the current is parallel to the field lines.",
        "the current is at a 30° angle with respect to the field lines.",
        "the current is at a 60° angle with respect to the field lines.",
        "the current is perpendicular to the field lines."
       ],
       "a": 3,
       "why": "\\(F_B=ILB\\sin\\theta\\) has its largest value \\(ILB\\) at \\(\\theta=90^\\circ\\) (L7, force on a wire; question bank Q86).",
       "ow": [
        "Here \\(\\sin0=0\\) and there is no force at all. It is the weakest case.",
        "\\(\\sin30^\\circ=0.5\\), so the force is only half of the maximum.",
        "\\(\\sin60^\\circ=0.87\\), so the force is 87% of the maximum, still not the strongest.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the magnetic moment of a rectangular loop of 120 turns that carries 6A if its dimensions are 4 cm, and 8 cm?",
       "o": [
        "\\(0.23\\ \\mathrm{A.m^2}\\)",
        "\\(2.3\\ \\mathrm{A.m^2}\\)",
        "\\(23\\ \\mathrm{A.m^2}\\)",
        "\\(230\\ \\mathrm{A.m^2}\\)"
       ],
       "a": 1,
       "why": "\\(\\mu=NIA=120\\times6\\times(0.04\\times0.08)=2.3\\ \\mathrm{A\\cdot m^2}\\) (L7, magnetic dipole moment; question bank Q89).",
       "ow": [
        "Ten times too small, a slip in changing square centimetres to square metres. \\(A=32\\ \\mathrm{cm^2}=3.2\\times10^{-3}\\ \\mathrm{m^2}\\), and \\(720\\times3.2\\times10^{-3}=2.3\\).",
        null,
        "Ten times too large, a wrong change from cm² to m². One cm² is \\(10^{-4}\\ \\mathrm{m^2}\\).",
        "This comes from dividing the area in cm² by 100 instead of 10 000."
       ]
      },
      {
       "type": "mcq",
       "q": "Radio waves of wavelength 300 m have a frequency of:",
       "o": [
        "\\(10^{-3}\\ \\mathrm{kHz}\\)",
        "500 kHz",
        "1MHz",
        "9MHz"
       ],
       "a": 2,
       "why": "\\(f=\\frac c\\lambda=\\frac{3\\times10^8}{300}=1\\times10^6\\ \\mathrm{Hz}=1\\ \\mathrm{MHz}\\) (L10, speed of the wave; question bank Q94).",
       "ow": [
        "This is \\(1\\ \\mathrm{Hz}\\). The power of ten of \\(c\\) was lost in the division.",
        "A frequency of 500 kHz has a wavelength of 600 m, twice the given one.",
        null,
        "A frequency of 9 MHz has a wavelength of 33 m, much shorter than 300 m."
       ]
      },
      {
       "type": "mcq",
       "q": "A solenoid with 500 turns is 0.10 m long and carries a current of 4.0 A. What strength of the magnetic field will it have at its center?",
       "o": [
        "\\(3.1\\times10^{-3}\\ \\mathrm{T}\\)",
        "\\(6.2\\times10^{-3}\\ \\mathrm{T}\\)",
        "\\(13\\times10^{-3}\\ \\mathrm{mT}\\)",
        "\\(25\\times10^{-3}\\ \\mathrm{T}\\)"
       ],
       "a": 3,
       "why": "\\(B=\\mu_0\\frac{N}{L}I=4\\pi\\times10^{-7}\\times\\frac{500}{0.1}\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\) (L8, field of a solenoid; question bank Q90).",
       "ow": [
        "This is \\(\\mu_0 NI/L\\) divided by 8. With 500 turns on 0.1 m, \\(n=5000\\) turns per metre gives 25 mT.",
        "This is a quarter of the right value, as if the current were 1 A. Here \\(I=4\\ \\mathrm{A}\\).",
        "Even read as \\(13\\times10^{-3}\\ \\mathrm{T}\\) (the paper prints mT, a slip) it is half the right value. The formula has no factor \\(\\tfrac12\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The resistance of an aluminum cylinder that has a length of 10cm, resistivity of 2.82×10⁻⁸Ωm and a cross-sectional area of 2×10⁻⁴ m² is:",
       "o": [
        "\\(1.4\\times10^{-5}\\,\\Omega\\)",
        "\\(2.4\\times10^{-6}\\,\\Omega\\)",
        "\\(1.5\\times10^{13}\\,\\Omega\\)",
        "\\(2.4\\times10^{13}\\,\\Omega\\)"
       ],
       "a": 0,
       "why": "\\(R=\\rho\\frac lA=2.82\\times10^{-8}\\times\\frac{0.1}{2\\times10^{-4}}=1.41\\times10^{-5}\\,\\Omega\\) (L5, Example 4.3). The length is changed to metres first, 10 cm = 0.1 m.",
       "ow": [
        null,
        "\\(2.82/2=1.41\\), so the digits must be 1.4. No step of this calculation gives 2.4.",
        "This is the answer of the example for the glass cylinder of the same size, not for aluminum.",
        "A resistance of this order belongs to an insulator. A metal cylinder of this size has a tiny resistance."
       ]
      },
      {
       "type": "mcq",
       "q": "A wire carries a steady current of 2 A. The charge that passes a cross-section in 2 s is:",
       "o": [
        "\\(3.2\\times10^{-19}\\ \\mathrm{C}\\)",
        "4 C",
        "\\(6.4\\times10^{-19}\\ \\mathrm{C}\\)",
        "2 C"
       ],
       "a": 1,
       "why": "\\(Q=It=2\\times2=4\\ \\mathrm{C}\\) (L5, electric current). A steady current means the same charge passes every second.",
       "ow": [
        "This is the charge of two electrons, \\(2e\\). A current of 2 A carries far more than two electrons.",
        null,
        "This is \\(4e\\). The answer 4 is already in coulombs and must not be multiplied by \\(e\\).",
        "This charge passes in one second. In two seconds twice as much passes."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Put true or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "As per Coulomb's law, the force of attraction or repulsion between two point charges is directly proportional to the sum of the magnitude of charges.",
       "a": 1,
       "why": "The force is proportional to the <b>product</b> of the charges, \\(F_e=k_e\\frac{|q_1||q_2|}{r^2}\\), not to their sum (L1, Coulomb's law).",
       "ow": [
        "Test it: with charges 1 and 3 the sum is 4 and the product 3, with 2 and 2 the sum is still 4 but the product 4. The force follows the product.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If both the plate area and the plate separation of a parallel-plate capacitor are doubled, the capacitance is unchanged.",
       "a": 0,
       "why": "\\(C=\\varepsilon_0\\frac{2A}{2d}=\\varepsilon_0\\frac Ad\\): the two factors of 2 cancel (L4, parallel-plate capacitor; question bank Q38).",
       "ow": [
        null,
        "Doubling only one of them would change the capacitance. Doubling both leaves the ratio A/d as it was."
       ],
       "key": "Pencil mark on the photo: True. The student solution says False, which is wrong"
      },
      {
       "type": "tf",
       "q": "The direction of the flow of the electric field can be determined by the sign of the charge.",
       "a": 0,
       "why": "The field points outward from a positive charge and inward to a negative charge, so the sign of the charge gives its direction (L2, electric field lines).",
       "ow": [
        null,
        "If the sign did not matter, the lines of + and − charges would look the same. In fact they leave the positive and enter the negative."
       ]
      },
      {
       "type": "tf",
       "q": "Conductivity is equal to 1/resistance.",
       "a": 1,
       "why": "Conductivity is the inverse of the <b>resistivity</b>: \\(\\sigma=\\frac1\\rho\\) (L5, resistance). Resistance also depends on the length and the area, \\(R=\\rho\\frac lA\\).",
       "ow": [
        "1/R has the unit \\(\\Omega^{-1}\\), but conductivity has the unit \\((\\Omega\\cdot\\mathrm m)^{-1}\\), so they cannot be equal.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Torque(τ) is the force to rotate an object about some axis.",
       "a": 0,
       "why": "True as the course writes it: this is the slide's sentence word for word (L7, torque on a current loop). ‡ Strictly, torque is not a force but the turning effect of a force, \\(\\tau=Fr\\), measured in N·m, so another marker could argue for False. Follow the slide.",
       "ow": [
        null,
        "The statement is copied from the slide, so False goes against the course's wording, even though strict physics calls torque the turning effect of a force."
       ]
      },
      {
       "type": "tf",
       "q": "Adding more resistors to a series circuit increase the current.",
       "a": 1,
       "why": "In series \\(R_{eq}=R_1+R_2+\\dots\\) grows with every resistor, so \\(I=\\Delta V/R_{eq}\\) <b>decreases</b> (L5, resistors in series).",
       "ow": [
        "The current increases when resistors are added in parallel. In series each new resistor makes the same single path harder.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Faraday's law states that an induced emf is proportional to the rate of change of the magnetic field.",
       "a": 1,
       "why": "The law says the rate of change of the magnetic <b>flux</b>, \\(\\varepsilon=-N\\frac{d\\Phi_B}{dt}\\) (L9, Faraday's law). The slides and both editions of the book print \"flux\" in the law. The question bank (Q92) lists \"magnetic field\" as a wrong choice. Doubtful item: student copies mark it True, because when the area and the angle are fixed a changing field does change the flux, but as a statement of the law it is False.",
       "ow": [
        "Flux also depends on the area and the angle. A loop that turns in a constant field has an emf although the field never changes, so the word \"field\" breaks the law.",
        null
       ],
       "key": "Pencil mark on the photo and the student solution (not official): True. The lectures support False: the law is about the flux"
      },
      {
       "type": "tf",
       "q": "The resistance of resistor (1) is twice the resistance of resistor (2) The two are connected in parallel and a potential difference is maintained across the combination. Then the current in (1) is half that in (2).",
       "a": 0,
       "why": "In parallel the voltage is the same, so \\(I=\\Delta V/R\\): twice the resistance carries half the current (L5, resistors in parallel; question bank Q61).",
       "ow": [
        null,
        "The ratio is the inverse of the ratio of the resistances. The larger resistance can never carry the larger current when the voltage is common."
       ]
      },
      {
       "type": "tf",
       "q": "The net electric flux through a closed surface depends on the net charge enclosed by the surface and is independent of the shape or size of the surface.",
       "a": 0,
       "why": "\\(\\Phi_E=\\frac{q_{in}}{\\varepsilon_0}\\) contains the inside charge only, no radius and no shape (L3, Gauss's law, Example 2.6).",
       "ow": [
        null,
        "A larger or differently shaped surface around the same charge is crossed by the same number of field lines, so the flux does not change."
       ]
      },
      {
       "type": "tf",
       "q": "The equivalent capacitance of two capacitors in a series combination is always greater than the capacitance of either capacitor by itself.",
       "a": 1,
       "why": "In series \\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}\\), and the result is always <b>less</b> than any individual capacitance (L4, series combination).",
       "ow": [
        "\"Always greater\" is true for the parallel combination, where the capacitances are added directly.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 3 · Electromagnetic waves and the dipole",
     "marks": "12 marks: (A) 6, (B) 6",
     "items": [
      {
       "type": "written",
       "q": "Write down expressions for the electric and magnetic fields of a sinusoidal plane electromagnetic wave having a frequency of 6 GHz and traveling in the positive x direction. The amplitude of the electric field is 500 V/m.",
       "ans": "<b>Frequency:</b> \\(6\\ \\mathrm{GHz}=6\\times10^9\\ \\mathrm{Hz}\\) (giga is \\(10^9\\)). The student solution used \\(6\\times10^6\\ \\mathrm{Hz}\\) (mega), so its k and \\(\\omega\\) are 1000 times too small.<br><b>Angular frequency:</b> \\[\\omega=2\\pi f=3.77\\times10^{10}\\ \\mathrm{rad/s}\\] <b>Wavelength and wave number:</b> \\[\\lambda=\\frac cf=\\frac{3\\times10^8}{6\\times10^9}=0.05\\ \\mathrm{m}\\] \\[k=\\frac{2\\pi}\\lambda=126\\ \\mathrm{rad/m}\\] <b>Magnetic amplitude:</b> \\[B_{max}=\\frac{E_{max}}c=\\frac{500}{3\\times10^8}=1.67\\times10^{-6}\\ \\mathrm{T}\\] <b>Expressions</b> (take \\(\\vec E\\) along y, then \\(\\vec B\\) is along z): \\[E_y=500\\cos(126x-3.77\\times10^{10}t)\\] in V/m, and \\[B_z=1.67\\times10^{-6}\\cos(126x-3.77\\times10^{10}t)\\] in tesla, with x in metres and t in seconds."
      },
      {
       "type": "written",
       "q": "A positive charge +q and a negative charge −q are located on the x-axis separated by a distance 2a. +q located at x=−a and −q is at x=+a from the origin, find the electric field E at point P due to the dipole, where P is a distance y≫a from the origin. (This paper prints no figure. Take P on the y-axis, as in the lecture example.)",
       "ans": "P is at the same distance \\(r=\\sqrt{y^2+a^2}\\) from both charges, so the two fields are equal in size: \\[E_1=E_2=\\frac{k_eq}{y^2+a^2}\\] \\(\\vec E_1\\) points away from +q (right and up) and \\(\\vec E_2\\) points toward −q (right and down).<br><b>y components cancel:</b> \\[E_y=E_1\\sin\\theta-E_2\\sin\\theta=0\\] <b>x components add:</b> \\[E=E_x=2\\,\\frac{k_eq}{y^2+a^2}\\cos\\theta\\] From the right triangle (sides \\(a\\) and \\(y\\), hypotenuse \\(r\\)) \\(\\cos\\theta=\\dfrac{a}{r}\\): \\[\\cos\\theta=\\frac{a}{(y^2+a^2)^{1/2}}\\] \\[E=k_e\\frac{2qa}{(y^2+a^2)^{3/2}}\\] For \\(y\\gg a\\) we can neglect \\(a^2\\) beside \\(y^2\\): \\[E\\approx k_e\\frac{2qa}{y^3}\\] <b>Direction:</b> along +x, from the side of +q toward the side of −q. The dipole field falls as \\(1/y^3\\), faster than the \\(1/r^2\\) of one charge (L2, Example 2.3)."
      }
     ]
    },
    {
     "title": "Question 4 · Coulomb's law, circuits, Faraday's law",
     "marks": "18 marks: (A) 6, (B) 6, (C) 6",
     "items": [
      {
       "type": "written",
       "q": "Consider three point charges located at the corners of a right triangle as shown in Figure below, where q1=q3=5µC, q2=−2µC, and a=0.1m. Find the resultant force exerted on q3. (Figure: q1 is at the origin, q2 is on the y axis at a distance a above q1, and q3 is at a distance a to the right of q2. The distance from q1 to q3 is √2 a.)",
       "ans": "<b>Force of \\(q_2\\) on \\(q_3\\)</b> (attraction, to the left): \\[F_{23}=k_e\\frac{|q_2||q_3|}{a^2}\\] \\[F_{23}=\\frac{8.99\\times10^9(2\\times10^{-6})(5\\times10^{-6})}{(0.1)^2}=9.0\\ \\mathrm{N}\\] <b>Force of \\(q_1\\) on \\(q_3\\)</b> (repulsion, 45° up and to the right): \\[F_{13}=k_e\\frac{|q_1||q_3|}{(\\sqrt2a)^2}\\] \\[F_{13}=\\frac{8.99\\times10^9(5\\times10^{-6})^2}{2(0.1)^2}=11.2\\ \\mathrm{N}\\] <b>Components of \\(F_{13}\\):</b> \\[F_{13x}=F_{13y}=11.24\\cos45^\\circ=7.95\\ \\mathrm{N}\\] <b>Resultant:</b> \\[F_{3x}=7.95-8.99=-1.04\\ \\mathrm{N}\\] \\[F_{3y}=7.95\\ \\mathrm{N}\\] \\[\\vec F_3=(-1.04\\hat i+7.95\\hat j)\\ \\mathrm{N}\\] <b>Magnitude:</b> about 8.0 N, up and slightly to the left. The lecture rounds each step first and writes \\((-1.1\\hat i+7.9\\hat j)\\ \\mathrm{N}\\) (L1, Example 1.2). The small difference comes only from when you round, so show your steps."
      },
      {
       "type": "written",
       "q": "Under steady-state conditions, (i) find the unknown currents I1, I2, and I3 in the multiloop circuit shown in Figure. (ii) What is the charge on the capacitor? (Figure: left nodes from top to bottom d, c, b, a; right nodes e, f, g, h. Branch d to e: a 4.00 V cell, negative side at d and positive side at e. d to c: 5.00 Ω, with \\(I_3\\) going up from c to d. e to f: a wire, \\(I_3\\) going down. c to f: 3.00 Ω, with \\(I_2\\) going from f to c. f to g: 5.00 Ω, with \\(I_1\\) going down. b to c: a wire, \\(I_1\\) going up. b to g: an 8.00 V cell, positive side at b and negative side at g. a to b and g to h: wires. a to h: a 3.00 V cell, negative side at a, in series with a 6.00 µF capacitor.)",
       "ans": "<b>(i)</b> In the steady state the capacitor is full, so no current flows in branch a to h.<br><b>Junction c</b> (\\(I_1\\) and \\(I_2\\) enter, \\(I_3\\) leaves): \\[I_1+I_2=I_3\\quad(1)\\] <b>Loop defcd</b> (clockwise): \\[4.00-3.00I_2-5.00I_3=0\\quad(2)\\] <b>Loop cfgbc</b> (clockwise): \\[3.00I_2-5.00I_1+8.00=0\\quad(3)\\] <b>From (3)</b> \\(I_1=1.60+0.600I_2\\). Put it with (1) in (2): \\[4-3I_2-5(1.60+1.60I_2)=0\\] \\[-4-11I_2=0\\] \\[I_2=-\\frac4{11}=-0.364\\ \\mathrm{A}\\] \\[I_1=1.60+0.6(-0.364)=1.38\\ \\mathrm{A}\\] \\[I_3=1.38-0.364=1.02\\ \\mathrm{A}\\] The minus sign means that \\(I_2\\) really flows from c to f, with size 0.364 A.<br><b>(ii)</b> Loop bghab, the lower loop, with \\(I=0\\) in it: \\[-8.00+\\Delta V_{cap}-3.00=0\\] \\[\\Delta V_{cap}=11.0\\ \\mathrm{V}\\] \\[Q=C\\Delta V_{cap}=6.00\\times11.0=66.0\\,\\mu\\mathrm C\\] <b>Answer:</b> \\(I_1=1.38\\ \\mathrm{A}\\), \\(I_2=-0.364\\ \\mathrm{A}\\), \\(I_3=1.02\\ \\mathrm{A}\\), \\(Q=66.0\\,\\mu\\mathrm C\\) (L6, Example 5.5)."
      },
      {
       "type": "written",
       "q": "A coil formed by wrapping 50 turns of wire in the shape of a square is positioned in a magnetic field so that the normal to the plane of the coil makes an angle of 30° with the direction of the field. When the magnetic field is increased uniformly from 200 µT to 600 µT in 0.4 s, an emf of magnitude 80 mV is induced in the coil. What is the total length of the wire?",
       "ans": "<b>Faraday's law</b> with side \\(L\\) and \\(\\theta=30^\\circ\\): \\[|\\varepsilon|=N\\frac{\\Delta(BA\\cos\\theta)}{\\Delta t}=NL^2\\cos\\theta\\frac{\\Delta B}{\\Delta t}\\] <b>Solve for the area:</b> \\[L^2=\\frac{|\\varepsilon|\\,\\Delta t}{N\\cos\\theta\\,\\Delta B}\\] \\[L^2=\\frac{80\\times10^{-3}\\times0.4}{50\\cos30^\\circ\\times400\\times10^{-6}}\\] \\[L^2=1.85\\ \\mathrm{m^2},\\quad L=1.36\\ \\mathrm{m}\\] <b>Length of the wire</b> (4 sides in each of the 50 turns): \\[\\ell=50\\times4L=200\\times1.36=272\\ \\mathrm{m}\\] <b>Answer:</b> about 272 m of wire (Sheet 8)."
      }
     ]
    }
   ]
  }
 ]
};
