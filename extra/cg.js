// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.cg = {
 "1": [
  {
   "q": "In which order do the steps of the geometry stage appear on the slide?",
   "o": [
    [
     "Shading, hidden surface elimination, viewing, model transformation",
     "This is the list backwards. The object must first be placed before it can be coloured."
    ],
    [
     "Viewing, model transformation, shading, hidden surface elimination",
     "The scene must be built by the model transformation before the camera can look at it."
    ],
    [
     "Model transformation, hidden surface elimination, viewing, shading",
     "What is hidden depends on the camera, so viewing must come before the elimination."
    ],
    [
     "Model transformation, viewing, hidden surface elimination, shading",
     "Correct. Place the object, look from the camera, remove what is hidden, then colour."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which step does NOT belong to the rasterization stage?",
   "o": [
    [
     "Hidden surface elimination",
     "Correct. On the slides this step is in the geometry stage, before shading."
    ],
    [
     "Texture mapping",
     "It is the second step of the rasterization stage on the slide."
    ],
    [
     "Image composition",
     "It is the third step of the rasterization stage, after texture mapping."
    ],
    [
     "Intensity and colour quantization",
     "It is the fourth step, just before the framebuffer and the display."
    ]
   ],
   "a": 0
  },
  {
   "q": "What stands between two stages in the pipeline drawing?",
   "o": [
    [
     "A video controller",
     "It comes only at the end, after the output buffer of the rasterizer stage."
    ],
    [
     "A FIFO buffer",
     "Correct. One is before the geometry stage and one before the rasterizer stage."
    ],
    [
     "A z-buffer",
     "The z-buffer is a memory for the hidden surface problem; it is not drawn between the stages."
    ],
    [
     "A look-up table",
     "This is a table of colours used with the frame buffer in lecture 2."
    ]
   ],
   "a": 1
  },
  {
   "q": "Two equal cubes stand in a scene, one near the camera and one far away. What does perspective projection do?",
   "o": [
    [
     "It draws both cubes with the same size",
     "This would be true if size did not depend on distance (parallel projection ‡), but perspective does."
    ],
    [
     "It draws the far cube bigger",
     "The rule is the opposite: objects far away appear smaller."
    ],
    [
     "It draws the near cube bigger",
     "Correct. Closer objects appear bigger and far objects appear smaller."
    ],
    [
     "It removes the far cube",
     "Removing covered objects is hidden surface removal, and distance alone does not hide a cube."
    ]
   ],
   "a": 2
  },
  {
   "q": "A pixel is in row 5 of a grid with 8 rows numbered 0 to 7 from top to bottom. What is its row number when the rows are numbered from bottom to top?",
   "o": [
    [
     "3",
     "This comes from 8 - 5. The last row is number 7, not 8, so subtract from 7."
    ],
    [
     "2",
     "Correct. The last row is 7, so the new row = 7 - 5 = 2."
    ],
    [
     "5",
     "The number would stay only if the counting direction did not change."
    ],
    [
     "4",
     "Middle rows are 3 and 4, and row 4 is the partner of row 3, not of row 5."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which description fits virtual reality on the slides?",
   "o": [
    [
     "Objects are first displayed in a wire-frame outline",
     "This is about computer aided design, where a grid of lines shows the shape."
    ],
    [
     "Scanned patient data is turned into shaded images",
     "This is medical imaging, with CT data as the example of the book."
    ],
    [
     "Prices of stocks are drawn as a picture",
     "This is information visualisation: data without a natural visual form."
    ],
    [
     "The user can interact with the objects in a 3D scene",
     "Correct. A head-mounted display and data gloves let the user pick up objects."
    ]
   ],
   "a": 3
  },
  {
   "q": "What does the application stage do in response to the user's input?",
   "o": [
    [
     "It changes the view or the scene",
     "Correct. This is the last line of the application stage slide."
    ],
    [
     "It converts vertices into pixels",
     "This is the job of the rasterization stage at the end of the pipeline."
    ],
    [
     "It removes occluded objects",
     "Hidden surface removal is a step of the geometry stage."
    ],
    [
     "It sends the output buffer to the video controller",
     "This happens after the rasterizer stage, at the very end."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which transformation places each model into the common 3D scene?",
   "o": [
    [
     "The viewing transformation V",
     "V works once on the complete world and shows it from the camera."
    ],
    [
     "Projection",
     "Projection comes later and turns the 3D view scene into a 2D scene."
    ],
    [
     "The modeling transformation M",
     "Correct. Every model has its own M (M1 to Mn), made of translation, scaling and rotation."
    ],
    [
     "Quantization",
     "Quantization rounds intensities and colours; it does not move objects."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why does a graphics program keep a model in several levels of detail (LOD)?",
   "o": [
    [
     "To store the colours of the model in different buffers",
     "Colours are kept in the frame buffer. LOD is about the number of triangles."
    ],
    [
     "To draw fewer triangles when the model is far away",
     "Correct. Speed depends strongly on the number of triangles, and far models need fewer."
    ],
    [
     "To remove jagged edges from the picture",
     "Jagged edges are aliasing, and anti-aliasing is the technique for them."
    ],
    [
     "To let two graphics APIs share the same model",
     "LOD has nothing to do with the API. It is about drawing speed."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which statement about vector images is true (book)?",
   "o": [
    [
     "They are resolution independent but must be rasterized before display",
     "Correct. These are the main advantage and the matching disadvantage."
    ],
    [
     "They store one colour value for each pixel",
     "This describes a raster image, a 2D array of pixel values."
    ],
    [
     "They are the best choice for photographs",
     "The book says they are not for photographic images and complex shading."
    ],
    [
     "They always need more memory than the screen has",
     "They only store descriptions of shapes, so memory is not their problem."
    ]
   ],
   "a": 0
  },
  {
   "q": "OpenGL with C++ and Java follow two different approaches to graphics APIs. What is special about the Java approach?",
   "o": [
    [
     "The user interface is an independent part that varies from system to system",
     "This is the weak point of the library approach (OpenGL, Direct3D)."
    ],
    [
     "It needs no API for user input",
     "Every graphics program needs two APIs: one for output and one for input."
    ],
    [
     "It can only draw 2D images",
     "The book makes no such limit; it talks about how the toolkits are packaged."
    ],
    [
     "Graphics and user interface are integrated, portable packages of the language",
     "Correct. The book calls it the integrated approach."
    ]
   ],
   "a": 3
  },
  {
   "q": "A triangle is drawn with constant shading and then with flat shading. What new information does flat shading use?",
   "o": [
    [
     "The colour of the object",
     "Both methods use the colour of the object, so it is not new."
    ],
    [
     "A texture picture",
     "A texture is added by texture mapping, not by either of these methods."
    ],
    [
     "The lighting condition",
     "Correct. Constant uses only the own colour; flat adds the lighting."
    ],
    [
     "The number of pixels on the screen",
     "The pixel count belongs to the resolution and does not change the shading rule."
    ]
   ],
   "a": 2
  }
 ],
 "2": [
  {
   "q": "A frame buffer has 4 bits per pixel. How many different colours can a pixel have?",
   "o": [
    [
     "4",
     "This is the number of bits. Each bit doubles the number of values."
    ],
    [
     "16",
     "Correct. The number of values is 2^4 = 16."
    ],
    [
     "8",
     "This multiplies 4 by 2. The rule is 2 to the power 4."
    ],
    [
     "64",
     "This is 2 to the power 6, for 6 bits per pixel."
    ]
   ],
   "a": 1
  },
  {
   "q": "An RGB system uses 15 bits per pixel, shared equally by three guns. How many voltage settings does each gun have?",
   "o": [
    [
     "5",
     "This is the number of bits for each gun, not the number of settings."
    ],
    [
     "15",
     "This is the number of bits of the whole pixel."
    ],
    [
     "32",
     "Correct. 15 / 3 = 5 bits, and 2^5 = 32 settings."
    ],
    [
     "32,768",
     "This is 2^15, all colours together, not one gun."
    ]
   ],
   "a": 2
  },
  {
   "q": "A phosphor gives light of intensity 80 when it is hit. At which intensity does the persistence time end?",
   "o": [
    [
     "8",
     "Correct. Persistence is the time to decay to one-tenth: 80 / 10 = 8."
    ],
    [
     "40",
     "This is half of the intensity. The definition waits until one-tenth."
    ],
    [
     "16",
     "This is two-tenths, the wrong choice that appeared in the midterm."
    ],
    [
     "0",
     "The definition does not wait for complete darkness, only for one-tenth."
    ]
   ],
   "a": 0
  },
  {
   "q": "A phosphor with very low persistence is used in a monitor. What must be done?",
   "o": [
    [
     "Use a lower resolution",
     "Resolution is the number of points; it does not stop the light from fading."
    ],
    [
     "Use a higher negative voltage on the control grid",
     "This would weaken the beam or turn it off, so the picture gets darker."
    ],
    [
     "Use a smaller frame buffer",
     "The buffer stores the image. Its size does not change how fast light fades."
    ],
    [
     "Use a higher refresh rate",
     "Correct. The light fades quickly, so the picture must be redrawn more often."
    ]
   ],
   "a": 3
  },
  {
   "q": "A raster frame has 600 lines and is interlaced. How many lines does the beam draw in each sweep?",
   "o": [
    [
     "600",
     "This is the complete frame. Interlacing breaks it into two sweeps."
    ],
    [
     "300",
     "Correct. Each sweep has half of the lines: first the even ones, then the odd ones."
    ],
    [
     "1,200",
     "The number of lines is halved for a sweep, not doubled."
    ],
    [
     "2",
     "This is the number of sweeps in the cycle, not the lines in one."
    ]
   ],
   "a": 1
  },
  {
   "q": "A drawing has 20 separate straight lines. What does a vector display store for it?",
   "o": [
    [
     "The colour of every pixel on the screen",
     "This is what a raster display keeps in its frame buffer."
    ],
    [
     "Only the pixels that lie on the 20 lines",
     "A vector display has no pixels; the beam moves along the line."
    ],
    [
     "The 40 end points of the lines",
     "Correct. Only the end points are stored, two for each line, so little memory is needed."
    ],
    [
     "A look-up table with 20 colours",
     "A look-up table belongs to a colour frame buffer in raster systems."
    ]
   ],
   "a": 2
  },
  {
   "q": "A monitor has gamma 2 (book). A pixel value a = 0.8 is given. Which fraction of the maximum intensity is shown?",
   "o": [
    [
     "0.64",
     "Correct. Gamma is the exponent: 0.8 to the power 2 = 0.64."
    ],
    [
     "1.6",
     "This multiplies 0.8 by 2. Gamma is a power, and the result cannot pass 1."
    ],
    [
     "0.4",
     "This divides 0.8 by 2, but gamma is an exponent."
    ],
    [
     "0.8",
     "This would be true for gamma 1, a linear monitor."
    ]
   ],
   "a": 0
  },
  {
   "q": "A foreground with value 240 covers half of a pixel (alpha = 0.5) and the background is 100. What is the composite value?",
   "o": [
    [
     "340",
     "This adds the two values without the weights alpha and 1 - alpha."
    ],
    [
     "120",
     "This is only the foreground part, 0.5 x 240. The background part is missing."
    ],
    [
     "240",
     "This would need alpha = 1, a completely opaque pixel."
    ],
    [
     "170",
     "Correct. 0.5 x 240 + 0.5 x 100 = 120 + 50 = 170."
    ]
   ],
   "a": 3
  },
  {
   "q": "In a plasma panel, what excites the phosphor so that visible light appears?",
   "o": [
    [
     "An electron beam from a gun",
     "This is how a CRT works. A plasma panel has no gun."
    ],
    [
     "UV light from the gas",
     "Correct. The discharge excites the gas, and the gas emits UV light on relaxation."
    ],
    [
     "The back light behind the panel",
     "A back light is for LCD panels; plasma is emissive."
    ],
    [
     "Holes that jump into an emissive layer",
     "This is the light process of the OLED, not of plasma."
    ]
   ],
   "a": 1
  },
  {
   "q": "In an OLED, where do electrons and holes recombine to give light?",
   "o": [
    [
     "In the substrate",
     "The substrate only carries the other layers."
    ],
    [
     "In the cathode",
     "The cathode gives the electrons. The light is not made there."
    ],
    [
     "In the emissive layer",
     "Correct. The holes jump from the conductive layer to the emissive layer."
    ],
    [
     "In the colour filter",
     "Colour filters are parts of the LCD. The OLED drawing has none."
    ]
   ],
   "a": 2
  },
  {
   "q": "A monitor shows 1024 x 768 pixels. Which statement is right?",
   "o": [
    [
     "Its aspect ratio is 4:3",
     "Correct. 1024 / 768 = 1.333..., which is 4:3."
    ],
    [
     "Its depth is 1024 bits per pixel",
     "Depth is bits per pixel and cannot be read from the width."
    ],
    [
     "Its refresh rate is 768 per second",
     "768 is the number of rows. The refresh rate is a separate property."
    ],
    [
     "It has 1,792 pixels",
     "This adds the sides. The number of pixels is the product, 786,432."
    ]
   ],
   "a": 0
  },
  {
   "q": "The voltage on the control grid is changed from a small negative value to a high negative value. What happens on the screen?",
   "o": [
    [
     "The picture becomes brighter",
     "A brighter picture needs a less negative grid, so that more electrons pass."
    ],
    [
     "The beam moves to another position",
     "Moving the beam is the job of the deflection system."
    ],
    [
     "The beam becomes narrower",
     "Making the beam narrow is the job of the focusing system."
    ],
    [
     "The beam is turned off",
     "Correct. High negative means off; small negative only decreases the brightness."
    ]
   ],
   "a": 3
  }
 ],
 "3": [
  {
   "q": "For one line, the midpoint values of d start 3.5, 1.5, -0.5. What are the first three values of P in Bresenham for the same line?",
   "o": [
    [
     "3.5, 1.5, -0.5",
     "P is always an integer, so these cannot be values of P. They are the values of d."
    ],
    [
     "7, 3, -1",
     "Correct. P = 2d in every step, for example 2dy - dx = 2(dy - dx/2)."
    ],
    [
     "4, 2, 0",
     "Rounding d up is not the relation; the relation is doubling, which removes the half exactly."
    ],
    [
     "7, 5, 3",
     "The step was not doubled: d falls by 2, so P must fall by 4."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Bresenham with dx = 13 and dy = 4, the current pixel is (10,6) and P = 3. What are the next pixel and the next P?",
   "o": [
    [
     "(11,6) and P = 11",
     "This treats P as negative. P = 3 is positive, so y increases and 2(dy - dx) is added."
    ],
    [
     "(11,7) and P = 11",
     "The pixel is right but 2dy = 8 was added; that is for a negative P."
    ],
    [
     "(11,7) and P = -6",
     "This adds dy - dx = -9 once. Bresenham adds 2(dy - dx) = -18."
    ],
    [
     "(11,7) and P = -15",
     "Correct. P ≥ 0, so y + 1 and P = 3 + 2(4 - 13) = 3 - 18 = -15."
    ]
   ],
   "a": 3
  },
  {
   "q": "In Bresenham with dx = 13 and dy = 4, the current pixel is (9,6) and P = -5. What comes next?",
   "o": [
    [
     "(10,6), then P = 3",
     "Correct. P &lt; 0: y stays and P = -5 + 2 × 4 = 3."
    ],
    [
     "(10,7), then P = -23",
     "This is the P ≥ 0 case: it raises y and adds -18."
    ],
    [
     "(10,6), then P = -1",
     "This adds dy = 4, the midpoint increment. Bresenham adds 2dy = 8."
    ],
    [
     "(9,7), then P = 3",
     "x must increase by one at every step; only y may stay."
    ]
   ],
   "a": 0
  },
  {
   "q": "A steep line goes from (3,2) to (7,12). It is traced with DDA by stepping y. Which pixel is lit at y = 6?",
   "o": [
    [
     "(4,6)",
     "x = 4.6 rounds to 5. The fraction was cut off here."
    ],
    [
     "(6,5)",
     "The coordinates are swapped: x is computed and y is the step, so the pixel is (x, y) = (5,6)."
    ],
    [
     "(5,6)",
     "Correct. x grows by dx/dy = 4/10 = 0.4 each step: 3 + 4 × 0.4 = 4.6, rounded to 5."
    ],
    [
     "(13,6)",
     "This adds the slope 2.5 to x. When y is the stepping axis, x grows by dx/dy = 0.4."
    ]
   ],
   "a": 2
  },
  {
   "q": "A falling line goes from (0,6) to (9,1). With Bresenham (using |dy| and y - 1), what are P<sub>0</sub> and the first pixel after the start?",
   "o": [
    [
     "P0 = 1, pixel (1,7)",
     "P0 is right, but the line falls, so y must decrease to 5."
    ],
    [
     "P0 = 1, pixel (1,5)",
     "Correct. dx = 9 and |dy| = 5: P0 = 10 - 9 = 1 ≥ 0, so x + 1 and y - 1."
    ],
    [
     "P0 = -19, pixel (1,6)",
     "This used dy = -5 in 2dy - dx. The falling case uses the positive size |dy|."
    ],
    [
     "P0 = -4, pixel (1,6)",
     "This is |dy| - dx = 5 - 9. The start value is 2|dy| - dx."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the slide pseudo code, how many times does the body of <code>while (x &lt; x1)</code> run for the line from (4,8) to (10,12)?",
   "o": [
    [
     "4",
     "This is dy = 12 - 8. The loop counts steps in x, not in y."
    ],
    [
     "7",
     "There are 7 pixels, but one of them is written before the loop."
    ],
    [
     "5",
     "This stops at x = 9. The body still runs for x = 9 and raises it to 10."
    ],
    [
     "6",
     "Correct. x goes from 4 to 10, one unit per iteration: dx = 6."
    ]
   ],
   "a": 3
  },
  {
   "q": "For the line from (0,0) to (4,2) use F(x, y) = dy·x - dx·y. What does F(3,1) say about the point (3,1)?",
   "o": [
    [
     "F = 2, the point is below the line",
     "Correct. F = 2 × 3 - 4 × 1 = 2 &gt; 0, and the true line at x = 3 is at y = 1.5, higher than 1."
    ],
    [
     "F = 2, the point is above the line",
     "The value is right, but in this form positive means below the line."
    ],
    [
     "F = -2, the point is above the line",
     "The signs were swapped: dy·x = 6 and dx·y = 4, so F = +2."
    ],
    [
     "F = 0, the point is on the line",
     "At x = 3 the line has y = 1.5, so (3,1) cannot be on it."
    ]
   ],
   "a": 0
  },
  {
   "q": "The line from (2,3) to (12,8) has d<sub>0</sub> = 0. The slides test <code>d &lt; 0</code> for E, the book code tests <code>d &lt;= 0</code>. What is the first pixel after (2,3)?",
   "o": [
    [
     "(3,3) in both",
     "With d = 0 the slide test d &lt; 0 is false, so the slides go to NE."
    ],
    [
     "(3,4) in both",
     "In the book code d &lt;= 0 is true for zero, so the book picks E."
    ],
    [
     "(3,4) by the slides and (3,3) by the book",
     "Correct. d = 0 is a tie (the line is at 3.5), and each version breaks the tie its own way."
    ],
    [
     "(3,3) by the slides and (3,4) by the book",
     "This is reversed. Only the test with \"or equal\" sends zero to E."
    ]
   ],
   "a": 2
  },
  {
   "q": "At x<sub>k</sub> + 1 the true line has y = 4.3 and the current row is y<sub>k</sub> = 4. Which statement is right?",
   "o": [
    [
     "d1 = 0.7, d2 = 0.3, choose y = 5",
     "The two distances are exchanged: the lower pixel is 0.3 away, not 0.7."
    ],
    [
     "d1 = 0.3, d2 = 0.7, P is negative, choose y = 4",
     "Correct. d1 = 4.3 - 4 and d2 = 5 - 4.3; d1 &lt; d2, so the lower pixel is nearer."
    ],
    [
     "d1 = 0.3, d2 = 0.7, P is positive, choose y = 5",
     "P has the sign of d1 - d2 = -0.4, which is negative."
    ],
    [
     "d1 = d2, so either pixel can be chosen",
     "They would be equal only if the line were exactly at 4.5."
    ]
   ],
   "a": 1
  },
  {
   "q": "Bresenham is used for a line with dx = dy = 5. What happens to P?",
   "o": [
    [
     "It stays 5 in every step",
     "Correct. P0 = 10 - 5 = 5 and the added value 2(dy - dx) is 0, so every move is diagonal."
    ],
    [
     "It alternates between 5 and -5",
     "A negative P would need a negative increment, but 2(dy - dx) = 0 here."
    ],
    [
     "It grows by 10 in every step",
     "2dy = 10 is added only when P &lt; 0, and here P is never negative."
    ],
    [
     "It is 0 in every step",
     "The increment is 0, but the start value 2dy - dx is 5."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which pixels does Bresenham light after the start pixel for the line from (0,0) to (6,4)?",
   "o": [
    [
     "(1,0) (2,1) (3,2) (4,2) (5,3) (6,4)",
     "P0 = 8 - 6 = 2 is positive, so the first move must go up to (1,1)."
    ],
    [
     "(1,1) (2,2) (3,3) (4,4) (5,4) (6,4)",
     "This goes up until dy is used and then runs flat. The second P is -2, so (2,1) is right."
    ],
    [
     "(1,1) (2,1) (3,2) (4,2) (5,3) (6,4)",
     "At x = 4 the line is at 2.67 and P = 2, so the pixel is (4,3), not (4,2)."
    ],
    [
     "(1,1) (2,1) (3,2) (4,3) (5,3) (6,4)",
     "Correct. P = 2, -2, 6, 2, -2, 6: up, flat, up, up, flat, up."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student traces (1,1) to (8,7) with DDA but adds m = 6/7 to the <b>rounded</b> y each time and gets (5,5). What is the correct pixel at x = 5?",
   "o": [
    [
     "(5,5), the student is right",
     "Adding m to rounded values pushes y up too early. The true y at x = 5 is 4.429."
    ],
    [
     "(5,3)",
     "y = 1 + 4 × 6/7 = 4.429, which is far from 3."
    ],
    [
     "(5,4)",
     "Correct. y = 1 + 4 × 6/7 = 4.429, and Floor(0.5 + 4.429) = 4. Only the drawn value is rounded."
    ],
    [
     "(5,6)",
     "y reaches 6 only at x = 7, where it is 6.143."
    ]
   ],
   "a": 2
  }
 ],
 "4": [
  {
   "q": "Midpoint circle: the current pixel is (4,9) and d = -2.75. What are the next pixel and the new d?",
   "o": [
    [
     "(5,9) and d = 8.25",
     "Correct. d &lt; 0: E, and d = -2.75 + 2(4) + 3 = 8.25."
    ],
    [
     "(5,8) and d = -7.75",
     "This is an SE move, which needs d &gt; 0."
    ],
    [
     "(5,9) and d = 10.25",
     "This uses the new x = 5 in 2x + 3. The formula takes the old x = 4."
    ],
    [
     "(5,9) and d = 0.25",
     "This adds only 3. The part 2x = 8 is missing."
    ]
   ],
   "a": 0
  },
  {
   "q": "Midpoint circle with r = 8: the current pixel is (2,8) and d = 1.25. What are the next pixel and the new d?",
   "o": [
    [
     "(3,8) and d = 8.25",
     "This is the E case. d = 1.25 is positive, so SE is chosen."
    ],
    [
     "(3,7) and d = -3.75",
     "This uses the new y = 7: 1.25 + 4 - 14 + 5. The old y = 8 is needed."
    ],
    [
     "(3,7) and d = -5.75",
     "Correct. SE: d = 1.25 + 2(2) - 2(8) + 5 = -5.75."
    ],
    [
     "(3,7) and d = 8.25",
     "The pixel is right, but the increment of E was added."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which pixels does the midpoint circle algorithm write for r = 5, from the start pixel?",
   "o": [
    [
     "(0,5) (1,5) (2,4) (3,4) (4,3)",
     "At (1,5) d = -0.75 is still negative, so the next pixel is (2,5)."
    ],
    [
     "(0,5) (1,5) (2,5) (3,4) (4,3)",
     "Correct. d = -3.75, -0.75, 4.25, 3.25: E, E, SE, SE. The last pixel mirrors (3,4)."
    ],
    [
     "(0,5) (1,4) (2,3) (3,2) (4,1)",
     "This goes SE in every step. The first d is 5/4 - 5 = -3.75, so E comes first."
    ],
    [
     "(0,5) (1,5) (2,5) (3,5) (4,4)",
     "At (2,5) d = 4.25 is positive, so y must go down to 4 at x = 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "What goes wrong if y is lowered <b>before</b> it is used in d = d + 2x - 2y + 5?",
   "o": [
    [
     "Nothing, the order never matters",
     "For r = 4 the pixels already differ: (3,2) appears instead of (3,3)."
    ],
    [
     "d becomes too small by 2",
     "A smaller y makes -2y larger, so d becomes larger, not smaller."
    ],
    [
     "x also changes by 2",
     "x does not depend on y; it always grows by 1."
    ],
    [
     "d becomes too large by 2",
     "Correct. -2(y - 1) = -2y + 2, so d gets 2 more than the derivation gives."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many different pixels does eight-way symmetry give for (4,4)?",
   "o": [
    [
     "8",
     "Exchanging x and y gives the same pixel here, so half of the eight are repeated."
    ],
    [
     "4",
     "Correct. Only the signs can change: (4,4), (4,-4), (-4,-4), (-4,4). ‡"
    ],
    [
     "2",
     "Both coordinates can change sign independently, which gives four combinations."
    ],
    [
     "1",
     "Only the centre (0,0) is its own mirror image in every direction."
    ]
   ],
   "a": 1
  },
  {
   "q": "For a circle of radius 6, what is F at the midpoint (2, 5.5), and where does that midpoint lie?",
   "o": [
    [
     "-1.75, inside the circle",
     "Correct. 4 + 30.25 - 36 = -1.75 &lt; 0. It is the second d of the trace."
    ],
    [
     "1.75, outside the circle",
     "The sign was turned: x<sup>2</sup> + y<sup>2</sup> = 34.25 is less than 36."
    ],
    [
     "-1.75, outside the circle",
     "The value is right, but negative means inside."
    ],
    [
     "2.25, outside the circle",
     "This is the misprinted value of the slide's table, not F(2, 5.5)."
    ]
   ],
   "a": 0
  },
  {
   "q": "Circle version 1 with R = 10 lights (9,4) and then (10,0). What does this show?",
   "o": [
    [
     "y was rounded wrongly at x = 9",
     "y = √19 = 4.36 rounds to 4, so the pixel is right."
    ],
    [
     "The circle is not symmetric",
     "The circle is symmetric; the step of 1 in x is simply too coarse there."
    ],
    [
     "A gap of three empty rows near the right side",
     "Correct. The rows y = 1, 2, 3 get no pixel, because the circle is almost vertical there."
    ],
    [
     "The radius should be 9",
     "Both pixels belong to R = 10: 9² + 4² = 97 is close to 100."
    ]
   ],
   "a": 2
  },
  {
   "q": "Polygon A(2,3), B(7,1), C(13,5), D(13,11), E(7,7), F(2,9). How many intersections does the scan line y = 6 have, and what is filled?",
   "o": [
    [
     "4: from 2 to 4.5 and from 8.5 to 13",
     "These are the intersections of y = 8. At y = 6 the notch at E(7,7) is not reached yet."
    ],
    [
     "2: from 2 to 13",
     "Correct. Only the vertical edges FA (x = 2) and CD (x = 13) reach y = 6."
    ],
    [
     "2: from 7 to 13",
     "E(7,7) is above y = 6, so x = 7 is not an intersection here."
    ],
    [
     "6: one for each edge",
     "An edge is crossed only if y = 6 lies between its two end values."
    ]
   ],
   "a": 1
  },
  {
   "q": "An edge has numerator 3 (x difference) and denominator 7 (y difference). With integers only, when is x increased?",
   "o": [
    [
     "On every scan line",
     "Then the edge would have slope 1. Here x grows by only 3/7 per row."
    ],
    [
     "When y passes 7",
     "y is only the row number; the fraction decides about x."
    ],
    [
     "When the accumulated numerator reaches 3",
     "3 is what is added on each row, not the limit."
    ],
    [
     "When the accumulated numerator passes 7",
     "Correct. The fraction then passes 1: x + 1, and 7 is subtracted from the numerator."
    ]
   ],
   "a": 3
  },
  {
   "q": "A drawing program stores a line only as its starting point and its ending point. Which storage format is this?",
   "o": [
    [
     "Information storage format",
     "Correct. Only the information used to work with the image is stored."
    ],
    [
     "Display memory storage",
     "That format copies the display memory bit by bit."
    ],
    [
     "Compressed memory storage",
     "That stores the whole display memory, only in compressed form."
    ],
    [
     "Image only storage format",
     "That stores the created image itself, not the data of its lines."
    ]
   ],
   "a": 0
  },
  {
   "q": "An attribute byte of the book is 1 100 0 111 (bits 0 to 7 from the left). What does it say?",
   "o": [
    [
     "Not blinking, high intensity",
     "Bit 0 is 1, which means blink, and bit 4 is 0, which means low."
    ],
    [
     "Blinking, high intensity",
     "Blink is right, but the intensity bit (bit 4) is 0, that is low."
    ],
    [
     "Blinking, low intensity, background 100, foreground 111",
     "Correct. Bit 0 blink, bits 1 to 3 background, bit 4 intensity, bits 5 to 7 foreground."
    ],
    [
     "Blinking, low intensity, background 111, foreground 100",
     "The two colour groups were exchanged: the background comes first."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which filling technique needs the edges of the polygon and never needs a seed?",
   "o": [
    [
     "Flood filling",
     "Flood filling starts from a seed and looks at pixels, not at edges."
    ],
    [
     "Scan line polygon filling",
     "Correct. It intersects each scan line with the edges, sorts, and fills between pairs."
    ],
    [
     "Both techniques",
     "Only one of them uses the edges; the other uses the 8 neighbours of a pixel."
    ],
    [
     "Neither technique",
     "The polygon algorithm of the slides is built on the edges."
    ]
   ],
   "a": 1
  }
 ],
 "5": [
  {
   "q": "The point (5, 1) is rotated by 90° about the pivot (2, 1). What is its image?",
   "o": [
    [
     "(-1, 5)",
     "This is the rotation about the origin. The pivot was ignored."
    ],
    [
     "(2, 4)",
     "Correct. Relative to the pivot the point is (3,0); it turns to (0,3); adding (2,1) gives (2,4)."
    ],
    [
     "(2, -2)",
     "This is the clockwise result: (3,0) turned to (0,-3)."
    ],
    [
     "(0, 3)",
     "The point was not translated back by (2,1) after the rotation."
    ]
   ],
   "a": 1
  },
  {
   "q": "An object is scaled by S(2, 1), then rotated by R(90), then translated by T(1, 1). Which matrix is the composite?",
   "o": [
    [
     "\\(\\begin{bmatrix}0&-2&1\\\\1&0&1\\\\0&0&1\\end{bmatrix}\\)",
     "Here the rotation is done before the scaling, T S R. The factor 2 must act on the old x."
    ],
    [
     "\\(\\begin{bmatrix}0&-1&0\\\\2&0&0\\\\0&0&1\\end{bmatrix}\\)",
     "This is R S only. The translation (1,1) is missing in the last column."
    ],
    [
     "\\(\\begin{bmatrix}0&-1&-1\\\\2&0&2\\\\0&0&1\\end{bmatrix}\\)",
     "This is R S T: the translation was done first, so it was scaled and rotated too."
    ],
    [
     "\\(\\begin{bmatrix}0&-1&1\\\\2&0&1\\\\0&0&1\\end{bmatrix}\\)",
     "Correct. M = T R S: x' = -y + 1 and y' = 2x + 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "The point (2, 1) is sheared in y direction with shy = 3. What is the result?",
   "o": [
    [
     "(2, 7)",
     "Correct. x stays 2 and y' = y + 3x = 1 + 6 = 7."
    ],
    [
     "(5, 1)",
     "This is a shear in x direction: x + 3y = 5."
    ],
    [
     "(2, 6)",
     "The product 3x replaced y instead of being added to it."
    ],
    [
     "(2, 4)",
     "This adds 3 alone, as a translation does. A shear adds shy times x."
    ]
   ],
   "a": 0
  },
  {
   "q": "A rectangle of area 6 is sheared in x direction with shx = 4. What is the area of the result?",
   "o": [
    [
     "24",
     "The area is multiplied by the determinant, not by the shear factor."
    ],
    [
     "10",
     "The shear factor is not added to the area; the layers only slide."
    ],
    [
     "6",
     "Correct. A shear matrix has determinant 1, so the area of the sheared figure stays the same."
    ],
    [
     "1.5",
     "The area is not divided by the factor. Only a scaling can make the area smaller."
    ]
   ],
   "a": 2
  },
  {
   "q": "A figure is reflected about the x axis and the result is reflected about the y axis. Which single transformation is equal to both together?",
   "o": [
    [
     "A reflection about the line y = x",
     "That exchanges x and y. Here x and y keep their places and only change signs."
    ],
    [
     "A rotation by 180° about the origin",
     "Correct. The product has -1, -1 on the diagonal, which is R(180°), as the book points out."
    ],
    [
     "A rotation by 90° about the origin",
     "R(90°) has zeros on the diagonal. Here the diagonal is -1, -1."
    ],
    [
     "The identity, nothing changes",
     "Only reflecting twice about the same axis gives the identity."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which transformation undoes T(3, -2)?",
   "o": [
    [
     "T(3, -2) again",
     "Two translations add, so this gives T(6, -4), even farther away."
    ],
    [
     "T(-2, 3)",
     "The two distances are exchanged. Together they would give T(1, 1)."
    ],
    [
     "S(-3, 2)",
     "A scaling multiplies; it cannot take away a constant distance for every point."
    ],
    [
     "T(-3, 2)",
     "Correct. The distances add up to (0, 0), which is the identity. The same idea is the last step of a pivot rotation."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the size of the product of a 4×2 matrix and a 2×5 matrix?",
   "o": [
    [
     "4×5",
     "Correct. The inner numbers (2 and 2) match, and the outer numbers give the size."
    ],
    [
     "2×2",
     "These are the inner numbers. They must match but they disappear in the result."
    ],
    [
     "5×4",
     "Rows of the first come first: 4 rows and 5 columns, not the reverse."
    ],
    [
     "They are not compatible",
     "The first has 2 columns and the second has 2 rows, so they are compatible."
    ]
   ],
   "a": 0
  },
  {
   "q": "Calculate \\(AB\\) for \\(A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}2&0\\\\1&3\\end{bmatrix}\\).",
   "o": [
    [
     "\\(\\begin{bmatrix}2&0\\\\3&12\\end{bmatrix}\\)",
     "This multiplies entry by entry. Matrix multiplication is row times column with a sum."
    ],
    [
     "\\(\\begin{bmatrix}2&4\\\\10&14\\end{bmatrix}\\)",
     "This is BA. The order of the two matrices was reversed."
    ],
    [
     "\\(\\begin{bmatrix}4&6\\\\10&12\\end{bmatrix}\\)",
     "Correct. 1·2 + 2·1 = 4, 1·0 + 2·3 = 6, 3·2 + 4·1 = 10, 3·0 + 4·3 = 12."
    ],
    [
     "\\(\\begin{bmatrix}4&10\\\\6&12\\end{bmatrix}\\)",
     "The numbers are right but rows and columns are exchanged (the transpose)."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which 2×2 matrix rotates by 30° in the clockwise direction?",
   "o": [
    [
     "\\(\\begin{bmatrix}0.866&-0.5\\\\0.5&0.866\\end{bmatrix}\\)",
     "This is +30°, which is counterclockwise: the minus sign is in the first row."
    ],
    [
     "\\(\\begin{bmatrix}0.866&0.5\\\\-0.5&0.866\\end{bmatrix}\\)",
     "Correct. Clockwise means θ = -30°: cos is still 0.866, and sin(-30°) = -0.5 moves the minus sign to the second row."
    ],
    [
     "\\(\\begin{bmatrix}0.5&0.866\\\\-0.866&0.5\\end{bmatrix}\\)",
     "This is clockwise, but by 60°: cos and sin of 30° are exchanged."
    ],
    [
     "\\(\\begin{bmatrix}-0.866&0.5\\\\0.5&0.866\\end{bmatrix}\\)",
     "The columns are a mirror image: its determinant is -1, so it is not a rotation at all."
    ]
   ],
   "a": 1
  },
  {
   "q": "The reflection matrix \\(\\begin{bmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\) is applied twice to a point. What is the result?",
   "o": [
    [
     "The point with both signs changed",
     "No sign is changed by this matrix; it only exchanges x and y."
    ],
    [
     "The point with x and y exchanged",
     "That is the result after one application. The second one exchanges them back."
    ],
    [
     "The point on the line y = x nearest to it",
     "That would be a projection onto the line. A mirror image of a mirror image is the object itself."
    ],
    [
     "The original point",
     "Correct. Exchanging x and y twice brings them back; the matrix times itself is the identity."
    ]
   ],
   "a": 3
  },
  {
   "q": "The point P(4, 6) is scaled about the origin to Q(2, 18). What are the factors?",
   "o": [
    [
     "sx = 0.5, sy = 3",
     "Correct. sx = 2/4 = 0.5 and sy = 18/6 = 3: new divided by old."
    ],
    [
     "sx = 2, sy = 1/3",
     "This is old divided by new. It would take Q back to P."
    ],
    [
     "sx = -2, sy = 12",
     "These are differences, new minus old, which are translation distances."
    ],
    [
     "sx = 3, sy = 0.5",
     "The two factors are exchanged: 4·3 = 12, not 2."
    ]
   ],
   "a": 0
  },
  {
   "q": "According to the course book, singular value decomposition (SVD) writes any 2D matrix as which product?",
   "o": [
    [
     "Translation, scale, translation",
     "That is the pattern for scaling about a fixed point, and a 2×2 matrix cannot hold a translation."
    ],
    [
     "Shear, shear, shear",
     "The book uses a shear as the example that is decomposed, not as the pieces."
    ],
    [
     "Rotation, scale, rotation",
     "Correct. This is why a circle becomes an ellipse under any such matrix, even a shear."
    ],
    [
     "Scale, reflection, scale",
     "This has no rotation, so it could never produce a tilted shape such as a shear gives."
    ]
   ],
   "a": 2
  }
 ],
 "6": [
  {
   "q": "The point (1, 2, 3) is rotated by 90° in the x-y plane and then reflected with respect to the y-z plane. What is the result?",
   "o": [
    [
     "(-2, -1, 3)",
     "This is the reverse order: reflected to (-1,2,3) first, then rotated."
    ],
    [
     "(2, 1, 3)",
     "Correct. The rotation about z gives (-2,1,3), and the reflection changes the sign of x."
    ],
    [
     "(-2, 1, 3)",
     "This is only the rotation. The reflection has not been applied."
    ],
    [
     "(-2, 1, -3)",
     "This reflects with respect to the x-y plane (z changes). For the y-z plane x changes."
    ]
   ],
   "a": 1
  },
  {
   "q": "The point (1, 2, 3) is rotated by 90° about z and then by 90° about x. What is the result?",
   "o": [
    [
     "(-2, -3, 1)",
     "Correct. About z: (-2, 1, 3). About x: x stays -2, y' = -3, z' = 1."
    ],
    [
     "(3, 1, 2)",
     "This is the reverse order: about x first gives (1,-3,2), then about z."
    ],
    [
     "(-2, 3, -1)",
     "The second rotation was done by -90° about x."
    ],
    [
     "(-2, 1, 3)",
     "This is the point after the first rotation only."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the book notation, what does the elementary shear \\(H_{XZ}(s)\\) do?",
   "o": [
    [
     "It changes z by x: z' = z + s·x",
     "That is HZX(s). The first subscript is the coordinate that changes."
    ],
    [
     "It changes both x and z by y",
     "An elementary shear has only one factor and changes one coordinate."
    ],
    [
     "It exchanges x and z",
     "Exchanging coordinates is a reflection about a plane such as x = z, not a shear."
    ],
    [
     "It changes x by z: x' = x + s·z",
     "Correct. s stands in row X and column Z: X is changed and Z does the shearing."
    ]
   ],
   "a": 3
  },
  {
   "q": "The matrix with diagonal 1, 1, 1, 1/2 (all other entries 0) is applied to the point (3, 4, 5, 1). Which 3D point is the result?",
   "o": [
    [
     "(3, 4, 5)",
     "The first three numbers are unchanged, but the last is 1/2 and must be normalized to 1."
    ],
    [
     "(1.5, 2, 2.5)",
     "The numbers were multiplied by 1/2. To normalize we divide by the last number."
    ],
    [
     "(6, 8, 10)",
     "Correct. The result is (3, 4, 5, 1/2). Dividing by 1/2 gives (6, 8, 10, 1): uniform scaling by 2."
    ],
    [
     "(3, 4, 2.5)",
     "The factor 1/2 is in the fourth row, so it acts on the last number and not on z."
    ]
   ],
   "a": 2
  },
  {
   "q": "The point (3, 1, 5) is rotated by 90° about the axis parallel to x that passes through (0, 1, 2). What is the result?",
   "o": [
    [
     "(3, -5, 1)",
     "This is the rotation about the x axis itself. The position of the axis was ignored."
    ],
    [
     "(3, -2, 2)",
     "Correct. Relative to the axis (y, z) = (0, 3); it turns to (-3, 0); adding (1, 2) gives (-2, 2)."
    ],
    [
     "(3, -3, 0)",
     "The translation back by (0, 1, 2) is missing."
    ],
    [
     "(3, 4, 2)",
     "This is the negative direction: (0, 3) turned to (3, 0)."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the last step of a rotation about an arbitrary axis?",
   "o": [
    [
     "Rotate through the specified angle",
     "This is the middle step, done while the axis lies on a principal axis."
    ],
    [
     "Return the rotation axis to its original orientation",
     "This is step 4. After it the axis has the right direction but still passes through the origin."
    ],
    [
     "Make the rotation axis coincide with a principal axis",
     "This is step 2, done to reach a rotation that we know."
    ],
    [
     "Return the rotation axis to its original position",
     "Correct. The first step was the translation, so its inverse is the last step."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which combination is a rigid transformation?",
   "o": [
    [
     "Rotation and translation",
     "Correct. Without scaling, distances and angles are kept and the object only changes its pose."
    ],
    [
     "Translation and uniform scaling",
     "The size changes, so distances are not preserved. This is a similarity transformation."
    ],
    [
     "Rotation and shearing",
     "A shear distorts the shape: angles and distances change."
    ],
    [
     "Non-uniform scaling and rotation",
     "The proportions of the object change, so it is not rigid."
    ]
   ],
   "a": 0
  },
  {
   "q": "The point (2, 3, 4) is reflected about the x axis (the axis, not a plane). What is its image?",
   "o": [
    [
     "(-2, 3, 4)",
     "This is the reflection on the y-z plane, which changes only x."
    ],
    [
     "(2, -3, 4)",
     "This is the reflection on the z-x plane, which changes only y."
    ],
    [
     "(2, -3, -4)",
     "Correct. It equals a 180° rotation about x: x stays, y and z change their signs."
    ],
    [
     "(-2, -3, -4)",
     "This changes all three signs, a reflection about the origin."
    ]
   ],
   "a": 2
  },
  {
   "q": "An object is reflected on the x-y plane and then on the y-z plane. Which single transformation is the same?",
   "o": [
    [
     "A rotation by 180° about the z axis",
     "That gives (-x, -y, z). Here z and x change their signs, not y."
    ],
    [
     "A rotation by 180° about the y axis",
     "Correct. The result is (-x, y, -z), and only y keeps its sign."
    ],
    [
     "A reflection on the z-x plane",
     "That changes only y, the one coordinate which stays here."
    ],
    [
     "The identity",
     "Only two reflections on the same plane cancel each other."
    ]
   ],
   "a": 1
  },
  {
   "q": "Starting from the z rotation, which replacement gives the equations of the rotation about the x axis?",
   "o": [
    [
     "Put z for x and x for y",
     "That gives z' = z cos θ - x sin θ, the rotation about the y axis."
    ],
    [
     "Exchange x and z, keep y",
     "That is no cyclic permutation; it reverses the direction of the rotation about x."
    ],
    [
     "Change the sign of θ",
     "That only reverses the rotation; it is still about the z axis."
    ],
    [
     "Put y for x and z for y",
     "Correct. It gives y' = y cos θ - z sin θ and z' = y sin θ + z cos θ."
    ]
   ],
   "a": 3
  },
  {
   "q": "A 4×4 matrix shears with respect to the z axis with shx = 5 and shy = 7. How many of its 16 elements are 0?",
   "o": [
    [
     "10",
     "Correct. Four 1s on the diagonal and two shear factors leave 16 - 6 = 10 zeros."
    ],
    [
     "12",
     "This is the number for the identity matrix. The two shear factors are not zero."
    ],
    [
     "11",
     "Only one shear factor was counted. A shear with respect to z has two, shx and shy."
    ],
    [
     "6",
     "This is the number of elements that are not zero."
    ]
   ],
   "a": 0
  },
  {
   "q": "The point (2, 1, 1) is scaled uniformly by 3 about the fixed point (1, 1, 1). What is the result?",
   "o": [
    [
     "(6, 3, 3)",
     "This is scaling about the origin. The fixed point was not used."
    ],
    [
     "(3, 0, 0)",
     "This is the point before the translation back by (1, 1, 1)."
    ],
    [
     "(4, 1, 1)",
     "Correct. Relative to the fixed point it is (1,0,0), scaled to (3,0,0), and back to (4,1,1)."
    ],
    [
     "(5, 4, 4)",
     "This adds 3 to each coordinate, which is a translation."
    ]
   ],
   "a": 2
  }
 ],
 "7": [
  {
   "q": "Window (0, 0) to (5, 3). The line goes from (-2, 2) to (2, 6). What does Cohen-Sutherland decide?",
   "o": [
    [
     "Accept at once, because AND = 0000",
     "Accepting needs OR = 0000. The codes are 0001 and 1000, so OR = 1001; AND = 0000 only means \"not rejected yet\"."
    ],
    [
     "Clip once, then reject, because both codes have T = 1",
     "Correct. The left end moves to (0, 4), code 1000. The other end is 1000 too, so AND = 1000 and nothing is visible."
    ],
    [
     "Reject at once, because the first codes give AND = 1001",
     "The first codes 0001 and 1000 share no bit: 1001 is their OR. The AND is 0000, so it is not rejected at the first test."
    ],
    [
     "Visible from (0, 4) to (2, 6)",
     "Both points are above ymax = 3, so they are outside. The algorithm must recode (0, 4) before it accepts anything."
    ]
   ],
   "a": 1
  },
  {
   "q": "The world window has bottom = -2 and top = 6. Which offset dy is used in the world to NDC mapping (range -1 to 1)?",
   "o": [
    [
     "0.25",
     "This is the scale sy = 2/(6 + 2) = 0.25, not the offset."
    ],
    [
     "0.5",
     "The size is right but the sign is wrong: the formula is dy = -(t + b)/(t - b)."
    ],
    [
     "-1",
     "This is the offset for a window that starts at 0. Here t + b = 4, not 8."
    ],
    [
     "-0.5",
     "Correct. dy = -(6 + (-2))/(6 - (-2)) = -4/8 = -0.5. Check: 0.25 × 6 - 0.5 = 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "The clip window goes from (0, 0) to (5, 3). The point (5, 3) is displayed.",
   "o": [
    [
     "True",
     "Correct. The conditions are 0 ≤ 5 ≤ 5 and 0 ≤ 3 ≤ 3. The inequalities include equality, so a corner of the window is kept."
    ],
    [
     "False",
     "A point is clipped only if one of the 4 inequalities fails. Here none fails, and the region code of the corner is 0000."
    ]
   ],
   "a": 0
  },
  {
   "q": "A polygon edge goes from (2, 5) to (8, 2). It is clipped against the right edge x = 6 (inside means x ≤ 6). What does Sutherland-Hodgeman output for this polygon edge?",
   "o": [
    [
     "(6, 2)",
     "x was moved to 6 but y was kept from the outside vertex. On the line with slope -1/2, x = 6 gives y = 3."
    ],
    [
     "(6, 3) and (8, 2)",
     "(8, 2) is outside, so it is not saved. The end vertex is saved only when it is inside."
    ],
    [
     "(6, 3)",
     "Correct. The edge goes from inside to outside, so only the intersection is saved: y = 5 - (1/2)(6 - 2) = 3."
    ],
    [
     "(2, 5) and (6, 3)",
     "(2, 5) is saved when the previous edge, which ends at it, is processed. This edge adds only the intersection."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which statement is true for polygon clipping but not for clipping a single line?",
   "o": [
    [
     "The result can contain points that lie on no edge of the original shape",
     "Correct. A corner of the window can become a vertex of the clipped polygon although no original edge passes through it."
    ],
    [
     "Parts outside the window are removed",
     "This is the definition of clipping, so it is true for points, lines and polygons alike."
    ],
    [
     "The intersection with a window edge may have to be computed",
     "Lines need it too: Cohen-Sutherland computes the intersection for each nonzero bit it uses."
    ],
    [
     "The window is a rectangle in standard position",
     "The same window is used for all three kinds of clipping in this chapter."
    ]
   ],
   "a": 0
  },
  {
   "q": "The window goes from (0, 0) to (5, 3). Which point has the region code 1010 (T B R L)?",
   "o": [
    [
     "(-2, 5)",
     "This point is above and to the left: 1001. The last bit is L, not R."
    ],
    [
     "(7, 5)",
     "Correct. y = 5 is above 3, so T = 1, and x = 7 is right of 5, so R = 1: 1010."
    ],
    [
     "(7, -1)",
     "This point is below and to the right: 0110. The first bit would need y greater than 3."
    ],
    [
     "(-1, -1)",
     "This point is below and to the left: 0101, the opposite corner region."
    ]
   ],
   "a": 1
  },
  {
   "q": "The endpoints of a line have the codes 0001 and 0101. What do we do?",
   "o": [
    [
     "Accept it, because the OR has a 1",
     "Accepting needs an OR of 0000. Here the OR is 0101."
    ],
    [
     "Clip it against the bottom edge",
     "Clipping comes only after both tests fail to decide. Here the AND test already rejects the line."
    ],
    [
     "Clip it against the left edge",
     "Both ends are left of the window, so there is no visible part to look for on that edge."
    ],
    [
     "Reject it, because the AND is 0001",
     "Correct. Both ends are left of the window (same bit L), so the whole line is invisible."
    ]
   ],
   "a": 3
  },
  {
   "q": "An outside endpoint has the code 0101. The algorithm reads the bits from left to right. Which edge is used first, and what is computed?",
   "o": [
    [
     "The left edge: x = xmin, compute y",
     "The bit L is the last one in T B R L. Reading from left to right, the first 1 is the bit B."
    ],
    [
     "The top edge: y = ymax, compute x",
     "The first bit, T, is 0, so the point is not above the window."
    ],
    [
     "The bottom edge: y = ymin, compute x",
     "Correct. In 0101 the first 1 is the second bit, B. On a horizontal edge y is known and x comes from the line equation."
    ],
    [
     "The bottom edge: y = ymin, and x stays as it was",
     "The edge is right, but keeping x moves the point off the line. x must be computed: x = x0 + (ymin - y0)/m."
    ]
   ],
   "a": 2
  },
  {
   "q": "Window (1, 1) to (7, 5). Which part of the line from (-1, 7) to (9, 2) is visible?",
   "o": [
    [
     "(3, 5) to (7, 3)",
     "Correct. m = -5/10 = -0.5. Code 1001: top edge y = 5 gives x = 3, and (3, 5) is already inside. Code 0010: x = 7 gives y = 3."
    ],
    [
     "(1, 6) to (7, 3)",
     "This clips the first end against the left edge only. (1, 6) is still above ymax = 5, code 1000."
    ],
    [
     "(3, 5) to (9, 2)",
     "The first end is right, but the second end has code 0010 and still has to be clipped at x = 7."
    ],
    [
     "(1, 5) to (7, 2)",
     "The coordinates were cut to the window limits one by one. (1, 5) is a corner of the window, not a point of the line."
    ]
   ],
   "a": 0
  },
  {
   "q": "A display window is 800 pixels wide and 600 pixels high. What is its aspect ratio?",
   "o": [
    [
     "0.75",
     "This is height / width, 600/800. The slide defines the aspect ratio as width / height."
    ],
    [
     "1.33",
     "Correct. Aspect ratio = width / height = 800/600 = 1.33, that is 4 : 3."
    ],
    [
     "480,000",
     "This is width × height, the number of pixels in the window, not a ratio."
    ],
    [
     "200",
     "This is the difference width - height; a ratio is a division."
    ]
   ],
   "a": 1
  },
  {
   "q": "Why is the NDC step placed between world space and screen space?",
   "o": [
    [
     "Because the model must be measured in metres",
     "Metres, or any other units, belong to world space. NDC has no units of the problem."
    ],
    [
     "Because pixels are addressed in NDC",
     "Pixels are addressed in screen-space coordinates. NDC values are only between -1 and 1."
    ],
    [
     "Because the clip window is always square",
     "The window can be any rectangle; x and y have their own scales, sx and sy."
    ],
    [
     "Because it is like screen space but has no hardware display dependencies",
     "Correct. The graphics are first put in one standard range, which can then be matched to any output device."
    ]
   ],
   "a": 3
  },
  {
   "q": "Triangle (1, 1), (6, 1), (1, 6) is clipped with Sutherland-Hodgeman by the window (0, 0) to (4, 4). How many vertices does the final polygon have?",
   "o": [
    [
     "3",
     "The two corners (6, 1) and (1, 6) are outside, and each of them is replaced by two intersection points, so the number grows."
    ],
    [
     "4",
     "This is the list after the right edge only: (1,1), (4,1), (4,3), (1,6). The top edge still has to cut off (1, 6)."
    ],
    [
     "5",
     "Correct. The right edge gives (4,1) and (4,3); the top edge gives (3,4) and (1,4). With (1,1) that is 5 vertices."
    ],
    [
     "6",
     "This counts an outside corner as well. (6, 1) and (1, 6) are never saved: only (1, 1) and the four intersections remain."
    ]
   ],
   "a": 2
  }
 ],
 "8": [
  {
   "q": "Red light and cyan light, both at full strength, fall on the same white spot. What colour does the spot have?",
   "o": [
    [
     "Black",
     "That is the result for inks that absorb everything. Here lights are added, so the spot gets brighter."
    ],
    [
     "White",
     "Correct. Cyan light is G + B, so R + (G + B) = white. Complementary lights add up to white."
    ],
    [
     "Magenta",
     "Magenta is red + blue only. Cyan light also contains green."
    ],
    [
     "Yellow",
     "Yellow is red + green only. Cyan light also contains blue."
    ]
   ],
   "a": 1
  },
  {
   "q": "A page printed with pure magenta ink is lit by green light only. How does the printed area look?",
   "o": [
    [
     "Green",
     "White paper would look green in this light, but magenta ink absorbs exactly the green component."
    ],
    [
     "Magenta",
     "Magenta needs red and blue light to reflect, and there is none in this lamp."
    ],
    [
     "White",
     "White means that all components are reflected; the lamp gives only green and the ink absorbs it."
    ],
    [
     "Black",
     "Correct. Magenta ink absorbs green (M = W - G), so nothing is left to be reflected."
    ]
   ],
   "a": 3
  },
  {
   "q": "Where in the RGB cube is the colour (0.5, 0.5, 0.5)?",
   "o": [
    [
     "In the middle of the diagonal from black to white",
     "Correct. R = G = B gives a grey, and all greys lie on this diagonal."
    ],
    [
     "At the corner opposite to black",
     "The corner opposite to black is white, (1, 1, 1)."
    ],
    [
     "On the edge from black to red",
     "On that edge G = B = 0, for example (0.5, 0, 0)."
    ],
    [
     "In the middle of the edge from red to yellow",
     "That point is (1, 0.5, 0), an orange colour, because on this edge R stays 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "The tri-stimulus values of a colour are X = 2, Y = 3 and Z = 5. What are x and y in the chromaticity diagram?",
   "o": [
    [
     "x = 2, y = 3",
     "These are the values themselves. They must be divided by the sum X + Y + Z = 10."
    ],
    [
     "x = 0.4, y = 0.6",
     "These are divided by X + Y = 5. The sum in the formula also contains Z."
    ],
    [
     "x = 0.2, y = 0.3",
     "Correct. x = 2/10 and y = 3/10. Then z = 0.5 and the three add up to 1."
    ],
    [
     "x = 0.3, y = 0.5",
     "These are y and z. x belongs to X, which is 2 here."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the CIE chromaticity diagram, what is the saturation at the point of equal energy?",
   "o": [
    [
     "100%",
     "Complete saturation is found on the boundary of the diagram, not at the point of equal energy."
    ],
    [
     "Zero",
     "Correct. Moving from the boundary towards this point adds white, until the saturation is zero."
    ],
    [
     "65%",
     "65% is the part of the cones that is sensitive to red light. It has nothing to do with this point."
    ],
    [
     "It depends on the monitor",
     "The diagram describes colour perception, not a device. Only the gamut triangle depends on the monitor."
    ]
   ],
   "a": 1
  },
  {
   "q": "An X-ray source sends out a lot of energy, but the eye sees nothing. Which description is right?",
   "o": [
    [
     "High luminance and low radiance",
     "The two are exchanged. Radiance is the energy that leaves the source; luminance is what the observer perceives."
    ],
    [
     "High brightness and low radiance",
     "Brightness is a subjective sensation. If nothing is seen there is no such sensation, and the energy sent out is high."
    ],
    [
     "Zero radiance and zero luminance",
     "The radiance is not zero, because the source sends out energy, measured in watts."
    ],
    [
     "High radiance and almost zero luminance",
     "Correct. Radiance counts all the energy from the source; luminance counts only what an observer perceives."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the advantage of the NTSC (YIQ) colour space?",
   "o": [
    [
     "The grey-scale information is separated from the colour data",
     "Correct. Y alone serves a monochrome TV, and I and Q add the colour, so one signal works for both."
    ],
    [
     "It can produce every visible colour",
     "The book says that no mixing of three primaries can produce all colours, and it gives no such claim for YIQ."
    ],
    [
     "It uses only two components",
     "It has three components: luminance Y, hue I and saturation Q."
    ],
    [
     "It was made for offset printing",
     "Offset printing uses CMYK. NTSC is used in television in the USA."
    ]
   ],
   "a": 0
  },
  {
   "q": "In an indexed image, what does the number stored in the data matrix for a pixel mean?",
   "o": [
    [
     "The amount of red in the pixel",
     "In an indexed image the red, green and blue amounts stand in the colour map, not in the data matrix."
    ],
    [
     "The brightness of the pixel",
     "That would be a grey-scale image. In an indexed image the number has no brightness meaning by itself."
    ],
    [
     "A pointer to a row of the colour map",
     "Correct. The value is used as a pointer into the map, and the map row gives the colour."
    ],
    [
     "The number of bits of the pixel",
     "The number of bits per pixel is the pixel depth; it is the same for all pixels and is not stored in each of them."
    ]
   ],
   "a": 2
  },
  {
   "q": "A display uses 6 bits for each of R, G and B. What are its pixel depth and its number of colours?",
   "o": [
    [
     "6 bits and 64 colours",
     "This counts one component only. A pixel stores all three components."
    ],
    [
     "18 bits and 192 colours",
     "The depth is right, but the levels were added, 64 × 3. They must be multiplied."
    ],
    [
     "24 bits and 16,777,216 colours",
     "These are the numbers for 8 bits per component. Here each component has only 6 bits."
    ],
    [
     "18 bits and 262,144 colours",
     "Correct. 3 × 6 = 18 bits per pixel and 2^18 = 64 × 64 × 64 = 262,144 colours."
    ]
   ],
   "a": 3
  },
  {
   "q": "HSV and HSB are the same colour model.",
   "o": [
    [
     "True",
     "Correct. The slide notes that they are the same: V (value) is the brightness, the B of HSB."
    ],
    [
     "False",
     "Only the name of the third component differs. Value and brightness mean the same thing here."
    ]
   ],
   "a": 0
  },
  {
   "q": "What does the MATLAB function imcomplement do to an RGB image in the course book?",
   "o": [
    [
     "It separates the red component",
     "The red component is taken with i(:,:,1), the first layer of the image matrix."
    ],
    [
     "It converts the image from RGB to CMY",
     "Correct. The complement is 1 minus each value, which is exactly C = W - R, M = W - G, Y = W - B."
    ],
    [
     "It converts the image to NTSC",
     "That is done by rgb2ntsc, which gives the layers Y, I and Q."
    ],
    [
     "It joins three components into one image",
     "That is done by cat(3, ...), which puts the three layers together."
    ]
   ],
   "a": 1
  },
  {
   "q": "In an HSV colour picker, the user has fixed V and clicks on a point of the disk. What does the position of the point choose?",
   "o": [
    [
     "The amounts of red, green and blue separately",
     "Separate control of the three components is the RGB picker with its sliders."
    ],
    [
     "The value and the pixel depth",
     "V is already fixed by its own control, and the pixel depth is a property of the image format."
    ],
    [
     "The hue by its angle and the saturation by its distance from the centre",
     "Correct. The disk is a slice through the HSV cylinder at the chosen V, in polar coordinates."
    ],
    [
     "The cyan, magenta and yellow inks",
     "Inks belong to the CMYK model. The disk shows a slice of the HSV cylinder."
    ]
   ],
   "a": 2
  }
 ],
 "9": [
  {
   "q": "A player walks off a ledge. COYOTE_TIME is 0.15 s and each physics step is 1/60 s. How long after leaving the floor is a jump still possible?",
   "o": [
    [
     "About 9 steps, because 0.15 × 60 = 9",
     "Correct. The timer loses 1/60 s each step, so it is used up after about 9 steps."
    ],
    [
     "About 15 steps, because the constant is 0.15",
     "0.15 is a time in seconds, not a number of steps; multiply it by 60."
    ],
    [
     "Zero steps, because is_on_floor() is already false",
     "can_jump is true if is_on_floor() or coyote_timer > 0; the timer is still positive."
    ],
    [
     "60 steps, because physics runs at 60 Hz",
     "60 steps are one full second, much longer than the 0.15 s window."
    ]
   ],
   "a": 0
  },
  {
   "q": "With 32×32 tiles, which cell does <code>local_to_map</code> return for the position (100, 70)?",
   "o": [
    [
     "(4, 3)",
     "This rounds up. Cells are counted from 0, so the fraction is dropped."
    ],
    [
     "(2, 3)",
     "x and y are swapped: 100 belongs to x and gives 3."
    ],
    [
     "(100, 70)",
     "This is still the position in pixels; local_to_map converts it to a cell."
    ],
    [
     "(3, 2)",
     "Correct. 100 / 32 = 3.125 and 70 / 32 = 2.19; the fractions are dropped."
    ]
   ],
   "a": 3
  },
  {
   "q": "An enemy is at (0, 0) and the player at (80, 60). chase_speed is 150. What is <code>velocity.x</code> after <code>normalized()</code>?",
   "o": [
    [
     "150",
     "All the speed would be on x only if the player were exactly to the side, with dir.x = 1."
    ],
    [
     "120",
     "Correct. The distance is √(6400 + 3600) = 100, dir.x = 80/100 = 0.8, and 0.8 × 150 = 120."
    ],
    [
     "90",
     "90 = 0.6 × 150 is the y part of the direction, not the x part."
    ],
    [
     "12000",
     "This is 80 × 150, the result without normalized()."
    ]
   ],
   "a": 1
  },
  {
   "q": "lives starts at 3 and the player loses a life four times. In which call is <code>game_over</code> first emitted?",
   "o": [
    [
     "The 4th",
     "The test is &lt;= 0, not &lt; 0, so it is already true at 0, one call earlier."
    ],
    [
     "The 1st",
     "After the first call lives is 2, which is not 0 or less."
    ],
    [
     "The 3rd",
     "Correct. lives goes 2, 1, 0, and the test lives &lt;= 0 becomes true at 0."
    ],
    [
     "The 2nd",
     "After the second call lives is 1, so the condition is still false."
    ]
   ],
   "a": 2
  },
  {
   "q": "The inventory is empty. The lab's <code>add_item(potion)</code> is called 3 times. How many slots are there?",
   "o": [
    [
     "3 slots, each with count 1",
     "Correct. The function always appends a new slot; it never looks for an existing one."
    ],
    [
     "1 slot with count 3",
     "This needs stacking code that finds the same item first; the lab does not have it."
    ],
    [
     "99 slots with count 1",
     "99 is max_stack, the size limit of a stack, not a number of slots."
    ],
    [
     "0 slots until refresh() is called",
     "refresh() only redraws the UI; the data is appended by add_item itself."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which layer and mask should an enemy DetectionArea use so that it notices only the player body (layer 1)?",
   "o": [
    [
     "Mask on layers 1, 2, 4 and 5",
     "It would then react to other enemies and to hitboxes too, not only to the player."
    ],
    [
     "Mask on layer 2 only",
     "Layer 2 is the enemy body, so the enemy would look for other enemies."
    ],
    [
     "No mask, only its own layer set to 1",
     "A layer says where the object exists. Without a mask it detects nothing."
    ],
    [
     "Mask on layer 1 only",
     "Correct. The mask lists the layers an object detects, so mask 1 sees only the player body."
    ]
   ],
   "a": 3
  },
  {
   "q": "A tween fades in a black overlay, and the scene must change only when the fade has ended. Which line does this?",
   "o": [
    [
     "<code>get_tree().paused = true</code> before change_scene_to_file",
     "This freezes the game; it does not wait for the tween to end."
    ],
    [
     "<code>await tween.finished</code> before change_scene_to_file",
     "Correct. The function waits for the finished signal, then continues and changes the scene."
    ],
    [
     "<code>queue_free()</code> on the overlay",
     "This would delete the overlay, so the fade would vanish."
    ],
    [
     "<code>tween.finished.emit()</code> after change_scene_to_file",
     "Emitting the signal yourself does not wait, and here the scene has already changed."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which animations should have Loop enabled?",
   "o": [
    [
     "jump, hurt and die",
     "These three play once, so Loop is disabled for them."
    ],
    [
     "idle, run, jump, hurt and die",
     "A looping die or hurt animation would start again and again after it ended."
    ],
    [
     "idle and run",
     "Correct. They continue as long as the player stands or runs; the others play once."
    ],
    [
     "run and die",
     "run is right, but die must play one time and then stop."
    ]
   ],
   "a": 2
  },
  {
   "q": "True or False: <code>get_bullet()</code> of an object pool creates a new bullet on every call.",
   "o": [
    [
     "True",
     "This is what pooling avoids: an inactive bullet is reused, and a new one is made only if none is free."
    ],
    [
     "False",
     "Correct. It first looks for an inactive bullet to reuse and instantiates only when there is none."
    ]
   ],
   "a": 1
  },
  {
   "q": "A HUD is a child of the game world, not of a CanvasLayer. What goes wrong when the camera moves?",
   "o": [
    [
     "The HUD stops receiving its signals",
     "Signals do not depend on where the node is drawn; the values still update."
    ],
    [
     "The camera limits are reset to 0",
     "The limits are properties of Camera2D and are not changed by the HUD."
    ],
    [
     "The game pauses until the HUD is drawn",
     "Pausing happens only when get_tree().paused is set to true."
    ],
    [
     "The HUD moves out of view with the world",
     "Correct. Only a CanvasLayer is independent of Camera2D and always drawn on top."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many rows does a GridContainer with Columns = 5 need for 12 inventory slots?",
   "o": [
    [
     "2",
     "Two rows hold only 10 slots, so 2 slots would have no place."
    ],
    [
     "3",
     "Correct. Two full rows hold 10 slots and the last 2 slots start a third row."
    ],
    [
     "5",
     "5 is the number of columns, set in the Columns property."
    ],
    [
     "12",
     "12 rows would need Columns = 1, one slot in each row."
    ]
   ],
   "a": 1
  },
  {
   "q": "You change the speed inside <code>Enemy.tscn</code>. The level holds 20 plain instances of it. What happens?",
   "o": [
    [
     "Only the first instance gets the new speed",
     "No instance is special; they all refer to the same saved scene."
    ],
    [
     "None: each instance must be edited by hand",
     "That is the case for separate copies, which instancing is made to avoid."
    ],
    [
     "All 20 instances get the new speed",
     "Correct. Each instance is a reference to the scene file: edit once, update all."
    ],
    [
     "The level file breaks and must be built again",
     "Changing a property of a scene does not break the levels that use it."
    ]
   ],
   "a": 2
  }
 ]
};
