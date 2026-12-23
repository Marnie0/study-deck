// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.phy = {
 "1": [
  {
   "q": "Two charges attract with force F at distance r. At what distance is the force 16F?",
   "o": [
    [
     "r/4",
     "Correct. \\(F\\propto1/r^2\\): dividing r by 4 multiplies the force by \\(4^2=16\\)."
    ],
    [
     "r/16",
     "This would multiply the force by \\(16^2=256\\). The square root of 16 is needed."
    ],
    [
     "4r",
     "A larger distance weakens the force: at 4r it becomes F/16."
    ],
    [
     "r/8",
     "This gives \\(8^2=64\\) times the force. Halving 16 is not the same as taking its root."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two identical conducting spheres carry +8 nC and −2 nC. They are touched together and put back at the same distance. The new force, compared with the old one, is:",
   "o": [
    [
     "9/16 as large, still an attraction",
     "The size is right but not the type: both spheres now carry +3 nC, the same sign."
    ],
    [
     "25/16 as large, a repulsion",
     "Here the sizes were added as 8 + 2 = 10. The signs count: 8 − 2 = 6, so 3 nC each."
    ],
    [
     "9/16 as large, now a repulsion",
     "Correct. Each has \\((8-2)/2=+3\\) nC. The product goes from 16 to 9, and like charges repel."
    ],
    [
     "zero, because the charges cancel",
     "They would cancel only if the charges were equal and opposite. Here +6 nC is left over."
    ]
   ],
   "a": 2
  },
  {
   "q": "How many excess electrons give an object a charge of −8 µC?",
   "o": [
    [
     "\\(1.28\\times10^{-24}\\)",
     "This multiplies by e instead of dividing. A number of electrons cannot be a tiny fraction."
    ],
    [
     "\\(5\\times10^{13}\\)",
     "Correct. Divide the charge in coulombs by e: \\(n=8\\times10^{-6}/(1.6\\times10^{-19})=5\\times10^{13}\\)."
    ],
    [
     "\\(5\\times10^{19}\\)",
     "The micro was forgotten: this is the number for 8 C."
    ],
    [
     "\\(5\\times10^{16}\\)",
     "Micro was taken as a thousandth (milli). Micro is a millionth."
    ]
   ],
   "a": 1
  },
  {
   "q": "Charges +4q at x = 0 and +q at x = d are fixed. A third charge has zero net force at:",
   "o": [
    [
     "x = d/3",
     "This is on the side of the larger charge. The zero point must be nearer the smaller charge."
    ],
    [
     "x = 4d/5",
     "This splits d in the ratio 4 : 1 and forgets the square root of the ratio."
    ],
    [
     "x = 2d/3",
     "Correct. Equal forces mean \\(4/x^2=1/(d-x)^2\\); the square root gives \\(x=2(d-x)\\), so \\(x=2d/3\\)."
    ],
    [
     "x = d/2",
     "The midpoint is right only for equal charges. Here the 4q would push four times harder there."
    ]
   ],
   "a": 2
  },
  {
   "q": "A +4 µC charge is at x = 0 and a −1 µC charge is at x = 1 m. Where on the x axis is the net force on a third charge zero?",
   "o": [
    [
     "between them, at x = 0.67 m",
     "This is the answer for two charges of the same sign. Here both forces point the same way between them."
    ],
    [
     "at x = 0.5 m, midway between them",
     "Between opposite charges one attracts and the other repels in the same direction, so nothing cancels."
    ],
    [
     "at x = −1 m, beyond the larger charge",
     "There the larger charge is also the nearer one, so its force always wins."
    ],
    [
     "at x = 2 m, beyond the smaller charge",
     "Correct. \\(4/x^2=1/(x-1)^2\\) gives \\(x=2(x-1)\\), so x = 2 m, where the forces are opposite."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two forces act on a charge: 3 N to the right (repulsion) and 4 N downward (attraction). The resultant is:",
   "o": [
    [
     "7 N, downward to the right",
     "The sizes were added directly. That is allowed only for forces in the same direction."
    ],
    [
     "5 N, downward to the right",
     "Correct. The forces are perpendicular: \\(\\sqrt{3^2+4^2}=5\\ \\mathrm N\\), with components +3 and −4."
    ],
    [
     "1 N, downward",
     "The forces were subtracted as if they were opposite. They are perpendicular."
    ],
    [
     "25 N, downward to the right",
     "This is \\(3^2+4^2\\) without taking the square root at the end."
    ]
   ],
   "a": 1
  },
  {
   "q": "On the x axis: +2 µC at x = 0, +3 µC at x = 0.10 m, −4 µC at x = 0.30 m. The net force on the +3 µC charge is about:",
   "o": [
    [
     "8.1 N toward +x",
     "Correct. The +2 µC repels it to the right with 5.39 N and the −4 µC attracts it to the right with 2.70 N, sum 8.09 N."
    ],
    [
     "2.7 N toward +x",
     "The two forces were subtracted. Both of them point to the right, so they add."
    ],
    [
     "8.1 N toward −x",
     "The size is right but the direction is reversed: the push from the left and the pull from the right both act to the right."
    ],
    [
     "5.4 N toward +x",
     "This is the force of the +2 µC charge only. The −4 µC charge also acts on it."
    ]
   ],
   "a": 0
  },
  {
   "q": "The force of \\(q_1\\) on \\(q_2\\) is \\(\\vec F_{12}=(2\\hat i-3\\hat j)\\ \\mathrm N\\). The force of \\(q_2\\) on \\(q_1\\) is:",
   "o": [
    [
     "\\((2\\hat i-3\\hat j)\\ \\mathrm N\\)",
     "Equal vectors would push both charges the same way. The two forces must be opposite."
    ],
    [
     "\\((3\\hat i-2\\hat j)\\ \\mathrm N\\)",
     "The components were exchanged. Only their signs change, not their places."
    ],
    [
     "\\((-2\\hat i-3\\hat j)\\ \\mathrm N\\)",
     "Only the x component was reversed. A minus sign in front of a vector changes both components."
    ],
    [
     "\\((-2\\hat i+3\\hat j)\\ \\mathrm N\\)",
     "Correct. \\(\\vec F_{21}=-\\vec F_{12}\\), so both components change sign."
    ]
   ],
   "a": 3
  },
  {
   "q": "Three equal charges +q sit at the corners of an equilateral triangle of side a. The size of the resultant force on one of them is:",
   "o": [
    [
     "\\(2k_eq^2/a^2\\)",
     "This adds the two forces as if they were in one direction. The angle between them is 60°."
    ],
    [
     "\\(\\sqrt3\\,k_eq^2/a^2\\)",
     "Correct. Each force has the part \\(\\cos30^\\circ\\) along the symmetry line: \\(2\\cos30^\\circ=\\sqrt3\\)."
    ],
    [
     "\\(\\sqrt2\\,k_eq^2/a^2\\)",
     "The factor \\(\\sqrt2\\) is for two perpendicular equal forces, as at the corner of a right triangle."
    ],
    [
     "zero",
     "Zero is the result at the centre of the triangle. At a corner both forces push outward."
    ]
   ],
   "a": 1
  },
  {
   "q": "A rubber rod and a piece of fur are both neutral. After they are rubbed together, the total charge of the rod and the fur together is negative.",
   "o": [
    [
     "True",
     "Only the rubber is negative. The fur has an equal positive charge, so the total has not changed."
    ],
    [
     "False",
     "Correct. Charge is conserved in an isolated system: the total was zero and stays zero."
    ]
   ],
   "a": 1
  },
  {
   "q": "Three charged balls: A attracts B, and B repels C. All three carry charge. Then A and C:",
   "o": [
    [
     "repel each other",
     "They would need the same sign. But C has the sign of B, and A has the opposite sign."
    ],
    [
     "do not act on each other",
     "Any two charged objects exert an electric force on each other. A and C are both charged."
    ],
    [
     "attract each other",
     "Correct. A and B have opposite signs, B and C the same sign, so A and C have opposite signs."
    ],
    [
     "may do either, it cannot be known",
     "The signs themselves are unknown, but the relation between them is fixed, and that is enough."
    ]
   ],
   "a": 2
  },
  {
   "q": "The distance between two protons is doubled. The ratio of the electric force to the gravitational force between them:",
   "o": [
    [
     "does not change",
     "Correct. Both forces go as \\(1/r^2\\), so r cancels: \\(F_e/F_g=k_ee^2/(Gm^2)=1.24\\times10^{36}\\)."
    ],
    [
     "becomes 1/4 of its value",
     "Each force becomes 1/4 of its value, but the ratio of two quantities that shrink together stays the same."
    ],
    [
     "becomes 4 times its value",
     "This would need gravity to weaken faster than the electric force, but both follow the same inverse square."
    ],
    [
     "becomes 1/16 of its value",
     "The factor 1/4 was applied twice. In a ratio the two factors divide and cancel."
    ]
   ],
   "a": 0
  }
 ],
 "2": [
  {
   "q": "A charge of +4 µC is at x = 0 and a charge of +9 µC is at x = 1.0 m. At which point on the x axis is the field zero?",
   "o": [
    [
     "x = 0.60 m",
     "This is the distance measured from the 9 µC charge. The point must be nearer the smaller charge."
    ],
    [
     "x = 0.40 m",
     "Correct. Equal sizes, \\(4/x^2=9/(1-x)^2\\), give \\(2/x=3/(1-x)\\), so x = 0.40 m, nearer the smaller charge."
    ],
    [
     "x = 0.31 m",
     "This is 4/13, found by forgetting the squares. The field depends on the distance squared."
    ],
    [
     "x = −2.0 m",
     "This is the other root, taken outside the charges. There both fields point the same way and add."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a drawing a +6 µC charge has 12 field lines. How should a −4 µC charge be drawn in the same picture?",
   "o": [
    [
     "8 lines leaving it",
     "The number is right, but lines enter a negative charge. They leave only positive charges."
    ],
    [
     "12 lines ending on it",
     "This would mean the same size of charge. The number of lines must follow the 6 to 4 ratio."
    ],
    [
     "8 lines ending on it",
     "Correct. 12 lines for 6 µC is 2 lines per µC, so 4 µC needs 8, and they end on the negative charge."
    ],
    [
     "18 lines ending on it",
     "This uses the ratio upside down (12 × 6/4). A smaller charge has fewer lines."
    ]
   ],
   "a": 2
  },
  {
   "q": "A dipole has charges ±2.0 nC at x = ∓3.0 cm (positive on the left). Find the exact field on the y axis at y = 4.0 cm.",
   "o": [
    [
     "\\(8.63\\times10^3\\ \\mathrm{N/C}\\), along +x",
     "Correct. r = 5.0 cm, so \\(E=2k_eqa/r^3=8630\\ \\mathrm{N/C}\\), from the positive side to the negative side."
    ],
    [
     "\\(1.69\\times10^4\\ \\mathrm{N/C}\\), along +x",
     "This uses the far formula \\(2k_eqa/y^3\\). It needs y ≫ a, and here 4 cm is not much larger than 3 cm."
    ],
    [
     "\\(1.44\\times10^4\\ \\mathrm{N/C}\\), along +x",
     "This is \\(2k_eq/r^2\\), the sum of the two sizes. The factor cos θ = 3/5 was forgotten."
    ],
    [
     "\\(1.15\\times10^4\\ \\mathrm{N/C}\\), along +y",
     "This adds the y components with sin θ = 4/5. For a dipole the y parts cancel and the x parts add."
    ]
   ],
   "a": 0
  },
  {
   "q": "A proton is released in a uniform field of 500 N/C. The size of its acceleration is about:",
   "o": [
    [
     "\\(8.78\\times10^{13}\\ \\mathrm{m/s^2}\\)",
     "This is the electron's acceleration in the same field; it uses the mass \\(9.11\\times10^{-31}\\ \\mathrm{kg}\\)."
    ],
    [
     "\\(8.0\\times10^{-17}\\ \\mathrm{m/s^2}\\)",
     "This is the force qE in newtons. Divide it by the proton's mass to get the acceleration."
    ],
    [
     "\\(9.58\\times10^7\\ \\mathrm{m/s^2}\\)",
     "This is only q/m, with the field left out. Multiply it by 500 N/C."
    ],
    [
     "\\(4.79\\times10^{10}\\ \\mathrm{m/s^2}\\)",
     "Correct. The force \\(qE=8.0\\times10^{-17}\\ \\mathrm N\\) divided by the proton's mass \\(1.67\\times10^{-27}\\ \\mathrm{kg}\\) gives this."
    ]
   ],
   "a": 3
  },
  {
   "q": "An electron moving to the right enters a uniform field that points vertically upward. While it is in the field, its acceleration is:",
   "o": [
    [
     "constant and directed upward",
     "Upward is the direction for a positive charge. The electron is negative, so it is opposite to the field."
    ],
    [
     "constant and directed downward",
     "Correct. The field is uniform so a = qE/m is constant, and the negative charge gives the opposite direction."
    ],
    [
     "directed to the right and increasing",
     "The force depends on the field and the charge, not on the velocity. There is no horizontal force here."
    ],
    [
     "zero, because it was already moving",
     "Motion does not remove the force. As long as the charge is in the field, F = qE acts on it."
    ]
   ],
   "a": 1
  },
  {
   "q": "The field 0.30 m from a point charge is \\(2.0\\times10^4\\ \\mathrm{N/C}\\) and points toward the charge. The charge is:",
   "o": [
    [
     "+0.20 µC",
     "The size is right but the sign is wrong. A field that points toward the charge belongs to a negative charge."
    ],
    [
     "−0.67 µC",
     "This uses \\(q=Er/k_e\\) without squaring the distance. It must be \\(q=Er^2/k_e\\)."
    ],
    [
     "−2.0 µC",
     "The decimal point has slipped by one place in the change to µC: \\(2.0\\times10^4\\times0.09/(8.99\\times10^9)=2.0\\times10^{-7}\\ \\mathrm C\\)."
    ],
    [
     "−0.20 µC",
     "Correct. \\(|q|=Er^2/k_e=2.0\\times10^{-7}\\ \\mathrm C\\), negative because the field points inward."
    ]
   ],
   "a": 3
  },
  {
   "q": "Charges +2 nC at x = 0 and −8 nC at x = 3 m. The field at x = 1 m is:",
   "o": [
    [
     "zero",
     "The two sizes are equal (18 N/C each), but both arrows point right, so they add and do not cancel."
    ],
    [
     "36 N/C to the left",
     "The size is right. The field points from the positive toward the negative charge, which is to the right."
    ],
    [
     "36 N/C to the right",
     "Correct. 18 N/C away from the +2 nC and 18 N/C toward the −8 nC, both to the right."
    ],
    [
     "54 N/C to the right",
     "This divides the −8 nC term by 2 instead of \\(2^2\\). Each distance must be squared."
    ]
   ],
   "a": 2
  },
  {
   "q": "Charges +q and −q are at the two base corners of an equilateral triangle of side a, with +q on the left. The field at the top corner is:",
   "o": [
    [
     "\\(k_eq/a^2\\), horizontally to the right",
     "Correct. The vertical parts cancel and the horizontal parts add: \\(2\\cos60^\\circ=1\\)."
    ],
    [
     "\\(1.73\\,k_eq/a^2\\), vertically up",
     "This is the result for two equal positive charges. With −q one of the vertical parts is reversed."
    ],
    [
     "\\(2\\,k_eq/a^2\\), horizontally to the right",
     "This adds the sizes without the factor cos 60°. Each arrow is tilted, so only half of it is horizontal."
    ],
    [
     "zero, since the total charge is zero",
     "A total charge of zero does not mean zero field. The two charges are at different places and different directions."
    ]
   ],
   "a": 0
  },
  {
   "q": "The field lines at region A are close together and at region B they are far apart. The same proton is placed first at A, then at B. The force on it is:",
   "o": [
    [
     "larger at B, because the lines have more room",
     "Lines far apart mean a weak field, so the force qE at B is the smaller one."
    ],
    [
     "the same, because the charge is the same",
     "The force is qE. The charge is the same, but the field is different in the two regions."
    ],
    [
     "larger at A, because the field is stronger there",
     "Correct. Line density is proportional to the magnitude of the field, and F = qE grows with E."
    ],
    [
     "zero at both, unless it lies exactly on a line",
     "The drawn lines are only a sample. The field exists everywhere in the region, also between the lines."
    ]
   ],
   "a": 2
  },
  {
   "q": "Two identical positive charges are a distance 2d apart. Which statement about the field is right?",
   "o": [
    [
     "Lines go from one charge to the other",
     "Lines leave positive charges and end on negative ones, so no line can end on the second positive charge."
    ],
    [
     "It is zero at the midpoint",
     "Correct. At the midpoint the two fields are equal in size and opposite in direction."
    ],
    [
     "It is \\(2k_eq/d^2\\) at the midpoint",
     "This adds the two fields as if they had the same direction. That happens for opposite charges."
    ],
    [
     "It is zero everywhere on the line outside them",
     "Outside the pair both fields point the same way, away from the charges, so they add."
    ]
   ],
   "a": 1
  },
  {
   "q": "A drop of mass \\(4.0\\times10^{-6}\\ \\mathrm{kg}\\) and charge +2.0 nC hangs at rest in a vertical field. With g = 9.8 m/s², the field is:",
   "o": [
    [
     "\\(2.0\\times10^3\\ \\mathrm{N/C}\\), upward",
     "This is m/q, without g. The electric force must balance the weight mg, not the mass."
    ],
    [
     "\\(5.1\\times10^{-5}\\ \\mathrm{N/C}\\), upward",
     "This is q/(mg), upside down. From qE = mg the field is mg/q."
    ],
    [
     "\\(2.0\\times10^4\\ \\mathrm{N/C}\\), downward",
     "A downward field pushes a positive drop down together with its weight, so it could not hang at rest."
    ],
    [
     "\\(2.0\\times10^4\\ \\mathrm{N/C}\\), upward",
     "Correct. qE = mg gives \\(E=3.92\\times10^{-5}/2.0\\times10^{-9}=1.96\\times10^4\\), upward for a positive charge."
    ]
   ],
   "a": 3
  },
  {
   "q": "A proton moving at \\(2.0\\times10^6\\ \\mathrm{m/s}\\) enters a uniform field of \\(4.0\\times10^5\\ \\mathrm{N/C}\\) that points opposite to its motion. How far does it travel before stopping?",
   "o": [
    [
     "5.2 cm",
     "Correct. First the deceleration, \\(a=qE/m=3.83\\times10^{13}\\), then the distance \\(x=v^2/2a=0.052\\ \\mathrm m\\)."
    ],
    [
     "10.4 cm",
     "This is \\(v^2/a\\), with the factor 2 forgotten. From \\(0=v^2-2ax\\) the distance is \\(v^2/2a\\)."
    ],
    [
     "20.9 cm",
     "This puts the 2 in the numerator, \\(2v^2/a\\). It belongs in the denominator."
    ],
    [
     "0.028 mm",
     "This uses the electron's mass, which makes the acceleration about 1830 times too large."
    ]
   ],
   "a": 0
  }
 ],
 "3": [
  {
   "q": "An insulating solid sphere of radius 20 cm carries \\(8.0\\ \\mathrm{\\mu C}\\) spread uniformly in its volume. What is the field 5.0 cm from its centre?",
   "o": [
    [
     "\\(4.5\\times10^5\\ \\mathrm{N/C}\\)",
     "Correct. 5 cm is less than 20 cm, so use the inside law: \\(E=k_eQr/a^3=(8.99\\times10^9)(8\\times10^{-6})(0.05)/(0.2)^3=4.5\\times10^5\\)."
    ],
    [
     "\\(2.9\\times10^7\\ \\mathrm{N/C}\\)",
     "This uses \\(k_eQ/r^2\\) with r = 0.05 m. That law is for points outside the sphere only."
    ],
    [
     "\\(1.8\\times10^6\\ \\mathrm{N/C}\\)",
     "This is the field at the surface, \\(k_eQ/a^2\\). At a quarter of the radius it is a quarter of that."
    ],
    [
     "Zero",
     "The field is zero only at the centre. A sphere of radius 5 cm already encloses part of the charge."
    ]
   ],
   "a": 0
  },
  {
   "q": "A solid insulating sphere of radius \\(a\\) is uniformly charged. At what distance <b>outside</b> (from the centre) is the field equal to the field at \\(r=a/4\\) inside?",
   "o": [
    [
     "\\(4a\\)",
     "At \\(4a\\) the field is \\(k_eQ/16a^2\\), but at \\(a/4\\) inside it is \\(k_eQ/4a^2\\). The two are not equal."
    ],
    [
     "\\(2a\\)",
     "Correct. Inside: \\(k_eQ(a/4)/a^3=k_eQ/4a^2\\). Outside: \\(k_eQ/r^2\\). They are equal when \\(r^2=4a^2\\)."
    ],
    [
     "\\(5a/4\\)",
     "This assumes the field is symmetric about the surface. Inside it is linear and outside it falls as \\(1/r^2\\)."
    ],
    [
     "\\(16a\\)",
     "This squares the 4 when a square root is needed: \\(r^2=4a^2\\) gives \\(r=2a\\), not \\(16a\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "A very long rod carries \\(5.0\\ \\mathrm{nC/m}\\). What is the electric field 0.50 m from it?",
   "o": [
    [
     "\\(90\\ \\mathrm{N/C}\\)",
     "This is \\(k_e\\lambda/r\\) without the 2. The law of the rod is \\(E=2k_e\\lambda/r\\)."
    ],
    [
     "\\(360\\ \\mathrm{N/C}\\)",
     "This divides by \\(r^2\\). For a rod the field falls as \\(1/r\\), not \\(1/r^2\\)."
    ],
    [
     "\\(45\\ \\mathrm{N/C}\\)",
     "This multiplies by 0.50 when it should divide by it: \\(2k_e\\lambda=89.9\\), then divided by 0.50."
    ],
    [
     "\\(180\\ \\mathrm{N/C}\\)",
     "Correct. For a very long rod use the line-charge law: \\(E=2k_e\\lambda/r=2(8.99\\times10^9)(5\\times10^{-9})/0.50=180\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The distance from the charge is doubled in three cases: (1) outside a charged sphere, from its centre, (2) near an infinite rod, (3) near an infinite sheet. The field becomes, in order:",
   "o": [
    [
     "\\(\\tfrac14,\\ \\tfrac14,\\ \\tfrac14\\) of its value",
     "The inverse square is only for the sphere (and a point charge). The rod and the sheet have other laws."
    ],
    [
     "\\(\\tfrac12,\\ \\tfrac14,\\ 1\\) of its value",
     "The sphere and the rod are exchanged. The sphere goes as \\(1/r^2\\) and the rod as \\(1/r\\)."
    ],
    [
     "\\(\\tfrac14,\\ \\tfrac12,\\ 1\\) of its value",
     "Correct. Sphere \\(1/r^2\\), rod \\(1/r\\), and the sheet \\(\\sigma/2\\varepsilon_0\\) has no distance in it."
    ],
    [
     "\\(\\tfrac14,\\ \\tfrac12,\\ \\tfrac12\\) of its value",
     "The first two are right, but the field of an infinite sheet does not change with distance."
    ]
   ],
   "a": 2
  },
  {
   "q": "A thin infinite insulating sheet has \\(\\sigma=1.77\\times10^{-8}\\ \\mathrm{C/m^2}\\). What is the field near it?",
   "o": [
    [
     "\\(1000\\ \\mathrm{N/C}\\)",
     "Correct. The flux leaves through two ends, so \\(E=\\sigma/2\\varepsilon_0=1.77\\times10^{-8}/(1.77\\times10^{-11})=1000\\)."
    ],
    [
     "\\(2000\\ \\mathrm{N/C}\\)",
     "This is \\(\\sigma/\\varepsilon_0\\), the law of a conducting plate. For an insulating sheet the flux leaves through two ends."
    ],
    [
     "\\(500\\ \\mathrm{N/C}\\)",
     "This divides by 2 twice. The factor 2 appears once, from the two ends of the cylinder."
    ],
    [
     "\\(159\\ \\mathrm{N/C}\\)",
     "This is \\(k_e\\sigma\\). For a sheet the constant is \\(1/2\\varepsilon_0\\), and \\(k_e\\) alone is not enough."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two parallel conducting plates of area \\(200\\ \\mathrm{cm^2}\\) carry charges \\(+3.54\\ \\mathrm{nC}\\) and \\(-3.54\\ \\mathrm{nC}\\). What is the field between them?",
   "o": [
    [
     "\\(1\\times10^4\\ \\mathrm{N/C}\\)",
     "This uses \\(\\sigma/2\\varepsilon_0\\). Between two opposite conducting plates the field is \\(\\sigma/\\varepsilon_0\\)."
    ],
    [
     "\\(2\\times10^4\\ \\mathrm{N/C}\\)",
     "Correct. First the charge per unit area, \\(\\sigma=3.54\\times10^{-9}/0.02=1.77\\times10^{-7}\\), then \\(E=\\sigma/\\varepsilon_0=2\\times10^4\\)."
    ],
    [
     "\\(4\\times10^4\\ \\mathrm{N/C}\\)",
     "This adds \\(\\sigma/\\varepsilon_0\\) for each plate. The value \\(\\sigma/\\varepsilon_0\\) is already the total field between them."
    ],
    [
     "Zero",
     "Zero would need charges of the same sign and size. Here the fields of the two plates add between them."
    ]
   ],
   "a": 1
  },
  {
   "q": "The net flux through a closed box is \\(-4.0\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\). What is the net charge inside?",
   "o": [
    [
     "\\(+3.54\\ \\mathrm{\\mu C}\\)",
     "The size is right, but negative flux means that lines enter the box, so the net charge is negative."
    ],
    [
     "\\(-44.5\\ \\mathrm{\\mu C}\\)",
     "This divides the flux by \\(k_e\\). Gauss's law gives \\(q=\\varepsilon_0\\Phi_E\\)."
    ],
    [
     "\\(-0.282\\ \\mathrm{\\mu C}\\)",
     "This divides by an extra \\(4\\pi\\). Gauss's law has \\(\\varepsilon_0\\) alone, without \\(4\\pi\\)."
    ],
    [
     "\\(-3.54\\ \\mathrm{\\mu C}\\)",
     "Correct. Gauss's law gives the charge with its sign: \\(q_{in}=\\varepsilon_0\\Phi_E=(8.85\\times10^{-12})(-4.0\\times10^5)=-3.54\\times10^{-6}\\ \\mathrm C\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Charges of \\(+3\\ \\mathrm{\\mu C}\\) and \\(-5\\ \\mathrm{\\mu C}\\) are inside a closed surface, and a charge of \\(+4\\ \\mathrm{\\mu C}\\) is outside it. The net flux through the surface is:",
   "o": [
    [
     "\\(+2.26\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\)",
     "This includes the outside charge: 3 - 5 + 4 = +2 µC. A charge outside gives zero net flux."
    ],
    [
     "\\(+9.04\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\)",
     "This adds 3 + 5 = 8 µC without the sign. The negative charge must be subtracted."
    ],
    [
     "\\(-2.26\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\)",
     "Correct. Only the two inside charges count: \\(q_{in}=3-5=-2\\ \\mathrm{\\mu C}\\), and \\(-2\\times10^{-6}/8.85\\times10^{-12}=-2.26\\times10^5\\)."
    ],
    [
     "\\(+4.52\\times10^5\\ \\mathrm{N\\cdot m^2/C}\\)",
     "This uses only the outside charge of 4 µC, which is the one charge that must be left out."
    ]
   ],
   "a": 2
  },
  {
   "q": "A point charge is at the centre of a cube, and the flux through <b>one face</b> is \\(\\Phi\\). What is the charge?",
   "o": [
    [
     "\\(6\\varepsilon_0\\Phi\\)",
     "Correct. The six faces share the flux equally, so the total is \\(6\\Phi=q/\\varepsilon_0\\)."
    ],
    [
     "\\(\\varepsilon_0\\Phi\\)",
     "This treats the flux of one face as the total flux. Gauss's law needs the whole closed surface."
    ],
    [
     "\\(\\varepsilon_0\\Phi/6\\)",
     "This divides by 6 when it should multiply: the total flux is larger than the flux of one face."
    ],
    [
     "\\(6\\Phi/\\varepsilon_0\\)",
     "This puts \\(\\varepsilon_0\\) in the wrong place. From \\(6\\Phi=q/\\varepsilon_0\\) we multiply by \\(\\varepsilon_0\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "A solid insulating sphere of radius \\(a\\) carries \\(Q\\) uniformly in its volume. How much charge is inside a concentric sphere of radius \\(a/2\\)?",
   "o": [
    [
     "\\(Q/2\\)",
     "This takes the ratio of the radii. Charge spread in a volume follows the ratio of the volumes."
    ],
    [
     "\\(Q/4\\)",
     "This takes the ratio of the surface areas. The charge fills the volume, not only a surface."
    ],
    [
     "\\(Q\\)",
     "All of Q is enclosed only when r is equal to a or larger. At half the radius part of it is outside."
    ],
    [
     "\\(Q/8\\)",
     "Correct. \\(q_{in}=Q\\,r^3/a^3=Q(1/2)^3=Q/8\\), because the charge follows the volume."
    ]
   ],
   "a": 3
  },
  {
   "q": "A gaussian sphere is centred on a point charge. Its radius is doubled. What happens to the field at its surface and to the flux through it?",
   "o": [
    [
     "Both become one quarter",
     "The field does become one quarter, but the area becomes four times larger, so the flux stays the same."
    ],
    [
     "The field becomes one quarter, and the flux is unchanged",
     "Correct. \\(E\\propto1/r^2\\) and \\(A\\propto r^2\\), so the product \\(EA=q/\\varepsilon_0\\) is constant."
    ],
    [
     "The field is unchanged, and the flux becomes four times larger",
     "This uses only the growth of the area. The field of a point charge gets weaker with distance."
    ],
    [
     "Both are unchanged, because the charge is the same",
     "The flux is unchanged for that reason, but the field at a farther point is weaker, as \\(1/r^2\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "Gauss's law is applied to an infinite charged rod with a gaussian cylinder around it. Which part of the cylinder gives <b>no</b> flux?",
   "o": [
    [
     "The curved surface",
     "All the flux passes there: the field is radial, parallel to \\(d\\vec A\\), and the area is \\(2\\pi r\\ell\\)."
    ],
    [
     "The half of the curved surface behind the rod",
     "The field points outward on every side of the rod, so every part of the curved surface gives positive flux."
    ],
    [
     "The two flat ends",
     "Correct. The field is radial, so it is perpendicular to \\(d\\vec A\\) of the ends and \\(\\cos90^\\circ=0\\)."
    ],
    [
     "No part: every part of it gives flux",
     "For the ends the angle is \\(90^\\circ\\), so they give zero. The flat ends count for a sheet of charge, not for a rod."
    ]
   ],
   "a": 2
  }
 ],
 "4": [
  {
   "q": "A 2.0 µF and a 4.0 µF capacitor are in parallel, and the pair is in series with a 3.0 µF capacitor. The whole network is connected to 18 V. The charge on the 4.0 µF capacitor is:",
   "o": [
    [
     "72 µC",
     "This is \\(4.0\\times18\\). The pair does not get the full 18 V, because the 3.0 µF in series takes part of it."
    ],
    [
     "24 µC",
     "Correct. \\(C_{eq}=\\frac{6\\times3}{9}=2.0\\) µF, \\(Q=36\\) µC, the pair has \\(36/6=6.0\\) V, so \\(Q_4=4.0\\times6.0=24\\) µC."
    ],
    [
     "36 µC",
     "This is the total charge, which is on the 3.0 µF capacitor. The parallel pair shares it."
    ],
    [
     "12 µC",
     "This is the charge on the 2.0 µF capacitor: \\(2.0\\times6.0\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "You have three 6.0 µF capacitors. Which connection gives an equivalent capacitance of 9.0 µF?",
   "o": [
    [
     "All three in series",
     "Three equal capacitors in series give \\(6.0/3=2.0\\) µF."
    ],
    [
     "All three in parallel",
     "In parallel the capacitances simply add: \\(3\\times6.0=18\\) µF."
    ],
    [
     "Two in parallel, then the third in series with the pair",
     "The parallel pair is 12 µF, and in series with the third it gives \\(\\frac{12\\times6}{18}=4.0\\) µF."
    ],
    [
     "Two in series, then the third in parallel with them",
     "Correct. The series pair is 3.0 µF, and \\(3.0+6.0=9.0\\) µF."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two capacitors have an equivalent capacitance of 10.0 µF in parallel and 2.10 µF in series. The two capacitances are:",
   "o": [
    [
     "3.00 µF and 7.00 µF",
     "Correct. The sum is 10.0 µF and product over sum is \\(\\frac{3\\times7}{10}=2.10\\) µF."
    ],
    [
     "4.00 µF and 6.00 µF",
     "The sum is right, but in series they give \\(24/10=2.40\\) µF."
    ],
    [
     "2.00 µF and 8.00 µF",
     "The sum is right, but in series they give \\(16/10=1.60\\) µF."
    ],
    [
     "5.00 µF and 5.00 µF",
     "Two equal capacitors of 5.00 µF give \\(5.00/2=2.50\\) µF in series."
    ]
   ],
   "a": 0
  },
  {
   "q": "A parallel-plate capacitor is charged to 100 V and then disconnected from the battery. Its plates are pushed together until the separation is half. The potential difference is now:",
   "o": [
    [
     "100 V",
     "The voltage is held fixed only while the battery is connected. Here it is the charge that is fixed."
    ],
    [
     "200 V",
     "The capacitance doubled, it was not halved, so \\(Q/C\\) goes down, not up."
    ],
    [
     "50 V",
     "Correct. Q is fixed and C is doubled, so \\(\\Delta V=Q/C\\) is halved. Also \\(\\Delta V=Ed\\) with the same E and half the d."
    ],
    [
     "25 V",
     "This halves the voltage twice. Only one quantity, the separation, was changed, and only by a factor of 2."
    ]
   ],
   "a": 2
  },
  {
   "q": "A parallel-plate capacitor stays connected to its battery while the plate separation is doubled. What happens?",
   "o": [
    [
     "The charge stays the same and the voltage is doubled",
     "This describes an isolated capacitor. With the battery connected the voltage cannot change."
    ],
    [
     "The voltage stays the same and the charge is halved",
     "Correct. The battery fixes \\(\\Delta V\\), C becomes half, and \\(Q=C\\Delta V\\) becomes half."
    ],
    [
     "The voltage stays the same and the charge is doubled",
     "The charge follows the capacitance, and a larger separation makes C smaller, not larger."
    ],
    [
     "Both the voltage and the charge are halved",
     "The charge is halved, but the voltage is still the voltage of the battery."
    ]
   ],
   "a": 1
  },
  {
   "q": "What plate area is needed for an air-filled parallel-plate capacitor of 8.85 pF with a plate separation of 2.0 mm?",
   "o": [
    [
     "\\(2.0\\times10^{-3}\\ \\mathrm{m^2}\\)",
     "Correct. Solve \\(C=\\varepsilon_0A/d\\) for the area, with d in metres: \\(A=\\frac{Cd}{\\varepsilon_0}=\\frac{(8.85\\times10^{-12})(2.0\\times10^{-3})}{8.85\\times10^{-12}}=2.0\\times10^{-3}\\ \\mathrm{m^2}\\)."
    ],
    [
     "\\(2.0\\ \\mathrm{m^2}\\)",
     "The separation was used as 2.0, in millimetres. It must be \\(2.0\\times10^{-3}\\) m."
    ],
    [
     "\\(5.0\\times10^{2}\\ \\mathrm{m^2}\\)",
     "This is \\(C/(\\varepsilon_0d)\\): dividing by the separation where it should be multiplied."
    ],
    [
     "\\(1.0\\times10^{-3}\\ \\mathrm{m^2}\\)",
     "This area gives only 4.43 pF at 2.0 mm, half of the wanted capacitance."
    ]
   ],
   "a": 0
  },
  {
   "q": "A capacitor is being charged by a battery. The movement of electrons onto the plate joined to the negative terminal stops when:",
   "o": [
    [
     "the plate has no more free electrons to receive",
     "The plate receives electrons from the wire. The limit is set by the potential, not by a shortage of electrons."
    ],
    [
     "the two plates have charges of the same sign",
     "The plates always have opposite signs: one gains electrons and the other loses them."
    ],
    [
     "the capacitance has reached zero",
     "The capacitance is set by A, d and the material. It does not change while the capacitor is charging."
    ],
    [
     "the plate, the wire and the terminal are at the same potential",
     "Correct. Then there is no field in the wire, so no force moves the electrons any more."
    ]
   ],
   "a": 3
  },
  {
   "q": "The plates of an air-filled capacitor each have an area of 0.020 m² and are 2.0 mm apart. The charge is \\(1.77\\times10^{-8}\\) C. The potential difference between the plates is:",
   "o": [
    [
     "\\(1.0\\times10^{5}\\ \\mathrm V\\)",
     "This number is the electric field \\(E=Q/\\varepsilon_0A\\) in V/m. It still has to be multiplied by d."
    ],
    [
     "\\(200\\ \\mathrm V\\)",
     "Correct. Find the field first, then multiply by d in metres: \\(E=\\frac{1.77\\times10^{-8}}{(8.85\\times10^{-12})(0.020)}=1.0\\times10^5\\) V/m, and \\(\\Delta V=Ed=(10^5)(2.0\\times10^{-3})=200\\) V."
    ],
    [
     "\\(2.0\\times10^{5}\\ \\mathrm V\\)",
     "This multiplies the field by 2.0, the separation in millimetres, without changing it to metres."
    ],
    [
     "\\(5.0\\times10^{7}\\ \\mathrm V\\)",
     "This divides the field by the separation. For a uniform field \\(\\Delta V=Ed\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a circuit diagram the shorter line of the battery symbol marks the positive terminal.",
   "o": [
    [
     "True",
     "It is the other way round: the positive terminal is indicated by the longer line."
    ],
    [
     "False",
     "Correct. The longer line is the positive terminal and the shorter one is the negative."
    ]
   ],
   "a": 1
  },
  {
   "q": "Four identical capacitors are connected first in parallel and then in series. The equivalent capacitance in parallel divided by that in series is:",
   "o": [
    [
     "4",
     "This is \\(4C\\) divided by \\(C\\). In series the value is \\(C/4\\), not \\(C\\)."
    ],
    [
     "1/16",
     "This is the ratio turned over, series divided by parallel."
    ],
    [
     "8",
     "This adds the two factors of 4. They must be multiplied, because \\(4C\\) is divided by \\(C/4\\)."
    ],
    [
     "16",
     "Correct. Parallel gives 4C and series gives C/4, so \\(\\frac{4C}{C/4}=16\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Between a and b there is a 14 µF capacitor followed in series by a group of two parallel branches. The first branch is 12 µF in series with 6.0 µF, the second branch is 3.0 µF. The equivalent capacitance is:",
   "o": [
    [
     "21 µF",
     "This adds the 14 µF to the 7.0 µF group. They are in series, so the result must be less than 7.0 µF."
    ],
    [
     "8.4 µF",
     "This adds 12 and 6.0 as if they were in parallel, \\(18+3=21\\), then combines 21 with 14 in series."
    ],
    [
     "4.7 µF",
     "Correct. Work from the inside: \\(12\\times6/18=4.0\\), then \\(4.0+3.0=7.0\\), then \\(\\frac{7\\times14}{21}=4.67\\) µF."
    ],
    [
     "1.5 µF",
     "This puts all four in one series chain. The 3.0 µF is a separate branch in parallel with the 12 and 6.0."
    ]
   ],
   "a": 2
  },
  {
   "q": "In a series combination the capacitor with the smallest capacitance has the largest potential difference across it.",
   "o": [
    [
     "True",
     "Correct. The charge Q is the same on all of them, and \\(\\Delta V=Q/C\\) is largest where C is smallest."
    ],
    [
     "False",
     "In Example 3.2 the same 28.8 µC gives 9.6 V on the 3.0 µF and only 1.2 V on the 24 µF, so the sentence is true."
    ]
   ],
   "a": 0
  }
 ],
 "5": [
  {
   "q": "The current entering a terminal is i = (6t² + 2t) A. The total charge that enters between t = 0 and t = 3 s is:",
   "o": [
    [
     "60 C",
     "This is the value of i at t = 3 s, \\(54+6=60\\ \\mathrm{A}\\). A charge needs the integral over time."
    ],
    [
     "38 C",
     "This is the derivative \\(12t+2\\) at 3 s. Differentiation goes from charge to current, not back."
    ],
    [
     "63 C",
     "Correct. Integrate the current over the interval: \\(Q=\\left[2t^3+t^2\\right]_0^3=54+9=63\\ \\mathrm{C}\\)."
    ],
    [
     "180 C",
     "This multiplies the final current 60 A by 3 s. \\(Q=It\\) is allowed only when the current is constant."
    ]
   ],
   "a": 2
  },
  {
   "q": "A wire has resistance R. A second wire of the same material is twice as long and has half the diameter. Its resistance is:",
   "o": [
    [
     "8R",
     "Correct. Half the diameter gives a quarter of the area (×4) and double the length gives ×2, so ×8 in total."
    ],
    [
     "4R",
     "This takes the area as halved (×2) with the length (×2). The area depends on the square of the diameter."
    ],
    [
     "2R",
     "This counts only the longer length. The thinner wire also has a smaller area, which raises the resistance more."
    ],
    [
     "R/2",
     "This multiplies by the area instead of dividing: \\(2\\times\\frac14\\). In \\(R=\\rho l/A\\) the area is in the denominator."
    ]
   ],
   "a": 0
  },
  {
   "q": "A material has a resistivity of 2.5 × 10⁻⁸ Ω·m. Its conductivity is:",
   "o": [
    [
     "\\(2.5\\times10^{8}\\ \\mathrm{(\\Omega\\cdot m)^{-1}}\\)",
     "Only the sign of the power was changed. The number 2.5 must be inverted too: 1/2.5 = 0.4."
    ],
    [
     "\\(4.0\\times10^{-7}\\ \\mathrm{(\\Omega\\cdot m)^{-1}}\\)",
     "The 2.5 was inverted, but the power of ten kept its negative sign. A good conductor has a large conductivity."
    ],
    [
     "\\(4.0\\times10^{7}\\ \\mathrm{\\Omega\\cdot m}\\)",
     "The number is right but the unit is that of resistivity. Conductivity is in the inverse of ohm·meter."
    ],
    [
     "\\(4.0\\times10^{7}\\ \\mathrm{(\\Omega\\cdot m)^{-1}}\\)",
     "Correct. Conductivity is the inverse of resistivity: \\(\\sigma=1/\\rho=1/(2.5\\times10^{-8})=4.0\\times10^{7}\\ \\mathrm{(\\Omega\\cdot m)^{-1}}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two identical resistors are connected first in series and then in parallel to the same ideal battery. The total power in the parallel case is:",
   "o": [
    [
     "twice the power in the series case",
     "The equivalent resistance changes from 2R to R/2, a factor of 4, not 2."
    ],
    [
     "four times the power in the series case",
     "Correct. \\(P=\\Delta V^2/R_{eq}\\): parallel gives \\(2\\Delta V^2/R\\), series gives \\(\\Delta V^2/2R\\), a ratio of 4."
    ],
    [
     "the same as in the series case",
     "The battery voltage is the same, but the total current is not, so the power cannot be equal."
    ],
    [
     "one quarter of the power in the series case",
     "This is the ratio upside down. A smaller \\(R_{eq}\\) on the same voltage draws more current and more power."
    ]
   ],
   "a": 1
  },
  {
   "q": "A 2.0 Ω resistor is in series with a parallel pair of 3.0 Ω and 6.0 Ω, and 12 V is applied to the whole. The current in the 6.0 Ω resistor is:",
   "o": [
    [
     "3.0 A",
     "This is the total current, \\(12/4.0\\), which flows in the 2.0 Ω. At the junction it splits."
    ],
    [
     "1.0 A",
     "Correct. \\(R_{eq}=2.0+2.0=4.0\\ \\mathrm{\\Omega}\\), \\(I=3.0\\ \\mathrm{A}\\), the pair has 6.0 V, so \\(6.0/6.0=1.0\\ \\mathrm{A}\\)."
    ],
    [
     "2.0 A",
     "This is the current in the 3.0 Ω branch, \\(6.0/3.0\\). The larger resistor takes the smaller current."
    ],
    [
     "1.5 A",
     "This splits 3.0 A equally, which is right only when the two parallel resistors are equal."
    ]
   ],
   "a": 1
  },
  {
   "q": "A battery of emf 9.0 V and internal resistance 0.50 Ω feeds a 4.0 Ω load. The power lost inside the battery is:",
   "o": [
    [
     "16 W",
     "This is \\(I^2R=2.0^2\\times4.0\\), the power delivered to the load, not the part lost inside."
    ],
    [
     "18 W",
     "This is \\(I\\varepsilon=2.0\\times9.0\\), the total output of the battery. It includes the load's 16 W."
    ],
    [
     "2.0 W",
     "Correct. The current is \\(I=9.0/4.5=2.0\\ \\mathrm{A}\\) and the internal loss is \\(I^2r=4.0\\times0.50=2.0\\ \\mathrm{W}\\)."
    ],
    [
     "162 W",
     "This is \\(\\varepsilon^2/r\\), as if the whole emf were across the internal resistance. That happens only in a short circuit."
    ]
   ],
   "a": 2
  },
  {
   "q": "True or False: when a real battery is connected to nothing, its terminal voltage equals its emf.",
   "o": [
    [
     "True",
     "Correct. With no current, \\(Ir=0\\) and \\(\\Delta V=\\varepsilon\\). The emf is the open-circuit voltage."
    ],
    [
     "False",
     "The internal resistance lowers the terminal voltage only when a current flows: the loss is \\(Ir\\), and here \\(I=0\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "You cross a 5.0 Ω resistor in the same direction as the 2.0 A current in it. By the lecture's sign convention the change in potential is:",
   "o": [
    [
     "−10 V",
     "Correct. Along the current the potential drops: \\(\\Delta V=-iR=-2.0\\times5.0=-10\\ \\mathrm{V}\\)."
    ],
    [
     "+10 V",
     "The size is right but the sign is for crossing against the current, from low to high potential."
    ],
    [
     "−2.5 V",
     "This divides 5.0 by 2.0. Ohm's law multiplies the current by the resistance: \\(iR=10\\ \\mathrm{V}\\)."
    ],
    [
     "0 V",
     "Zero is for an ideal wire with no resistance. A resistor carrying a current always has a voltage across it."
    ]
   ],
   "a": 0
  },
  {
   "q": "A phone battery is rated at 2.0 A·h. The charge it can move is:",
   "o": [
    [
     "2.0 C",
     "This drops the hour. An ampere-hour is an ampere flowing for 3600 seconds, not for one."
    ],
    [
     "120 C",
     "This changes the hour to 60, which is minutes. The ampere is a coulomb per second, so use 3600 s."
    ],
    [
     "1800 C",
     "This divides 3600 by 2.0. The charge is current times time, so multiply."
    ],
    [
     "7200 C",
     "Correct. One hour is 3600 s, and charge is current times time: \\(Q=It=2.0\\times3600=7200\\ \\mathrm{C}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Three lamps are connected in series to a battery and one of them burns out (its filament opens). What happens?",
   "o": [
    [
     "The other two become brighter",
     "That would need more current, but the only path is now broken and the current is zero."
    ],
    [
     "The other two go out",
     "Correct. In a series circuit there is one path, so one open device makes all devices inoperative."
    ],
    [
     "The other two stay exactly the same",
     "That is what happens in parallel, where every lamp has its own path to the battery."
    ],
    [
     "The battery drives the current through the broken lamp",
     "An open filament has a gap that carries no steady current, so the whole loop stops."
    ]
   ],
   "a": 1
  },
  {
   "q": "Resistors of 2.0 Ω, 4.0 Ω and 8.0 Ω are in parallel across 12 V. Which one receives the most power, and how much?",
   "o": [
    [
     "8.0 Ω, 18 W",
     "18 W is right for the 8.0 Ω, but it is the smallest of the three. In parallel power goes as 1/R."
    ],
    [
     "4.0 Ω, 36 W",
     "36 W is right for the 4.0 Ω, but the 2.0 Ω draws twice the current at the same voltage."
    ],
    [
     "2.0 Ω, 72 W",
     "Correct. \\(P=\\Delta V^2/R=144/2.0=72\\ \\mathrm{W}\\). In parallel the smallest resistor receives the most power."
    ],
    [
     "All the same, 126 W",
     "126 W is the total, \\(72+36+18\\). Equal voltage does not mean equal power when the resistances differ."
    ]
   ],
   "a": 2
  },
  {
   "q": "True or False: a battery supplies a constant current, whatever resistance is connected to it.",
   "o": [
    [
     "True",
     "Only the emf is constant. By \\(I=\\varepsilon/(R+r)\\) the current changes whenever the load R changes."
    ],
    [
     "False",
     "Correct. The current depends on the resistance connected to the battery. What stays constant is the emf."
    ]
   ],
   "a": 1
  }
 ],
 "6": [
  {
   "q": "Two batteries feed one resistor from the same node: 14 V through 2.0 Ω, and 12 V through 4.0 Ω (both positive plates toward the node). A 2.0 Ω resistor goes from the node back to the negative sides. The current in this last resistor is:",
   "o": [
    [
     "2.0 A",
     "This is the difference of the two battery currents, \\(3.0-1.0\\). Both enter the node, so they add."
    ],
    [
     "3.5 A",
     "This is \\(14/(2+2)\\), the left loop alone, with the 12 V battery ignored."
    ],
    [
     "4.0 A",
     "Correct. \\(I_1=(14-2I_3)/2\\), \\(I_2=(12-2I_3)/4\\) and \\(I_1+I_2=I_3\\) give \\(I_3=4.0\\ \\mathrm A\\). The two batteries send 3.0 A and 1.0 A into the node."
    ],
    [
     "3.3 A",
     "This is \\((14+12)/(2+4+2)\\), as if everything were one series loop. There are two loops here."
    ]
   ],
   "a": 2
  },
  {
   "q": "Three branches join the same two nodes. Top: 18 V and 4.0 Ω. Middle: 6.0 Ω and an ammeter that reads 2.0 A. Bottom: ε and 8.0 Ω. Both batteries send current into the left node, and the ammeter current leaves it. Then ε is:",
   "o": [
    [
     "12 V",
     "This is only the voltage of the middle branch, \\(2.0\\times6.0\\). The 8.0 Ω in the bottom branch also has a drop."
    ],
    [
     "16 V",
     "Correct. \\(I_1=(18-12)/4=1.5\\ \\mathrm A\\), \\(I_2=2.0-1.5=0.5\\ \\mathrm A\\), \\(\\varepsilon=12+0.5\\times8=16\\ \\mathrm V\\). The middle branch has 12 V across it."
    ],
    [
     "8.0 V",
     "This is \\(12-4\\). The battery must supply the drop in its own 8.0 Ω as well, so 4 V is added."
    ],
    [
     "28 V",
     "This uses the ammeter's 2.0 A in the bottom resistor. The bottom branch carries only 0.5 A."
    ]
   ],
   "a": 1
  },
  {
   "q": "A 20 V battery is in series with 4.0 Ω and 6.0 Ω. A 5.0 µF capacitor is connected across the 6.0 Ω. In the steady state its charge is:",
   "o": [
    [
     "100 µC",
     "This puts the full 20 V on the capacitor. It has only the voltage of the resistor it is connected across."
    ],
    [
     "40 µC",
     "This uses the 8 V of the 4.0 Ω resistor. The capacitor is across the other one."
    ],
    [
     "zero",
     "It is the current in the capacitor's branch that is zero. The capacitor itself is fully charged."
    ],
    [
     "60 µC",
     "Correct. \\(I=20/10=2.0\\ \\mathrm A\\), \\(V_C=2.0\\times6.0=12\\ \\mathrm V\\), \\(Q=5.0\\times12=60\\,\\mu\\mathrm C\\). No current goes into the full capacitor."
    ]
   ],
   "a": 3
  },
  {
   "q": "A 10 µF capacitor charges through 200 kΩ. How long does it take to reach 90% of its maximum charge?",
   "o": [
    [
     "4.6 s",
     "Correct. \\(\\tau=2.0\\ \\mathrm s\\) and \\(e^{-t/\\tau}=0.10\\), so \\(t=2.0\\ln10=4.6\\ \\mathrm s\\). At 90% charged, 10% is still missing."
    ],
    [
     "0.21 s",
     "This is \\(-2.0\\ln0.90\\), the time for a discharging capacitor to fall to 90%."
    ],
    [
     "1.8 s",
     "This is \\(0.90\\times2.0\\). Charging is exponential, so the time is not proportional to the percentage."
    ],
    [
     "2.0 s",
     "This is one time constant, when the charge is 63.2% of the maximum, not 90%."
    ]
   ],
   "a": 0
  },
  {
   "q": "A 24 V battery, an 8.0 kΩ resistor and an uncharged 5.0 µF capacitor are in series. Just after the switch is closed the current is:",
   "o": [
    [
     "zero",
     "This is the current after a very long time, when the capacitor is full. At the start it is at its largest."
    ],
    [
     "3.0 mA",
     "Correct. At \\(t=0\\) the capacitor has no voltage, so \\(I=\\varepsilon/R=24/8000=3.0\\ \\mathrm{mA}\\)."
    ],
    [
     "1.1 mA",
     "This is \\(3.0e^{-1}\\), the current after one time constant (40 ms)."
    ],
    [
     "0.12 mA",
     "This comes from \\(C\\varepsilon=120\\,\\mu\\mathrm C\\), which is the maximum charge, not a current."
    ]
   ],
   "a": 1
  },
  {
   "q": "A capacitor in a series RC circuit has reached 70% of its maximum charge. The current at that moment, as a percentage of the initial current, is:",
   "o": [
    [
     "70%",
     "This is the charge. The charge grows while the current falls, so they are not the same percentage."
    ],
    [
     "36.8%",
     "This is right only at \\(t=RC\\), when the charge is 63.2%. Here the charge is already 70%."
    ],
    [
     "100%",
     "The current is at 100% only at \\(t=0\\), when the capacitor is empty."
    ],
    [
     "30%",
     "Correct. \\(q/Q_{max}=1-e^{-t/RC}=0.70\\), so \\(e^{-t/RC}=0.30\\), and that is \\(I/I_0\\), the fraction of the first current."
    ]
   ],
   "a": 3
  },
  {
   "q": "A 2.0 µF capacitor discharges through R. Its voltage falls from 12 V to 3.0 V in 4.0 s. R is about:",
   "o": [
    [
     "1.4 MΩ",
     "Correct. \\(e^{-4/RC}=3/12\\), so \\(RC=4.0/\\ln4=2.89\\ \\mathrm s\\). One quarter of the voltage is left. Divide RC by C: \\(R=2.89/(2.0\\times10^{-6})=1.4\\times10^6\\,\\Omega\\)."
    ],
    [
     "2.0 MΩ",
     "This is \\(4.0/C\\): it takes the 4.0 s as the time constant. After one RC the voltage would be 4.4 V, not 3.0 V."
    ],
    [
     "7.0 MΩ",
     "This uses the charging form \\(1-e^{-t/RC}=0.25\\). The capacitor here is discharging."
    ],
    [
     "2.8 MΩ",
     "This multiplies by \\(\\ln4\\) instead of dividing: \\(4.0\\ln4/C\\). From \\(t=RC\\ln4\\), RC is \\(t/\\ln4\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "While a capacitor discharges, in one time constant it loses 36.8% of its initial charge.",
   "o": [
    [
     "True",
     "36.8% is what is left, not what is lost. The slide says that it loses 63.2% of its initial charge."
    ],
    [
     "False",
     "Correct. \\(q=Q_{max}e^{-1}=0.368\\,Q_{max}\\) is left, so 63.2% has been lost."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a circuit with several batteries and resistors you solve for the currents and one of them comes out as −3 A. What should you do?",
   "o": [
    [
     "Change the emf signs and solve again",
     "The emf signs come from the plates and were right. A negative answer is not a mistake."
    ],
    [
     "Drop the minus sign in the other equations",
     "The other equations were written for your arrow, so they need the value −3 with its sign."
    ],
    [
     "Keep it: the real direction is opposite to the arrow",
     "Correct. The size is 3 A, and the sign says only that the chosen direction was opposite to the real one."
    ],
    [
     "Set that current to zero",
     "Zero is for the branch of a fully charged capacitor. Here a real current of 3 A flows."
    ]
   ],
   "a": 2
  },
  {
   "q": "Going from a to b along a branch you cross a 5.0 Ω resistor in the direction of its 2.0 A current, then a 9.0 V battery from − to +. The value of \\(V_b-V_a\\) is:",
   "o": [
    [
     "+1.0 V",
     "The signs are reversed. The resistor gives −10 V and the battery +9.0 V, so the sum is negative."
    ],
    [
     "−1.0 V",
     "Correct. \\(V_b-V_a=-(2.0)(5.0)+9.0=-1.0\\ \\mathrm V\\), so a is slightly higher than b."
    ],
    [
     "+19 V",
     "This takes both as rises. Crossing a resistor with the current is a drop, \\(-IR\\)."
    ],
    [
     "−19 V",
     "This takes both as drops. From − to + the battery raises the potential by 9.0 V."
    ]
   ],
   "a": 1
  },
  {
   "q": "Five wires meet at a junction. Currents of 5.0 A and 2.0 A enter; currents of 3.0 A and 1.5 A leave. The fifth current is:",
   "o": [
    [
     "2.5 A, leaving",
     "Correct. In: 7.0 A. Out so far: 4.5 A. The missing 2.5 A must leave."
    ],
    [
     "2.5 A, entering",
     "With this the junction would receive 9.5 A and lose only 4.5 A. Charge cannot build up at a point."
    ],
    [
     "11.5 A, leaving",
     "This adds all four sizes without looking at which currents enter and which leave."
    ],
    [
     "1.5 A, entering",
     "This treats the 2.0 A as leaving: \\(3.0+1.5+2.0-5.0=1.5\\). The question says that it enters."
    ]
   ],
   "a": 0
  },
  {
   "q": "One loop has a 24 V battery and a 6.0 V battery that oppose each other, and a total resistance of 9.0 Ω. What happens at the 6.0 V battery?",
   "o": [
    [
     "It delivers 12 W",
     "The size is right, but the current is pushed into its positive plate by the 24 V battery, so it takes energy."
    ],
    [
     "It absorbs 20 W",
     "This adds the emfs, \\(30/9=3.3\\ \\mathrm A\\). The batteries oppose, so the net emf is 18 V."
    ],
    [
     "It delivers 48 W",
     "This is \\(24\\times2.0\\), the power that the 24 V battery delivers to the whole circuit."
    ],
    [
     "It absorbs 12 W",
     "Correct. \\(I=(24-6)/9=2.0\\ \\mathrm A\\) enters its + plate, so it is charged at \\(6.0\\times2.0=12\\ \\mathrm W\\)."
    ]
   ],
   "a": 3
  }
 ],
 "7": [
  {
   "q": "A proton and an electron move side by side with the same velocity, perpendicular to the same uniform field. The magnetic forces on them are:",
   "o": [
    [
     "equal in magnitude and opposite in direction",
     "Correct. \\(|q|\\), \\(v\\) and \\(B\\) are the same, so \\(|q|vB\\) is the same, and the opposite signs give opposite directions."
    ],
    [
     "equal in magnitude and in the same direction",
     "The magnitudes are equal, but the force on a negative charge is opposite to the force on a positive charge with the same velocity."
    ],
    [
     "larger on the proton, because its mass is larger",
     "The mass does not appear in \\(qvB\\sin\\theta\\). It matters for the acceleration \\(F/m\\), not for the force."
    ],
    [
     "larger on the electron, because it is lighter",
     "Being lighter gives the electron a larger acceleration and a smaller circle, but the force itself is the same size."
    ]
   ],
   "a": 0
  },
  {
   "q": "A proton (\\(m=1.67\\times10^{-27}\\ \\mathrm{kg}\\)) circles in a uniform field of 0.50 T. The time of one revolution is:",
   "o": [
    [
     "\\(2.09\\times10^{-8}\\ \\mathrm{s}\\)",
     "This is \\(m/(qB)=1/\\omega\\). The factor \\(2\\pi\\) for one full revolution is missing."
    ],
    [
     "\\(4.79\\times10^{7}\\ \\mathrm{s}\\)",
     "This number is \\(qB/m\\), the angular speed in rad/s. It is not a time; 47.9 million seconds is over a year."
    ],
    [
     "\\(1.31\\times10^{-7}\\ \\mathrm{s}\\)",
     "Correct. The period needs only the mass, the charge and the field: \\(T=\\frac{2\\pi m}{qB}=\\frac{2\\pi(1.67\\times10^{-27})}{(1.6\\times10^{-19})(0.50)}\\). The speed is not needed."
    ],
    [
     "It cannot be found without the speed",
     "The speed cancels: \\(T=2\\pi r/v\\) and \\(r\\) is proportional to \\(v\\), which leaves \\(T=2\\pi m/(qB)\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "A proton is accelerated from rest through 1000 V and then enters a 0.20 T field perpendicular to its velocity. The radius of its path is:",
   "o": [
    [
     "1.62 cm",
     "This comes from \\(mv^2=q\\Delta V\\), without the \\(\\tfrac12\\) in the kinetic energy, so the speed is too small."
    ],
    [
     "2.28 cm",
     "Correct. First the speed from the energy, \\(v=\\sqrt{2q\\Delta V/m}=4.38\\times10^5\\ \\mathrm{m/s}\\), then the radius \\(r=mv/(qB)=0.0228\\ \\mathrm{m}\\)."
    ],
    [
     "0.053 cm",
     "This uses the electron mass \\(9.11\\times10^{-31}\\ \\mathrm{kg}\\) in both steps. The particle is a proton."
    ],
    [
     "1.14 cm",
     "This is half of the right radius, which would be the answer for a field of 0.40 T."
    ]
   ],
   "a": 1
  },
  {
   "q": "A vertical wire hangs between the poles of a magnet. The field is into the page and the current flows downward. The wire deflects:",
   "o": [
    [
     "to the left",
     "This is the case of an upward current in the lecture figure. Reversing the current reverses the force."
    ],
    [
     "out of the page, toward you",
     "This is along the line of the field. The force on a wire is perpendicular to the field, so it stays in the page."
    ],
    [
     "not at all, it stays vertical",
     "It stays vertical only when the current is zero. Here the current is perpendicular to the field and the force is maximum."
    ],
    [
     "to the right",
     "Correct. Fingers down along the current, curl into the page, and the thumb points to the right."
    ]
   ],
   "a": 3
  },
  {
   "q": "A wire 1.2 m long is bent into one <b>square</b> turn and carries 2.0 A. Its magnetic moment is:",
   "o": [
    [
     "\\(0.18\\ \\mathrm{A\\cdot m^2}\\)",
     "Correct. The side is a quarter of the wire, \\(1.2/4=0.30\\ \\mathrm{m}\\), so \\(A=0.090\\ \\mathrm{m^2}\\), and \\(\\mu=IA=0.18\\ \\mathrm{A\\cdot m^2}\\)."
    ],
    [
     "\\(0.23\\ \\mathrm{A\\cdot m^2}\\)",
     "This is the moment if the same wire is bent into a circle, which encloses a larger area. The question says square."
    ],
    [
     "\\(2.88\\ \\mathrm{A\\cdot m^2}\\)",
     "This takes the whole length 1.2 m as the side of the square. The four sides share the 1.2 m."
    ],
    [
     "\\(0.60\\ \\mathrm{A\\cdot m^2}\\)",
     "This multiplies the current by the side, 0.30 m. The moment needs the area, \\(0.30^2\\ \\mathrm{m^2}\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The torque on a loop is half its maximum value. The angle between the field and the <b>normal</b> to the loop is:",
   "o": [
    [
     "\\(60^\\circ\\)",
     "\\(\\sin60^\\circ=0.87\\), so the torque would be 87% of the maximum. In this case \\(60^\\circ\\) is the angle with the plane."
    ],
    [
     "\\(45^\\circ\\)",
     "Half of \\(90^\\circ\\) does not give half of the torque: \\(\\sin45^\\circ=0.71\\)."
    ],
    [
     "\\(30^\\circ\\)",
     "Correct. \\(\\tau=\\tau_{max}\\sin\\theta\\), so \\(\\sin\\theta=0.5\\) and \\(\\theta=30^\\circ\\) from the normal."
    ],
    [
     "\\(0^\\circ\\)",
     "Then the field is perpendicular to the plane of the loop, and the torque is zero, not half."
    ]
   ],
   "a": 2
  },
  {
   "q": "A proton moves at \\(3.0\\times10^6\\ \\mathrm{m/s}\\) in a circle of radius 10 cm perpendicular to a uniform field. The field is:",
   "o": [
    [
     "0.0031 T",
     "The radius was entered as 10 instead of 0.10, a mistake in changing centimetres to metres."
    ],
    [
     "0.16 T",
     "This uses 0.20 m, the diameter, for \\(r\\). The law \\(B=mv/(qr)\\) needs the radius."
    ],
    [
     "3.2 T",
     "This is \\(qr/(mv)\\), the fraction upside down. The mass and speed belong in the numerator."
    ],
    [
     "0.31 T",
     "Correct. Solve the radius law for the field: \\(B=\\frac{mv}{qr}=\\frac{(1.67\\times10^{-27})(3.0\\times10^6)}{(1.6\\times10^{-19})(0.10)}=0.313\\ \\mathrm{T}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A proton moves <b>into the page</b> (\\(-z\\)) in a field directed to the <b>right</b> (\\(+x\\)). The magnetic force on it is:",
   "o": [
    [
     "up the page (\\(+y\\))",
     "This is the direction for a proton coming out of the page, \\(\\hat k\\times\\hat i=+\\hat j\\), or for an electron going in."
    ],
    [
     "down the page (\\(-y\\))",
     "Correct. Fingers into the page, curl to the right, thumb down. \\((-\\hat k)\\times\\hat i=-\\hat j\\)."
    ],
    [
     "to the left (\\(-x\\))",
     "This is opposite to the field, on the line of the field. The force must be perpendicular to that line."
    ],
    [
     "zero",
     "The velocity is perpendicular to the field, so \\(\\sin90^\\circ=1\\) and the force is maximum, not zero."
    ]
   ],
   "a": 1
  },
  {
   "q": "Outside a bar magnet, the magnetic field lines leave the south pole and enter the north pole.",
   "o": [
    [
     "True",
     "The two poles are swapped here. A compass needle outside the magnet points away from the north pole."
    ],
    [
     "False",
     "Correct. Outside the magnet the lines leave the north pole and enter the south pole."
    ]
   ],
   "a": 1
  },
  {
   "q": "A charge moves perpendicular to a field and feels a force F. Its speed is doubled and the angle is changed to 30°. The new force is:",
   "o": [
    [
     "F/2",
     "This includes \\(\\sin30^\\circ=0.5\\) but forgets that the speed was doubled."
    ],
    [
     "2F",
     "This includes the doubled speed but keeps \\(\\sin90^\\circ=1\\) instead of \\(\\sin30^\\circ=0.5\\)."
    ],
    [
     "F",
     "Correct. \\(q(2v)B\\sin30^\\circ=2\\times0.5\\times qvB=F\\), so doubling the speed and halving the sine cancel."
    ],
    [
     "\\(1.73F\\)",
     "This is \\(2\\cos30^\\circ=1.73\\). The law has the sine of the angle, not the cosine."
    ]
   ],
   "a": 2
  },
  {
   "q": "Particle 2 has twice the charge and four times the mass of particle 1. Both move with the same speed perpendicular to the same field. The ratio of the radii \\(r_2/r_1\\) is:",
   "o": [
    [
     "2",
     "Correct. In \\(r=mv/(qB)\\) the mass multiplies by 4 and the charge divides by 2, so the ratio is \\(4/2=2\\)."
    ],
    [
     "8",
     "This multiplies the two factors. The charge is in the denominator of \\(r=mv/(qB)\\), so it divides."
    ],
    [
     "4",
     "This counts only the mass and forgets that the doubled charge halves the radius."
    ],
    [
     "1/2",
     "This is the ratio upside down. A heavier particle makes a larger circle, so particle 2 has the larger radius."
    ]
   ],
   "a": 0
  },
  {
   "q": "From \\(\\tau=\\mu B\\sin\\theta\\), the unit \\(\\mathrm{A\\cdot m^2}\\) is the same as:",
   "o": [
    [
     "\\(\\mathrm{N\\cdot m\\cdot T}\\)",
     "This multiplies torque by field. From \\(\\mu=\\tau/B\\) the tesla must be in the denominator."
    ],
    [
     "\\(\\mathrm{N/(A\\cdot m)}\\)",
     "This is the tesla itself, the unit of the field B and not of the magnetic moment."
    ],
    [
     "\\(\\mathrm{N/T}\\)",
     "This is force over field, which gives \\(\\mathrm{A\\cdot m}\\), the unit of \\(IL\\). One more metre is needed."
    ],
    [
     "\\(\\mathrm{N\\cdot m/T}\\)",
     "Correct. The moment is torque divided by field, \\(\\mu=\\tau/B\\), and \\(\\frac{\\mathrm{N\\cdot m}}{\\mathrm{N/(A\\cdot m)}}=\\mathrm{A\\cdot m^2}\\)."
    ]
   ],
   "a": 3
  }
 ],
 "8": [
  {
   "q": "A solenoid is a single layer of tightly wound wire of diameter 0.50 mm. What is the field inside when the current is 0.30 A?",
   "o": [
    [
     "\\(3.8\\times10^{-4}\\ \\mathrm{T}\\)",
     "Half the right value: 1000 turns per meter were used, as for a wire of 1 mm."
    ],
    [
     "\\(7.5\\times10^{-4}\\ \\mathrm{T}\\)",
     "Correct. The turns touch, so \\(n=\\frac{1}{0.50\\times10^{-3}}=2000\\) turns per meter and \\(B=4\\pi\\times10^{-7}\\times2000\\times0.30\\)."
    ],
    [
     "\\(7.5\\times10^{-7}\\ \\mathrm{T}\\)",
     "The diameter was left in millimeters (n = 1/0.50 = 2). It must be in meters."
    ],
    [
     "\\(7.5\\times10^{-2}\\ \\mathrm{T}\\)",
     "The power of ten is wrong: \\(10^{-7}\\times10^{3}\\) gives \\(10^{-4}\\), so the field cannot be this big."
    ]
   ],
   "a": 1
  },
  {
   "q": "Both the number of turns and the length of a solenoid are doubled while the current stays the same. The field inside:",
   "o": [
    [
     "doubles",
     "It would double if only the number of turns were doubled with the same length."
    ],
    [
     "becomes four times larger",
     "Doubling N multiplies B by 2, but doubling L divides it by 2. Together they give \\(2\\times\\frac12=1\\), not 4."
    ],
    [
     "becomes one half",
     "It would be half if only the length were doubled with the same turns."
    ],
    [
     "does not change",
     "Correct. \\(B=\\mu_0\\frac NLI\\) depends on the ratio \\(N/L\\), and \\(\\frac{2N}{2L}=\\frac NL\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The same number of turns is squeezed into half the length, and the current is tripled. The field inside the solenoid becomes:",
   "o": [
    [
     "1.5 times the old value",
     "The length was treated as if B were proportional to L. B is inversely proportional to L."
    ],
    [
     "3 times the old value",
     "This counts the current only. Halving the length also doubles the turns per meter."
    ],
    [
     "6 times the old value",
     "Correct. Half the length doubles \\(n\\) and the current gives a factor 3: \\(2\\times3=6\\)."
    ],
    [
     "5 times the old value",
     "The factors 2 and 3 were added. Factors in a product must be multiplied."
    ]
   ],
   "a": 2
  },
  {
   "q": "A field of 6.0 mT is needed inside a solenoid 30 cm long that carries 1.5 A. About how many turns must it have?",
   "o": [
    [
     "955",
     "Correct. Solve for the total number of turns, in tesla and meters: \\(N=\\frac{BL}{\\mu_0I}=\\frac{6.0\\times10^{-3}\\times0.30}{4\\pi\\times10^{-7}\\times1.5}=955\\)."
    ],
    [
     "3183",
     "This is the number of turns per meter, n. Multiply it by the length 0.30 m to get N."
    ],
    [
     "1432",
     "The current was forgotten in the denominator, as if it were 1 A."
    ],
    [
     "477",
     "The answer was halved. That factor of 2 belongs to loops, not to the solenoid."
    ]
   ],
   "a": 0
  },
  {
   "q": "A proton moves along the x axis. At a point that lies on the x axis ahead of it, the magnetic field of the proton is:",
   "o": [
    [
     "at its maximum",
     "The field is largest at the side, where \\(\\varphi=90^\\circ\\), not ahead of the charge."
    ],
    [
     "zero",
     "Correct. The point is on the line of motion, so \\(\\varphi=0\\) and \\(\\sin\\varphi=0\\)."
    ],
    [
     "in the direction of the velocity",
     "\\(\\vec B\\) is always perpendicular to \\(\\vec v\\) here, because it comes from \\(\\vec v\\times\\hat r\\)."
    ],
    [
     "opposite to the velocity",
     "The field lines are circles around the line of motion, so B is never along that line."
    ]
   ],
   "a": 1
  },
  {
   "q": "The field 4.0 cm from a long straight wire is \\(6.0\\times10^{-5}\\ \\mathrm{T}\\). What is it 12 cm from the same wire?",
   "o": [
    [
     "\\(6.7\\times10^{-6}\\ \\mathrm{T}\\)",
     "The inverse square was used (divided by 9). A long wire follows 1/r."
    ],
    [
     "\\(1.8\\times10^{-4}\\ \\mathrm{T}\\)",
     "The field was multiplied by 3. It must become weaker when we go away from the wire."
    ],
    [
     "\\(2.0\\times10^{-5}\\ \\mathrm{T}\\)",
     "Correct. \\(B\\propto\\frac1r\\): three times the distance gives one third of the field."
    ],
    [
     "\\(3.0\\times10^{-5}\\ \\mathrm{T}\\)",
     "The field was divided by 2, but 12 cm is three times 4.0 cm, not twice."
    ]
   ],
   "a": 2
  },
  {
   "q": "Two long parallel wires attract with a certain force per meter. Both currents are doubled and the distance between the wires is halved. The force per meter becomes:",
   "o": [
    [
     "2 times larger",
     "This counts the distance only. The two doubled currents give another factor of 4."
    ],
    [
     "4 times larger",
     "This counts the two currents only. Halving the distance doubles the force again."
    ],
    [
     "16 times larger",
     "The distance was squared. The force between long wires goes as \\(1/r\\), so half the distance gives 2, not 4."
    ],
    [
     "8 times larger",
     "Correct. The currents give 4 and the distance gives 2: \\(\\frac{(2I_1)(2I_2)}{r/2}=8\\,\\frac{I_1I_2}{r}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "One circular loop of radius 3.0 cm carries 5.0 A. What is the field on its axis, 4.0 cm from the center?",
   "o": [
    [
     "\\(1.05\\times10^{-4}\\ \\mathrm{T}\\)",
     "This is the field at the center, \\(\\frac{\\mu_0I}{2a}\\). On the axis away from the center it is weaker."
    ],
    [
     "\\(2.3\\times10^{-5}\\ \\mathrm{T}\\)",
     "Correct. Use the formula for the axis of a loop: \\(B=\\frac{\\mu_0Ia^2}{2(x^2+a^2)^{3/2}}\\) with \\((x^2+a^2)^{1/2}=0.050\\ \\mathrm{m}\\) gives \\(2.26\\times10^{-5}\\ \\mathrm{T}\\)."
    ],
    [
     "\\(3.8\\times10^{-5}\\ \\mathrm{T}\\)",
     "The factor \\(\\frac{a^2}{x^2+a^2}\\) was used. The denominator has the power \\(\\frac32\\), so one more factor 0.6 is needed."
    ],
    [
     "\\(6.3\\times10^{-5}\\ \\mathrm{T}\\)",
     "The power \\(\\frac12\\) was used instead of \\(\\frac32\\) in the denominator."
    ]
   ],
   "a": 1
  },
  {
   "q": "Two parallel wires 5.0 cm apart carry 20 A and 15 A in opposite directions. What force acts on a 2.0 m length of one wire?",
   "o": [
    [
     "\\(2.4\\times10^{-3}\\ \\mathrm{N}\\), away from the other wire",
     "Correct. \\(F=\\frac{2\\times10^{-7}\\times20\\times15}{0.050}\\times2.0=2.4\\times10^{-3}\\ \\mathrm{N}\\), and opposite currents repel."
    ],
    [
     "\\(2.4\\times10^{-3}\\ \\mathrm{N}\\), toward the other wire",
     "The size is right, but attraction happens only when the currents have the same direction."
    ],
    [
     "\\(1.2\\times10^{-3}\\ \\mathrm{N}\\), away from the other wire",
     "This is the force on one meter. It must still be multiplied by the length 2.0 m."
    ],
    [
     "\\(2.4\\times10^{-5}\\ \\mathrm{N}\\), away from the other wire",
     "The distance was used as 5.0 instead of 0.050 m, a hundred times too large."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two very long parallel wires, 1 m apart in empty space, carry 1 A each. The force on each meter of wire is:",
   "o": [
    [
     "\\(4\\pi\\times10^{-7}\\ \\mathrm{N}\\)",
     "This is the number of \\(\\mu_0\\). It still has to be divided by \\(2\\pi r\\)."
    ],
    [
     "\\(1\\times10^{-7}\\ \\mathrm{N}\\)",
     "This is \\(\\frac{\\mu_0}{4\\pi}\\), from the moving-charge formula. The wires have \\(\\frac{\\mu_0}{2\\pi}\\)."
    ],
    [
     "\\(2\\times10^{-7}\\ \\mathrm{N}\\)",
     "Correct. This is exactly the definition of the ampere given in the book."
    ],
    [
     "\\(1\\ \\mathrm{N}\\)",
     "One newton is far too large. The force between ordinary currents is very small."
    ]
   ],
   "a": 2
  },
  {
   "q": "A long wire lies in the plane of the page and carries current to the right. The magnetic field at a point in the page above the wire is:",
   "o": [
    [
     "into the page",
     "That is the direction below the wire. Above it the fingers of the right hand come out."
    ],
    [
     "to the right, along the current",
     "The field of a wire is never along the current; its lines are circles around the wire."
    ],
    [
     "upward, away from the wire",
     "The electric field of a + line charge points away like this. Magnetic lines encircle the wire."
    ],
    [
     "out of the page",
     "Correct. With the right thumb along the current to the right, the fingers come out of the page above the wire."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two long parallel wires 10 cm apart carry 6.0 A and 4.0 A in the same direction. What is the field at the point halfway between them?",
   "o": [
    [
     "\\(8.0\\times10^{-6}\\ \\mathrm{T}\\)",
     "Correct. The fields \\(2.4\\times10^{-5}\\) and \\(1.6\\times10^{-5}\\ \\mathrm{T}\\) are opposite between the wires, so they are subtracted."
    ],
    [
     "\\(4.0\\times10^{-5}\\ \\mathrm{T}\\)",
     "The two fields were added. Between two currents in the same direction the fields are opposite."
    ],
    [
     "\\(4.0\\times10^{-6}\\ \\mathrm{T}\\)",
     "The distance 10 cm was used for each wire. The middle point is only 5.0 cm from each."
    ],
    [
     "zero",
     "It would be zero only if the two currents were equal. Here 6.0 A is stronger."
    ]
   ],
   "a": 0
  }
 ],
 "9": [
  {
   "q": "A rod 0.5 m long moves at 8 m/s perpendicular to its length and to a uniform field of 0.3 T. The potential difference between its ends is:",
   "o": [
    [
     "2.4 V",
     "This is \\(vB=2.4\\ \\mathrm{V/m}\\), the electric field inside the rod. Multiply by its length."
    ],
    [
     "1.2 V",
     "Correct. The motional emf uses field, length and speed: \\(\\Delta V=B\\ell v=0.3\\times0.5\\times8=1.2\\ \\mathrm{V}\\)."
    ],
    [
     "4.0 V",
     "This is \\(\\ell v\\) only. The field 0.3 T was left out."
    ],
    [
     "0.15 V",
     "This is \\(B\\ell\\) only. The speed 8 m/s was left out."
    ]
   ],
   "a": 1
  },
  {
   "q": "A coil of 100 turns, each of area 0.02 m², has a total resistance of 5 Ω. A field perpendicular to its plane falls uniformly from 0.6 T to 0.1 T in 0.25 s. The induced current is:",
   "o": [
    [
     "4 A",
     "4 is the emf in volts, \\(100\\times0.02\\times0.5/0.25\\). Divide it by 5 Ω."
    ],
    [
     "0.96 A",
     "This uses 0.6 T as the change. The field does not reach zero; it changes by 0.5 T."
    ],
    [
     "0.008 A",
     "This leaves out the 100 turns, so it is the current for a single loop."
    ],
    [
     "0.8 A",
     "Correct. The field changes by 0.5 T, so \\(|\\varepsilon|=\\frac{100\\times0.02\\times0.5}{0.25}=4\\ \\mathrm{V}\\), then \\(I=4/5=0.8\\ \\mathrm{A}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A coil of 40 turns, each of area 0.015 m², has its plane perpendicular to a constant field of 0.25 T. It is turned through 90° in 0.1 s. The average induced emf is:",
   "o": [
    [
     "1.5 V",
     "Correct. The flux through each turn goes from its largest value \\(BA\\) to 0: \\(\\frac{40\\times0.25\\times0.015}{0.1}=1.5\\ \\mathrm{V}\\)."
    ],
    [
     "3.0 V",
     "This uses a change of \\(2BA\\), which belongs to a turn of 180°, not 90°."
    ],
    [
     "0 V, since the field is constant",
     "The field is constant but the angle changes from 0° to 90°, so the flux changes."
    ],
    [
     "0.15 V",
     "This is \\(NBA\\), the change of flux of all turns. It was not divided by 0.1 s."
    ]
   ],
   "a": 0
  },
  {
   "q": "The field through a 20-turn coil of area 0.05 m² is perpendicular to its plane and follows \\(B=0.02t+0.03t^2\\) (SI units). The size of the emf at \\(t=2\\ \\mathrm{s}\\) is:",
   "o": [
    [
     "0.16 V",
     "This uses the field \\(B(2)=0.16\\ \\mathrm{T}\\) itself. The emf depends on \\(dB/dt\\)."
    ],
    [
     "0.08 V",
     "The derivative of \\(0.03t^2\\) is \\(0.06t\\), not \\(0.03t\\). The factor 2 was lost."
    ],
    [
     "0.14 V",
     "Correct. Differentiate first: \\(dB/dt=0.02+0.06(2)=0.14\\ \\mathrm{T/s}\\). Then the emf is \\(20\\times0.05\\times0.14=0.14\\ \\mathrm{V}\\)."
    ],
    [
     "0.007 V",
     "This is for one turn. The coil has 20 turns, so the emf is 20 times larger."
    ]
   ],
   "a": 2
  },
  {
   "q": "An air-core solenoid has 200 turns, a length of 20 cm and a cross-sectional area of 5 cm². Its inductance is about:",
   "o": [
    [
     "\\(6.28\\times10^{-7}\\ \\mathrm{H}\\)",
     "This uses N = 200 without squaring it, so it is 200 times too small."
    ],
    [
     "\\(1.26\\times10^{-4}\\ \\mathrm{H}\\)",
     "Correct. Use \\(L=\\mu_0N^2A/\\ell\\) with lengths in metres: \\(\\frac{4\\pi\\times10^{-7}\\times200^2\\times5\\times10^{-4}}{0.2}=1.26\\times10^{-4}\\ \\mathrm{H}\\)."
    ],
    [
     "\\(2.51\\times10^{-5}\\ \\mathrm{H}\\)",
     "This is \\(\\mu_0N^2A\\). The division by the length 0.2 m was forgotten."
    ],
    [
     "\\(100\\ \\mathrm{H}\\)",
     "This is \\(N^2A/\\ell\\) without \\(\\mu_0\\). Air-core coils of this size are far below 1 H."
    ]
   ],
   "a": 1
  },
  {
   "q": "The current in a 5 mH inductor falls steadily from 3 A to 1 A in 0.01 s. The size of the self-induced emf is:",
   "o": [
    [
     "1.5 V",
     "This uses 3 A as the change of current. The current falls to 1 A, so the change is 2 A."
    ],
    [
     "0.5 V",
     "This uses the final current 1 A. The law needs the change of the current."
    ],
    [
     "0.0001 V",
     "This multiplies by the time 0.01 s. The law divides by it."
    ],
    [
     "1.0 V",
     "Correct. The current changes by 2 A in 0.01 s: \\(L\\frac{\\Delta I}{\\Delta t}=5\\times10^{-3}\\times\\frac{2}{0.01}=1.0\\ \\mathrm{V}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A steady current of 4 A flows in a 20 mH inductor. The self-induced emf in it is:",
   "o": [
    [
     "80 mV",
     "This is \\(LI\\), which equals the total flux \\(N\\Phi_B\\), not an emf."
    ],
    [
     "5 mV",
     "This is \\(L/I\\). The emf depends on how fast the current changes, not on its value."
    ],
    [
     "zero",
     "Correct. The current is steady, so \\(dI/dt=0\\) and \\(\\varepsilon_L=-L\\,dI/dt=0\\)."
    ],
    [
     "200 V",
     "This is \\(I/L\\), which has no meaning as an emf. No current is changing here."
    ]
   ],
   "a": 2
  },
  {
   "q": "A 6 H and a 3 H inductor are in parallel, and the pair is in series with a 5 H inductor. The equivalent inductance is:",
   "o": [
    [
     "7 H",
     "Correct. Reduce the parallel pair first, then add the series one: \\(\\frac{6\\times3}{6+3}=2\\ \\mathrm{H}\\), then \\(2+5=7\\ \\mathrm{H}\\)."
    ],
    [
     "14 H",
     "This adds all three as if they were in series, but 6 H and 3 H are in parallel."
    ],
    [
     "1.43 H",
     "This treats all three as parallel, but the 5 H inductor is in series with the pair."
    ],
    [
     "3.43 H",
     "This is 6 H in parallel with (3 + 5) H, which is a different circuit."
    ]
   ],
   "a": 0
  },
  {
   "q": "A magnetic field points into the page through a loop that lies in the page. The field is <b>decreasing</b>. The induced current in the loop is:",
   "o": [
    [
     "counterclockwise",
     "That current makes a field out of the page inside the loop, which would help the flux to fall."
    ],
    [
     "clockwise",
     "Correct. The flux into the page falls, so the induced field must be into the page, and the right-hand rule gives clockwise."
    ],
    [
     "zero, because the field has one direction",
     "The direction is fixed but the size changes, so the flux changes and a current flows."
    ],
    [
     "clockwise or counterclockwise, depending on the resistance",
     "The resistance only sets the size of the current. Lenz's law fixes its direction."
    ]
   ],
   "a": 1
  },
  {
   "q": "The current in a solenoid is doubled and then held steady. Compared with the old steady state:",
   "o": [
    [
     "The field, the flux and L are all doubled",
     "B and the flux double, but \\(L=N\\Phi_B/I\\) keeps the same value because I also doubles."
    ],
    [
     "Only L is doubled, the field is unchanged",
     "It is the other way round: \\(B=\\mu_0NI/\\ell\\) follows the current, and L does not."
    ],
    [
     "Nothing changes, since L depends on geometry",
     "L is unchanged, but the field and the flux are proportional to the current."
    ],
    [
     "The field and the flux are doubled, L is unchanged",
     "Correct. \\(B\\) and \\(\\Phi_B\\) are proportional to I; \\(L=\\mu_0N^2A/\\ell\\) has no current in it."
    ]
   ],
   "a": 3
  },
  {
   "q": "Lenz's law is a consequence of the law of conservation of energy.",
   "o": [
    [
     "True",
     "Correct. The book states this. If the induced current helped the change, energy would come from nothing."
    ],
    [
     "False",
     "The book says it directly: the induced current must oppose the change, or energy would not be conserved."
    ]
   ],
   "a": 0
  },
  {
   "q": "A vertical rod moves to the right in a field directed into the page, and its upper end is positive. The motion is now reversed, with the same speed and field. Then:",
   "o": [
    [
     "the potential difference becomes zero",
     "The rod still cuts the field at the same speed, so its size is the same as before."
    ],
    [
     "the upper end stays positive",
     "The magnetic force on the electrons changes direction with the velocity, so they collect at the other end."
    ],
    [
     "the upper end becomes negative",
     "Correct. Reversing the velocity reverses the force on the electrons, so the polarity is reversed."
    ],
    [
     "both ends become positive",
     "The rod as a whole stays neutral: electrons gathered at one end leave the other end positive."
    ]
   ],
   "a": 2
  }
 ],
 "10": [
  {
   "q": "The electric field of a wave in vacuum is \\(E=60\\cos(0.50x-\\omega t)\\) in SI units. The value of ω is:",
   "o": [
    [
     "\\(1.7\\times10^{-9}\\) rad/s",
     "This is k divided by c. From \\(c=\\omega/k\\) we get a product, \\(\\omega=ck\\)."
    ],
    [
     "\\(6.0\\times10^8\\) rad/s",
     "This is c divided by k. The relation \\(c=\\omega/k\\) gives \\(\\omega=ck\\)."
    ],
    [
     "\\(1.5\\times10^8\\) rad/s",
     "Correct. The number in front of x is k = 0.50 rad/m, so \\(\\omega=ck=3\\times10^8\\times0.50=1.5\\times10^8\\ \\mathrm{rad/s}\\)."
    ],
    [
     "\\(9.4\\times10^8\\) rad/s",
     "This multiplies by an extra \\(2\\pi\\). The factor is already inside k, so \\(\\omega=ck\\) needs nothing more."
    ]
   ],
   "a": 2
  },
  {
   "q": "A small lamp radiates equally in all directions. If you move to three times the distance, the intensity becomes:",
   "o": [
    [
     "one third of the old value",
     "This would be so if the intensity went as 1/r. The power spreads over an area that grows as \\(r^2\\)."
    ],
    [
     "one sixth of the old value",
     "This multiplies 3 by 2 in place of squaring it. The area of the sphere is \\(4\\pi r^2\\)."
    ],
    [
     "the same, because the power is the same",
     "The total power is the same, but it is spread over a larger sphere, so each square metre gets less."
    ],
    [
     "one ninth of the old value",
     "Correct. \\(I=\\frac{power}{4\\pi r^2}\\), so three times the distance gives \\(1/3^2=1/9\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The electric amplitude of a wave is doubled. Its average intensity becomes:",
   "o": [
    [
     "four times as large",
     "Correct. \\(I=\\frac{E_{max}^2}{2\\mu_0c}\\), so the intensity follows the square of the amplitude: \\(2^2=4\\)."
    ],
    [
     "twice as large",
     "This forgets that B doubles too. In \\(E_{max}B_{max}/2\\mu_0\\) both amplitudes are doubled."
    ],
    [
     "the same, because c is constant",
     "The speed is constant, but the energy carried depends on the size of the fields, not only on the speed."
    ],
    [
     "half as large, because of the factor 1/2",
     "The factor 1/2 in the average is the same before and after. It does not change the comparison."
    ]
   ],
   "a": 0
  },
  {
   "q": "A wave in vacuum travels along +x with \\(\\lambda=2.0\\ \\mathrm{m}\\) and \\(E_{max}=30\\ \\mathrm{V/m}\\). Which expression gives B in tesla?",
   "o": [
    [
     "\\(10^{-7}\\cos(3.14x-1.5\\times10^8t)\\)",
     "The number in front of t here is the frequency f. It must be \\(\\omega=2\\pi f\\)."
    ],
    [
     "\\(10^{-7}\\cos(3.14x-9.42\\times10^8t)\\)",
     "Correct. All three numbers are right: \\(B_{max}=\\frac{30}{3\\times10^8}=10^{-7}\\ \\mathrm{T}\\), \\(k=\\frac{2\\pi}{2}=3.14\\) and \\(\\omega=ck=9.42\\times10^8\\)."
    ],
    [
     "\\(9\\times10^9\\cos(3.14x-9.42\\times10^8t)\\)",
     "The amplitude here is E multiplied by c. It must be E divided by c."
    ],
    [
     "\\(10^{-7}\\cos(0.50x-9.42\\times10^8t)\\)",
     "The number in front of x is \\(1/\\lambda\\) here. The wave number needs the \\(2\\pi\\): \\(k=2\\pi/\\lambda\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "A wave in vacuum has a wavelength of 6.0 m. Its period is:",
   "o": [
    [
     "\\(2.0\\times10^{-8}\\) s",
     "Correct. First the frequency, \\(f=\\frac{3\\times10^8}{6.0}=5\\times10^7\\ \\mathrm{Hz}\\), then its inverse, \\(T=\\frac1f=2.0\\times10^{-8}\\ \\mathrm{s}\\)."
    ],
    [
     "\\(5.0\\times10^7\\) s",
     "This number is the frequency in Hz. The period is its inverse."
    ],
    [
     "\\(1.3\\times10^{-7}\\) s",
     "This is \\(2\\pi/f\\). The period is \\(1/f\\), or \\(2\\pi/\\omega\\), and the two were mixed."
    ],
    [
     "\\(1.8\\times10^9\\) s",
     "This is the product of c and the wavelength. Time is distance divided by speed."
    ]
   ],
   "a": 0
  },
  {
   "q": "Light of intensity \\(30\\ \\mathrm{W/m^2}\\) falls normally on a perfect mirror. The radiation pressure is:",
   "o": [
    [
     "\\(1.0\\times10^{-7}\\ \\mathrm{N/m^2}\\)",
     "This is \\(\\bar S/c\\), the result for a perfect absorber. A mirror has \\(\\alpha=2\\)."
    ],
    [
     "\\(5.0\\times10^{-8}\\ \\mathrm{N/m^2}\\)",
     "This divides by 2. Reflection doubles the momentum given to the surface, so multiply by 2."
    ],
    [
     "\\(2.0\\times10^{-7}\\ \\mathrm{N/m^2}\\)",
     "Correct. Perfect reflection has \\(\\alpha=2\\), so the pressure is \\(P=\\frac{2\\bar S}{c}=\\frac{2(30)}{3\\times10^8}=2.0\\times10^{-7}\\ \\mathrm{N/m^2}\\)."
    ],
    [
     "\\(1.8\\times10^{10}\\ \\mathrm{N/m^2}\\)",
     "This multiplies by c in place of dividing. The pressure of light is a very small number."
    ]
   ],
   "a": 2
  },
  {
   "q": "A wave in vacuum is \\(E=20\\cos(4\\pi x-\\omega t)\\) in SI units. Its wavelength and frequency are:",
   "o": [
    [
     "2.0 m and \\(1.5\\times10^8\\) Hz",
     "This wavelength is \\(k/2\\pi\\), upside down. The frequency then follows from the wrong wavelength."
    ],
    [
     "12.6 m and \\(2.4\\times10^7\\) Hz",
     "12.6 is the value of k itself, in rad/m. The wavelength is \\(2\\pi/k\\)."
    ],
    [
     "0.50 m and \\(3.8\\times10^9\\) Hz",
     "The wavelength is right, but \\(3.8\\times10^9\\) is \\(\\omega=ck\\) in rad/s. Divide it by \\(2\\pi\\) to get f."
    ],
    [
     "0.50 m and \\(6.0\\times10^8\\) Hz",
     "Correct. The number in front of x is k, so \\(\\lambda=\\frac{2\\pi}{4\\pi}=0.50\\ \\mathrm{m}\\) and \\(f=\\frac{3\\times10^8}{0.50}=6.0\\times10^8\\ \\mathrm{Hz}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The frequency of an electromagnetic wave in vacuum is doubled. What happens?",
   "o": [
    [
     "Its speed is doubled",
     "The speed in vacuum is \\(c=1/\\sqrt{\\varepsilon_0\\mu_0}\\), a constant that does not contain the frequency."
    ],
    [
     "Its wavelength is halved",
     "Correct. \\(\\lambda f=c\\) is constant, so doubling f makes \\(\\lambda\\) half as long."
    ],
    [
     "Its wave number k is halved",
     "k is \\(2\\pi/\\lambda\\). The wavelength becomes half, so k is doubled, not halved."
    ],
    [
     "Its period stays the same",
     "The period is \\(T=1/f\\), so it becomes half when the frequency is doubled."
    ]
   ],
   "a": 1
  },
  {
   "q": "A light pulse of energy 6.0 J is completely absorbed by a black surface. The momentum given to the surface is:",
   "o": [
    [
     "\\(4.0\\times10^{-8}\\ \\mathrm{kg\\cdot m/s}\\)",
     "This is \\(2U/c\\), the result for complete reflection. The black surface absorbs the pulse."
    ],
    [
     "\\(2.0\\times10^{-8}\\ \\mathrm{kg\\cdot m/s}\\)",
     "Correct. For complete absorption the momentum is the energy over c: \\(p=\\frac Uc=\\frac{6.0}{3\\times10^8}=2.0\\times10^{-8}\\ \\mathrm{kg\\cdot m/s}\\)."
    ],
    [
     "\\(6.7\\times10^{-17}\\ \\mathrm{kg\\cdot m/s}\\)",
     "This divides by \\(c^2\\). The momentum is the energy divided by c once."
    ],
    [
     "\\(1.8\\times10^9\\ \\mathrm{kg\\cdot m/s}\\)",
     "This multiplies the energy by c. The momentum carried by light is very small, so divide."
    ]
   ],
   "a": 1
  },
  {
   "q": "At a point where the electric field of the lecture's wave is zero at some instant, the magnetic field is at its maximum at that instant.",
   "o": [
    [
     "True",
     "Both equations have the same \\(\\cos(kx-\\omega t)\\), so the two fields cannot be zero and maximum at the same point and instant."
    ],
    [
     "False",
     "Correct. \\(B=E/c\\) at every instant, so when E is zero B is zero too. The figure shows both crossing the x axis together."
    ]
   ],
   "a": 1
  },
  {
   "q": "A surface absorbs part of a wave and reflects the rest. In \\(P=\\alpha\\bar S/c\\), the number α is:",
   "o": [
    [
     "between 0 and 1",
     "Even complete absorption gives \\(\\alpha=1\\). Reflecting a part can only add to this value."
    ],
    [
     "exactly 1",
     "This is the case of full absorption. Here a part of the wave is reflected and gives extra momentum."
    ],
    [
     "between 1 and 2",
     "Correct. Full absorption gives 1, perfect reflection gives 2, and a mixture lies between them."
    ],
    [
     "larger than 2",
     "The largest value is 2, for perfect reflection. No surface can return more than the whole wave."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which expression is <b>not</b> the average intensity of a sinusoidal wave?",
   "o": [
    [
     "\\(\\frac{E_{max}B_{max}}{\\mu_0}\\)",
     "Correct. Without the 2 this is the peak value of S. The average is half of it."
    ],
    [
     "\\(\\frac{E_{max}B_{max}}{2\\mu_0}\\)",
     "This is the average intensity, the first form of Eq. 10.10 in the book."
    ],
    [
     "\\(\\frac{E_{max}^2}{2\\mu_0c}\\)",
     "This is a right form of the average. It comes from putting \\(B_{max}=E_{max}/c\\) in the first form."
    ],
    [
     "\\(\\frac{c}{2\\mu_0}B_{max}^2\\)",
     "This is a right form of the average. It comes from putting \\(E_{max}=cB_{max}\\) in the first form."
    ]
   ],
   "a": 0
  }
 ]
};
