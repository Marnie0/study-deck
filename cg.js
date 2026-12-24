// Computer Graphics: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.cg = {
 "id": "cg",
 "name": "Computer Graphics",
 "short": "Graphics",
 "code": "CS340",
 "by": "Dr. Mohamed Awad, Dr. Mohamed Abd El Fattah",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction to Computer Graphics",
   "notes": [
    {
     "h": "What is computer graphics?",
     "pts": [
      "<b>Definition (slides and book):</b> the term computer graphics describes <b>any use of computers to create and manipulate images</b>.",
      "<b>Scope (slide list):</b> Industry, Art, Entertainment, Education, Medicine.",
      "<b>The book adds:</b> graphics can be two- or three-dimensional. Images can be <b>completely synthetic</b> or can be produced by <b>manipulating photographs</b>.",
      "<b>The primary goal</b> (a question of the MCQ sheet): creating realistic images, interactive images, and images that can be manipulated. All three are goals, so the answer there is \"All of the above\".",
      "<b>The course:</b> introduction, display technologies, output primitives (scan conversion), 2D transformation, 2D viewing, 3D transformation, colour models. Marks: final 60, midterm 20, work of the year 10, lab 10. Text books: Hearn and Baker; Shirley; the OpenGL Programming Guide."
     ]
    },
    {
     "h": "Applications of computer graphics",
     "pts": [
      "The slides number <b>six applications</b>: entertainment, medical imaging, computer aided design, scientific visualisation, simulation, virtual reality. The table gives what each slide says or shows.",
      "<b>Wire-frame outline (CAD):</b> for some design applications, objects are first displayed in a wire-frame outline, where the shape is suggested by <b>a grid of connected lines</b>. It shows the overall shape and the internal features of the object.",
      "<b>The book also lists:</b> cartoons (often rendered directly from 3D models), visual effects (digital compositing puts backgrounds behind separately filmed foregrounds), animated films, and <b>information visualisation</b>: images of data that have no natural visual form, such as the prices of ten stocks over time.",
      "<b>CAD/CAM (book):</b> computer-aided design and computer-aided manufacturing. Parts are designed on the computer, and the virtual design then guides the manufacturing, for example on a computer-controlled milling device.",
      "<b>Assignment 1</b> asks for a survey of: CAD, CAM (manufacture), CAE (engineering), art and animation, medical, simulators, virtual reality, and <b>augmented reality</b> (virtual objects drawn over the real world ‡)."
     ],
     "table": [
      [
       "Application",
       "What the slides and the book say"
      ],
      [
       "1. Entertainment",
       "Animation (movies) and computer games. Video games use sophisticated 3D models and rendering algorithms."
      ],
      [
       "2. Medical imaging",
       "Creates meaningful images of scanned patient data (X-ray, CT, MRI). Finding patterns in these pictures can help physicians to give quicker and more accurate diagnoses."
      ],
      [
       "3. Computer Aided Design",
       "CAD, or CADD (Computer Aided Drafting and Design): design of buildings, automobiles, aircraft, watercraft, spacecraft, computers, textile, home appliances and many other products."
      ],
      [
       "4. Scientific visualisation",
       "Pictures of scientific data. The slide shows a large molecule, a head with its vessels, and heat-map images."
      ],
      [
       "5. Simulation",
       "Like accurate video gaming. A flight simulator gives the experience of flying; useful for training in situations that are costly or dangerous."
      ],
      [
       "6. Virtual reality",
       "The user can interact with the objects in a 3D scene. Head-mounted display and data gloves give a three-dimensional view and let the user \"pick up\" objects."
      ]
     ]
    },
    {
     "h": "Computer graphics tasks",
     "pts": [
      "<b>Imaging:</b> representing a <b>2D image</b>.",
      "<b>Modeling:</b> representing a <b>3D object</b>. The book: the mathematical specification of shape and appearance properties in a way that can be stored on the computer. Example: a coffee mug as a set of 3D points, a rule to connect them, and a reflection model.",
      "<b>Rendering:</b> constructing <b>2D images from 3D models</b>.",
      "<b>Animation:</b> <b>simulating changes of objects over time</b>. The book: an illusion of motion made with sequences of images.",
      "<b>Do not mix them:</b> imaging is about 2D, modeling is about 3D, rendering goes from 3D to 2D, and animation adds time.",
      "<b>Related areas in the book:</b> user interaction (input devices, application and feedback), virtual reality, visualisation, <b>image processing</b> (manipulating 2D images), <b>3D scanning</b> (range-finding technology that makes measured 3D models), <b>computational photography</b> (new ways of capturing objects and scenes)."
     ],
     "fig": [
      "cg-1-tasks"
     ],
     "figAt": {
      "cg-1-tasks": 4
     },
     "figH": {
      "cg-1-tasks": "Four tasks, four small pictures"
     }
    },
    {
     "h": "The graphics rendering pipeline: three stages",
     "pts": [
      "<b>Rendering is the conversion of a scene into an image</b>: a 3D scene goes in and a 2D image comes out.",
      "<b>Exam answer:</b> the graphics pipeline is <b>a sequence of stages that process 3D models to produce a 2D image</b>.",
      "<b>Why a pipeline?</b> Graphics processes generally execute <b>sequentially</b>. Pipelining the process means <b>dividing it into stages</b>. Especially in real-time rendering, <b>different hardware resources are assigned for each stage</b>.",
      "<b>The three stages in order:</b> (1) Application stage, (2) Geometry stage, (3) Rasterization stage.",
      "<b>The slide drawing:</b> user input enters the application stage (CPU 1 ... CPU n). A <b>FIFO buffer</b> leads to the geometry stage (GE 1 ... GE n), another FIFO buffer leads to the rasterizer stage (RU 1 ... RU n), and an <b>output buffer</b> leads to the <b>video controller</b>."
     ],
     "formula": [
      "3D scene -> Application -> Geometry",
      "         -> Rasterization -> 2D image"
     ],
     "fig": [
      "cg-1-pipeline"
     ],
     "figAt": {
      "cg-1-pipeline": 4
     },
     "figH": {
      "cg-1-pipeline": "Send one cube through the pipeline"
     }
    },
    {
     "h": "The application stage",
     "pts": [
      "It is <b>entirely done in software by the CPU</b>.",
      "<b>It reads data:</b> (1) the <b>world geometry database</b>, (2) the <b>user's input</b> by mice, trackballs, trackers or sensing gloves.",
      "<b>In response to the user's input, the application stage changes the view or the scene.</b>",
      "<b>The slide picture:</b> lists of numbers (vertices) become the wire-frame teapot, and a mouse gives the input."
     ]
    },
    {
     "h": "The geometry stage: from loaded models to the screen",
     "pts": [
      "<b>Steps on the slide, in order:</b> (1) loaded 3D models, (2) model transformation, (3) transformation: viewing, (4) hidden surface elimination, (5) shading: reflection and lighting. The result goes on to imaging.",
      "<b>Preparing shape models:</b> shapes are designed by <b>polygons, parametric curves/surfaces, implicit surfaces</b>, and so on. Each model is <b>defined in its own coordinate system</b>.",
      "<b>Model transformation:</b> objects are put into the scene by applying <b>translation, scaling and rotation</b>. A linear transformation called the <b>homogeneous transformation</b> is used, and <b>the locations of all the vertices are updated</b> by it.",
      "<b>Perspective projection (viewing):</b> we want a picture of the scene as seen <b>from the camera</b>. A perspective transformation converts the <b>3D coordinates to 2D coordinates of the screen</b>. <b>Far objects appear smaller, closer objects appear bigger.</b>",
      "<b>Hidden surface removal:</b> objects <b>occluded by other objects must not be drawn</b>.",
      "<b>Book:</b> drawing the triangles in the proper back-to-front order is almost always solved with the <b>z-buffer</b>, a special memory buffer that solves the problem in a brute-force manner (it keeps the depth of the nearest surface at each pixel ‡).",
      "<b>Book:</b> the geometric work uses a 4D space: three normal coordinates and a <b>fourth homogeneous coordinate</b>, handled with <b>4 x 4 matrices</b> (lecture 6 of this site)."
     ],
     "fig": [
      "cg-1-geometry"
     ],
     "figAt": {
      "cg-1-geometry": 4
     },
     "figH": {
      "cg-1-geometry": "The five steps of the geometry stage, on two equal cubes"
     }
    },
    {
     "h": "Shading",
     "pts": [
      "Shading <b>decides the colour of each pixel</b>, taking into account <b>the object's colour, the lighting condition and the camera position</b>.",
      "<b>The slide drawing:</b> light leaves a point light source, hits the object, and is reflected towards the camera.",
      "<b>Constant shading (ambient):</b> the object is coloured <b>by its own colour</b> only. The picture looks flat, without light and dark sides.",
      "<b>Flat shading:</b> the object is coloured based on <b>its own colour and the lighting condition</b>, with <b>one colour for one face</b>. The faces of the cube and the cone become visible.",
      "<b>Global illumination:</b> the slide shows two pictures only (a room with a mirror ball and a glass ball, and a statue). The idea: light that bounces from other surfaces is counted too, so reflections, soft shadows and light through glass appear ‡."
     ],
     "table": [
      [
       "Shading",
       "Uses",
       "Result"
      ],
      [
       "Constant (ambient)",
       "object colour only",
       "one colour for the whole object"
      ],
      [
       "Flat",
       "object colour + lighting",
       "one colour for each face"
      ]
     ],
     "fig": [
      "cg-1-shading"
     ],
     "figAt": {
      "cg-1-shading": 3
     },
     "figH": {
      "cg-1-shading": "Move the light: constant against flat shading"
     }
    },
    {
     "h": "Rasterization, aliasing and the rasterization stage",
     "pts": [
      "<b>Rasterization (Sheet 1 definition):</b> it <b>converts the vertex information output by the geometry pipeline into pixel information needed by the video display</b>.",
      "<b>Steps of the rasterization stage, in order:</b> (1) rasterization and sampling, (2) texture mapping, (3) image composition, (4) intensity and colour quantization, (5) framebuffer / display.",
      "<b>Aliasing:</b> distortion artifacts produced when representing a <b>high-resolution signal at a lower resolution</b>. On polygons it shows as <b>jagged edges</b>.",
      "<b>Anti-aliasing:</b> a technique to <b>remove aliasing</b>. On the slide the same chessboard floor has smooth edges after it.",
      "<b>Texture mapping:</b> a 2D picture is put on the surface of a 3D model. Slide examples: a picture of stars on a cone, and a tank <b>without textures</b> (plain colours) and <b>with textures</b> (realistic).",
      "<b>Quantization:</b> intensities and colours are rounded to the limited number of levels that the frame buffer can store ‡.",
      "<b>MCQ sheet:</b> the purpose of the rasterizer is to convert 3D geometry into 2D pixels. Moving vertices to screen coordinates, lighting and textures are other steps."
     ],
     "fig": [
      "cg-1-raster"
     ],
     "figAt": {
      "cg-1-raster": 3
     },
     "figH": {
      "cg-1-raster": "Three vertices become pixels, then lose their jagged edges"
     }
    },
    {
     "h": "Frame buffer and pixels",
     "pts": [
      "<b>Frame buffer:</b> an <b>array of computer memory used to store an image to be displayed</b>. This is the exam meaning.",
      "<b>Example:</b> for a screen 512 pixels wide by 512 pixels tall, it must store <b>512 x 512 = 262,144 elements</b>: one element for each pixel on the screen.",
      "<b>A second definition on the definitions slide:</b> \"a video output device that drives a video display from a memory containing the color for every pixel\". Every exam question about the frame buffer wants the memory that stores the image.",
      "<b>Pixel:</b> the <b>smallest unit in a digital display</b>. It has subpixels that emit red, green and blue (RGB) at different intensities. (The slide writes \"a subpixel\"; there are three, one for each colour ‡.)",
      "<b>Numbering of rows:</b> in a 12-by-8 grid the pixel (3,5) is column 3 and row 5. If the rows are numbered <b>from top to bottom</b> it is in the lower half; if they are numbered <b>from bottom to top</b> it is in the upper half. So always check where row 0 is.",
      "<b>To change from one numbering to the other</b> with 8 rows (0 to 7): new row = 7 - old row. Row 5 from the top is row 2 from the bottom."
     ],
     "fig": [
      "cg-1-buffer"
     ],
     "figAt": {
      "cg-1-buffer": 5
     },
     "figH": {
      "cg-1-buffer": "The 12 x 8 frame buffer: where is pixel (3, 5)?"
     }
    },
    {
     "h": "From model to image",
     "pts": [
      "<b>The coordinate spaces in order:</b> Model, World, View, NDC, Display.",
      "<b>Model to World:</b> every model (1 to n) has its own <b>modeling transformation</b> M1 ... Mn, which places it in the one 3D world scene.",
      "<b>World to View:</b> one <b>viewing transformation</b> V gives the 3D view scene, the world as the camera sees it.",
      "<b>Projection</b> gives a 2D scene, and <b>rasterization</b> turns it into the 2D image.",
      "<b>NDC</b> = normalized device coordinates: a standard range that does not depend on the screen. The viewing lecture uses -1 to 1; one other slide and the book text say 0 to 1."
     ],
     "formula": [
      "Model -> World -> View -> NDC -> Display",
      "models -> M1..Mn -> 3D world scene -> V",
      "-> 3D view scene -> projection -> 2D scene",
      "-> rasterization -> 2D image"
     ],
     "fig": [
      "cg-1-spaces"
     ],
     "figAt": {
      "cg-1-spaces": 4
     },
     "figH": {
      "cg-1-spaces": "One point, five coordinate spaces"
     }
    },
    {
     "h": "Passive graphics and interactive graphics",
     "pts": [
      "<b>Passive graphics:</b> application data is mapped onto the display surface of the graphic device. The user only watches. Example: a <b>screen saver</b>.",
      "<b>Interactive graphics:</b> application data is also mapped onto the display surface, but <b>the user can interact with the image by way of a graphic input device</b> (e.g. a mouse), which eases the dialog between the user and the application programs.",
      "<b>The only real difference is the input device:</b> both modes display application data.",
      "<b>\"Real or CG?\"</b> The slides end this part with four pictures (nails, pins, glasses, a wine glass) and ask if each is a photo or made by a computer. They print no answers. The point: a good rendering is hard to tell from a photo."
     ],
     "table": [
      [
       "",
       "Passive",
       "Interactive"
      ],
      [
       "Application data on the display",
       "yes",
       "yes"
      ],
      [
       "User",
       "only watches",
       "interacts with the image"
      ],
      [
       "Input device",
       "not used",
       "used, e.g. a mouse"
      ],
      [
       "Example",
       "screen saver",
       "game, CAD program"
      ]
     ]
    },
    {
     "h": "Graphics definitions",
     "pts": [
      "The table is the slide list. Learn it in this order: point, line, vertex, edge, polygon, mesh. Each one is <b>built from the one before</b>.",
      "<b>Polygon, face and facet</b> are three names for the same thing: the <b>fundamental unit of 3D computer graphics</b>.",
      "<b>2D point and 3D point (MCQ sheet):</b> a 2D point has <b>two</b> coordinates (x, y), a 3D point has <b>three</b> (x, y, z).",
      "<b>Example:</b> a cube has 8 vertices, 12 edges and 6 faces, and the 6 connected faces together are its mesh ‡."
     ],
     "table": [
      [
       "Term",
       "Definition"
      ],
      [
       "Point",
       "A location in space, 2D or 3D. Sometimes denotes one pixel."
      ],
      [
       "Line",
       "Straight path connecting two points. Infinitesimal width, consistent density, begins and ends on points."
      ],
      [
       "Vertex",
       "Point in 3D."
      ],
      [
       "Edge",
       "Line in 3D connecting two vertices."
      ],
      [
       "Polygon / Face / Facet",
       "Arbitrary shape formed by connected vertices. Fundamental unit of 3D computer graphics."
      ],
      [
       "Mesh",
       "Set of connected polygons forming a surface (or object)."
      ],
      [
       "Rendering",
       "Process of generating an image from the model."
      ],
      [
       "Framebuffer",
       "A video output device that drives a video display from a memory containing the color for every pixel."
      ]
     ],
     "fig": [
      "cg-1-mesh"
     ],
     "figAt": {
      "cg-1-mesh": 1
     },
     "figH": {
      "cg-1-mesh": "From one point to a mesh"
     }
    },
    {
     "h": "Raster and vector graphics, graphics APIs and level of detail",
     "pts": [
      "<b>Raster graphics use pixels</b>: the image is a 2D array that stores a value for each pixel. <b>Vector graphics use lines and curves</b>: the image is stored as descriptions of shapes.",
      "<b>Book:</b> vector images are <b>resolution independent</b>, but they <b>must be rasterized</b> before they can be displayed on a raster screen. They fit text, diagrams and mechanical drawings, not photographs.",
      "<b>Graphics API (book):</b> an API is a standard collection of functions to perform a set of related operations. A graphics API draws images and 3D surfaces into windows on the screen.",
      "<b>Every graphics program needs two APIs:</b> a graphics API for the visual output, and a user-interface API for the input.",
      "<b>Two approaches:</b> the <b>integrated approach</b> (Java: graphics and user interface are portable parts of the language), and a <b>software library</b> tied to a language such as C++ (Direct3D and OpenGL), where the user interface is separate and may differ from system to system.",
      "<b>Level of detail (LOD):</b> speed depends strongly on the <b>number of triangles</b>. A model that is far away needs fewer triangles than a close one, so it is useful to keep a varying level of detail."
     ],
     "fig": [
      "cg-1-vector"
     ],
     "figAt": {
      "cg-1-vector": 1
     },
     "figH": {
      "cg-1-vector": "Zoom in: raster against vector"
     }
    }
   ],
   "cards": [
    [
     "Computer graphics",
     "Any use of computers to create and manipulate images."
    ],
    [
     "Scope of computer graphics (5)",
     "Industry, Art, Entertainment, Education, Medicine."
    ],
    [
     "Six applications on the slides",
     "1 Entertainment (movies, games), 2 Medical imaging, 3 Computer Aided Design, 4 Scientific visualisation, 5 Simulation, 6 Virtual reality."
    ],
    [
     "Four CG tasks",
     "Imaging (2D image), Modeling (3D object), Rendering (2D images from 3D models), Animation (changes over time)."
    ],
    [
     "Rendering",
     "Constructing 2D images from 3D models: the process of generating an image from the model."
    ],
    [
     "Graphics pipeline",
     "A sequence of stages that process 3D models to produce a 2D image. Stages: Application, Geometry, Rasterization."
    ],
    [
     "Application stage",
     "Entirely done in software by the CPU. Reads the world geometry database and the user input, and changes the view or scene."
    ],
    [
     "Geometry stage: steps",
     "Loaded 3D models, model transformation, viewing transformation, hidden surface elimination, shading (reflection and lighting)."
    ],
    [
     "Rasterization stage: steps",
     "Rasterization and sampling, texture mapping, image composition, intensity and colour quantization, framebuffer/display."
    ],
    [
     "Rasterization",
     "Converts the vertex information output by the geometry pipeline into pixel information needed by the video display."
    ],
    [
     "Aliasing and anti-aliasing",
     "Aliasing: distortion artifacts produced when representing a high-resolution signal at a lower resolution (jagged edges). Anti-aliasing: technique to remove aliasing."
    ],
    [
     "Hidden surface removal",
     "Objects occluded by other objects must not be drawn. The z-buffer is the usual solution."
    ],
    [
     "Constant shading and flat shading",
     "Constant (ambient): the object is coloured by its own colour. Flat: own colour and the lighting condition, one colour for one face."
    ],
    [
     "Shading takes into account",
     "The object colour, the lighting condition and the camera position."
    ],
    [
     "Frame buffer",
     "An array of computer memory used to store an image to be displayed: one element for each pixel. 512 x 512 screen: 262,144 elements."
    ],
    [
     "From model to image: the spaces",
     "Model, World, View, NDC, Display."
    ],
    [
     "Passive and interactive graphics",
     "Passive: application data is mapped onto the display, no interaction (screen saver). Interactive: the user can interact with the image through an input device such as a mouse."
    ],
    [
     "Vertex, edge, polygon, mesh",
     "Vertex: point in 3D. Edge: line in 3D connecting two vertices. Polygon: arbitrary shape formed by connected vertices. Mesh: set of connected polygons forming a surface or object."
    ],
    [
     "Raster graphics and vector graphics",
     "Raster: the image is an array of pixels. Vector: the image is stored as lines and curves, independent of the resolution."
    ],
    [
     "Level of detail (LOD)",
     "Represent a model with fewer triangles when it is far away and more when it is close, because speed depends on the number of triangles."
    ]
   ],
   "qa": [
    [
     "What is Computer Graphics?",
     "The term computer graphics describes any use of computers to create and manipulate images. Its scope covers industry, art, entertainment, education and medicine. The graphics can be 2D or 3D, and the images can be completely synthetic or made by manipulating photographs.",
     "Sheet 1"
    ],
    [
     "Define: Imaging, Modeling, Rendering, Animation.",
     "Imaging: representing a 2D image. Modeling: representing a 3D object. Rendering: constructing 2D images from 3D models. Animation: simulating changes of objects over time.",
     "Sheet 1"
    ],
    [
     "Mention some applications of computer graphics.",
     "1. Entertainment: animation (movies) and computer games. 2. Medical imaging: meaningful images from X-ray, CT and MRI data. 3. Computer Aided Design: buildings, automobiles, aircraft and many other products. 4. Scientific visualisation. 5. Simulation, such as a flight simulator. 6. Virtual reality: the user interacts with the objects of a 3D scene using a head-mounted display and data gloves.",
     "Sheet 1"
    ],
    [
     "Compare between passive graphics and interactive graphics.",
     "In both modes the application data is mapped onto the display surface of the graphic device. Passive graphics: the user only watches and cannot change the picture; example: a screen saver. Interactive graphics: the user can interact with the image by way of a graphic input device such as a mouse, which eases the dialog between the user and the application programs; example: a computer game.",
     "Sheet 1"
    ],
    [
     "Show the graphics rendering pipeline stages and show what is meant by rasterization.",
     "The pipeline has three stages in sequence. 1. Application stage: done in software by the CPU; it reads the world geometry database and the user input, and changes the view or scene. 2. Geometry stage: model transformation, viewing transformation, hidden surface elimination, and shading. 3. Rasterization stage: rasterization and sampling, texture mapping, image composition, intensity and colour quantization, then the framebuffer and the display. Rasterization converts the vertex information output by the geometry pipeline into pixel information needed by the video display.",
     "Sheet 1"
    ],
    [
     "What are the Computer Graphics tasks?",
     "The four tasks are: imaging (representing a 2D image), modeling (representing a 3D object), rendering (constructing 2D images from 3D models) and animation (simulating changes of objects over time).",
     "Sheet 1"
    ],
    [
     "A screen has 640 columns and 480 rows. How many elements must its frame buffer store, and why?",
     "The frame buffer stores one element for each pixel on the screen, so it needs 640 x 480 = 307,200 elements. It is the same rule as the slide example: 512 x 512 = 262,144 elements."
    ],
    [
     "Explain the path from a model to the image on the display.",
     "Each model is defined in its own coordinate system (Model). A modeling transformation places it in the common scene (World). One viewing transformation shows the scene as the camera sees it (View). Projection and normalisation give normalized device coordinates (NDC). Finally rasterization gives the pixels of the 2D image on the screen (Display)."
    ]
   ],
   "quiz": [
    {
     "q": "What is computer graphics?",
     "o": [
      [
       "The study of computer hardware",
       "Hardware such as monitors is used by computer graphics, but the subject itself is about images."
      ],
      [
       "The study of computer software",
       "Too general: software covers everything a computer runs, and most of it has nothing to do with images."
      ],
      [
       "The study of creating images using computers",
       "Correct. The slide says: any use of computers to create and manipulate images."
      ],
      [
       "The study of computer networking",
       "Networking is about connecting computers and moving data between them, a different subject."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the primary goal of computer graphics?",
     "o": [
      [
       "To create realistic images",
       "True for films and visual effects, but it is only one of the goals, since the other two are goals as well."
      ],
      [
       "To create interactive images",
       "True for games and virtual reality, but it leaves out the realistic and the manipulated images."
      ],
      [
       "To create images that can be manipulated",
       "The definition says \"create and manipulate\", but this alone leaves out the realistic and interactive images."
      ],
      [
       "All of the above",
       "Correct. Realistic, interactive and manipulable images are all goals of computer graphics."
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the difference between raster graphics and vector graphics?",
     "o": [
      [
       "Raster graphics use pixels, while vector graphics use lines and curves",
       "Correct. A raster image is an array of pixels; a vector image stores descriptions of shapes."
      ],
      [
       "Raster graphics use lines and curves, while vector graphics use pixels",
       "The two are swapped: the array of pixels is the raster image, not the vector image."
      ],
      [
       "Raster graphics are used for 2D images, while vector graphics are used for 3D images",
       "The difference is how the image is stored, not the number of dimensions. Both describe 2D images."
      ],
      [
       "Raster graphics are used for 3D images, while vector graphics are used for 2D images",
       "Dimensions are not what separates them; a photo is raster and it is a flat 2D image."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the purpose of a graphics pipeline?",
     "o": [
      [
       "To render 2D images",
       "Not complete: it leaves out what goes in. The pipeline starts from 3D models, and that change is its purpose."
      ],
      [
       "To render 3D images",
       "The output is a flat 2D image for the screen. It is the input that is three-dimensional."
      ],
      [
       "To transform 3D models into 2D images",
       "Correct. The stages application, geometry and rasterization take 3D models and give a 2D image."
      ],
      [
       "To perform tasks such as clipping and culling",
       "These are small steps inside the pipeline that skip what is not visible; they are not its purpose."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the purpose of a framebuffer?",
     "o": [
      [
       "To store the final rendered image",
       "Correct. The slide: an array of computer memory used to store an image to be displayed."
      ],
      [
       "To store the 3D model data",
       "The 3D models are in the world geometry database that the application stage reads."
      ],
      [
       "To store the vertex data",
       "Vertices belong to the geometry stage. After rasterization only pixels are left."
      ],
      [
       "To store the pixel data",
       "The near trap: the image is stored as pixel colours, so this is also true in a sense. The sheet has no printed key; the slide and the exam answer say \"the image\"."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the purpose of the rasterizer?",
     "o": [
      [
       "To transform 3D vertices into 2D screen coordinates",
       "This is the projection in the geometry stage. It gives positions of vertices, not pixels."
      ],
      [
       "To perform lighting calculations",
       "Lighting is part of shading, the last step of the geometry stage on the slide."
      ],
      [
       "To perform texture mapping",
       "Texture mapping is a separate step that comes after rasterization and sampling."
      ],
      [
       "To convert 3D geometry into 2D pixels",
       "Correct. It converts the vertex information into the pixel information needed by the display."
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the difference between a 2D point and a 3D point?",
     "o": [
      [
       "A 2D point has two coordinates, while a 3D point has three coordinates",
       "Correct. A 2D point is (x, y) and a 3D point is (x, y, z)."
      ],
      [
       "A 2D point has three coordinates, while a 3D point has two coordinates",
       "The numbers are swapped: the D says how many dimensions, so 2D means two coordinates."
      ],
      [
       "A 2D point is used for 3D graphics, while a 3D point is used for 2D graphics",
       "The uses are swapped, and the question is about what the points are made of."
      ],
      [
       "A 2D point is used for 2D graphics, while a 3D point is used for 3D graphics",
       "It says where they are used, not how they differ. The pipeline even uses both in one job."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which CG task means constructing 2D images from 3D models?",
     "o": [
      [
       "Modeling",
       "Modeling is representing the 3D object itself. No image has been made yet."
      ],
      [
       "Rendering",
       "Correct. Rendering takes the model and generates an image from it."
      ],
      [
       "Imaging",
       "Imaging is representing a 2D image; there is no 3D model in its definition."
      ],
      [
       "Animation",
       "Animation is simulating the changes of objects over time, so its key word is time."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which stage of the pipeline is done entirely in software by the CPU?",
     "o": [
      [
       "Application stage",
       "Correct. It reads the world geometry database and the user input in software."
      ],
      [
       "Geometry stage",
       "On the slide this stage has its own geometry engines (GE 1 to GE n), not the CPUs."
      ],
      [
       "Rasterization stage",
       "It is drawn with its own rasterizer units (RU 1 to RU n) and an output buffer."
      ],
      [
       "Display",
       "The display only shows the content of the frame buffer; it is not one of the three stages."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the correct order of the spaces from the model to the image?",
     "o": [
      [
       "World, Model, View, NDC, Display",
       "A model starts in its own coordinate system and only then is placed in the world."
      ],
      [
       "Model, View, World, NDC, Display",
       "The camera view is taken of the finished world, so World must come before View."
      ],
      [
       "Model, World, View, NDC, Display",
       "Correct. Own coordinates, common scene, camera, normalized range, screen."
      ],
      [
       "Model, World, NDC, View, Display",
       "Normalized coordinates are calculated from the camera view, so View comes before NDC."
      ]
     ],
     "a": 2
    },
    {
     "q": "A screen is 512 pixels wide by 512 pixels tall. How many elements must the frame buffer store?",
     "o": [
      [
       "1,024",
       "This adds the two sides (512 + 512). The pixels fill an area, so the sides are multiplied."
      ],
      [
       "262,144",
       "Correct. 512 x 512 = 262,144, one element for each pixel."
      ],
      [
       "786,432",
       "This is 512 x 512 x 3, the count of colour bytes. The slide counts one element for each pixel."
      ],
      [
       "512",
       "This is only one row of the screen; there are 512 such rows."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the result of representing a high-resolution signal at a lower resolution?",
     "o": [
      [
       "Texture mapping",
       "Texture mapping is a wanted step that puts a picture on a surface; it is not a distortion."
      ],
      [
       "Global illumination",
       "This is a way to light a scene, with light that bounces between the surfaces."
      ],
      [
       "Anti-aliasing",
       "This is the technique that removes the distortion, not the distortion itself."
      ],
      [
       "Aliasing",
       "Correct. Aliasing is the distortion, and on polygons it shows as jagged edges."
      ]
     ],
     "a": 3
    },
    {
     "q": "A screen saver is the slide example of which mode of operation?",
     "o": [
      [
       "Passive graphics",
       "Correct. The data is shown on the display and the user only watches."
      ],
      [
       "Interactive graphics",
       "Interactive graphics needs a user who changes the picture with an input device."
      ],
      [
       "Virtual reality",
       "In virtual reality the user is inside a 3D scene and can pick up objects."
      ],
      [
       "Computer aided design",
       "CAD is interactive work: the designer changes the drawing all the time."
      ]
     ],
     "a": 0
    },
    {
     "q": "With flat shading, how is an object coloured?",
     "o": [
      [
       "One colour for the whole object, without lighting",
       "This is constant (ambient) shading: the object has only its own colour."
      ],
      [
       "A picture is placed on its surface",
       "This is texture mapping, a step of the rasterization stage."
      ],
      [
       "One colour for one face, from its own colour and the lighting",
       "Correct. The lighting is used, and each face gets a single colour."
      ],
      [
       "A different colour for every pixel, from bounced light",
       "Light that bounces between surfaces belongs to global illumination, not to flat shading."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is a mesh?",
     "o": [
      [
       "A line in 3D connecting two vertices",
       "This is the definition of an edge, which is a much smaller part."
      ],
      [
       "A set of connected polygons forming a surface or object",
       "Correct. The polygons share their edges and build the whole surface."
      ],
      [
       "A location in space, 2D or 3D",
       "This is the definition of a point, the simplest element of the list."
      ],
      [
       "An arbitrary shape formed by connected vertices",
       "This is one polygon (face, facet). A mesh needs a set of them."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the graphics pipeline?",
     "o": [
      [
       "A sequence of stages that process 3D models to produce a 2D image",
       "Correct. The pipeline is a sequence of stages (application, geometry, rasterization) that takes the 3D models of a scene and produces a 2D image on the display. (L1, Graphics rendering pipeline)"
      ],
      [
       "A sequence of stages that process 2D images to produce a 3D model",
       "This is the reverse direction: the pipeline starts from the 3D scene and ends with the image, not the other way round."
      ],
      [
       "A sequence of stages that process audio files to produce visual content",
       "Audio is not an input of the pipeline; its input is the geometry of the scene (3D models) and the user input."
      ],
      [
       "A sequence of stages that process text documents to produce visual content",
       "Text documents are not what the pipeline processes; it works on vertices and polygons of 3D models."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 2,
   "title": "Graphics Input and Output Devices",
   "notes": [
    {
     "h": "Graphics input devices",
     "pts": [
      "<b>Definition:</b> graphics input devices are devices that <b>allow the information from outside the computer to be communicated with the computer</b>. They are divided mainly into <b>2 groups: analog devices and digital devices</b>.",
      "<b>The difference (Sheet 2):</b> analog input devices <b>need an analog to digital converter (A/D)</b> to change the analog signals to a digital form understandable by the processor. Digital devices give digital signals directly, so they do not need it.",
      "<b>Data glove:</b> a glove with <b>sensors (18 - 22) embedded at the finger joints to measure the bending of the fingers</b>. It controls a <b>virtual hand</b> for grasping, dropping and moving an object in a virtual environment. (In the exam: \"a series of sensors that detects hand and finger motion\".)",
      "<b>Touch panel:</b> highly transparent and embedded over a display surface. <b>Image scanner:</b> inputs a still picture, photo or slides as images into the computer.",
      "<b>Track ball:</b> rolling it moves a position in two dimensions (x and y). The <b>space ball</b> is its three-dimensional relative. ‡ Both are input devices.",
      "<b>Exam trap:</b> an <b>impact printer</b> (a printer that hits the paper through a ribbon ‡) is an output device, so it is the answer of \"which is not an input device?\"."
     ],
     "table": [
      [
       "Group",
       "Examples on the slides",
       "A/D converter"
      ],
      [
       "Analog",
       "Track ball, joystick, mouse, image scanner",
       "needed"
      ],
      [
       "Digital",
       "Keyboard, digitized camera, data glove, touch panel, light pen",
       "not needed"
      ]
     ]
    },
    {
     "h": "Graphics output devices and the display family tree",
     "pts": [
      "<b>Hardcopy devices</b> produce <b>permanent pictures that can be documented</b>. Examples: plotters, printers, ink-jet printers.",
      "<b>Softcopy devices</b> produce a <b>volatile copy of the image</b>. Example: monitors (screens).",
      "<b>The primary output device in a graphics system is the video monitor.</b>",
      "The table is the \"Display technologies\" slide. Learn it as a tree: CRT or flat panel, then the two kinds of each.",
      "<b>Source difference:</b> the slides put LED under <b>non-emissive</b>, because it is the back light of an LCD. The book gives the LED display (each pixel made of LEDs) as an example of the <b>emissive</b> type. Both can be right: it depends on which LED screen is meant. ‡",
      "<b>Assignment 2</b> asks for a report on two topics: (1) CRT, LCD, plasma and LED/OLED technology, (2) raster scan systems and random scan systems. This lecture covers both.",
      "<b>Older slides</b> name the common displays as: raster scan CRT, plasma display, liquid crystal display, OLED displays."
     ],
     "table": [
      [
       "Family",
       "Type",
       "Members"
      ],
      [
       "1. CRT displays",
       "Raster scan",
       "black and white, coloured"
      ],
      [
       "1. CRT displays",
       "Random scan",
       "vector display"
      ],
      [
       "2. Flat panel",
       "Non-emissive",
       "LCD, LED"
      ],
      [
       "2. Flat panel",
       "Emissive",
       "Plasma, OLED"
      ]
     ]
    },
    {
     "h": "Raster scan displays",
     "pts": [
      "The electron beam is shot <b>over all parts of the screen, line by line</b>: the picture is drawn <b>top to bottom, left to right</b>, as a <b>set of points</b>.",
      "The system <b>stores intensity information for each screen point</b>. This makes it suitable for <b>complex shapes, coloured and shaded areas</b>.",
      "A raster display is a <b>matrix of dots called pixels</b> (picture elements). A <b>pixel is the smallest addressable unit</b> on the display surface. Lines are plotted with <b>pixels</b>.",
      "<b>The colour values of all pixels are stored in the frame buffer (refresh buffer).</b>",
      "Each row of pixels is called a <b>scan line</b> or a <b>raster line</b>.",
      "<b>Size example:</b> a workstation screen has 1280 x 1024 pixels. The slide writes 1.2M; the exact product is <b>1,310,720</b>, about 1.3 million ‡.",
      "Raster devices include the computer monitor, the laser-jet printer and the ink-jet printer.",
      "The screen is refreshed <b>30-60 times per second</b>. Higher refresh rates are usually needed; <b>interlacing</b> is the technique used to solve this problem."
     ]
    },
    {
     "h": "Vector (random scan) displays, and the comparison",
     "pts": [
      "<b>Other names:</b> random scan, vector, stroke, <b>calligraphic</b> displays.",
      "The electron beam is directed <b>only to the parts of the screen where the picture is to be drawn</b>. It draws one line at a time, <b>in any order</b>.",
      "It is a <b>faster line drawing display</b> and needs <b>less memory</b>, because <b>only the end points of the lines are stored</b>.",
      "It is <b>restricted to line drawing applications</b>. This is the exam answer for \"random-scan system is mainly designed for\".",
      "Oscilloscopes were some of the first computer displays, used by both analog and digital computers. The <b>display list had to be constantly updated</b> (except for storage tubes).",
      "<b>The two primary problems:</b> (1) they required constant updates to avoid fading, which limits the complexity of the drawn scene; (2) they only drew wire frames."
     ],
     "table": [
      [
       "",
       "Raster scan",
       "Random (vector) scan"
      ],
      [
       "Beam",
       "over the entire screen",
       "only where the picture is"
      ],
      [
       "Order",
       "top to bottom, left to right",
       "any order"
      ],
      [
       "Picture made of",
       "pixels",
       "lines"
      ],
      [
       "Stored",
       "colour of every pixel",
       "end points of the lines"
      ],
      [
       "Memory",
       "more",
       "less"
      ],
      [
       "Good for",
       "complex, coloured, shaded pictures",
       "line drawing only"
      ],
      [
       "Slanted lines",
       "stair steps (aliasing)",
       "smooth ‡"
      ],
      [
       "Refresh",
       "30-60 times per second",
       "30-60 times per second"
      ]
     ],
     "fig": [
      "cg-2-scan"
     ],
     "figAt": {
      "cg-2-scan": 4
     },
     "figH": {
      "cg-2-scan": "The same house, line by line or only its lines"
     }
    },
    {
     "h": "The cathode ray tube (CRT)",
     "pts": [
      "<b>How it works:</b> a beam of electrons emitted by an <b>electron gun</b> passes through <b>focusing and deflection systems</b> that direct the beam toward specified positions on the <b>phosphor coated screen</b>. The phosphor gives light where it is hit.",
      "<b>Heating element (filament):</b> works as the electron gun.",
      "<b>Control grid:</b> controls the beam of electrons by the voltage level set on it. A <b>high negative voltage turns the beam off</b>; a <b>small negative voltage only decreases the brightness</b>.",
      "<b>Focusing system</b> keeps the beam narrow: <b>electrostatic</b> by metal cylinders, or <b>magnetic</b> by coils around the CRT envelope.",
      "<b>Deflection system</b> moves the beam in x and y: <b>electrostatic</b> by deflection plates, or <b>magnetic</b> by coils around the CRT envelope.",
      "<b>Order in the drawing:</b> connector pins, base, electron gun, control grid, focusing system, y and x deflection, phosphor screen."
     ],
     "table": [
      [
       "System",
       "Electrostatic",
       "Magnetic"
      ],
      [
       "Focusing",
       "metal cylinders",
       "coils around the CRT envelope"
      ],
      [
       "Deflection",
       "deflection plates",
       "coils around the CRT envelope"
      ]
     ],
     "fig": [
      "cg-2-crt"
     ],
     "figAt": {
      "cg-2-crt": 5
     },
     "figH": {
      "cg-2-crt": "Inside the CRT: follow the beam, then drive it yourself"
     }
    },
    {
     "h": "Refresh, interlacing and picture quality",
     "pts": [
      "<b>Refresh CRT:</b> the light of the phosphor fades, so to maintain the picture we need to <b>redraw it repeatedly</b>.",
      "<b>Interlacing:</b> the refresh cycle is broken into <b>2 sweep patterns</b>. The beam sweeps the <b>even frame from top to bottom, then the odd frame</b>. Each one has <b>half the number of raster lines</b>.",
      "<b>Why it helps:</b> each part takes half the time, so light comes back to every region twice in a cycle and the eye sees less flicker ‡.",
      "<b>Factor 1, phosphor colours:</b> besides white there are blue, green, yellow, orange and red phosphors.",
      "<b>Factor 2, phosphor persistence:</b> the <b>time it takes the emitted light to decay to one-tenth of the original intensity</b>. <b>Low persistence requires higher refresh rates.</b>",
      "<b>Factor 3, resolution:</b> the number of points on the screen. Higher resolution gives more sharpness and clearness, but needs <b>more memory</b>."
     ],
     "fig": [
      "cg-2-refresh"
     ],
     "figAt": {
      "cg-2-refresh": 4
     },
     "figH": {
      "cg-2-refresh": "Why the picture must be redrawn, and what interlacing changes"
     }
    },
    {
     "h": "Colour CRT monitors",
     "pts": [
      "There are <b>two basic techniques: beam penetration and shadow mask</b>.",
      "<b>Beam penetration:</b> <b>two layers of phosphor (red, green)</b> are coated inside the screen. The colour depends on <b>how far the electron beam penetrates</b> the layers. It gives <b>only 4 colours</b> (red, orange, yellow, green ‡).",
      "<b>Shadow mask:</b> <b>3 phosphor colour dots at each pixel position</b> and <b>3 guns (R, G, B)</b>. The mask has a set of holes aligned with the phosphor pattern. When the beams pass through a hole they activate a <b>dot triangle</b>.",
      "<b>The shadow mask is used in raster-scan systems</b> (exam answer). Beam penetration is the one used with random-scan displays ‡.",
      "<b>Colour CRTs compared with monochrome:</b> much more complicated, need precision geometry, patterned phosphors on the CRT face, an aligned metal shadow mask and three electron guns, and they are <b>less bright</b>."
     ],
     "table": [
      [
       "",
       "Beam penetration",
       "Shadow mask"
      ],
      [
       "Phosphor",
       "2 layers (red, green)",
       "3 dots per pixel (R, G, B)"
      ],
      [
       "Guns",
       "one ‡",
       "three"
      ],
      [
       "Colour depends on",
       "depth of the beam",
       "strength of the three beams"
      ],
      [
       "Colours",
       "4",
       "millions"
      ],
      [
       "Used in",
       "random scan ‡",
       "raster scan"
      ]
     ],
     "fig": [
      "cg-2-mask"
     ],
     "figAt": {
      "cg-2-mask": 3
     },
     "figH": {
      "cg-2-mask": "Three guns and one hole, or one gun and two layers"
     }
    },
    {
     "h": "Graphics system, frame buffer and true colour",
     "pts": [
      "<b>The graphics system slide:</b> input devices, then processor and memory, then the <b>frame buffer</b>, then the output display.",
      "The frame buffer holds the <b>array of pixels</b>. Its <b>resolution = number of pixels</b>, its <b>depth = number of bits per pixel</b>.",
      "<b>True-colour (full-colour) system:</b> an RGB system with <b>24 bits per pixel</b>. Each pixel requires at least 3 bytes, one byte for each primary colour.",
      "<b>Slide example, how many colours?</b> 24 / 3 = 8 bits for each gun, 2<sup>8</sup> = 256 voltage settings for each gun, and 256 x 256 x 256 = 2<sup>24</sup> = 16,777,216, <b>nearly 17 million colours</b>.",
      "<b>Look-up table (colour map):</b> the frame buffer stores an index, the table gives the R, G and B values, and D/A converters send them to the guns. In true colour, a table per primary colour is sometimes added.",
      "<b>Memory of our example:</b> 800 x 600 pixels with 24 bits need 800 x 600 x 3 = <b>1,440,000 bytes</b>.",
      "<b>GPU (answer of the doctors):</b> video card, <b>graphical processor unit</b>. Similar to the CPU but designed specifically to perform the <b>complex mathematical and geometric calculations necessary for graphics rendering</b>. It gives less congestion on the system bus and a <b>reduction in the workload of the CPU</b>."
     ],
     "formula": [
      "colours = 2^(bits per pixel)",
      "memory in bits = width x height x depth",
      "memory in bytes = bits / 8"
     ],
     "fig": [
      "cg-2-buffer"
     ],
     "figAt": {
      "cg-2-buffer": 5
     },
     "figH": {
      "cg-2-buffer": "Choose a screen: pixels, bytes and colours"
     }
    },
    {
     "h": "Display terminology for the exam",
     "pts": [
      "These definitions were asked in the midterms 2022/23 and summer 2023/24, and in <b>Sheet 2</b>. Write them in the slide wording from the table.",
      "<b>Refresh rate has two wordings.</b> The slide says \"the amount of raster lines the beam sweeps per second\". The MCQs and the official midterm key say <b>the rate at which the picture is redrawn</b>. Give the second as your answer: a rate in lines per second is really the line rate ‡.",
      "<b>Flicker and aspect ratio</b> are asked in Sheet 2 but are not on the slides; the table gives the standard meaning ‡.",
      "<b>Aspect ratio examples:</b> 800 x 600 is 4:3, and 1920 x 1200 is 16:10 ‡.",
      "<b>MCQ wording of resolution:</b> the maximum number of points that can be displayed <b>without overlap</b> on a CRT."
     ],
     "table": [
      [
       "Term",
       "Definition"
      ],
      [
       "Resolution",
       "The number of points on the screen. Higher resolution: more sharpness and clearness, but more memory. Example: 800 (horizontal) x 600 (vertical) pixels."
      ],
      [
       "Image",
       "Represented by a 2D array of pixels with color coding."
      ],
      [
       "Pixel (picture cell)",
       "The smallest addressable unit on the display surface."
      ],
      [
       "Refresh rate",
       "The number of times per second the picture is redrawn (slide: the amount of raster lines the beam sweeps per second)."
      ],
      [
       "Raster system",
       "Scan system in which the electron beam is swept across the screen one row at a time from top to bottom. Each row is a scan line."
      ],
      [
       "Frame buffer",
       "The memory area in which the image being displayed is stored."
      ],
      [
       "Phosphor persistence",
       "The time it takes emitted light to decay to one-tenth of the original intensity. Low persistence requires higher refresh rates."
      ],
      [
       "Flicker ‡",
       "Visible blinking of the picture when the refresh rate is too low, because the light fades before the next redraw."
      ],
      [
       "Aspect ratio ‡",
       "The ratio of the width of the picture to its height."
      ]
     ]
    },
    {
     "h": "Pixels as samples of an image",
     "pts": [
      "<b>The result of sampling an image is pixels.</b> A grid is laid over the picture and one value is taken at each grid point.",
      "<b>Applying the same sampling grid to a geometric object</b> (a triangle, a circle) <b>is called rasterization</b>.",
      "<b>Digital image representation (slide figure):</b> camera, then <b>digitizer</b>, which <b>samples the analog data and digitizes it</b>, then a <b>set of numbers in a 2D grid</b>. The slide shows a 10 x 10 block of numbers such as 99, 71, 61: they are the grey levels of the marked region.",
      "<b>Book:</b> a pixel value is a <b>local average</b> of the colour of the image around that point, called a <b>point sample</b>.",
      "<b>Book convention:</b> pixel (i, j) = column i, row j, counted from the <b>bottom left</b>. In an image with n<sub>x</sub> columns and n<sub>y</sub> rows the first pixel is (0, 0) and the top-right one is (n<sub>x</sub> - 1, n<sub>y</sub> - 1)."
     ]
    },
    {
     "h": "Flat panel displays: the classes",
     "pts": [
      "<b>Definition:</b> a class of video devices that have <b>reduced volume, weight and power requirement</b> compared with a CRT.",
      "<b>Emissive displays (emitters):</b> devices that <b>convert electrical energy into light</b>, e.g. plasma panels, thin film electroluminescent displays (and OLED).",
      "<b>Non-emissive displays</b> do not make their own light, e.g. LCD: they use optical effects to turn light from another source into a picture ‡.",
      "<b>Transmissive (back light) displays</b>, e.g. LCD and LED: they depend on an <b>external light source</b> behind the panel. They are <b>difficult to see when they are overwhelmed by external light</b> (strong sun).",
      "<b>Reflective displays</b> depend on the <b>ambient light</b>. They <b>cannot be seen in the dark</b>, e.g. a digital watch."
     ],
     "table": [
      [
       "",
       "Light comes from",
       "Weak point",
       "Example"
      ],
      [
       "Emissive",
       "the pixel itself",
       "depends on the type",
       "plasma, OLED"
      ],
      [
       "Transmissive",
       "a back light",
       "strong light around it",
       "LCD monitor"
      ],
      [
       "Reflective",
       "the room",
       "darkness",
       "digital watch"
      ]
     ]
    },
    {
     "h": "LCD: how it displays pictures",
     "pts": [
      "<b>First sentence of the exam answer:</b> it produces a picture by <b>passing polarized light through a liquid crystal material that can be aligned to either block or transmit the light</b>.",
      "<b>Construction:</b> <b>two glass plates</b>, each containing a <b>light polarizer at right angle to each other</b>, with the <b>liquid crystal</b> sandwiched between them. There are <b>rows and columns of conductors</b>; <b>their intersections define the pixel positions</b>.",
      "<b>Control:</b> we <b>apply a voltage at the pixel position to determine the \"on-off\" states of light</b>.",
      "<b>Pixel on (slide and book figure):</b> with no electric field the twisted crystal <b>rotates the polarization by 90 degrees</b>, so the light passes the second polarizer: transmitted light.",
      "<b>Pixel off:</b> the electric field straightens the crystals, the polarization is not changed, and the second polarizer <b>blocks</b> the light. Voltages in between give <b>intermediate intensities</b>.",
      "<b>Backlit LCD layers:</b> back light, polarizer, glass, transparent electrodes and colour filters, liquid crystal, then glass and polarizer again. <b>Red, green and blue filters</b> over three subpixels give the colour.",
      "<b>Active matrix LCD:</b> each pixel has a transistor (FET) and a capacitor, driven by a scan circuit (gate lines) and a hold circuit (drain lines, the data).",
      "<b>Power:</b> the LCDs themselves have <b>extremely low power requirements</b>, and only a very small electric field is needed. <b>Most of the energy is due to the back lighting.</b> (The slide says the field excites the crystals \"into their liquid state\"; it really only changes their direction ‡.)"
     ],
     "formula": [
      "no field -> light twisted 90 -> pixel ON",
      "field on -> no twist -> blocked -> OFF"
     ],
     "fig": [
      "cg-2-lcd"
     ],
     "figAt": {
      "cg-2-lcd": 4
     },
     "figH": {
      "cg-2-lcd": "One LCD pixel: twist the light or block it"
     }
    },
    {
     "h": "LED: how it displays pictures",
     "pts": [
      "<b>The doctors' answer:</b> it depends on an <b>array of light emitting diodes with colours red, green and blue lights</b>.",
      "<b>How it works (book):</b> LEDs are <b>semiconductor devices</b> that emit light with an intensity depending on the <b>electrical current</b> passing through them. Each pixel has three subpixels (red, green, blue), each with its own LED.",
      "<b>Why we see one colour:</b> from a distance the eye cannot separate the subpixels, so it sees a <b>mixture of red, green and blue</b>.",
      "<b>LED pixel modules (slide figure):</b> on big street screens one pixel is a module of several red, green and blue LEDs; the drawing marks a module as 4 cm.",
      "<b>LED as a back light:</b> the slide \"full array LED backlight\" shows a plate of LEDs behind an LCD panel, while the \"LCD backlight\" slide shows long lamps behind it. In that screen the LEDs give the light and the liquid crystal makes the picture.",
      "<b>Properties on the slide:</b> transparent, flexible, can be vertically stacked, excellent brightness, large viewing angle, efficient (low power / low voltage), fast (&lt; 1 microsecond), can be made large or small, <b>tend to breakdown</b> (the only disadvantage)."
     ],
     "fig": [
      "cg-2-led"
     ],
     "figAt": {
      "cg-2-led": 2
     },
     "figH": {
      "cg-2-led": "One LED pixel, from near and from far"
     }
    },
    {
     "h": "Plasma display panels",
     "pts": [
      "<b>How it works, in order:</b> (1) a <b>high-voltage discharge excites a gas mixture (He, Xe)</b>; (2) upon relaxation <b>UV light is emitted</b>; (3) the <b>UV light excites the phosphors</b>, which give visible light.",
      "They are <b>basically fluorescent tubes</b> and <b>promising for large format displays</b>. Making light by UV that hits a phosphor is called <b>photoluminescence</b> ‡.",
      "<b>Parts on the slides:</b> front and rear plate glass, <b>display electrodes</b> inside a dielectric layer, <b>address electrodes</b>, pixel barriers, magnesium oxide coating, and cells coated with <b>red, green or blue phosphor</b>.",
      "<b>Good points:</b> large viewing angle, no refresh required.",
      "<b>Bad points:</b> less efficient than CRTs, <b>more power</b>, large pixels (about 1 mm compared to 0.2 mm for a CRT), and the ion flood reduces the phosphors.",
      "<b>Which gas?</b> The slide names helium and xenon, and says each cell holds a noble gas. The MCQ sheet offers neon, xenon and argon with \"All of the above\": all three are noble gases used in plasma panels ‡, so that is the answer.",
      "<b>Inside one cell (slide poster):</b> the electrodes pass a voltage to the sub-pixel and turn the gas into <b>plasma</b>. Free electrons collide with the gas atoms and give them energy. When an excited atom relaxes it releases a photon of <b>ultraviolet light</b>, and the phosphor coating converts it to coloured light."
     ],
     "fig": [
      "cg-2-plasma"
     ],
     "figAt": {
      "cg-2-plasma": 6
     },
     "figH": {
      "cg-2-plasma": "One plasma cell: voltage, UV, phosphor, light"
     }
    },
    {
     "h": "OLED, and the four flat panels side by side",
     "pts": [
      "<b>OLED = Organic Light Emitting Diode.</b> Its <b>function is similar to a semiconductor LED</b>, with a <b>thin-film polymer construction</b> and potentially simpler processing.",
      "<b>Structure (slide), from top to bottom:</b> cathode, <b>emissive layer</b> (organic molecules or polymers), <b>conductive layer</b> (organic molecules or polymers), anode, substrate.",
      "<b>How it makes light:</b> (1) current flows from the cathode to the anode through the organic layers, giving electrons to the emissive layer and removing electrons from the conductive layer; (2) this leaves <b>holes</b> in the conductive layer; (3) the holes jump to the emissive layer and <b>recombine with the electrons</b>, which release their extra energy as <b>light</b>.",
      "<b>The doctors' answer also says:</b> it is \"the display of the future\"; organic light-emitting molecules are laid as a <b>thin film through vapor sublimation in a vacuum</b>; the emissive layers are <b>doped with fluorescent molecules to create color</b>.",
      "<b>OLED against LCD:</b> an OLED <b>emits its own light</b>, so it needs no back light. MCQ sheet: faster response time, improved colour accuracy, increased brightness, reduced power consumption ‡.",
      "<b>Uses in the MCQ sheet:</b> TVs, monitors, phones and smartwatches belong to <b>consumer electronics</b>; medical imaging equipment and patient monitors belong to <b>medical devices</b>.",
      "<b>LCD types named in the MCQ sheet:</b> TN (Twisted Nematic), IPS (In-Plane Switching), VA (Vertical Alignment). They all use liquid crystal, so none of them is organic ‡.",
      "<b>The other OLED drawing on the slides:</b> metal cathode, electron transport layer, organic emitters (red, green, blue), hole injection layer, ITO anode, cover glass. The light leaves through the transparent anode and the glass. It is the same idea with more layers named."
     ],
     "table": [
      [
       "",
       "LCD",
       "LED",
       "Plasma",
       "OLED"
      ],
      [
       "Stands for",
       "Liquid Crystal Display",
       "Light Emitting Diode",
       "Plasma Display Panel (PDP)",
       "Organic Light Emitting Diode"
      ],
      [
       "Light",
       "back light",
       "diodes",
       "UV on phosphor",
       "organic layer"
      ],
      [
       "Slide class",
       "non-emissive",
       "non-emissive",
       "emissive",
       "emissive"
      ],
      [
       "Remember",
       "polarizers, most energy in the back light",
       "bright, fast, low power",
       "wide angle, more power",
       "thin film, no back light"
      ]
     ],
     "fig": [
      "cg-2-oled"
     ],
     "figAt": {
      "cg-2-oled": 2
     },
     "figH": {
      "cg-2-oled": "OLED: electrons meet holes and light comes out"
     }
    },
    {
     "h": "Book: printers, cameras and scanners",
     "pts": [
      "<b>Raster devices in the book.</b> Output: transmissive display (LCD), emissive display (LED), binary hardcopy (ink-jet), continuous tone hardcopy (dye sublimation). Input: <b>2D array sensor (digital camera)</b>, <b>1D array sensor (flatbed scanner)</b>.",
      "<b>Ink-jet printer = binary:</b> at each grid point there is a drop or no drop, with no intermediate shades. A thermal dye transfer printer is a continuous tone device.",
      "<b>Printer resolution is a density:</b> <b>ppi</b> = pixels per inch (continuous tone), <b>dpi</b> = dots per inch (binary). Ink-jets need a much finer grid, for sharp edges and for <b>halftones</b> (dot patterns that look like shades).",
      "<b>Digital camera:</b> the sensor is a CCD (charge-coupled device) or CMOS. A <b>mosaic</b> of colour filters lets each pixel see only red, green or blue; <b>demosaicking</b> fills in the missing values. 3000 x 2000 pixels = 6 million = a <b>6 megapixel</b> camera.",
      "<b>Flatbed scanner:</b> a 1D array sweeps across the page. A colour scanner has a 3 x n<sub>x</sub> array, with rows covered by red, green and blue filters.",
      "<b>Display resolution (book):</b> 1920 x 1200 = 2,304,000 pixels in 1920 columns and 1200 rows."
     ]
    },
    {
     "h": "Book: pixel values, gamma, RGB, alpha and image files",
     "pts": [
      "<b>Pixel formats:</b> 1-bit grayscale (text), 8-bit RGB = 24 bits per pixel (web, photos), 16-bit RGB = 48 bits (professional), 16-bit grayscale (medical imaging), 32-bit floating point RGB (HDR work). <b>HDR</b> images use floating point; <b>LDR</b> images use integers.",
      "<b>Two artifacts of using fewer bits:</b> <b>clipping</b> (values brighter than the maximum are cut to the maximum) and <b>quantization artifacts or banding</b> (rounding makes visible jumps in intensity or colour).",
      "<b>Gamma:</b> monitors are non-linear with respect to input. Displayed intensity = maximum intensity x a<sup>γ</sup>, where a is the pixel value from 0 to 1. Example: gamma 2 and a = 0.5 give 0.5<sup>2</sup> = 0.25 of the maximum. The values 0 and 1 never change.",
      "<b>RGB additive mixing:</b> red + green = yellow, green + blue = cyan, blue + red = magenta, all three = white. Black is (0,0,0) and white is (1,1,1). The colour lecture explains it fully.",
      "<b>Alpha compositing:</b> c = α c<sub>f</sub> + (1 - α) c<sub>b</sub>, where α is the fraction of the pixel covered by the foreground. Example: α = 0.25, foreground 200, background 100: c = 0.25 x 200 + 0.75 x 100 = <b>125</b>.",
      "α can be stored as a separate <b>alpha mask</b> or as a fourth channel (<b>RGBA image</b>): 4 x 8 = 32 bits per pixel.",
      "<b>Image files:</b> <b>jpeg</b> is lossy, good for natural images; <b>tiff</b> holds binary or losslessly compressed images; <b>ppm</b> is a very simple lossless uncompressed format; <b>png</b> is a set of lossless formats. Lossless = no information is lost.",
      "<b>Levels and formats in between:</b> an 8-bit channel stores 0 to 255, meaning 0, 1/255, 2/255 ... 1. Also used: 8 or 10 bits per colour (24 - 30 bits per pixel) for display interfaces, 12 to 14 bits (36 - 42) for raw camera images, and 16-bit \"half precision\" floating point for HDR and real-time rendering.",
      "<b>Storage size:</b> a one-million-pixel image with 8 bits for each of R, G and B needs about 3 megabytes raw. A ten-megapixel photo with 32-bit floating point RGB needs about 115 MB. That is why files are compressed: <b>lossless</b> keeps everything, <b>lossy</b> loses some information for good.",
      "<b>What alpha means for a transparent layer:</b> α = 1 is opaque (only the foreground is seen) and α = 0 is fully transparent (only the background). The foreground blocks the fraction α of the background light and lets 1 - α through ‡. (The book prints that it \"blocks the fraction (1 - α)\", which does not agree with its own formula ‡.)"
     ],
     "formula": [
      "shown = max * a^gamma",
      "c = alpha*cf + (1 - alpha)*cb"
     ]
    }
   ],
   "cards": [
    [
     "Two groups of graphics input devices",
     "Analog (track ball, joystick, mouse, image scanner): need an A/D converter. Digital (keyboard, digitized camera, data glove, touch panel, light pen)."
    ],
    [
     "Data glove",
     "A glove with sensors (18 - 22) embedded at finger joints to measure the bending of the fingers. It controls a virtual hand."
    ],
    [
     "Hardcopy and softcopy devices",
     "Hardcopy: permanent pictures that can be documented (plotter, printer). Softcopy: volatile copy of the image (monitor)."
    ],
    [
     "Display technologies tree",
     "CRT: raster scan, random scan. Flat panel: non-emissive (LCD, LED), emissive (plasma, OLED)."
    ],
    [
     "Raster scan",
     "The beam goes over the entire screen line by line, top to bottom, left to right. The colour of every pixel is stored in the frame buffer."
    ],
    [
     "Random (vector) scan",
     "The beam goes only to the parts to be drawn, one line at a time in any order. Only the end points are stored. Line drawing only."
    ],
    [
     "Two problems of vector displays",
     "1. They required constant updates to avoid fading, limiting the complexity of the scene. 2. They only drew wire frames."
    ],
    [
     "Components of the CRT",
     "Heating element (filament, electron gun), control grid, deflection system, focusing system (and the phosphor coated screen)."
    ],
    [
     "Control grid",
     "Controls the electron beam by its voltage: high negative turns it off, small negative decreases the brightness."
    ],
    [
     "Interlacing",
     "The refresh cycle is broken into 2 sweeps: the even lines, then the odd lines. Each has half the raster lines."
    ],
    [
     "Phosphor persistence",
     "The time it takes emitted light to decay to one-tenth of the original intensity. Low persistence requires higher refresh rates."
    ],
    [
     "Beam penetration and shadow mask",
     "Beam penetration: 2 phosphor layers (red, green), only 4 colours. Shadow mask: 3 dots per pixel and 3 guns, used in raster scan."
    ],
    [
     "Resolution and depth",
     "Resolution: number of pixels. Depth: number of bits per pixel."
    ],
    [
     "True-colour system",
     "24 bits per pixel, 8 bits per gun: 256 x 256 x 256 = 16,777,216, nearly 17 million colours."
    ],
    [
     "Pixel (picture cell)",
     "The smallest addressable unit on the display surface."
    ],
    [
     "Refresh rate",
     "The rate at which the picture is redrawn, 30-60 times per second. (Slide wording: the amount of raster lines the beam sweeps per second.)"
    ],
    [
     "Emissive and non-emissive displays",
     "Emissive: convert electrical energy into light (plasma, OLED). Non-emissive: need light from another source (LCD)."
    ],
    [
     "Transmissive and reflective displays",
     "Transmissive: back light, hard to see in strong external light. Reflective: ambient light, cannot be seen in the dark (digital watch)."
    ],
    [
     "LCD in one sentence",
     "It passes polarized light through a liquid crystal material that can be aligned to either block or transmit the light."
    ],
    [
     "Plasma in three steps",
     "1. High-voltage discharge excites the gas (He, Xe). 2. UV light is emitted. 3. UV light excites the phosphors."
    ],
    [
     "OLED layers",
     "Cathode, emissive layer, conductive layer, anode, substrate. Electrons and holes recombine in the emissive layer and give light."
    ],
    [
     "GPU",
     "Graphical processor unit: like a CPU but designed for the complex mathematical and geometric calculations of graphics rendering. It reduces the workload of the CPU."
    ]
   ],
   "qa": [
    [
     "What are the types of graphical input devices? Explain the difference between these types. Give examples for each type.",
     "There are two types. Analog input devices: track ball, joystick, mouse, image scanner. Digital input devices: keyboard, digitized camera, data glove, touch panel, light pen. The difference: analog devices need an analog to digital converter (A/D) to change the analog signals to a digital form understandable by the processor; digital devices give a digital form directly.",
     "Sheet 2"
    ],
    [
     "What are the components of the CRT?",
     "1. Heating element (filament): works as the electron gun. 2. Control grid: controls the beam by its voltage level (high negative turns it off, small negative decreases the brightness). 3. Deflection system: electrostatic by deflection plates or magnetic by coils around the CRT envelope. 4. Focusing system: electrostatic by metal cylinders or magnetic by coils around the CRT envelope. The beam then hits the phosphor coated screen.",
     "Sheet 2"
    ],
    [
     "Define: Refresh Rate, Pixel, Resolution, Raster System, frame buffer.",
     "Refresh rate: the number of times per second the picture is redrawn (the slide says the amount of raster lines the beam sweeps per second). Pixel: the smallest addressable unit on the display surface. Resolution: the number of points on the screen; higher resolution gives sharper pictures but needs more memory. Raster system: a scan system in which the electron beam is swept across the screen one row at a time from top to bottom; each row is a scan line. Frame buffer: the memory area in which the image being displayed is stored.",
     "Sheet 2"
    ],
    [
     "Define: image, refresh rate, phosphor persistence, flicker, aspect ratio.",
     "Image: represented by a 2D array of pixels with color coding. Refresh rate: the number of times per second the picture is redrawn. Phosphor persistence: the time it takes emitted light to decay to one-tenth of the original intensity; low persistence requires higher refresh rates. Flicker: visible blinking of the picture when the refresh rate is too low ‡. Aspect ratio: the ratio of the width of the picture to its height, for example 4:3 ‡.",
     "Sheet 2"
    ],
    [
     "Explain how an LCD monitor displays pictures.",
     "It produces a picture by passing polarized light through a liquid crystal material that can be aligned to either block or transmit the light. It is constructed from two glass plates, each containing a light polarizer at right angle to the other, with the liquid crystal between them. Rows and columns of conductors cross, and their intersections define the pixel positions. We apply a voltage at the pixel position to determine the on-off states of light. When the crystal twists the light by 90 degrees it passes the second polarizer and the pixel is on; when the field straightens the crystal the light is blocked and the pixel is off. The light comes from a back light, and red, green and blue filters give the colours.",
     "Sheet 2"
    ],
    [
     "Explain how OLED displays pictures.",
     "OLED = Organic Light Emitting Diode. It works like a semiconductor LED but the light comes from thin films of organic molecules or polymers, laid by vapor sublimation in a vacuum. Layers: cathode, emissive layer, conductive layer, anode, substrate. When current flows, electrons enter the emissive layer and holes are left in the conductive layer; the holes jump to the emissive layer, recombine with the electrons, and the extra energy leaves as light. The emissive layers are doped with fluorescent molecules to create colour. No back light is needed.",
     "Sheet 2"
    ],
    [
     "Explain how an LED monitor displays pictures.",
     "It depends on an array of light emitting diodes with red, green and blue lights. An LED is a semiconductor device that emits light with an intensity depending on the current through it. Each pixel has three subpixels, one red, one green and one blue. The values in the frame buffer control the strength of each one, and from a distance the eye mixes them into one colour. LEDs are also used as a back light behind an LCD panel. Properties: excellent brightness, large viewing angle, low power and voltage, fast.",
     "Lecture: answers of the doctors"
    ],
    [
     "What is a GPU?",
     "The graphical processor unit, on the video card. It is similar to the CPU but designed specifically to perform the complex mathematical and geometric calculations necessary for graphics rendering. Benefits: less congestion on the system bus and a reduction in the workload of the CPU.",
     "Lecture: answers of the doctors"
    ],
    [
     "24 bits per pixel give nearly 17 million colours. How?",
     "There are three electron guns (colours), so each gun has 24 / 3 = 8 bits. Voltage settings of each gun = 2^8 = 256. All settings of the three colours = 256 x 256 x 256 = 2^24 = 16,777,216, nearly 17 million colours.",
     "Lecture example"
    ],
    [
     "Compare raster scan and random scan displays.",
     "Raster scan: the beam goes over the entire screen line by line; the picture is made of pixels; the colour of every pixel is stored, so it needs more memory; it suits complex, coloured and shaded pictures. Random scan: the beam goes only to the parts to be drawn, in any order; the picture is made of lines; only the end points are stored, so it needs less memory; it is restricted to line drawing. Both are refreshed 30-60 times per second."
    ],
    [
     "The MCQ sheet asks \"Which of the following is a component of a plasma display panel?\" (electron gun, phosphor coating, address electrodes, backlight) and \"Which of the following is a characteristic of plasma displays?\" (high power consumption, low contrast ratio, wide viewing angles, low brightness). What should you answer?",
     "Each of the two questions has two choices that the slides support, and the sheet has no printed key. Component: the plasma slides show both the phosphor coating in the cells and the address electrodes. Address electrodes is the safer choice, because a CRT also has phosphor while address electrodes belong to the panel. Characteristic: the slides give both \"more power\" and \"large viewing angle\". Wide viewing angles is the better choice, because the next question of the sheet asks for high power consumption separately as the disadvantage. If you meet them in an exam, ask the doctors.",
     "Sheet: MCQ on chapters 1 to 3"
    ]
   ],
   "quiz": [
    {
     "q": "The number of pixels stored in the frame buffer of a graphics system is known as",
     "o": [
      [
       "Resolution",
       "Correct. The graphics system slide: \"Resolution: # of pixels\"."
      ],
      [
       "Depth",
       "Depth is the number of bits for each pixel, for example 24. It does not count the pixels."
      ],
      [
       "All of the mentioned",
       "Depth measures something else, so not all the choices can be right."
      ],
      [
       "Neither resolution nor depth (printed: \"Neither a nor b\")",
       "Resolution is exactly this number, so \"neither\" cannot be right."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23, Midterm 2022/23 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "In graphical system, the array of pixels in the picture are stored in",
     "o": [
      [
       "Memory",
       "The near trap: the frame buffer is a kind of memory, but the slide draws it as its own block apart from the general memory."
      ],
      [
       "Frame buffer",
       "Correct. The colour values of all pixels are stored in the frame buffer (refresh buffer)."
      ],
      [
       "Processor",
       "The processor calculates the picture but does not keep the array of pixels."
      ],
      [
       "All of the mentioned",
       "The processor does not store the pixels, so not all the choices can be right."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Midterm 2023/24 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "The maximum number of points that can be displayed without overlap on a CRT is referred as",
     "o": [
      [
       "Picture",
       "The picture is what the points show together; their number has its own name."
      ],
      [
       "Resolution",
       "Correct. Resolution is the number of points on the screen, e.g. 800 by 600."
      ],
      [
       "Persistence",
       "Persistence is a time: how long the phosphor light takes to decay to one-tenth."
      ],
      [
       "Neither resolution nor persistence (printed: \"Neither b nor c\")",
       "Resolution is exactly this number, so \"neither\" cannot be right."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "In which system, the Shadow mask methods are commonly used in",
     "o": [
      [
       "Raster-scan system",
       "Correct. The mask works with three dots at every pixel position, so it needs a raster screen. The official midterm key says the same."
      ],
      [
       "Random-scan system",
       "Random scan draws single lines; for colour it uses beam penetration ‡."
      ],
      [
       "Only random-scan system (printed: \"Only b\")",
       "It repeats the random-scan choice, and random scan has no fixed dots for a mask."
      ],
      [
       "Both raster-scan and random-scan systems (printed: \"Both a and b\")",
       "Only the raster system works pixel by pixel, as the mask with its dot triangles needs."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Midterm 2023/24 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Random-scan system mainly designed for",
     "o": [
      [
       "Realistic shaded screen",
       "Shaded areas need every pixel of the screen, so they belong to raster scan."
      ],
      [
       "Fog effect",
       "Fog is a filled effect over many pixels, and a vector display draws only wire frames."
      ],
      [
       "Line-drawing applications",
       "Correct. The slide: the vector system is restricted to line drawing application only."
      ],
      [
       "Only the fog effect (printed: \"Only b\")",
       "A vector display cannot fill areas at all, so it was not designed for fog."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Midterm 2023/24, Midterm 2022/23 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "The primary output device in a graphics system is",
     "o": [
      [
       "Scanner",
       "An image scanner brings a photo into the computer, so it is an input device."
      ],
      [
       "Video monitor",
       "Correct. The picture is shown first on the monitor."
      ],
      [
       "Neither scanner nor video monitor (printed: \"Neither a nor b\")",
       "The video monitor is the primary output device, so \"neither\" is wrong."
      ],
      [
       "Printer",
       "A printer is an output device too, but for permanent copies; it is not the primary one."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24, Midterm 2022/23 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "On raster system, lines are plotted with",
     "o": [
      [
       "Lines",
       "Continuous lines are drawn only by a vector display, where the beam follows the line."
      ],
      [
       "Dots",
       "The near trap: a pixel looks like a dot, but the addressable unit is called the pixel."
      ],
      [
       "Pixels",
       "Correct. A raster display is a matrix of pixels. The official midterm key says the same."
      ],
      [
       "None of the mentioned",
       "The right unit, the pixel, is in the list of choices."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24, Exam 2022/23 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Refresh rate is",
     "o": [
      [
       "The rate at which the number of bit planes are accessed at a given time",
       "Bit planes are about the depth (bits per pixel), not about drawing the picture again."
      ],
      [
       "The rate at which the picture is redrawn",
       "Correct. To maintain the picture it is redrawn repeatedly, 30-60 times per second."
      ],
      [
       "The frequency at which the aliasing takes place",
       "Aliasing is the stair-step look of edges. It does not happen at a rate."
      ],
      [
       "The frequency at which the contents of the frame buffer is sent to the display monitor",
       "The near trap: this is how the redraw is done, but the lecture and the official midterm key define the rate by the picture being redrawn."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Frame buffer is",
     "o": [
      [
       "The memory area in which the image, being displayed, is stored",
       "Correct. It holds the colour values of all pixels of the displayed image."
      ],
      [
       "The device which controls the refresh rate",
       "The screen is refreshed from the buffer, but the buffer only stores the image."
      ],
      [
       "The device used for displaying the colors of an image",
       "Showing the colours is the job of the monitor."
      ],
      [
       "The memory area in which the graphics package is stored",
       "The package is a program in the normal memory. The frame buffer holds pixels."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 · Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What does LCD stand for?",
     "o": [
      [
       "Liquid Crystal Display",
       "Correct. The picture is made by a liquid crystal between two polarizers."
      ],
      [
       "Light Crystal Display",
       "The L is for the liquid state of the crystal material, not for light."
      ],
      [
       "Liquid Crystal Diode",
       "The D is for display. Diodes are the D of LED and OLED."
      ],
      [
       "Light Crystal Diode",
       "Two words are wrong: it is liquid, not light, and display, not diode."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is a characteristic of LCDs?",
     "o": [
      [
       "They use a cathode ray tube (CRT)",
       "The CRT is the other display family. The LCD is a flat panel without electron beams."
      ],
      [
       "They use a backlight",
       "Correct. The slides call them back light displays, and most of their energy goes to the back light."
      ],
      [
       "They use a plasma panel",
       "Plasma panels use gas and phosphors, which is a different flat panel."
      ],
      [
       "They use a laser projector",
       "No laser is in the LCD layers: polarizers, glass, electrodes, filters and liquid crystal."
      ]
     ],
     "a": 1,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the purpose of the polarizer in an LCD?",
     "o": [
      [
       "To block or allow light to pass through the LCD",
       "Correct. Light passes the second polarizer only if its direction of polarization fits."
      ],
      [
       "To control the voltage applied to the LCD",
       "The voltage comes from the rows and columns of conductors, not from the polarizer."
      ],
      [
       "To generate the images displayed on the LCD",
       "The image is formed by the liquid crystal cells, which twist the light or not at each pixel."
      ],
      [
       "To connect the LCD to a computer",
       "A polarizer is an optical film on the glass; it carries no signals."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which component is responsible for generating the images displayed on an LCD?",
     "o": [
      [
       "Backlight",
       "It gives the same light to the whole panel, so by itself it shows only white."
      ],
      [
       "Polarizer",
       "It filters one direction of light everywhere; it is the same at all pixels."
      ],
      [
       "Liquid crystal layer",
       "Correct. At each pixel it is aligned to either block or transmit the light, and this makes the image."
      ],
      [
       "Controller",
       "It sends the signals, but the visible pattern of light appears in the liquid crystal layer."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is a common application of LCDs?",
     "o": [
      [
       "TVs",
       "True, but the computer monitors and mobile phones use LCDs as well."
      ],
      [
       "Computer monitors",
       "True, but TVs and mobile phones in the list are also LCD applications."
      ],
      [
       "Mobile phones",
       "True, but it is only one of the three common applications listed."
      ],
      [
       "All of the above",
       "Correct. TVs, computer monitors and mobile phones all use LCDs."
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which type of flat display uses a layer of organic material to produce images?",
     "o": [
      [
       "TN (Twisted Nematic) LCD",
       "TN is a type of LCD: the layer is a twisted liquid crystal lit from behind."
      ],
      [
       "IPS (In-Plane Switching) LCD",
       "IPS is another way to turn the crystals of an LCD; it still needs a back light."
      ],
      [
       "VA (Vertical Alignment) LCD",
       "VA is a way to align the liquid crystals of an LCD, with no organic light layer."
      ],
      [
       "OLED (Organic Light-Emitting Diode) LCD",
       "Correct. The O is for organic. (The sheet adds \"LCD\" by mistake: an OLED is not an LCD ‡.)"
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which industry uses LCDs in devices such as medical imaging equipment and patient monitoring systems?",
     "o": [
      [
       "Consumer electronics",
       "These are products for people at home, such as TVs and phones."
      ],
      [
       "Medical devices",
       "Correct. Imaging equipment and patient monitors are medical devices."
      ],
      [
       "Industrial automation",
       "This is about control panels and machines in factories, not patients."
      ],
      [
       "Aerospace",
       "Aerospace uses displays in cockpits; the question names hospital equipment."
      ]
     ],
     "a": 1,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What does OLED stand for?",
     "o": [
      [
       "Organic Light-Emitting Diode",
       "Correct. It works like an LED, but the light comes from organic layers."
      ],
      [
       "Optical Light-Emitting Diode",
       "The O names the material (organic). Every light source is optical anyway."
      ],
      [
       "Organic Laser-Emitting Diode",
       "The L is for light. An OLED does not give a laser beam."
      ],
      [
       "Optical Laser-Emitting Diode",
       "Both words are wrong: it is organic, and it emits light, not laser."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is a characteristic of OLED displays?",
     "o": [
      [
       "They use a backlight",
       "The back light belongs to the LCD. An OLED pixel gives light by itself."
      ],
      [
       "They use a liquid crystal layer",
       "An OLED has emissive and conductive organic layers, with no liquid crystal."
      ],
      [
       "They emit their own light",
       "Correct. OLED is in the emissive class: electrons and holes recombine and give light."
      ],
      [
       "They require a separate light source",
       "This describes non-emissive displays such as the LCD."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is an advantage of OLED displays over LCDs?",
     "o": [
      [
       "Higher power consumption",
       "Using more power is a disadvantage, and OLED saves the power of a back light."
      ],
      [
       "Lower contrast ratio",
       "Lower contrast is a disadvantage. An OLED pixel can be fully dark, so its contrast is high ‡."
      ],
      [
       "Faster response time",
       "Correct. The pixel lights directly, with no liquid crystal that has to turn first ‡."
      ],
      [
       "Lower viewing angles",
       "A small viewing angle is a disadvantage, and OLED can be seen well from the side ‡."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following benefits do OLED displays provide?",
     "o": [
      [
       "Improved color accuracy",
       "The sheet counts it as a benefit, but brightness and power are in the list too."
      ],
      [
       "Increased brightness",
       "The sheet counts it as a benefit, but it is not the only one in the list."
      ],
      [
       "Reduced power consumption",
       "There is no back light to feed, but the other two choices are benefits as well."
      ],
      [
       "All of the above",
       "Correct. All three are benefits, so the complete answer is all of them ‡."
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which industry uses OLED displays in devices such as smartphones and smartwatches?",
     "o": [
      [
       "Consumer electronics",
       "Correct. Phones and watches are products sold to people for daily use."
      ],
      [
       "Automotive",
       "Cars have displays too, but phones and watches are not car parts."
      ],
      [
       "Aerospace",
       "This is the aircraft and space industry, not personal devices."
      ],
      [
       "Medical devices",
       "These are for hospitals; a smartwatch is sold as a personal device."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What does LED stand for?",
     "o": [
      [
       "Light Emitting Diode",
       "Correct. It is a semiconductor diode that emits light when current passes."
      ],
      [
       "Liquid Emitting Diode",
       "Nothing liquid is emitted. Liquid is the L of LCD."
      ],
      [
       "Laser Emitting Diode",
       "An LED gives normal light, not a laser beam; the L is for light."
      ],
      [
       "Luminescent Emitting Diode",
       "It sounds close, but the L is the simple word light."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is an advantage of LED displays?",
     "o": [
      [
       "Higher power consumption",
       "The slide says the opposite: efficient, low power and low voltage."
      ],
      [
       "Lower brightness",
       "The slide says excellent brightness, and lower brightness would be a disadvantage."
      ],
      [
       "Faster response time",
       "Correct. The slide: fast, less than 1 microsecond."
      ],
      [
       "Lower viewing angles",
       "The slide says large viewing angle, and a small one would be a disadvantage."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following benefits do LED displays provide?",
     "o": [
      [
       "Improved color accuracy",
       "A benefit in the sheet, but the contrast and the power choices are benefits too."
      ],
      [
       "Increased contrast ratio",
       "A benefit in the sheet, but it is not alone in the list."
      ],
      [
       "Reduced power consumption",
       "The slide says low power, but the other two choices are benefits as well."
      ],
      [
       "All of the above",
       "Correct. Low power is on the slide, and the sheet adds colour accuracy and contrast ‡."
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which industry uses LED displays in devices such as TVs and monitors?",
     "o": [
      [
       "Consumer electronics",
       "Correct. TVs and monitors are products for homes and offices."
      ],
      [
       "Automotive",
       "This is the car industry; TVs and monitors are not its products."
      ],
      [
       "Aerospace",
       "This is the aircraft and space industry, not home devices."
      ],
      [
       "Medical devices",
       "Hospitals use monitors too, but TVs show that home products are meant."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the primary technology used in plasma displays?",
     "o": [
      [
       "Liquid crystal display (LCD)",
       "The LCD has liquid crystal and polarizers, while plasma has gas cells."
      ],
      [
       "Light-emitting diode (LED)",
       "LEDs are semiconductor diodes; a plasma cell is more like a small fluorescent tube."
      ],
      [
       "Plasma display panel (PDP)",
       "Correct. This is the name of the technology on the slides."
      ],
      [
       "Cathode ray tube (CRT)",
       "A CRT shoots an electron beam at phosphor; a plasma panel has no beam."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is a characteristic of plasma displays?",
     "o": [
      [
       "They use a backlight",
       "Only transmissive displays such as the LCD need a back light."
      ],
      [
       "They use a liquid crystal layer",
       "The cells hold a gas mixture and phosphor, not liquid crystal."
      ],
      [
       "They emit their own light",
       "Correct. The slides list plasma under emissive displays."
      ],
      [
       "They require a separate light source",
       "The light is made inside each cell by UV that hits the phosphor."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following is an advantage of plasma displays?",
     "o": [
      [
       "Higher power consumption",
       "True for plasma (\"more power\"), but it is a disadvantage, not an advantage."
      ],
      [
       "Lower contrast ratio",
       "A lower contrast would be a disadvantage for any display."
      ],
      [
       "Wider viewing angles",
       "Correct. The slide: large viewing angle."
      ],
      [
       "Lower brightness",
       "Lower brightness would be a disadvantage, and no slide says it."
      ]
     ],
     "a": 2,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which industry uses plasma displays in devices such as TVs and monitors?",
     "o": [
      [
       "Consumer electronics",
       "Correct. TVs and monitors are consumer products, and plasma suits large formats."
      ],
      [
       "Automotive",
       "Plasma pixels are large, for big screens; cars are not the use named here."
      ],
      [
       "Aerospace",
       "TVs and monitors are not aircraft equipment."
      ],
      [
       "Medical devices",
       "The question names TVs and monitors, not hospital equipment."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is the process by which plasma displays produce images?",
     "o": [
      [
       "Electroluminescence",
       "Here current makes a material shine directly, as in LED and OLED ‡."
      ],
      [
       "Photoluminescence",
       "Correct. UV light from the gas excites the phosphors, so light makes light ‡."
      ],
      [
       "Cathodoluminescence",
       "Here an electron beam makes phosphor shine, as in the CRT ‡."
      ],
      [
       "Electromagnetic induction",
       "This makes voltage in coils, as in generators; it gives no light."
      ]
     ],
     "a": 1,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Which of the following gases is commonly used in plasma displays?",
     "o": [
      [
       "Neon",
       "Used in plasma panels, but xenon and argon in the list are used too ‡."
      ],
      [
       "Xenon",
       "It is on the slide (He, Xe), but the sheet also lists two other gases that are used ‡."
      ],
      [
       "Argon",
       "Used in some gas mixtures, but it is not the only right gas in the list ‡."
      ],
      [
       "All of the above",
       "Correct. All three are noble gases used in plasma cells. The slide itself names only He and Xe ‡."
      ]
     ],
     "a": 3,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "What is a disadvantage of plasma displays?",
     "o": [
      [
       "High power consumption",
       "Correct. The slide: less efficient than CRTs and more power."
      ],
      [
       "Low contrast ratio",
       "The slides do not list it; plasma cells can be dark, so contrast is good ‡."
      ],
      [
       "Limited viewing angles",
       "The slide says the opposite: large viewing angle."
      ],
      [
       "All of the above",
       "The viewing angle of plasma is large, so this cannot include all three."
      ]
     ],
     "a": 0,
     "src": "Sheet: MCQ on chapters 1 to 3"
    },
    {
     "q": "Why does an image scanner need an A/D converter while a keyboard does not?",
     "o": [
      [
       "The scanner is an output device",
       "A scanner brings pictures into the computer, so it is an input device."
      ],
      [
       "The scanner gives analog signals that must become digital",
       "Correct. Analog input devices need A/D so that the processor understands them."
      ],
      [
       "The keyboard works with a higher voltage",
       "The voltage is not the reason; the kind of signal is."
      ],
      [
       "The scanner has more pixels than the keyboard",
       "The number of points does not decide it; a digitized camera has many and is a digital device."
      ]
     ],
     "a": 1
    },
    {
     "q": "A true-colour screen has 640 x 480 pixels with 24 bits per pixel. How many bytes does the frame buffer need?",
     "o": [
      [
       "307,200",
       "This is only the number of pixels. Each pixel needs 3 bytes."
      ],
      [
       "7,372,800",
       "This is the number of bits (640 x 480 x 24). Divide by 8 to get bytes."
      ],
      [
       "614,400",
       "This uses 2 bytes for each pixel, which is a 16-bit depth."
      ],
      [
       "921,600",
       "Correct. 24 bits are 3 bytes, so 640 x 480 x 3 = 921,600 bytes."
      ]
     ],
     "a": 3
    },
    {
     "q": "In which order does the electron beam meet these parts of the CRT in the slide drawing?",
     "o": [
      [
       "Deflection, control grid, focusing, phosphor",
       "The beam must be controlled and focused before it is moved by the deflection system."
      ],
      [
       "Focusing, deflection, control grid, phosphor",
       "The control grid is right after the gun, before the focusing system."
      ],
      [
       "Control grid, focusing, deflection, phosphor",
       "Correct. Set the strength, make it narrow, aim it, and then it hits the phosphor."
      ],
      [
       "Phosphor, control grid, focusing, deflection",
       "The phosphor is on the screen, so it is the last part and not the first."
      ]
     ],
     "a": 2
    },
    {
     "q": "What happens at an LCD pixel (slide figure) when the electric field is on?",
     "o": [
      [
       "The crystal twists the light by 90 degrees and the pixel is bright",
       "This is the state without a field, when the cell is still twisted."
      ],
      [
       "The light is not twisted and the second polarizer blocks it",
       "Correct. The field straightens the crystals, so the light meets a crossed polarizer."
      ],
      [
       "The crystal itself starts to emit light",
       "An LCD is non-emissive. All of its light comes from the back light."
      ],
      [
       "The back light is switched off for this pixel",
       "The back light stays on for the whole panel; only the crystal changes."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which display cannot be seen in the dark?",
     "o": [
      [
       "A reflective display such as a digital watch",
       "Correct. It depends on ambient light, and in the dark there is none."
      ],
      [
       "A transmissive display such as an LCD monitor",
       "It has its own back light. Its problem is strong light around it."
      ],
      [
       "An emissive display such as plasma",
       "It makes its own light, so the dark is no problem."
      ],
      [
       "A CRT monitor",
       "The phosphor gives light when the beam hits it, also in a dark room."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many colours can a beam-penetration CRT show?",
     "o": [
      [
       "2",
       "There are two phosphor layers, but mixing at middle depths adds more colours."
      ],
      [
       "256",
       "This is the number of levels for one gun with 8 bits."
      ],
      [
       "About 17 million",
       "This belongs to a true-colour system with 24 bits per pixel."
      ],
      [
       "4",
       "Correct. The slide: it has only 4 colours."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which of the following device is not the input device?",
     "o": [
      [
       "Trackball and space ball",
       "The track ball is in the slide list of analog input devices, and the space ball is a 3D one of the same family ‡."
      ],
      [
       "Data glove",
       "The data glove is in the slide list of digital input devices: it measures how the fingers bend."
      ],
      [
       "Impact printers",
       "Correct. A printer gives a permanent picture on paper: it is a hardcopy output device, not an input device. (L2, Graphics output devices)"
      ],
      [
       "None of the mentioned",
       "One device in the list does not give input: the impact printer is an output device."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Refresh rate is:",
     "o": [
      [
       "The rate at which the number of bit planes are accessed at a given time",
       "Bit planes are about how many bits a pixel has (depth). Refresh is about drawing the whole picture again."
      ],
      [
       "The frequency at which the contents of the frame buffer is changed",
       "The near trap: the buffer changes only when the picture changes, but the screen is redrawn even when the picture stands still."
      ],
      [
       "The frequency at which the aliasing takes place",
       "Aliasing is the stair-step look of lines on a pixel grid. It is not something that happens at a rate."
      ],
      [
       "The frequency at which a picture is redrawn on a screen",
       "Correct. To keep the picture on the screen it must be redrawn again and again; the number of times per second is the refresh rate, usually 30 to 60. (L2, Cathode ray tubes) The terms slide says it as the raster lines swept per second."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24, Midterm 2022/23"
    },
    {
     "q": "The Phosphor persistence is defined as:",
     "o": [
      [
       "The time it takes emitted light to decay to two-tenth of the original intensity",
       "The limit in the definition is one tenth (10%), not two tenths (20%)."
      ],
      [
       "The time it takes emitted light to decay to one-tenth of the original intensity",
       "Correct. \"The time it takes emitted light to decay to one-tenth of the original intensity\"; low persistence requires higher refresh rates. (L2, Display terminologies)"
      ],
      [
       "The time it takes emitted light to decay to half of the original intensity",
       "Half of the intensity is reached earlier; the definition waits until only one tenth is left."
      ],
      [
       "None of the above",
       "The definition of the slides, with one tenth, is in the list."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "Which is the device that is constructed with the series of sensors that detects hand and finger motion?",
     "o": [
      [
       "Digitizers",
       "A digitizer turns positions on a drawing or a camera signal into numbers. It is not worn on the hand."
      ],
      [
       "Data glove",
       "Correct. \"Data glove: a glove with sensors (18 - 22) embedded at finger joints to measure the bending of the fingers.\" (L2, Digital input devices)"
      ],
      [
       "Joystick",
       "A joystick is a stick that is tilted to steer; it knows the tilt, not the motion of each finger."
      ],
      [
       "Track ball",
       "A track ball is a ball rolled by the hand; it measures the rolling, not the fingers."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 3,
   "title": "Scan Conversion: Line Algorithms",
   "notes": [
    {
     "h": "What scan conversion is",
     "pts": [
      "<b>Scan conversion</b> is the process of representing graphics objects as a collection of pixels. The objects (points, lines, circles, ellipses) are <b>continuous</b>; the pixels are <b>discrete</b>.",
      "The exam wording: <b>the process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer</b> is called scan conversion.",
      "Each pixel is <b>on or off</b>. The display circuitry converts binary values: <b>0 = pixel off</b>, <b>1 = pixel on</b>.",
      "Shapes can be described with <b>pixel arrays</b> or with <b>sets of basic geometric structures</b> such as lines and polygons.",
      "So a scene is displayed in one of two ways: (1) <b>load the pixel array into the frame buffer</b>, or (2) <b>scan convert the geometric specification into a pixel pattern</b>.",
      "<b>Problem statement for a line:</b> given two points P and Q in the plane, both with integer coordinates, determine which pixels on a raster screen should be <b>on</b> in order to make a picture of a unit-width line segment starting at P and ending at Q.",
      "Three techniques for lines: <b>simple incremental (DDA)</b>, <b>midpoint</b> and <b>Bresenham's algorithm</b>."
     ]
    },
    {
     "h": "Line and circle equations: explicit and implicit forms",
     "pts": [
      "<b>Slope-intercept (explicit) form:</b> y = mx + b, where m is the slope and b is the y intercept (the slides also write B). In general an explicit equation is y = f(x): for each value of x we evaluate f and get a y value.",
      "<b>Implicit form:</b> f(x, y) = 0. Points with f(x, y) = 0 are on the curve; points with f(x, y) ≠ 0 are not on the curve.",
      "<b>Circle</b> with centre (x<sub>c</sub>, y<sub>c</sub>) and radius r: f(x, y) = (x - x<sub>c</sub>)<sup>2</sup> + (y - y<sub>c</sub>)<sup>2</sup> - r<sup>2</sup>. Book example: centre (3,1), r = √2. f(2,0) = 1 + 1 - 2 = <b>0</b> (on), f(4,2) = 1 + 1 - 2 = <b>0</b> (on), f(1,1) = 4 + 0 - 2 = <b>2</b> (outside), f(2,1) = 1 + 0 - 2 = <b>-1</b> (inside).",
      "<b>Line, general implicit form:</b> Ax + By + C = 0. Through two points (x<sub>0</sub>, y<sub>0</sub>) and (x<sub>1</sub>, y<sub>1</sub>): (y<sub>0</sub> - y<sub>1</sub>)x + (x<sub>1</sub> - x<sub>0</sub>)y + x<sub>0</sub>y<sub>1</sub> - x<sub>1</sub>y<sub>0</sub> = 0.",
      "<b>Book exercise:</b> the line through (0,0) and (4,2). (0 - 2)x + (4 - 0)y + 0 - 0 = 0, so <b>-2x + 4y = 0</b>, that is y = x/2. Check with (4,2): -8 + 8 = 0.",
      "<b>Careful with the sign:</b> multiplying an implicit equation by -1 gives the same line but swaps the signs. With this book form, f &gt; 0 means <b>above</b> the line. The midpoint algorithm below uses F = dy·x - dx·y + B·dx, where F &gt; 0 means <b>below</b> the line."
     ],
     "fig": [
      "cg-3-implicit"
     ],
     "figAt": {
      "cg-3-implicit": 5
     },
     "figH": {
      "cg-3-implicit": "Put a point into the equation and read its sign"
     }
    },
    {
     "h": "Finding the next pixel",
     "pts": [
      "<b>Horizontal line:</b> draw pixel P and increment the <b>x</b> coordinate by one to get the next pixel.",
      "<b>Vertical line:</b> draw pixel P and increment the <b>y</b> coordinate by one to get the next pixel.",
      "<b>Diagonal line:</b> draw pixel P and increment <b>both x and y</b> by one to get the next pixel.",
      "<b>General case:</b> increment x by 1 and choose the point <b>closest to the line</b>. \"Closest\" is measured with the <b>vertical distance</b>.",
      "<b>Why the vertical distance is enough:</b> by similar triangles the true (perpendicular) distances to the line are directly proportional to the vertical distances. So the point with the smaller vertical distance is also the closest to the line. (The slide first says \"congruent\" triangles; its own explanation, similar triangles, is the right word ‡.)",
      "<b>Book, \"Drawing Lines\":</b> the line progresses from left to right. At each step there are only two choices: a pixel at the <b>same height</b> or a pixel <b>one higher</b>.",
      "If the line is more horizontal than vertical, there is <b>exactly one pixel in each column</b>, and there may be <b>more than one pixel per row</b>."
     ],
     "fig": [
      "cg-3-near"
     ],
     "figAt": {
      "cg-3-near": 4
     },
     "figH": {
      "cg-3-near": "Why the vertical distance is enough"
     }
    },
    {
     "h": "DDA: from the basic algorithm to the incremental one",
     "pts": [
      "<b>DDA = Digital Differential Analyzer.</b> The slides call it the incremental algorithm.",
      "<b>Basic algorithm:</b> (1) find the equation of the line that connects P and Q; (2) starting with the leftmost point P, increment x<sub>i</sub> by 1 and calculate y<sub>i</sub> = m x<sub>i</sub> + B, where m is the slope and B the y intercept; (3) intensify the pixel at (x<sub>i</sub>, Round(y<sub>i</sub>)).",
      "<b>Rounding rule of the course:</b> Round(y) = Floor(0.5 + y). A half always goes <b>up</b>: 0.5 gives 1, 1.5 gives 2, 2.5 gives 3, 6.5 gives 7.",
      "<b>Problem of the basic form:</b> each iteration requires a floating-point multiplication (m · x<sub>i</sub>). So the algorithm is modified.",
      "<b>Incremental form:</b> y<sub>i+1</sub> = m x<sub>i+1</sub> + B = m(x<sub>i</sub> + Δx) + B = y<sub>i</sub> + m Δx. If Δx = 1, then <b>y<sub>i+1</sub> = y<sub>i</sub> + m</b>. Each step uses the result of the preceding step, so the multiplication is avoided.",
      "<b>Steps in the book:</b> (1) round the end points to the nearest pixels; (2) find the axis of greatest magnitude: dx = x2 - x1, dy = y2 - y1, if dx &gt; dy the x axis is the greatest, and vice versa; (3) m = difference of the smaller axis / difference of the greater axis; (4) start with the leftmost point, increment, add m; (5) intensify the rounded pixel.",
      "The error between the chosen pixel and the true line is never more than 1/2, because we round to the nearest y."
     ],
     "formula": [
      "m = dy / dx = (y1 - y0) / (x1 - x0)",
      "y(i+1) = y(i) + m        (x goes up by 1)",
      "pixel = ( x , Round(y) )",
      "Round(y) = Floor(0.5 + y)"
     ]
    },
    {
     "h": "DDA pseudo code (write it exactly like this)",
     "pts": [
      "<b>Assumption:</b> slope between 0 and 1 (the slide writes m &lt; 1) and x<sub>0</sub> &lt; x<sub>1</sub>. Always write this line first.",
      "The <b>start pixel is written before the loop</b>. The loop then writes dx more pixels, so the line has <b>dx + 1 pixels</b>.",
      "Inside the loop the order is: x = x + 1, y = y + m, then WritePixel(x, Round(y)). <b>Only the drawn value is rounded</b>; y itself keeps its fraction for the next step.",
      "\"Step 4: Repeat step 3 dx steps\" means the while loop runs dx times in total. It is not a second loop.",
      "<b>Book version (C code):</b> <code>for (x = x0; x &lt; x1; x++) { WritePixel(x, Round(y), value); y = y + m; }</code>. As printed it stops before x1, so the last pixel (x1, y1) is not drawn, although the book's table lists it. Use the slide version above, or write x &lt;= x1 ‡."
     ],
     "code": "// Assume 0 <= m <= 1 , x0 < x1\nStep1: input two line end points (x0,y0) and (x1,y1)\nStep2: calculate initial values\n    dx = x1 - x0\n    dy = y1 - y0\n    m  = dy / dx\n    y  = y0\n    x  = x0\n    WritePixel(x, Round(y))\nStep3: while (x < x1)\n    {\n        x = x + 1\n        y = y + m\n        WritePixel(x, Round(y))\n    }\nStep4: Repeat step3 dx steps.",
     "fig": [
      "cg-3-code"
     ],
     "figAt": {
      "cg-3-code": 3
     },
     "figH": {
      "cg-3-code": "Run the pseudo code of all three algorithms, line by line"
     }
    },
    {
     "h": "DDA trace 1: (0,0) to (20,12), the slide example",
     "pts": [
      "dx = 20, dy = 12, m = 12/20 = <b>0.6</b> &lt; 1, so y<sub>i+1</sub> = y<sub>i</sub> + 0.6.",
      "Read one row: at x = 13, y = 7.2 + 0.6 = 7.8, Floor(0.5 + 7.8) = Floor(8.3) = 8, pixel (13,8).",
      "<b>Check:</b> the last row must be exactly the end point (20,12), and the table must have dx + 1 = 21 rows."
     ],
     "table": [
      [
       "x",
       "y",
       "Round(y)",
       "Pixel"
      ],
      [
       "0",
       "0",
       "0",
       "(0,0)"
      ],
      [
       "1",
       "0.6",
       "1",
       "(1,1)"
      ],
      [
       "2",
       "1.2",
       "1",
       "(2,1)"
      ],
      [
       "3",
       "1.8",
       "2",
       "(3,2)"
      ],
      [
       "4",
       "2.4",
       "2",
       "(4,2)"
      ],
      [
       "5",
       "3",
       "3",
       "(5,3)"
      ],
      [
       "6",
       "3.6",
       "4",
       "(6,4)"
      ],
      [
       "7",
       "4.2",
       "4",
       "(7,4)"
      ],
      [
       "8",
       "4.8",
       "5",
       "(8,5)"
      ],
      [
       "9",
       "5.4",
       "5",
       "(9,5)"
      ],
      [
       "10",
       "6",
       "6",
       "(10,6)"
      ],
      [
       "11",
       "6.6",
       "7",
       "(11,7)"
      ],
      [
       "12",
       "7.2",
       "7",
       "(12,7)"
      ],
      [
       "13",
       "7.8",
       "8",
       "(13,8)"
      ],
      [
       "14",
       "8.4",
       "8",
       "(14,8)"
      ],
      [
       "15",
       "9",
       "9",
       "(15,9)"
      ],
      [
       "16",
       "9.6",
       "10",
       "(16,10)"
      ],
      [
       "17",
       "10.2",
       "10",
       "(17,10)"
      ],
      [
       "18",
       "10.8",
       "11",
       "(18,11)"
      ],
      [
       "19",
       "11.4",
       "11",
       "(19,11)"
      ],
      [
       "20",
       "12",
       "12",
       "(20,12)"
      ]
     ],
     "fig": [
      "cg-3-tracer"
     ],
     "figAt": {
      "cg-3-tracer": 2
     },
     "figH": {
      "cg-3-tracer": "The line tracer: pick an algorithm and an exam line, and watch the table fill"
     }
    },
    {
     "h": "DDA trace 2: (0,0) to (12,3), where halves appear",
     "pts": [
      "The most repeated midterm trace. dx = 12, dy = 3, m = 3/12 = <b>0.25</b>.",
      "At x = 2, 6 and 10 the value is 0.5, 1.5 and 2.5. The course rule sends a half up, so the pixels are (2,1), (6,2) and (10,3).",
      "<b>Draw it</b> (each # is a lit pixel):<pre>  3 |..........###\n  2 |......####...\n  1 |..####.......\n  0 |##...........\n     x = 0 to 12</pre>",
      "<b>Same line from right to left</b>, (12,3) to (0,0), also asked: m is still (0 - 3)/(0 - 12) = 0.25. Either swap the two ends and use the same table, or go down with x - 1 and y - 0.25. Both give the same pixels."
     ],
     "table": [
      [
       "x",
       "y",
       "Round(y)",
       "Pixel"
      ],
      [
       "0",
       "0",
       "0",
       "(0,0)"
      ],
      [
       "1",
       "0.25",
       "0",
       "(1,0)"
      ],
      [
       "2",
       "0.5",
       "1",
       "(2,1)"
      ],
      [
       "3",
       "0.75",
       "1",
       "(3,1)"
      ],
      [
       "4",
       "1",
       "1",
       "(4,1)"
      ],
      [
       "5",
       "1.25",
       "1",
       "(5,1)"
      ],
      [
       "6",
       "1.5",
       "2",
       "(6,2)"
      ],
      [
       "7",
       "1.75",
       "2",
       "(7,2)"
      ],
      [
       "8",
       "2",
       "2",
       "(8,2)"
      ],
      [
       "9",
       "2.25",
       "2",
       "(9,2)"
      ],
      [
       "10",
       "2.5",
       "3",
       "(10,3)"
      ],
      [
       "11",
       "2.75",
       "3",
       "(11,3)"
      ],
      [
       "12",
       "3",
       "3",
       "(12,3)"
      ]
     ]
    },
    {
     "h": "DDA trace 3: (4,3) to (14,10)",
     "pts": [
      "dx = 14 - 4 = 10, dy = 10 - 3 = 7, m = <b>0.7</b>. The line does not start at the origin: begin the y column with y<sub>0</sub> = 3, not 0.",
      "At x = 9, y = 6.5, a half again: Round(6.5) = 7, pixel (9,7).",
      "<b>Drawing:</b><pre> 10 |..........#\n  9 |........##.\n  8 |.......#...\n  7 |.....##....\n  6 |....#......\n  5 |...#.......\n  4 |.##........\n  3 |#..........\n     x = 4 to 14</pre>"
     ],
     "table": [
      [
       "x",
       "y",
       "Round(y)",
       "Pixel"
      ],
      [
       "4",
       "3",
       "3",
       "(4,3)"
      ],
      [
       "5",
       "3.7",
       "4",
       "(5,4)"
      ],
      [
       "6",
       "4.4",
       "4",
       "(6,4)"
      ],
      [
       "7",
       "5.1",
       "5",
       "(7,5)"
      ],
      [
       "8",
       "5.8",
       "6",
       "(8,6)"
      ],
      [
       "9",
       "6.5",
       "7",
       "(9,7)"
      ],
      [
       "10",
       "7.2",
       "7",
       "(10,7)"
      ],
      [
       "11",
       "7.9",
       "8",
       "(11,8)"
      ],
      [
       "12",
       "8.6",
       "9",
       "(12,9)"
      ],
      [
       "13",
       "9.3",
       "9",
       "(13,9)"
      ],
      [
       "14",
       "10",
       "10",
       "(14,10)"
      ]
     ],
     "fig": [
      "cg-3-drift"
     ],
     "figAt": {
      "cg-3-drift": 1
     },
     "figH": {
      "cg-3-drift": "Round y too early and the line is lost"
     }
    },
    {
     "h": "Midpoint line algorithm: the idea",
     "pts": [
      "We have just selected the pixel <b>P = (x<sub>p</sub>, y<sub>p</sub>)</b>. The next pixel is one of two: <b>E</b> (east) = (x<sub>p</sub> + 1, y<sub>p</sub>), or <b>NE</b> (north-east) = (x<sub>p</sub> + 1, y<sub>p</sub> + 1).",
      "<b>Q</b> is the intersection of the line with the grid line x = x<sub>p</sub> + 1. The pixel closer to Q must be chosen.",
      "<b>M</b> is the midpoint between E and NE: M = (x<sub>p</sub> + 1, y<sub>p</sub> + ½). We only look at which side of the line M lies.",
      "<b>E</b> is closer if M lies <b>above</b> the line, that is, the line crosses the <b>bottom half</b>.",
      "<b>NE</b> is closer if M lies <b>below</b> the line, that is, the line crosses the <b>top half</b>.",
      "The error, the vertical distance between the chosen pixel and the actual line, is always ≤ ½."
     ],
     "fig": [
      "cg-3-decide"
     ],
     "figAt": {
      "cg-3-decide": 5
     },
     "figH": {
      "cg-3-decide": "E or NE? Move the line and compare the three tests"
     }
    },
    {
     "h": "Midpoint: decision variable d and its updates",
     "pts": [
      "From y = (dy/dx)x + B we get the implicit line <b>F(x, y) = dy·x - dx·y + B·dx = 0</b>, so <b>a = dy, b = -dx, c = B·dx</b>.",
      "<b>Signs:</b> F(M) = 0 when M is on the line, F(M) &lt; 0 when M is <b>above</b> the line, F(M) &gt; 0 when M is <b>below</b> the line.",
      "<b>Decision variable:</b> d = F(x<sub>p</sub> + 1, y<sub>p</sub> + ½). d &gt; 0: choose NE. d &lt; 0: choose E. d = 0: choose either one <b>consistently</b>; the slide code chooses <b>NE</b>.",
      "<b>If E was chosen</b>, M moves one step in x: d<sub>new</sub> = a(x<sub>p</sub> + 2) + b(y<sub>p</sub> + ½) + c. Subtract d<sub>old</sub> = a(x<sub>p</sub> + 1) + b(y<sub>p</sub> + ½) + c: the difference is a, so <b>ΔE = a = dy</b>.",
      "<b>If NE was chosen</b>, M moves one step in x and one in y: d<sub>new</sub> = a(x<sub>p</sub> + 2) + b(y<sub>p</sub> + 3/2) + c. The difference is a + b, so <b>ΔNE = a + b = dy - dx</b>.",
      "<b>Start value:</b> the first midpoint is (x<sub>0</sub> + 1, y<sub>0</sub> + ½). F there = F(x<sub>0</sub>, y<sub>0</sub>) + a + b/2, and F(x<sub>0</sub>, y<sub>0</sub>) = 0 because the first point is on the line. So <b>d<sub>start</sub> = a + b/2 = dy - dx/2</b>.",
      "Then d is updated with <b>simple additions only</b>: add ΔE or ΔNE, depending on the choice of pixel. No multiplication and no rounding of y."
     ],
     "formula": [
      "d start = dy - dx/2",
      "d < 0  : choose E  = (x+1, y)    d = d + dy",
      "d >= 0 : choose NE = (x+1, y+1)  d = d + dy - dx"
     ]
    },
    {
     "h": "Midpoint pseudo code",
     "pts": [
      "The start pixel is written before the loop; the loop runs dx times.",
      "The test uses the <b>old d</b>: first look at the sign, then update d and (for NE) y, then write the pixel.",
      "<b>Book version (C code):</b> it doubles everything to avoid the fraction: d = 2dy - dx, incrE = 2dy, incrNE = 2(dy - dx). It also tests <code>if (d &lt;= 0)</code> for East, so when d = 0 it picks E, while the slide code picks NE. In the exam use the slide version, and keep one rule to the end ‡."
     ],
     "code": "// Assume 0 <= m <= 1 , x0 < x1\nStep1: input two line end points (x0,y0) and (x1,y1)\nStep2: calculate initial values\n    dx = x1 - x0\n    dy = y1 - y0\n    d  = dy - dx/2\n    dE  = dy\n    dNE = dy - dx\n    y = y0\n    x = x0\n    WritePixel(x, y)\nStep3: while (x < x1)\n    {\n        x = x + 1\n        if (d < 0)\n            { d = d + dE }\n        else\n            { d = d + dNE\n              y = y + 1 }\n        WritePixel(x, y)\n    }\nStep4: Repeat step3 dx steps."
    },
    {
     "h": "Midpoint trace 1: (20,10) to (30,18)",
     "pts": [
      "dx = 10, dy = 8. d<sub>0</sub> = dy - dx/2 = 8 - 5 = <b>3</b>. ΔE = dy = <b>8</b> (used when d &lt; 0). ΔNE = dy - dx = <b>-2</b> (used when d ≥ 0).",
      "Row by row: d = 3 → NE (21,11), new d = 3 - 2 = 1. d = 1 → NE (22,12), new d = -1. d = -1 → E (23,12), new d = -1 + 8 = 7. And so on.",
      "This is also the <b>assignment of the slides</b> (Example 2): repeat the Bresenham example with midpoint and compare. The pixels are identical, and each P of Bresenham is exactly 2d."
     ],
     "table": [
      [
       "k",
       "d",
       "Choice",
       "Next pixel"
      ],
      [
       "-",
       "-",
       "start",
       "(20,10)"
      ],
      [
       "0",
       "3",
       "NE",
       "(21,11)"
      ],
      [
       "1",
       "1",
       "NE",
       "(22,12)"
      ],
      [
       "2",
       "-1",
       "E",
       "(23,12)"
      ],
      [
       "3",
       "7",
       "NE",
       "(24,13)"
      ],
      [
       "4",
       "5",
       "NE",
       "(25,14)"
      ],
      [
       "5",
       "3",
       "NE",
       "(26,15)"
      ],
      [
       "6",
       "1",
       "NE",
       "(27,16)"
      ],
      [
       "7",
       "-1",
       "E",
       "(28,16)"
      ],
      [
       "8",
       "7",
       "NE",
       "(29,17)"
      ],
      [
       "9",
       "5",
       "NE",
       "(30,18)"
      ]
     ]
    },
    {
     "h": "Midpoint trace 2: (36,42) to (47,51), dx is odd",
     "pts": [
      "dx = 11, dy = 9. d<sub>0</sub> = 9 - 5.5 = <b>3.5</b>. ΔE = 9, ΔNE = 9 - 11 = <b>-2</b>. <b>Keep the .5</b> all the way; do not round d.",
      "Only two rows are negative (-0.5 and -1.5), so there are two E moves: (39,44) and (45,49). The other nine moves are NE. Check: number of NE moves = dy = 9.",
      "<b>Drawing:</b><pre> 51 |...........#\n 50 |..........#.\n 49 |........##..\n 48 |.......#....\n 47 |......#.....\n 46 |.....#......\n 45 |....#.......\n 44 |..##........\n 43 |.#..........\n 42 |#...........\n     x = 36 to 47</pre>"
     ],
     "table": [
      [
       "k",
       "d",
       "Choice",
       "Next pixel"
      ],
      [
       "-",
       "-",
       "start",
       "(36,42)"
      ],
      [
       "0",
       "3.5",
       "NE",
       "(37,43)"
      ],
      [
       "1",
       "1.5",
       "NE",
       "(38,44)"
      ],
      [
       "2",
       "-0.5",
       "E",
       "(39,44)"
      ],
      [
       "3",
       "8.5",
       "NE",
       "(40,45)"
      ],
      [
       "4",
       "6.5",
       "NE",
       "(41,46)"
      ],
      [
       "5",
       "4.5",
       "NE",
       "(42,47)"
      ],
      [
       "6",
       "2.5",
       "NE",
       "(43,48)"
      ],
      [
       "7",
       "0.5",
       "NE",
       "(44,49)"
      ],
      [
       "8",
       "-1.5",
       "E",
       "(45,49)"
      ],
      [
       "9",
       "7.5",
       "NE",
       "(46,50)"
      ],
      [
       "10",
       "5.5",
       "NE",
       "(47,51)"
      ]
     ]
    },
    {
     "h": "Midpoint trace 3: (4,8) to (10,12)",
     "pts": [
      "dx = 6, dy = 4. d<sub>0</sub> = 4 - 3 = <b>1</b>, ΔE = <b>4</b>, ΔNE = <b>-2</b>.",
      "The pattern 1, -1, 3 repeats, because dx = 6 and dy = 4 have the common factor 2: the line is two equal pieces, (4,8) to (7,10) and (7,10) to (10,12)."
     ],
     "table": [
      [
       "k",
       "d",
       "Choice",
       "Next pixel"
      ],
      [
       "-",
       "-",
       "start",
       "(4,8)"
      ],
      [
       "0",
       "1",
       "NE",
       "(5,9)"
      ],
      [
       "1",
       "-1",
       "E",
       "(6,9)"
      ],
      [
       "2",
       "3",
       "NE",
       "(7,10)"
      ],
      [
       "3",
       "1",
       "NE",
       "(8,11)"
      ],
      [
       "4",
       "-1",
       "E",
       "(9,11)"
      ],
      [
       "5",
       "3",
       "NE",
       "(10,12)"
      ]
     ]
    },
    {
     "h": "Bresenham: the idea and the derivation",
     "pts": [
      "Its basic idea is slightly different from midpoint, but the mathematical analysis <b>produces the same results</b>.",
      "<b>Advantages:</b> (1) removes floating-point calculations in favour of <b>integer operations</b>; (2) removes the single <b>divide</b> operation; (3) normalizes the tests to <b>test for zero</b>.",
      "At x<sub>k</sub> + 1 the true line is at y = m(x<sub>k</sub> + 1) + b. <b>d1</b> = y - y<sub>k</sub> is its distance from the <b>lower</b> pixel, and <b>d2</b> = (y<sub>k</sub> + 1) - y is its distance from the <b>upper</b> pixel.",
      "d1 - d2 = 2m(x<sub>k</sub> + 1) - 2y<sub>k</sub> + 2b - 1. Multiplying by Δx removes the fraction in m: <b>P<sub>k</sub> = Δx(d1 - d2)</b>. Δx is positive, so P<sub>k</sub> has the same sign as d1 - d2.",
      "<b>If d1 &lt; d2</b> the lower pixel is nearer, <b>P<sub>k</sub> is negative</b>, and y stays. If d1 ≥ d2, P<sub>k</sub> ≥ 0 and y goes up by 1.",
      "<b>Update:</b> P<sub>k+1</sub> = P<sub>k</sub> + 2Δy - 2Δx(y<sub>k+1</sub> - y<sub>k</sub>). The bracket is 0 if P<sub>k</sub> &lt; 0 and 1 if P<sub>k</sub> ≥ 0. <b>First value:</b> P<sub>0</sub> = 2Δy - Δx."
     ],
     "formula": [
      "P0 = 2 dy - dx",
      "Pk < 0  : (x+1, y)    P = P + 2 dy",
      "Pk >= 0 : (x+1, y+1)  P = P + 2 (dy - dx)"
     ]
    },
    {
     "h": "Bresenham pseudo code and trace 1: (20,10) to (30,18)",
     "pts": [
      "Compare with midpoint: the same skeleton, only the numbers are doubled. d becomes P, dy becomes 2dy, dy - dx becomes 2(dy - dx).",
      "<b>Slide Example 1:</b> Δx = 10, Δy = 8, slope 0.8. P<sub>0</sub> = 16 - 10 = <b>6</b>, 2Δy = <b>16</b>, 2Δy - 2Δx = <b>-4</b>.",
      "In the slides' table, row k shows <b>P<sub>k</sub></b> and the pixel it selects, <b>(x<sub>k+1</sub>, y<sub>k+1</sub>)</b>. Row 0 is the first pixel <b>after</b> the start point.",
      "<b>Slide slip ‡:</b> one animation slide shows (29,18) in row 8. It must be <b>(29,17)</b>, as the next slide has it: y goes 16 to 17.",
      "<b>Drawing:</b><pre> 18 |..........#\n 17 |.........#.\n 16 |.......##..\n 15 |......#....\n 14 |.....#.....\n 13 |....#......\n 12 |..##.......\n 11 |.#.........\n 10 |#..........\n     x = 20 to 30</pre>"
     ],
     "code": "// Assume 0 <= m <= 1 , x0 < x1\nStep1: input two line end points (x0,y0) and (x1,y1)\nStep2: calculate initial values\n    dx = x1 - x0\n    dy = y1 - y0\n    P  = 2*dy - dx\n    y = y0\n    x = x0\n    WritePixel(x, y)\nStep3: while (x < x1)\n    {\n        x = x + 1\n        if (P < 0)\n            { P = P + 2*dy }\n        else\n            { P = P + 2*(dy - dx)\n              y = y + 1 }\n        WritePixel(x, y)\n    }\nStep4: Repeat step3 dx steps.",
     "table": [
      [
       "k",
       "Pk",
       "Pixel (x(k+1), y(k+1))",
       "Next P"
      ],
      [
       "-",
       "-",
       "(20,10) start",
       ""
      ],
      [
       "0",
       "6",
       "(21,11)",
       "6 - 4 = 2"
      ],
      [
       "1",
       "2",
       "(22,12)",
       "2 - 4 = -2"
      ],
      [
       "2",
       "-2",
       "(23,12)",
       "-2 + 16 = 14"
      ],
      [
       "3",
       "14",
       "(24,13)",
       "14 - 4 = 10"
      ],
      [
       "4",
       "10",
       "(25,14)",
       "10 - 4 = 6"
      ],
      [
       "5",
       "6",
       "(26,15)",
       "6 - 4 = 2"
      ],
      [
       "6",
       "2",
       "(27,16)",
       "2 - 4 = -2"
      ],
      [
       "7",
       "-2",
       "(28,16)",
       "-2 + 16 = 14"
      ],
      [
       "8",
       "14",
       "(29,17)",
       "14 - 4 = 10"
      ],
      [
       "9",
       "10",
       "(30,18)",
       "stop"
      ]
     ]
    },
    {
     "h": "Bresenham trace 2: (5,3) to (15,10), with P = 0",
     "pts": [
      "The solved problem of the course, and the trace of a final. Δx = 10, Δy = 7. P<sub>0</sub> = 14 - 10 = <b>4</b>, add <b>14</b> when P &lt; 0, add <b>-6</b> otherwise.",
      "Row 4 has <b>P = 0</b>: zero belongs to the \"≥ 0\" case, so y goes up to 7 and P becomes -6.",
      "<b>Drawing:</b><pre> 10 |..........#\n  9 |........##.\n  8 |.......#...\n  7 |.....##....\n  6 |....#......\n  5 |...#.......\n  4 |.##........\n  3 |#..........\n     x = 5 to 15</pre>"
     ],
     "table": [
      [
       "k",
       "Pk",
       "Pixel (x(k+1), y(k+1))",
       "Next P"
      ],
      [
       "-",
       "-",
       "(5,3) start",
       ""
      ],
      [
       "0",
       "4",
       "(6,4)",
       "4 - 6 = -2"
      ],
      [
       "1",
       "-2",
       "(7,4)",
       "-2 + 14 = 12"
      ],
      [
       "2",
       "12",
       "(8,5)",
       "12 - 6 = 6"
      ],
      [
       "3",
       "6",
       "(9,6)",
       "6 - 6 = 0"
      ],
      [
       "4",
       "0",
       "(10,7)",
       "0 - 6 = -6"
      ],
      [
       "5",
       "-6",
       "(11,7)",
       "-6 + 14 = 8"
      ],
      [
       "6",
       "8",
       "(12,8)",
       "8 - 6 = 2"
      ],
      [
       "7",
       "2",
       "(13,9)",
       "2 - 6 = -4"
      ],
      [
       "8",
       "-4",
       "(14,9)",
       "-4 + 14 = 10"
      ],
      [
       "9",
       "10",
       "(15,10)",
       "stop"
      ]
     ]
    },
    {
     "h": "Sheet 3: (20,41) to (30,44) with all three algorithms",
     "pts": [
      "dx = 10, dy = 3. <b>DDA:</b> m = 0.3. <b>Midpoint:</b> d<sub>0</sub> = 3 - 5 = -2, ΔE = 3, ΔNE = -7. <b>Bresenham:</b> P<sub>0</sub> = 6 - 10 = -4, then +6 or -14.",
      "<b>Compare the results:</b> the three algorithms choose exactly the same pixels. In every row P = 2d.",
      "The tie agrees too: at x = 25, y = 42.5 (DDA rounds up), d = 0 (NE) and P = 0 (y + 1). All give (25,43).",
      "<b>Drawing:</b><pre> 44 |.........##\n 43 |.....####..\n 42 |..###......\n 41 |##.........\n     x = 20 to 30</pre>"
     ],
     "table": [
      [
       "Step",
       "DDA y",
       "d",
       "P",
       "Pixel"
      ],
      [
       "start",
       "41",
       "-",
       "-",
       "(20,41)"
      ],
      [
       "0",
       "41.3",
       "-2",
       "-4",
       "(21,41)"
      ],
      [
       "1",
       "41.6",
       "1",
       "2",
       "(22,42)"
      ],
      [
       "2",
       "41.9",
       "-6",
       "-12",
       "(23,42)"
      ],
      [
       "3",
       "42.2",
       "-3",
       "-6",
       "(24,42)"
      ],
      [
       "4",
       "42.5",
       "0",
       "0",
       "(25,43)"
      ],
      [
       "5",
       "42.8",
       "-7",
       "-14",
       "(26,43)"
      ],
      [
       "6",
       "43.1",
       "-4",
       "-8",
       "(27,43)"
      ],
      [
       "7",
       "43.4",
       "-1",
       "-2",
       "(28,43)"
      ],
      [
       "8",
       "43.7",
       "2",
       "4",
       "(29,44)"
      ],
      [
       "9",
       "44",
       "-5",
       "-10",
       "(30,44)"
      ]
     ],
     "fig": [
      "cg-3-three"
     ],
     "figAt": {
      "cg-3-three": 2
     },
     "figH": {
      "cg-3-three": "Three algorithms, one line, the same pixels"
     }
    },
    {
     "h": "Comparison of the three algorithms",
     "pts": [
      "The comparison of DDA and midpoint by <b>ideas, algorithmic equations and accuracy</b> was a final question. The table answers it.",
      "<b>Disadvantage of DDA:</b> it is <b>time consuming</b> (real arithmetic and rounding at every step), and its rounding error can build up on a long line ‡.",
      "The course's comparison sheet also says: DDA uses multiplication and division, Bresenham only addition and subtraction; both can draw circles and curves, Bresenham with more accuracy; DDA is more expensive.",
      "Exactly: the incremental DDA has <b>one division</b> (m = dy/dx) and then only floating-point additions; the multiplication belongs to the basic form y = mx + B ‡.",
      "\"An accurate and efficient raster line-generating algorithm\" in the MCQ sheet means <b>Bresenham's line algorithm</b>."
     ],
     "table": [
      [
       "",
       "DDA",
       "Midpoint",
       "Bresenham"
      ],
      [
       "Idea",
       "add m to y, round to the nearest pixel",
       "which side of the line is the midpoint M?",
       "which pixel is nearer, d1 or d2?"
      ],
      [
       "Start",
       "m = dy/dx",
       "d = dy - dx/2",
       "P = 2dy - dx"
      ],
      [
       "Update",
       "y = y + m",
       "d + dy, or d + dy - dx",
       "P + 2dy, or P + 2(dy - dx)"
      ],
      [
       "Arithmetic",
       "floating point",
       "additions (a half appears if dx is odd)",
       "integers only"
      ],
      [
       "Rounding",
       "at every step",
       "none",
       "none"
      ],
      [
       "Speed",
       "slowest",
       "fast",
       "fastest"
      ],
      [
       "Accuracy",
       "less accurate, error can add up ‡",
       "accurate",
       "accurate"
      ]
     ]
    },
    {
     "h": "Other slopes: steep, falling and right to left (older slides, Lab 4)",
     "pts": [
      "The current slides solve only <b>0 ≤ m ≤ 1 from left to right</b>. The book and the older Lab 4 slides extend the idea to all eight directions (octants).",
      "<b>Steep line, m &gt; 1:</b> the y axis is the greatest, so <b>step y by 1</b> and compute x. DDA: x = x + dx/dy. Bresenham: swap the roles of x and y, P<sub>0</sub> = 2dx - dy, and set the pixel back as (x, y).",
      "<b>Steep example</b> (3,2) to (7,12): dx = 4, dy = 10. DDA adds 0.4 to x. Bresenham: P<sub>0</sub> = 8 - 10 = -2, +8 or -12. The table lists it.",
      "<b>Falling line, -1 ≤ m &lt; 0, left to right:</b> x + 1 as usual, but y goes <b>down</b>. DDA: add the negative m. Bresenham: use |dy| in the formulas and y - 1 instead of y + 1.",
      "<b>Falling example</b> (2,9) to (11,4): dx = 9, |dy| = 5, P<sub>0</sub> = 10 - 9 = 1, then +10 or -8. P = 1, -7, 3, -5, 5, -3, 7, -1, 9 gives (3,8) (4,8) (5,7) (6,7) (7,6) (8,6) (9,5) (10,5) (11,4).",
      "<b>Right to left (x0 &gt; x1):</b> swap the two end points, then use the normal algorithm. The lab's figure of the octants keeps the direction instead and steps x by -1.",
      "On a falling line a tie can differ: Round sends a half up, while y - 1 on P = 0 goes down. Both pixels are equally near ‡."
     ],
     "table": [
      [
       "y",
       "DDA x",
       "P",
       "Pixel"
      ],
      [
       "2",
       "3",
       "-",
       "(3,2) start"
      ],
      [
       "3",
       "3.4",
       "-2",
       "(3,3)"
      ],
      [
       "4",
       "3.8",
       "6",
       "(4,4)"
      ],
      [
       "5",
       "4.2",
       "-6",
       "(4,5)"
      ],
      [
       "6",
       "4.6",
       "2",
       "(5,6)"
      ],
      [
       "7",
       "5",
       "-10",
       "(5,7)"
      ],
      [
       "8",
       "5.4",
       "-2",
       "(5,8)"
      ],
      [
       "9",
       "5.8",
       "6",
       "(6,9)"
      ],
      [
       "10",
       "6.2",
       "-6",
       "(6,10)"
      ],
      [
       "11",
       "6.6",
       "2",
       "(7,11)"
      ],
      [
       "12",
       "7",
       "-10",
       "(7,12)"
      ]
     ],
     "fig": [
      "cg-3-slopes"
     ],
     "figAt": {
      "cg-3-slopes": 6
     },
     "figH": {
      "cg-3-slopes": "Steep, falling and right to left"
     }
    },
    {
     "h": "Lab 4 in C# and OpenTK (older slides)",
     "pts": [
      "The lab reads the two end points from the console, opens a 500 × 500 window and draws the points between <code>GL.Begin(PrimitiveType.Points)</code> and <code>GL.End()</code>. No past paper asks it.",
      "The general DDA of the lab: <code>Steps</code> is the larger of |dx| and |dy|; <code>xIncrement = dx / Steps</code>, <code>yIncrement = dy / Steps</code>. This works for every direction.",
      "<b>Lab example</b> (2,3) to (12,8): increments 1 and 0.5. Pixels (2,3) (3,4) (4,4) (5,5) (6,5) (7,6) (8,6) (9,7) (10,7) (11,8) (12,8). Bresenham gives the same: P = 0, -10, 0, -10, ... with P<sub>0</sub> = 10 - 10 = 0.",
      "<b>Lab slips ‡:</b> the slope of that line is printed as 0.8333, but 5/10 = <b>0.5</b>. The loop <code>Counter &lt;= Steps</code> runs once too often after the start point is drawn; it should be <code>Counter &lt; Steps</code>.",
      "<b>Another slip ‡:</b> the lab's table for (1,1) to (8,7) starts from 2 instead of 1.857 and stops at x = 7. The correct y values are 1, 1.857, 2.714, 3.571, 4.429, 5.286, 6.143, 7, so the pixels are (1,1) (2,2) (3,3) (4,4) <b>(5,4) (6,5) (7,6) (8,7)</b>, not (5,5) (6,6) (7,7).",
      "C#'s <code>Math.Round</code> sends a half to the nearest <b>even</b> number by default (4.5 gives 4). The course rule Floor(0.5 + y) gives 5. On paper use the course rule ‡."
     ],
     "code": "int dx = XEnd - XNode, dy = YEnd - YNode, Steps;\nif (Math.Abs(dx) > Math.Abs(dy)) Steps = Math.Abs(dx);\nelse                             Steps = Math.Abs(dy);\ndouble xIncrement = (double)dx / Steps;\ndouble yIncrement = (double)dy / Steps;\ndouble X = XNode, Y = YNode;\nGL.Begin(PrimitiveType.Points);\nGL.Vertex2(Math.Round(X), Math.Round(Y));   // start point\nfor (int Counter = 0; Counter < Steps; Counter++)\n{\n    X += xIncrement;\n    Y += yIncrement;\n    GL.Vertex2(Math.Round(X), Math.Round(Y));\n}\nGL.End();"
    },
    {
     "h": "How to solve a trace question, and how to check it",
     "pts": [
      "<b>Write in this order:</b> (1) dx and dy; (2) the start value (m, d or P); (3) the two increments with their conditions; (4) the table; (5) the list of pixels; (6) the drawing on a grid.",
      "<b>Check 1:</b> the last pixel is the end point. <b>Check 2:</b> the number of pixels is dx + 1. <b>Check 3:</b> the number of upward moves is dy.",
      "<b>Check 4:</b> d stays between dy - dx and dy, and P between 2(dy - dx) and 2dy. A value outside means a wrong increment was added. ‡",
      "<b>Common mistakes:</b> forgetting the start pixel; rounding y and continuing from the rounded value; taking E when d = 0; mixing d = dy - dx/2 with P = 2dy - dx; adding dy - dx to a negative d."
     ]
    }
   ],
   "cards": [
    [
     "Scan conversion",
     "The process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer; representing graphics objects as a collection of pixels."
    ],
    [
     "DDA stands for",
     "Digital Differential Analyzer (the incremental line algorithm)."
    ],
    [
     "Next pixel: horizontal, vertical, diagonal line",
     "Horizontal: x + 1. Vertical: y + 1. Diagonal: both x + 1 and y + 1."
    ],
    [
     "Why can the vertical distance decide which pixel is closest?",
     "By similar triangles the true distance to the line is proportional to the vertical distance."
    ],
    [
     "Rounding rule",
     "Round(y) = Floor(0.5 + y). A half goes up: 2.5 gives 3."
    ],
    [
     "DDA: slope and update",
     "m = dy/dx, y = y + m for each x + 1, pixel (x, Round(y))."
    ],
    [
     "E and NE",
     "From P = (xp, yp): E = (xp + 1, yp), NE = (xp + 1, yp + 1)."
    ],
    [
     "Midpoint M",
     "M = (xp + 1, yp + 1/2). M above the line: choose E. M below the line: choose NE."
    ],
    [
     "Implicit line in the midpoint algorithm",
     "F(x, y) = dy x - dx y + B dx, so a = dy, b = -dx, c = B dx. F < 0 above the line, F > 0 below it."
    ],
    [
     "Midpoint: start value of d",
     "d = dy - dx/2 (keep the .5 when dx is odd)."
    ],
    [
     "Midpoint: updates",
     "d < 0: E, d = d + dy. d >= 0: NE, d = d + dy - dx."
    ],
    [
     "Bresenham: first decision parameter",
     "P0 = 2dy - dx."
    ],
    [
     "Bresenham: updates",
     "P < 0: y stays, P + 2dy. P >= 0: y + 1, P + 2(dy - dx)."
    ],
    [
     "Bresenham: d1 and d2",
     "d1 = y - yk (to the lower pixel), d2 = (yk + 1) - y (to the upper pixel), Pk = dx (d1 - d2). d1 < d2 means Pk is negative."
    ],
    [
     "Advantages of Bresenham",
     "1) Integer operations instead of floating point. 2) No divide operation. 3) Tests are normalized to test for zero."
    ],
    [
     "Relation between d and P",
     "P = 2d in every step, so midpoint and Bresenham choose the same pixels."
    ],
    [
     "Disadvantage of DDA",
     "Time consuming: floating-point arithmetic and rounding at every step; the error can add up ‡."
    ],
    [
     "Number of pixels and upward moves (slope 0 to 1)",
     "dx + 1 pixels (with the start pixel) and exactly dy upward moves."
    ],
    [
     "Steep line, slope greater than 1",
     "Step y by 1 and compute x: x = x + dx/dy. In Bresenham swap the roles of x and y."
    ]
   ],
   "qa": [
    [
     "Derive an incremental (DDA) algorithm for line scan conversion.",
     "The line through P and Q is y = mx + B, with m = dy/dx.\nBasic form: for each x(i) compute y(i) = m x(i) + B and light (x(i), Round(y(i))). This needs a floating-point multiplication in every iteration.\nIncremental form: y(i+1) = m x(i+1) + B = m (x(i) + Δx) + B = y(i) + m Δx.\nWith Δx = 1: y(i+1) = y(i) + m.\nRound(y) = Floor(0.5 + y).\n\n// Assume 0 <= m <= 1 , x0 < x1\nStep1: input two line end points (x0,y0) and (x1,y1)\nStep2: calculate initial values\n    dx = x1 - x0\n    dy = y1 - y0\n    m  = dy / dx\n    y  = y0\n    x  = x0\n    WritePixel(x, Round(y))\nStep3: while (x < x1)\n    {\n        x = x + 1\n        y = y + m\n        WritePixel(x, Round(y))\n    }\nStep4: Repeat step3 dx steps.",
     "Sheet 3"
    ],
    [
     "State the steps of midpoint algorithm for line scan conversion.",
     "// Assume 0 <= m <= 1 , x0 < x1\nStep1: input two line end points (x0,y0) and (x1,y1)\nStep2: calculate initial values\n    dx = x1 - x0\n    dy = y1 - y0\n    d  = dy - dx/2\n    dE  = dy\n    dNE = dy - dx\n    y = y0\n    x = x0\n    WritePixel(x, y)\nStep3: while (x < x1)\n    {\n        x = x + 1\n        if (d < 0)\n            { d = d + dE }\n        else\n            { d = d + dNE\n              y = y + 1 }\n        WritePixel(x, y)\n    }\nStep4: Repeat step3 dx steps.\n\nd < 0 means the midpoint is above the line, so E is chosen. Otherwise NE is chosen and y increases.",
     "Sheet 3"
    ],
    [
     "State the steps of Presenham (Bresenham) algorithm for line scan conversion.",
     "// Assume 0 <= m <= 1 , x0 < x1\nStep1: input two line end points (x0,y0) and (x1,y1)\nStep2: calculate initial values\n    dx = x1 - x0\n    dy = y1 - y0\n    P  = 2*dy - dx\n    y = y0\n    x = x0\n    WritePixel(x, y)\nStep3: while (x < x1)\n    {\n        x = x + 1\n        if (P < 0)\n            { P = P + 2*dy }\n        else\n            { P = P + 2*(dy - dx)\n              y = y + 1 }\n        WritePixel(x, y)\n    }\nStep4: Repeat step3 dx steps.\n\nP has the sign of d1 - d2. P < 0: the lower pixel is nearer.",
     "Sheet 3"
    ],
    [
     "Using the DDA, midpoint and Bresenham algorithms, trace the line between point (20,41) and point (30,44) and then compare the results of the three algorithms.",
     "dx = 10, dy = 3.\n\nDDA: m = 0.3\ny = 41, 41.3, 41.6, 41.9, 42.2, 42.5, 42.8, 43.1, 43.4, 43.7, 44\n\nMidpoint: d0 = 3 - 5 = -2, add 3 (E) or -7 (NE)\nd = -2, 1, -6, -3, 0, -7, -4, -1, 2, -5\n\nBresenham: P0 = 6 - 10 = -4, add 6 or -14\nP = -4, 2, -12, -6, 0, -14, -8, -2, 4, -10\n\nPixels of all three:\n(20,41) (21,41) (22,42) (23,42) (24,42) (25,43) (26,43) (27,43) (28,43) (29,44) (30,44)\n\nComparison: the results are identical. P = 2d in each step. DDA needs floating-point numbers and rounding; Bresenham needs integers only.",
     "Sheet 3"
    ],
    [
     "Repeat the solution of Example 1, the line from (20,10) to (30,18), using the midpoint algorithm, and compare the results with Bresenham.",
     "dx = 10, dy = 8.\nd0 = 8 - 5 = 3, E: add 8, NE: add -2.\nd = 3, 1, -1, 7, 5, 3, 1, -1, 7, 5\nP = 6, 2, -2, 14, 10, 6, 2, -2, 14, 10 (Bresenham)\nPixels: (20,10) (21,11) (22,12) (23,12) (24,13) (25,14) (26,15) (27,16) (28,16) (29,17) (30,18)\nThe pixels are the same, and each P is 2d.",
     "Lecture"
    ],
    [
     "Compare between DDA and mid-point algorithms by focusing on: ideas, algorithmic equations and accuracy.",
     "Ideas: DDA adds the slope to y and rounds to the nearest pixel. Midpoint chooses between E and NE by the sign of d, which tells on which side of the line the midpoint lies.\n\nEquations:\nDDA: m = dy/dx, y = y + m, pixel (x, Round(y)).\nMidpoint: d = dy - dx/2; d < 0: d = d + dy; else d = d + dy - dx and y = y + 1.\n\nAccuracy: DDA works with floating-point values, so the rounding error can add up ‡, and it is slower. Midpoint uses simple additions with no rounding of y; the error is always at most 1/2.",
     "Exam 2022/23"
    ],
    [
     "Why can we use the vertical distance as a measure of which point is closer to the line?",
     "Because the vertical distance is proportional to the actual (perpendicular) distance. The triangles formed by the vertical and the true distances of the two candidate points are similar. So the point with the smaller vertical distance is the closest to the line."
    ],
    [
     "Derive the start value and the two increments of the midpoint decision variable d.",
     "F(x, y) = a x + b y + c with a = dy, b = -dx, c = B dx, and d = F(xp + 1, yp + 1/2).\n\nStart: F(x0 + 1, y0 + 1/2) = F(x0, y0) + a + b/2. The first point is on the line, so F(x0, y0) = 0 and d = a + b/2 = dy - dx/2.\n\nE chosen: the next midpoint is (xp + 2, yp + 1/2). The difference is a, so add dy.\n\nNE chosen: the next midpoint is (xp + 2, yp + 3/2). The difference is a + b, so add dy - dx."
    ],
    [
     "A line goes from (3,2) to (7,12). Why does the usual loop on x not work well, and how is it traced?",
     "dx = 4 and dy = 10, so m = 2.5 > 1. Stepping on x would light only 5 pixels and leave gaps. Step on y instead: y = y + 1, x = x + dx/dy = x + 0.4.\nx = 3, 3.4, 3.8, 4.2, 4.6, 5, 5.4, 5.8, 6.2, 6.6, 7\nPixels: (3,2) (3,3) (4,4) (4,5) (5,6) (5,7) (5,8) (6,9) (6,10) (7,11) (7,12)\n(Book and older slides; the current slides solve slopes from 0 to 1.)"
    ]
   ],
   "quiz": [
    {
     "q": "An accurate and efficient raster line-generating algorithm is",
     "o": [
      [
       "DDA algorithm",
       "DDA works with floating-point values and rounds at every step, so it is slower and less accurate."
      ],
      [
       "Mid-point algorithm",
       "It gives the same pixels, but this sentence is the usual description of Bresenham, and d can hold a fraction (dx/2)."
      ],
      [
       "Parallel line algorithm",
       "This is not one of the three line techniques of the course (DDA, midpoint, Bresenham)."
      ],
      [
       "Bresenham's line algorithm",
       "Correct. It uses only integer additions and a test against zero, with no division and no rounding."
      ]
     ],
     "a": 3,
     "src": "Sheet (MCQ), Q10"
    },
    {
     "q": "What is the purpose of the Bresenham's line algorithm?",
     "o": [
      [
       "To draw lines on a raster display",
       "Correct. It decides which pixels of the raster screen are on for a line between two points."
      ],
      [
       "To perform lighting calculations",
       "Lighting belongs to shading of 3D scenes; the algorithm only picks pixel positions."
      ],
      [
       "To transform 3D points into 2D points",
       "That is projection. Bresenham works on two end points that are already 2D pixels."
      ],
      [
       "To add surface detail to 3D objects",
       "That is texture mapping. Nothing about surfaces appears in a line algorithm."
      ]
     ],
     "a": 0,
     "src": "Sheet (MCQ), Q57"
    },
    {
     "q": "What is the difference between the DDA algorithm and the Bresenham's line algorithm?",
     "o": [
      [
       "The DDA algorithm uses integer arithmetic, while the Bresenham's line algorithm uses floating-point arithmetic",
       "This is reversed: the slope m of DDA is a fraction, and Bresenham was made to remove floating point."
      ],
      [
       "The DDA algorithm uses floating-point arithmetic, while the Bresenham's line algorithm uses integer arithmetic",
       "Correct. DDA adds the real number m and rounds; Bresenham adds the integers 2dy or 2(dy - dx)."
      ],
      [
       "The DDA algorithm is used for 2D graphics, while the Bresenham's line algorithm is used for 3D graphics",
       "Both choose pixels on the same 2D raster screen; the dimension is not the difference."
      ],
      [
       "None of the mentioned",
       "One of the listed differences is right: the type of arithmetic that each algorithm uses."
      ]
     ],
     "a": 1,
     "src": "Sheet (MCQ), Q58"
    },
    {
     "q": "DDA is applied to the line from (0,0) to (20,12). Which pixel is lit at x = 13?",
     "o": [
      [
       "(13,7)",
       "y = 7.8 was cut to 7. The course rounds with Floor(0.5 + y), and 8.3 gives 8."
      ],
      [
       "(13,9)",
       "This counts one step too many: y reaches 9 only at x = 15."
      ],
      [
       "(13,8)",
       "Correct. m = 0.6, y = 13 × 0.6 = 7.8, and Floor(0.5 + 7.8) = 8."
      ],
      [
       "(13,6)",
       "A y near 6 belongs to x = 10. At x = 13 three more slopes (1.8) were added."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Midpoint algorithm, line from (20,10) to (30,18). Which value of d selects the pixel (24,13)?",
     "o": [
      [
       "7",
       "Correct. d goes 3, 1, -1, and after the E move we add dy = 8: -1 + 8 = 7, so NE to (24,13)."
      ],
      [
       "-1",
       "d = -1 selects the pixel before it, (23,12), by an E move."
      ],
      [
       "-3",
       "This adds -2 after d = -1, but a negative d needs +dy = +8."
      ],
      [
       "14",
       "This is Bresenham's P for the same pixel; it is twice the midpoint d."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Use DDA for the line from (2,1) to (12,5). Which pixel is lit at x = 6?",
     "o": [
      [
       "(6,2)",
       "y = 2.6 rounds to 3, not to 2. Cutting off the fraction is not the course rule."
      ],
      [
       "(6,3)",
       "Correct. m = 4/10 = 0.4 and x = 6 is 4 steps from the start: y = 1 + 1.6 = 2.6, rounded to 3."
      ],
      [
       "(6,4)",
       "y is 1 + 4 × 0.4 = 2.6. A y of 4 is reached only near x = 9."
      ],
      [
       "(6,1)",
       "This keeps y at the start value. y grows by 0.4 in each step."
      ]
     ],
     "a": 1
    },
    {
     "q": "With the rounding rule of the course, Round(4.5) is",
     "o": [
      [
       "4",
       "That is what rounding to the nearest even number gives. Here a half always goes up."
      ],
      [
       "4.5",
       "A pixel coordinate must be an integer, so the value has to be rounded."
      ],
      [
       "4 or 5, either one",
       "The rule Floor(0.5 + y) gives one definite result, there is no choice."
      ],
      [
       "5",
       "Correct. Round(y) = Floor(0.5 + y) = Floor(5.0) = 5."
      ]
     ],
     "a": 3
    },
    {
     "q": "Find the start value of d in the midpoint algorithm for the line from (3,2) to (14,9).",
     "o": [
      [
       "3",
       "This is 2dy - dx = 14 - 11, the first P of Bresenham, not the first d."
      ],
      [
       "-4",
       "This is dy - dx, the increment added when NE is chosen, not the start value."
      ],
      [
       "1.5",
       "Correct. dx = 11 and dy = 7, so d = dy - dx/2 = 7 - 5.5 = 1.5. The half is kept."
      ],
      [
       "-1.5",
       "The order was turned round: 5.5 - 7. The formula is dy minus dx/2."
      ]
     ],
     "a": 2
    },
    {
     "q": "Bresenham is applied to the line from (1,2) to (9,8). P<sub>0</sub> = 4 and P<sub>1</sub> = 0. What is P<sub>2</sub>?",
     "o": [
      [
       "12",
       "This adds 2dy = 12, which is used only when P is negative. Zero belongs to the other case."
      ],
      [
       "-4",
       "Correct. P = 0 counts as \"≥ 0\", so add 2(dy - dx) = 2(6 - 8) = -4: P<sub>2</sub> = -4."
      ],
      [
       "0",
       "P stays the same only on a diagonal line, where dy - dx = 0. Here dy - dx = -2."
      ],
      [
       "-2",
       "This adds dy - dx, the midpoint increment. Bresenham adds twice that value."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the midpoint line algorithm, the midpoint M lies above the line. Which pixel is chosen?",
     "o": [
      [
       "E, the pixel to the right",
       "Correct. The line crosses the bottom half, so the lower pixel E is nearer (d &lt; 0)."
      ],
      [
       "NE, the pixel right and up",
       "NE is chosen when M is below the line, because then the line crosses the top half."
      ],
      [
       "SE, the pixel right and down",
       "SE is a choice of the midpoint circle algorithm, not of a rising line."
      ],
      [
       "N, the pixel straight up",
       "For slopes between 0 and 1 x increases at every step, so N is never a candidate."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the midpoint line algorithm of the slides, what happens when d &lt; 0?",
     "o": [
      [
       "d = d + dy - dx, and y increases by 1",
       "That is the else branch, for d ≥ 0, when NE is chosen."
      ],
      [
       "d = d + dy, and y increases by 1",
       "The increment is right but y must stay: d &lt; 0 selects E, on the same row."
      ],
      [
       "d = d + 2dy, and y stays",
       "Adding 2dy is Bresenham's update of P. The midpoint d adds dy."
      ],
      [
       "d = d + dy, and y stays",
       "Correct. E is chosen: the midpoint moves one step in x, so F grows by a = dy."
      ]
     ],
     "a": 3
    },
    {
     "q": "How many pixels are lit for the line from (5,3) to (15,10), both end points included?",
     "o": [
      [
       "10",
       "The loop writes 10 pixels, but the start pixel is written before the loop."
      ],
      [
       "7",
       "This is dy, the number of upward moves, not the number of pixels."
      ],
      [
       "11",
       "Correct. dx = 10, one pixel per column: dx + 1 = 11."
      ],
      [
       "17",
       "This adds dx and dy. A diagonal step moves in x and y with one pixel, so they are not added."
      ]
     ],
     "a": 2
    },
    {
     "q": "Trace the line from (0,0) to (8,5) with the midpoint algorithm of the slides. Which pixel is lit at x = 4?",
     "o": [
      [
       "(4,3)",
       "Correct. d = 1, -2, 3, 0: the fourth test has d = 0, which goes to NE, from (3,2) to (4,3)."
      ],
      [
       "(4,2)",
       "This takes E when d = 0. The slide code tests only d &lt; 0 for E, so zero gives NE."
      ],
      [
       "(4,4)",
       "This would need an upward move in every step, but the second test had d = -2 (E)."
      ],
      [
       "(4,1)",
       "After (1,1) and (2,1) the value d = 3 already moved y up to 2 at x = 3."
      ]
     ],
     "a": 0
    },
    {
     "q": "To draw a vertical line, the next pixel after P is found by",
     "o": [
      [
       "increasing x by one",
       "That draws a horizontal line: y stays the same and x grows."
      ],
      [
       "increasing y by one",
       "Correct. On a vertical line x is constant and only y changes."
      ],
      [
       "increasing both x and y by one",
       "That draws a diagonal line, with slope 1."
      ],
      [
       "adding the slope m to y",
       "The slope of a vertical line is not defined because dx = 0, so it cannot be added."
      ]
     ],
     "a": 1
    },
    {
     "q": "The incremental DDA algorithm needs a floating-point multiplication in every iteration.",
     "o": [
      [
       "True",
       "That is the basic form y = mx + B. The incremental form replaced the multiplication by adding m."
      ],
      [
       "False",
       "Correct. y(i+1) = y(i) + m needs one floating-point addition in each iteration."
      ]
     ],
     "a": 1
    },
    {
     "q": "For the same line with slope between 0 and 1, the slide versions of DDA, midpoint and Bresenham light the same pixels.",
     "o": [
      [
       "True",
       "Correct. All three pick the nearest pixel, and all three send a tie upward (Round up, d = 0 to NE, P = 0 to y + 1)."
      ],
      [
       "False",
       "They differ in the arithmetic and speed, not in the result; Sheet 3 shows equal pixels for (20,41) to (30,44)."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the decision parameter of Bresenham's algorithm in terms of d1 and d2?",
     "o": [
      [
       "P<sub>k</sub> = Δy (d1 - d2)",
       "The multiplier is Δx: it removes the fraction in m = Δy/Δx."
      ],
      [
       "P<sub>k</sub> = Δx (d1 + d2)",
       "d1 + d2 is always 1 (the gap between two rows), so it could not decide anything."
      ],
      [
       "P<sub>k</sub> = Δx (d1 - d2)",
       "Correct. Δx is positive, so P<sub>k</sub> has the sign of d1 - d2 and contains only integers."
      ],
      [
       "P<sub>k</sub> = (d1 - d2) / Δx",
       "Dividing would bring fractions back; the aim is to remove them."
      ]
     ],
     "a": 2
    },
    {
     "q": "In Bresenham's line algorithm, if the distances d1 &lt; d2 then decision parameter Pk is ______",
     "o": [
      [
       "Positive",
       "Pk is positive when d1 > d2: then the upper pixel is nearer and y goes up by 1."
      ],
      [
       "Equal",
       "Pk is zero only when d1 = d2, that is when the line passes exactly half way between the two pixels."
      ],
      [
       "Negative",
       "Correct. Pk = dx(d1 - d2) and dx is positive, so d1 &lt; d2 makes Pk negative. The lower pixel is nearer, so y stays the same. (L3, Bresenham algorithm)"
      ],
      [
       "Positive or equal (printed: \"Option a or b\")",
       "Both of these need d1 to be greater than or equal to d2, the opposite of what the question gives."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "The process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer is called",
     "o": [
      [
       "Rasterization",
       "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition."
      ],
      [
       "Encoding",
       "Encoding is a general word for writing data in some code; it is not the process of choosing pixels."
      ],
      [
       "Scan conversion",
       "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)"
      ],
      [
       "True color system",
       "A true color system is one with 24 bits for each pixel. It names the colours available, not a process."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Midterm 2023/24, Exam 2022/23, Midterm 2022/23"
    },
    {
     "q": "Expansion of line DDA algorithm is",
     "o": [
      [
       "Digital difference analyzer",
       "\"Difference\" is wrong: the algorithm is named after the differential (slope) dy/dx it adds at every step."
      ],
      [
       "Direct differential analyzer",
       "The first D stands for \"digital\", because the result is a set of pixels; there is no \"direct\" in the name."
      ],
      [
       "Data differential analyzer",
       "The first D stands for \"digital\", not \"data\"; the algorithm works on coordinates, not on a data set."
      ],
      [
       "Digital differential analyzer",
       "Correct. DDA stands for Digital Differential Analyzer: it steps x by 1 and adds the slope m to y. (L3, Incremental DDA algorithm)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Which of the following is the process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer?",
     "o": [
      [
       "Scan conversion",
       "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)"
      ],
      [
       "True color system",
       "A true color system is one with 24 bits for each pixel. It names the colours available, not a process."
      ],
      [
       "Encoding",
       "Encoding is a general word for writing data in some code; it is not the process of choosing pixels."
      ],
      [
       "Rasterization",
       "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "Which of the following is a correct abbreviation of DDA algorithm?",
     "o": [
      [
       "Data differential analyzer",
       "The first D stands for \"digital\", not \"data\"; the algorithm works on coordinates, not on a data set."
      ],
      [
       "Direct differential analyzer",
       "The first D stands for \"digital\", because the result is a set of pixels; there is no \"direct\" in the name."
      ],
      [
       "Digital difference analyzer",
       "\"Difference\" is wrong: the algorithm is named after the differential (slope) dy/dx it adds at every step."
      ],
      [
       "Digital differential analyzer",
       "Correct. DDA stands for Digital Differential Analyzer: it steps x by 1 and adds the slope m to y. (L3, Incremental DDA algorithm)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "The disadvantage of line DDA is",
     "o": [
      [
       "Time consuming",
       "Correct. DDA uses floating-point numbers and rounds y at every step, so it is slower than the midpoint and Bresenham algorithms. (L3, Comparison between DDA and Bresenham)"
      ],
      [
       "Faster",
       "Being faster would be an advantage, and it is not true either: Bresenham with integers is the faster one."
      ],
      [
       "Neither time consuming nor faster (printed: \"Neither a nor b\")",
       "One of them is right: the comparison sheet says DDA is slow because of its real arithmetic."
      ],
      [
       "None of the mentioned",
       "The slow speed is in the list, and it is the known weakness of the algorithm."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 4,
   "title": "Scan Conversion: Circles and Region Filling",
   "notes": [
    {
     "h": "Circle version 1: from the equation",
     "pts": [
      "The slides call it <b>\"really bad\"</b>. From x<sup>2</sup> + y<sup>2</sup> = R<sup>2</sup> we get y = sqrt(R·R - x·x). For x from <b>-R to R</b>, light (round(x), round(y)) for the upper half and (round(x), round(-y)) for the lower half.",
      "<b>Slide Example 2a:</b> centre (0,0), R = 6. The slide fills only some rows; the table has all of them.",
      "<b>Gaps:</b> near the left and right ends y changes by more than 1 for one step of x. For R = 6 the column x = 5 has y = 3 and x = 6 has y = 0: rows 1 and 2 are empty on the right side.",
      "Every pixel also needs a multiplication and a <b>square root</b>, that is floating-point work."
     ],
     "code": "For x = -R to R\n    y = sqrt(R*R - x*x)\n    Pixel(round(x), round(y))\n    Pixel(round(x), round(-y))",
     "table": [
      [
       "x",
       "y",
       "Pixel 1 (x, y)",
       "Pixel 2 (x, -y)"
      ],
      [
       "-6",
       "0",
       "(-6,0)",
       "(-6,0)"
      ],
      [
       "-5",
       "3.32",
       "(-5,3)",
       "(-5,-3)"
      ],
      [
       "-4",
       "4.47",
       "(-4,4)",
       "(-4,-4)"
      ],
      [
       "-3",
       "5.2",
       "(-3,5)",
       "(-3,-5)"
      ],
      [
       "-2",
       "5.66",
       "(-2,6)",
       "(-2,-6)"
      ],
      [
       "-1",
       "5.92",
       "(-1,6)",
       "(-1,-6)"
      ],
      [
       "0",
       "6",
       "(0,6)",
       "(0,-6)"
      ],
      [
       "1",
       "5.92",
       "(1,6)",
       "(1,-6)"
      ],
      [
       "2",
       "5.66",
       "(2,6)",
       "(2,-6)"
      ],
      [
       "3",
       "5.2",
       "(3,5)",
       "(3,-5)"
      ],
      [
       "4",
       "4.47",
       "(4,4)",
       "(4,-4)"
      ],
      [
       "5",
       "3.32",
       "(5,3)",
       "(5,-3)"
      ],
      [
       "6",
       "0",
       "(6,0)",
       "(6,0)"
      ]
     ]
    },
    {
     "h": "Circle version 2: with sine and cosine",
     "pts": [
      "The slides call it <b>\"slightly less bad\"</b>. For the angle from 0 to 360 degrees light (round(R cos θ), round(R sin θ)).",
      "<b>Slide Example 2b:</b> R = 6 with steps of 30°. For θ = 30°: x = 6 cos 30° = 5.2 (the slide cuts it to 5.19), y = 6 sin 30° = 3, pixel (5,3).",
      "<b>Why it is still bad:</b> lots of floating-point calculations (sine, cosine, multiplication, rounding for every angle). The gaps depend on the angle step: with 30° only 12 pixels are lit.",
      "The figure on this slide shows a quarter of a circle from (0,17) to (17,0) with the 45° line. It has one pixel for each x, so it is the picture of <b>version 1</b> ‡: the pixels are close together near the top and spread apart near the right side.",
      "The book sums it up: the problem with the direct use of the circle equation, as in versions 1 and 2, is that <b>massive computation is needed</b>."
     ],
     "code": "For angle = 0 to 360\n    Pixel(round(R*cos(angle)), round(R*sin(angle)))",
     "table": [
      [
       "θ",
       "x = R cos θ",
       "y = R sin θ",
       "Pixel"
      ],
      [
       "0°",
       "6",
       "0",
       "(6,0)"
      ],
      [
       "30°",
       "5.2",
       "3",
       "(5,3)"
      ],
      [
       "60°",
       "3",
       "5.2",
       "(3,5)"
      ],
      [
       "90°",
       "0",
       "6",
       "(0,6)"
      ],
      [
       "120°",
       "-3",
       "5.2",
       "(-3,5)"
      ],
      [
       "150°",
       "-5.2",
       "3",
       "(-5,3)"
      ],
      [
       "180°",
       "-6",
       "0",
       "(-6,0)"
      ],
      [
       "210°",
       "-5.2",
       "-3",
       "(-5,-3)"
      ],
      [
       "240°",
       "-3",
       "-5.2",
       "(-3,-5)"
      ],
      [
       "270°",
       "0",
       "-6",
       "(0,-6)"
      ],
      [
       "300°",
       "3",
       "-5.2",
       "(3,-5)"
      ],
      [
       "330°",
       "5.2",
       "-3",
       "(5,-3)"
      ]
     ],
     "fig": [
      "cg-4-old"
     ],
     "figAt": {
      "cg-4-old": 2
     },
     "figH": {
      "cg-4-old": "The two slow circles: change the radius and look for gaps"
     }
    },
    {
     "h": "Midpoint circle: the decision variable",
     "pts": [
      "We need a <b>decision variable</b>: something that is negative if we should move <b>E</b> and positive if we should move <b>SE</b> (or vice versa). We follow the line strategy with the implicit equation of the circle.",
      "<b>F(x, y) = x<sup>2</sup> + y<sup>2</sup> - R<sup>2</sup></b>: zero <b>on</b> the circle, negative <b>inside</b>, positive <b>outside</b>.",
      "From P = (x<sub>p</sub>, y<sub>p</sub>) at the top of the circle the curve goes right and down. The candidates are <b>E</b> = (x<sub>p</sub> + 1, y<sub>p</sub>) and <b>SE</b> = (x<sub>p</sub> + 1, y<sub>p</sub> - 1).",
      "The midpoint between them is M = (x<sub>p</sub> + 1, y<sub>p</sub> - ½), and <b>d = F(M) = (x<sub>p</sub> + 1)<sup>2</sup> + (y<sub>p</sub> - ½)<sup>2</sup> - R<sup>2</sup></b>.",
      "<b>d negative:</b> M is <b>inside</b> the circle, so the circle passes above M and the vertical distance to E is smaller: choose <b>E</b>.",
      "<b>d positive:</b> M is <b>outside</b>, the opposite is true: choose <b>SE</b>. For d = 0 the pseudo code takes E (test d &lt;= 0)."
     ],
     "formula": [
      "F(x, y) = x^2 + y^2 - R^2",
      "d = F(xp + 1, yp - 1/2)",
      "d < 0 : M inside  -> E  = (xp + 1, yp)",
      "d > 0 : M outside -> SE = (xp + 1, yp - 1)"
     ],
     "fig": [
      "cg-4-decide"
     ],
     "figAt": {
      "cg-4-decide": 5
     },
     "figH": {
      "cg-4-decide": "E or SE? The midpoint M decides"
     }
    },
    {
     "h": "Midpoint circle: updating d",
     "pts": [
      "<b>E chosen:</b> the next midpoint is one step to the right. ΔE = (x + 2)<sup>2</sup> - (x + 1)<sup>2</sup> = <b>2x + 3</b>.",
      "<b>SE chosen:</b> the next midpoint is one step right and one down. The x part again gives 2x + 3; the y part gives (y - 3/2)<sup>2</sup> - (y - ½)<sup>2</sup> = -2y + 2. So ΔSE = 2x + 3 - 2y + 2 = <b>2x - 2y + 5</b>.",
      "<b>x and y in both formulas are the OLD values</b> (x<sub>p</sub>, y<sub>p</sub>), before the move.",
      "<b>First value:</b> start at (0, r), first midpoint (1, r - ½). d = 1 + (r - ½)<sup>2</sup> - r<sup>2</sup> = 1 + ¼ - r = <b>5/4 - r</b>.",
      "Unlike the line, the increments are <b>not constant</b>: they depend on the current x and y, so compute them again in every row."
     ],
     "formula": [
      "d start = 5/4 - r",
      "E  : d = d + 2 xp + 3",
      "SE : d = d + 2 xp - 2 yp + 5"
     ]
    },
    {
     "h": "Midpoint circle: the algorithm",
     "pts": [
      "Start with P (x = 0, y = r), and stop when x is no longer smaller than y: this covers one eighth of the circle, from the top to the 45° line.",
      "<b>Slide slip ‡:</b> the slide lowers y first and then uses it in d = d + 2x - 2y + 5. The derivation uses the old y. So update d <b>before</b> y, as in the code above. If you want to use the new y, the formula must be d + 2x - 2y<sub>new</sub> + 3, not + 5.",
      "It matters: for r = 4 the slide's printed order ends with (3,2), while the correct order gives (1,4) (2,3) (3,3) ‡.",
      "The slide also leaves out WritePixel(0, r) for the start pixel and the other seven eighths; the word \"Complete\" on the slide leaves them to you.",
      "With r an integer d always ends in .25 or .75, so d = 0 never happens and the \"=\" in d &lt;= 0 does not change the result ‡."
     ],
     "code": "Step1: input the radius r (centre at the origin)\nStep2: x = 0\n       y = r\n       d = 5/4 - r\n       WritePixel(x, y)\nStep3: while (x < y)\n    {\n        if (d <= 0)              // E is chosen\n            { d = d + 2*x + 3 }\n        else                     // SE is chosen\n            { d = d + 2*x - 2*y + 5\n              y = y - 1 }\n        x = x + 1\n        WritePixel(x, y)         // and its 7 mirror pixels\n    }",
     "fig": [
      "cg-4-code"
     ],
     "figAt": {
      "cg-4-code": 3
     },
     "figH": {
      "cg-4-code": "Run the pseudo code line by line, and see what the slide's order breaks"
     }
    },
    {
     "h": "Eight-way symmetry",
     "pts": [
      "A circle with its centre at the origin is symmetric about both axes and both 45° lines. One computed pixel (x, y) gives <b>eight</b>: (x, y), (y, x), (y, -x), (x, -y), (-x, -y), (-y, -x), (-y, x), (-x, y). ‡",
      "Example: (3,5) gives (3,5) (5,3) (5,-3) (3,-5) (-3,-5) (-5,-3) (-5,3) (-3,5).",
      "A pixel on an axis or on a 45° line gives only four: (0,6) gives (0,6) (6,0) (0,-6) (-6,0), and (4,4) gives (4,4) (4,-4) (-4,-4) (-4,4).",
      "<b>Centre not at the origin:</b> compute for (0,0), then add the centre (x<sub>c</sub>, y<sub>c</sub>) to every pixel before drawing ‡."
     ],
     "fig": [
      "cg-4-eight"
     ],
     "figAt": {
      "cg-4-eight": 3
     },
     "figH": {
      "cg-4-eight": "One pixel, eight mirrors: tap any pixel"
     }
    },
    {
     "h": "Trace 1: radius 6 (Sheet 3 and Example 2c)",
     "pts": [
      "d = 5/4 - 6 = <b>-4.75</b>. Stop after (4,4), because x &lt; y is false there.",
      "Row by row: d = -4.75: E, add 2(0) + 3. d = <b>-1.75</b>: E, add 2(1) + 3 = 5. d = 3.25: SE, add 2(2) - 2(6) + 5 = -3. d = 0.25: SE.",
      "<b>Slide slip ‡:</b> the slide's table has d = 2.25 and the pixel (2,5) in the second step. The correct value is -4.75 + 3 = <b>-1.75</b>, so the pixel is <b>(2,6)</b>. Check with the true circle: at x = 2, y = √32 = 5.66, which is nearer to 6.",
      "The octant pixels are (0,6) (1,6) (2,6) (3,5) (4,4). With symmetry the full circle has 32 pixels:<pre>  6 |....#####....\n  5 |...#.....#...\n  4 |..#.......#..\n  3 |.#.........#.\n  2 |#...........#\n  1 |#...........#\n  0 |#...........#\n -1 |#...........#\n -2 |#...........#\n -3 |.#.........#.\n -4 |..#.......#..\n -5 |...#.....#...\n -6 |....#####....\n     x = -6 to 6</pre>"
     ],
     "table": [
      [
       "x",
       "d tested",
       "Choice",
       "Add to d",
       "y",
       "Pixel"
      ],
      [
       "0",
       "-",
       "start",
       "-",
       "6",
       "(0,6)"
      ],
      [
       "1",
       "-4.75",
       "E",
       "2(0) + 3 = 3",
       "6",
       "(1,6)"
      ],
      [
       "2",
       "-1.75",
       "E",
       "2(1) + 3 = 5",
       "6",
       "(2,6)"
      ],
      [
       "3",
       "3.25",
       "SE",
       "2(2) - 2(6) + 5 = -3",
       "5",
       "(3,5)"
      ],
      [
       "4",
       "0.25",
       "SE",
       "2(3) - 2(5) + 5 = 1",
       "4",
       "(4,4)"
      ]
     ],
     "fig": [
      "cg-4-tracer"
     ],
     "figAt": {
      "cg-4-tracer": 3
     },
     "figH": {
      "cg-4-tracer": "The midpoint circle tracer: any radius from 2 to 12, with the d table"
     }
    },
    {
     "h": "Trace 2: radius 10",
     "pts": [
      "d = 1.25 - 10 = <b>-8.75</b>. Three E moves, then d becomes positive for the first time (6.25).",
      "After an SE move d can become negative again (-2.75), so E and SE alternate. Always look at the sign, never guess a pattern.",
      "The last pixel is (7,7), on the 45° line. The octant has 8 pixels with the start pixel."
     ],
     "table": [
      [
       "x",
       "d tested",
       "Choice",
       "Add to d",
       "y",
       "Pixel"
      ],
      [
       "0",
       "-",
       "start",
       "-",
       "10",
       "(0,10)"
      ],
      [
       "1",
       "-8.75",
       "E",
       "2(0) + 3 = 3",
       "10",
       "(1,10)"
      ],
      [
       "2",
       "-5.75",
       "E",
       "2(1) + 3 = 5",
       "10",
       "(2,10)"
      ],
      [
       "3",
       "-0.75",
       "E",
       "2(2) + 3 = 7",
       "10",
       "(3,10)"
      ],
      [
       "4",
       "6.25",
       "SE",
       "2(3) - 2(10) + 5 = -9",
       "9",
       "(4,9)"
      ],
      [
       "5",
       "-2.75",
       "E",
       "2(4) + 3 = 11",
       "9",
       "(5,9)"
      ],
      [
       "6",
       "8.25",
       "SE",
       "2(5) - 2(9) + 5 = -3",
       "8",
       "(6,8)"
      ],
      [
       "7",
       "5.25",
       "SE",
       "2(6) - 2(8) + 5 = 1",
       "7",
       "(7,7)"
      ]
     ]
    },
    {
     "h": "Trace 3: radius 8, where the loop passes the 45° line",
     "pts": [
      "d = 1.25 - 8 = <b>-6.75</b>.",
      "At (5,6) the test x &lt; y is still true, so one more pixel is written: <b>(6,5)</b>. It is only the mirror image of (5,6), so nothing is wrong ‡.",
      "Check any row with the true circle: at x = 4, y = √(64 - 16) = 6.93, so 7 is right."
     ],
     "table": [
      [
       "x",
       "d tested",
       "Choice",
       "Add to d",
       "y",
       "Pixel"
      ],
      [
       "0",
       "-",
       "start",
       "-",
       "8",
       "(0,8)"
      ],
      [
       "1",
       "-6.75",
       "E",
       "2(0) + 3 = 3",
       "8",
       "(1,8)"
      ],
      [
       "2",
       "-3.75",
       "E",
       "2(1) + 3 = 5",
       "8",
       "(2,8)"
      ],
      [
       "3",
       "1.25",
       "SE",
       "2(2) - 2(8) + 5 = -7",
       "7",
       "(3,7)"
      ],
      [
       "4",
       "-5.75",
       "E",
       "2(3) + 3 = 9",
       "7",
       "(4,7)"
      ],
      [
       "5",
       "3.25",
       "SE",
       "2(4) - 2(7) + 5 = -1",
       "6",
       "(5,6)"
      ],
      [
       "6",
       "2.25",
       "SE",
       "2(5) - 2(6) + 5 = 3",
       "5",
       "(6,5)"
      ]
     ]
    },
    {
     "h": "Region filling and filling a rectangle",
     "pts": [
      "<b>Region filling</b> is a process of coloring in a definite area or region. A region may be described at <b>pixel</b> level or at <b>geometric</b> level.",
      "<b>Filling a rectangle</b> needs two nested loops: rows from y<sub>min</sub> to y<sub>max</sub>, and in each row the columns from x<sub>min</sub> to x<sub>max</sub>.",
      "Example: corners (2,1) and (6,4): 5 columns × 4 rows = <b>20 pixels</b>, that is (x<sub>max</sub> - x<sub>min</sub> + 1)(y<sub>max</sub> - y<sub>min</sub> + 1).",
      "In the slide's figure (x<sub>min</sub>, y<sub>min</sub>) is the upper left corner and (x<sub>max</sub>, y<sub>max</sub>) the lower right one: there y grows downward, as on a screen.",
      "<b>Filling a polygon</b> has two techniques: (1) the <b>scan line polygon filling</b> algorithm and (2) the <b>flood filling</b> algorithm. The two grids on that slide show one polygon with its border pixels in black: on the left they are the nearest pixels, so some lie outside the polygon; on the right only pixels inside it are used ‡."
     ],
     "code": "For (y = ymin to ymax of rectangle)\n    For (x = xmin to xmax of rectangle)\n        WritePixel(x, y)"
    },
    {
     "h": "Scan line polygon filling",
     "pts": [
      "<b>Step 1:</b> find the intersections of the scan line with all edges of the polygon.",
      "<b>Step 2:</b> sort them in increasing order of the x coordinate.",
      "<b>Step 3:</b> fill in all pixels between <b>pairs</b> of intersections that lie interior to the polygon, using the <b>odd-parity rule</b>.",
      "<b>Odd-parity rule:</b> parity is initially <b>even</b>; each intersection encountered <b>inverts</b> the parity bit. Draw when the parity is <b>odd</b>, do not draw when it is <b>even</b>.",
      "<b>Figure of the slide:</b> polygon A(2,3), B(7,1), C(13,5), D(13,11), E(7,7), F(2,9). The scan line y = 8 crosses it at <b>a = 2, b = 4.5, c = 8.5, d = 13</b>. Fill between a and b (x = 2, 3, 4) and between c and d (x = 9, 10, 11, 12).",
      "The table shows the other scan lines of the same polygon. The pixel exactly on a right edge, such as x = 13, is left out; the figure draws it as an empty circle. At a vertex, count an edge at its lower end but not at its upper end, so the parity stays right ‡.",
      "The slide writes \"between a<sub>2k</sub> and a<sub>2k+1</sub>\" for the list {a<sub>1</sub>, a<sub>2</sub>, ...}. That numbering fits only if the list starts at a<sub>0</sub>. With a<sub>1</sub> first the pairs are (a<sub>1</sub>, a<sub>2</sub>), (a<sub>3</sub>, a<sub>4</sub>) ‡."
     ],
     "table": [
      [
       "Scan line y",
       "Sorted intersections x",
       "Pixels filled (x)"
      ],
      [
       "2",
       "4.5, 8.5",
       "5 to 8"
      ],
      [
       "3",
       "2, 10",
       "2 to 9"
      ],
      [
       "4",
       "2, 11.5",
       "2 to 11"
      ],
      [
       "5",
       "2, 13",
       "2 to 12"
      ],
      [
       "6",
       "2, 13",
       "2 to 12"
      ],
      [
       "7",
       "2, 7, 7, 13",
       "2 to 6 and 7 to 12"
      ],
      [
       "8",
       "2, 4.5, 8.5, 13",
       "2 to 4 and 9 to 12"
      ],
      [
       "9",
       "10, 13",
       "10 to 12"
      ],
      [
       "10",
       "11.5, 13",
       "12"
      ]
     ],
     "fig": [
      "cg-4-scan"
     ],
     "figAt": {
      "cg-4-scan": 5
     },
     "figH": {
      "cg-4-scan": "Scan line filling: find, sort, fill, for every row of the slide's polygon"
     }
    },
    {
     "h": "Edge coherence: the next intersection without solving equations",
     "pts": [
      "<b>Edge coherence:</b> the new x intersection of an edge is computed from the old one on the previous scan line: <b>x<sub>i+1</sub> = x<sub>i</sub> + 1/m</b>, where m = (y<sub>max</sub> - y<sub>min</sub>)/(x<sub>max</sub> - x<sub>min</sub>) is the slope of the edge.",
      "Example, the edge E(7,7) to D(13,11): m = 4/6, 1/m = 1.5. x = 7, 8.5, 10, 11.5 for y = 7, 8, 9, 10.",
      "For a <b>left edge</b> with slope greater than +1, x has an integer part and a fractional part. When the fraction is not zero, <b>round up</b>, to get a pixel that lies strictly inside. When the fraction passes 1, increment x and subtract 1 from the fraction.",
      "<b>Integer version:</b> keep only the numerator of the fraction; the denominator is y<sub>max</sub> - y<sub>min</sub>. When the numerator passes the denominator, increment x and subtract the denominator from the numerator.",
      "The book mentions a C program for this but does not print it. The code above is ours and was run ‡: for the edge (3,1) to (7,11), 1/m = 4/10 = 0.4, it gives the pixels of the table."
     ],
     "code": "void LeftEdge(int xmin, int ymin, int xmax, int ymax) {\n    int x = xmin;\n    int numerator   = xmax - xmin;\n    int denominator = ymax - ymin;\n    int increment   = denominator;\n    for (int y = ymin; y <= ymax; y++) {\n        WritePixel(x, y);\n        increment += numerator;\n        if (increment > denominator) {\n            x++;\n            increment -= denominator;\n        }\n    }\n}",
     "table": [
      [
       "y",
       "exact x",
       "x after rounding up"
      ],
      [
       "1",
       "3",
       "3"
      ],
      [
       "2",
       "3.4",
       "4"
      ],
      [
       "3",
       "3.8",
       "4"
      ],
      [
       "4",
       "4.2",
       "5"
      ],
      [
       "5",
       "4.6",
       "5"
      ],
      [
       "6",
       "5",
       "5"
      ],
      [
       "7",
       "5.4",
       "6"
      ],
      [
       "8",
       "5.8",
       "6"
      ],
      [
       "9",
       "6.2",
       "7"
      ],
      [
       "10",
       "6.6",
       "7"
      ],
      [
       "11",
       "7",
       "7"
      ]
     ],
     "fig": [
      "cg-4-edge"
     ],
     "figAt": {
      "cg-4-edge": 3
     },
     "figH": {
      "cg-4-edge": "Follow a left edge with whole numbers only"
     }
    },
    {
     "h": "Flood filling",
     "pts": [
      "The user defines an initial pixel called the <b>\"seed\"</b>, inside the region.",
      "Starting from the seed, <b>each of the surrounding 8 pixels</b> is inspected to determine whether the extent (the border) has been reached.",
      "The process is repeated until all pixels inside the region have been inspected and filled. (The slide prints \"expected\"; the word is inspected ‡.) The code above is our short form of these steps ‡.",
      "<b>Compare:</b> scan line filling works from the <b>geometry</b> (edges and intersections); flood filling works from the <b>pixels</b> already on the screen and needs a seed.",
      "With 8 neighbours the fill can slip through a border that is only diagonally connected; many programs use 4 neighbours (up, down, left, right) for that reason ‡."
     ],
     "code": "Flood(x, y)                       // first call: the seed\n    if (x, y) is border or already filled : return\n    WritePixel(x, y)\n    for each of the 8 surrounding pixels (a, b)\n        Flood(a, b)",
     "fig": [
      "cg-4-flood"
     ],
     "figAt": {
      "cg-4-flood": 4
     },
     "figH": {
      "cg-4-flood": "Flood fill, round by round: tap to move the seed"
     }
    },
    {
     "h": "Book: graphic storage formats",
     "pts": [
      "There are many formats to store graphics on the storage device. A system can store:",
      "(1) <b>Image only storage format:</b> only the image created.",
      "(2) <b>Display Memory Storage:</b> bit by bit exactly what is in display memory.",
      "(3) <b>Compressed Memory Storage:</b> the contents of display memory in compressed format.",
      "(4) <b>Information Storage Format:</b> only the information that was used to work with the image. To store a line, only its starting point and ending point are stored."
     ]
    },
    {
     "h": "Book: a character in display memory",
     "pts": [
      "There are two modes of operation in computer graphics: <b>text mode</b> and <b>graphic mode</b>.",
      "A character is stored in display memory in <b>two bytes</b>: the first byte contains the <b>ASCII code</b>, the second byte contains the <b>character attributes</b>.",
      "The attribute byte is in the table. The book numbers the bits <b>from the left</b>, 0 to 7; hardware manuals number them from the right, so blink is their bit 7 ‡.",
      "Example: the byte 0 001 1 110: not blinking, background 001, high intensity, foreground 110.",
      "So a text screen of 80 × 25 characters needs 80 × 25 × 2 = <b>4000 bytes</b> ‡."
     ],
     "table": [
      [
       "Bit (from the left)",
       "Meaning",
       "Values"
      ],
      [
       "0",
       "Blink",
       "0 not blink, 1 blink"
      ],
      [
       "1, 2, 3",
       "Background information",
       "colour of the background"
      ],
      [
       "4",
       "Intensity bit",
       "0 low, 1 high"
      ],
      [
       "5, 6, 7",
       "Foreground information",
       "colour of the character"
      ]
     ],
     "fig": [
      "cg-4-attr"
     ],
     "figAt": {
      "cg-4-attr": 3
     },
     "figH": {
      "cg-4-attr": "Flip the bits of the attribute byte"
     }
    },
    {
     "h": "Book: fundamental graphic functions",
     "pts": [
      "A computer system must support these six abilities:",
      "(1) Establish a graphic screen mode: <b>EGA, CGA, VGA and SVGA</b>.",
      "(2) Clear the screen.",
      "(3) Draw graphic primitives: line, circle, ellipse, rectangle, etc.",
      "(4) Fill areas with colors.",
      "(5) Put alphanumeric (text) material onto the graphic screen.",
      "(6) Return back to the default text mode."
     ]
    }
   ],
   "cards": [
    [
     "Circle version 1",
     "For x = -R to R: y = sqrt(R*R - x*x), pixels (round(x), round(y)) and (round(x), round(-y)). Called \"really bad\"."
    ],
    [
     "Circle version 2",
     "For the angle 0 to 360: pixel (round(R cos), round(R sin)). Called \"slightly less bad\"."
    ],
    [
     "Problem of circle versions 1 and 2",
     "Massive floating-point computation is needed (square root, sine, cosine); version 1 also leaves gaps."
    ],
    [
     "F(x, y) for a circle",
     "F(x, y) = x^2 + y^2 - R^2. Zero on the circle, negative inside, positive outside."
    ],
    [
     "Midpoint circle: candidates and midpoint",
     "E = (xp + 1, yp), SE = (xp + 1, yp - 1), M = (xp + 1, yp - 1/2)."
    ],
    [
     "Midpoint circle: start",
     "Pixel (0, r), d = 5/4 - r."
    ],
    [
     "Midpoint circle: E",
     "d <= 0 (M inside): x + 1, y stays, d = d + 2x + 3 with the old x."
    ],
    [
     "Midpoint circle: SE",
     "d > 0 (M outside): x + 1, y - 1, d = d + 2x - 2y + 5 with the old x and y."
    ],
    [
     "Midpoint circle: when does the loop stop?",
     "While x < y. Only one eighth of the circle is computed."
    ],
    [
     "Eight-way symmetry",
     "(x, y) gives also (y, x), (y, -x), (x, -y), (-x, -y), (-y, -x), (-y, x), (-x, y). ‡"
    ],
    [
     "Circle of radius 6, first octant",
     "d = -4.75, -1.75, 3.25, 0.25; pixels (0,6) (1,6) (2,6) (3,5) (4,4)."
    ],
    [
     "Region filling",
     "A process of coloring in a definite area or region. A region may be described at pixel or geometric level."
    ],
    [
     "Two polygon filling techniques",
     "1) Scan line polygon filling algorithm. 2) Flood filling algorithm."
    ],
    [
     "Scan line polygon filling: three steps",
     "1) Find the intersections of the scan line with all edges. 2) Sort them by x. 3) Fill between pairs, using the odd-parity rule."
    ],
    [
     "Odd-parity rule",
     "Parity starts even; each intersection inverts it. Draw when odd, do not draw when even."
    ],
    [
     "Edge coherence",
     "x(i+1) = x(i) + 1/m, where m = (ymax - ymin)/(xmax - xmin) is the slope of the edge."
    ],
    [
     "Flood filling",
     "Start from a seed pixel, inspect its surrounding 8 pixels for the border, and repeat until the region is filled."
    ],
    [
     "Four graphic storage formats",
     "1) Image only. 2) Display memory storage (bit by bit). 3) Compressed memory storage. 4) Information storage format (for a line: its two end points)."
    ],
    [
     "A character in display memory",
     "Two bytes: the ASCII code, then the attributes (blink, 3 background bits, intensity, 3 foreground bits)."
    ]
   ],
   "qa": [
    [
     "State the steps of midpoint algorithm for circle scan conversion.",
     "Step1: input the radius r (centre at the origin)\nStep2: x = 0\n       y = r\n       d = 5/4 - r\n       WritePixel(x, y)\nStep3: while (x < y)\n    {\n        if (d <= 0)              // E is chosen\n            { d = d + 2*x + 3 }\n        else                     // SE is chosen\n            { d = d + 2*x - 2*y + 5\n              y = y - 1 }\n        x = x + 1\n        WritePixel(x, y)         // and its 7 mirror pixels\n    }\n\nd <= 0: the midpoint is inside the circle, choose E. d > 0: it is outside, choose SE. The x and y in the update of d are the values before the move.",
     "Sheet 3"
    ],
    [
     "Use midpoint algorithm for circle scan conversion to trace a circle of radius 6 and its center is the origin.",
     "Start (0,6), d = 5/4 - 6 = -4.75.\nd = -4.75: E, pixel (1,6), d = -4.75 + 3 = -1.75\nd = -1.75: E, pixel (2,6), d = -1.75 + 5 = 3.25\nd = 3.25: SE, pixel (3,5), d = 3.25 + 4 - 12 + 5 = 0.25\nd = 0.25: SE, pixel (4,4), stop because x = y.\n\nOctant: (0,6) (1,6) (2,6) (3,5) (4,4).\nThe other seven octants by symmetry, for example (3,5) gives (5,3) (5,-3) (3,-5) (-3,-5) (-5,-3) (-5,3) (-3,5).\nNote: the slide's own table shows (2,5) in the second step; the correct pixel is (2,6).",
     "Sheet 3"
    ],
    [
     "Trace the incremental circle algorithm (version 1) for the circle with center at (0,0) and radius 6.",
     "y = sqrt(36 - x*x) for x = -6 to 6.\nx = 0: y = 6, pixels (0,6) (0,-6)\nx = 1: y = 5.92, pixels (1,6) (1,-6)\nx = 2: y = 5.66, pixels (2,6) (2,-6)\nx = 3: y = 5.2, pixels (3,5) (3,-5)\nx = 4: y = 4.47, pixels (4,4) (4,-4)\nx = 5: y = 3.32, pixels (5,3) (5,-3)\nx = 6: y = 0, pixels (6,0)\nThe negative x values give the mirror pixels.\nThere is a gap between (5,3) and (6,0).",
     "Lecture"
    ],
    [
     "Derive the start value d = 5/4 - r and the two increments of the midpoint circle algorithm.",
     "F(x, y) = x^2 + y^2 - r^2.\n\nStart: P = (0, r), first midpoint (1, r - 1/2).\nd = 1 + (r - 1/2)^2 - r^2 = 1 + r^2 - r + 1/4 - r^2 = 5/4 - r.\n\nE: the next midpoint is (x + 2, y - 1/2).\n(x + 2)^2 - (x + 1)^2 = 2x + 3.\n\nSE: the next midpoint is (x + 2, y - 3/2).\nThe x part is 2x + 3 and the y part is (y - 3/2)^2 - (y - 1/2)^2 = -2y + 2.\nTogether 2x - 2y + 5."
    ],
    [
     "Trace the midpoint circle algorithm for radius 10.",
     "d = 5/4 - 10 = -8.75\nd = -8.75, -5.75, -0.75, 6.25, -2.75, 8.25, 5.25\nMoves: E, E, E, SE, E, SE, SE\nPixels: (0,10) (1,10) (2,10) (3,10) (4,9) (5,9) (6,8) (7,7)"
    ],
    [
     "Explain the scan line polygon filling algorithm with the polygon A(2,3), B(7,1), C(13,5), D(13,11), E(7,7), F(2,9) and the scan line y = 8.",
     "1) Intersections with the edges: FA at x = 2, EF at x = 4.5, DE at x = 8.5, CD at x = 13.\n2) Sorted: a = 2, b = 4.5, c = 8.5, d = 13.\n3) Parity starts even. After a it is odd: fill x = 2, 3, 4. After b it is even: skip. After c it is odd: fill x = 9, 10, 11, 12. After d it is even: stop."
    ],
    [
     "What is edge coherence, and why is it useful?",
     "The intersection of an edge with a scan line is close to its intersection with the previous one. y grows by 1, so x grows by 1/m: x(i+1) = x(i) + 1/m. Each intersection needs one addition instead of solving the line equation again. It can also be done with integers only, by keeping the numerator of the fraction."
    ],
    [
     "Describe flood filling and compare it with scan line filling.",
     "Flood filling: the user gives an initial pixel, the seed. The surrounding 8 pixels are inspected to see whether the border is reached, and the process repeats until all pixels inside the region are filled.\n\nComparison: scan line filling uses the edges of the polygon and fills between pairs of intersections, row by row. Flood filling uses the pixels on the screen and works for any closed region, but it needs a seed and must inspect every pixel."
    ],
    [
     "How is a character stored in display memory?",
     "In two bytes. The first byte has the ASCII code. The second byte has the attributes: 1 blink bit (0 not blink, 1 blink), 3 bits of background information, 1 intensity bit (0 low, 1 high) and 3 bits of foreground information."
    ]
   ],
   "quiz": [
    {
     "q": "To apply the midpoint method, we define",
     "o": [
      [
       "F_circle(x, y) = x<sup>2</sup> + y<sup>2</sup> - r<sup>2</sup>",
       "Correct. It is the implicit circle: zero on the circle, negative inside, positive outside."
      ],
      [
       "F_circle(x, y) = x + y<sup>2</sup> - r<sup>2</sup>",
       "x is not squared here, so the points with F = 0 form a parabola, not a circle."
      ],
      [
       "F_circle(x, y) = x<sup>2</sup> - y<sup>2</sup> - r<sup>2</sup>",
       "The minus before y<sup>2</sup> makes a hyperbola. A circle adds the two squares."
      ],
      [
       "F_circle(x, y) = x<sup>2</sup> + y<sup>2</sup> - z<sup>2</sup>",
       "The radius r is missing; z is not part of a 2D circle."
      ]
     ],
     "a": 0,
     "src": "Sheet (MCQ), Q12"
    },
    {
     "q": "Circle version 1, radius 6: which two pixels are lit for x = 4?",
     "o": [
      [
       "(4,5) and (4,-5)",
       "y = √20 = 4.47, and Floor(0.5 + 4.47) = 4, not 5."
      ],
      [
       "(4,2) and (4,-2)",
       "This takes y = 6 - 4. The circle equation needs the square root of 36 - 16."
      ],
      [
       "(4,4) and (4,-4)",
       "Correct. y = √(36 - 16) = √20 = 4.47, which rounds to 4, once with + and once with -."
      ],
      [
       "(4,4) only",
       "Version 1 lights two pixels for each x: round(y) and round(-y)."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Circle version 2, radius 6: which pixel is lit for the angle 120°?",
     "o": [
      [
       "(3,5)",
       "This is the pixel of 60°. The cosine of 120° is negative."
      ],
      [
       "(-3,5)",
       "Correct. x = 6 cos 120° = -3 and y = 6 sin 120° = 5.2, rounded to 5."
      ],
      [
       "(-5,3)",
       "This is the pixel of 150°, where x = -5.2 and y = 3."
      ],
      [
       "(-3,-5)",
       "This is the pixel of 240°. The sine of 120° is positive."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Midpoint circle, radius 6: after the pixels (0,6), (1,6), (2,6), what is d and which pixel comes next?",
     "o": [
      [
       "d = -1.75, pixel (3,6)",
       "d = -1.75 is the value that selected (2,6). After that E move we add 2(1) + 3 = 5."
      ],
      [
       "d = 2.25, pixel (3,5)",
       "2.25 is the misprinted value of the slide; from -1.75 we add 5, which gives 3.25."
      ],
      [
       "d = 3.25, pixel (3,6)",
       "d is positive, so the midpoint is outside the circle and y must go down (SE)."
      ],
      [
       "d = 3.25, pixel (3,5)",
       "Correct. d = -4.75 + 3 + 5 = 3.25 &gt; 0, so SE: x + 1 and y - 1."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "What is the start value of d in the midpoint circle algorithm for r = 9?",
     "o": [
      [
       "-7.75",
       "Correct. d = 5/4 - r = 1.25 - 9 = -7.75."
      ],
      [
       "7.75",
       "The sign is turned: it is 5/4 - r, not r - 5/4."
      ],
      [
       "-8.75",
       "This subtracts 5/4 wrongly, as 1/4 - 9. The constant is 1 + 1/4."
      ],
      [
       "-4",
       "This is 5 - 9: the division by 4 was forgotten."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the midpoint circle algorithm the current pixel is (2,9) and d = 0.25. What is added to d?",
     "o": [
      [
       "7",
       "This is 2x + 3, the increment of E. Here d &gt; 0, so SE is chosen."
      ],
      [
       "-9",
       "Correct. SE: 2x - 2y + 5 = 4 - 18 + 5 = -9, with the old x and y."
      ],
      [
       "-7",
       "This uses the new y = 8: 4 - 16 + 5. The formula needs the old y = 9."
      ],
      [
       "-11",
       "This is 4 - 18 + 3. The constant of SE is 3 + 2 = 5."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the midpoint circle algorithm d &lt; 0. What does it mean?",
     "o": [
      [
       "The midpoint is outside the circle, so choose SE",
       "Outside means F &gt; 0, that is d positive."
      ],
      [
       "The midpoint is inside the circle, so choose SE",
       "Inside is right, but then the circle passes above M, nearer to E."
      ],
      [
       "The midpoint is inside the circle, so choose E",
       "Correct. The circle passes above the midpoint, so the upper pixel E is closer."
      ],
      [
       "The midpoint is outside the circle, so choose E",
       "F is negative only inside the circle, so the first half is wrong."
      ]
     ],
     "a": 2
    },
    {
     "q": "Why does the midpoint circle algorithm stop when x reaches y?",
     "o": [
      [
       "Because the circle is complete there",
       "Only one eighth of the circle was computed; the rest comes from symmetry."
      ],
      [
       "Because d becomes zero there",
       "d is not zero there: with an integer r it always ends in .25 or .75."
      ],
      [
       "Because x cannot be larger than the radius",
       "x is about 0.7 r at that point, far below the radius."
      ],
      [
       "Because the other seven eighths are mirror images",
       "Correct. x = y is the 45° line, and eight-way symmetry gives the remaining pixels."
      ]
     ],
     "a": 3
    },
    {
     "q": "With eight-way symmetry, which of these pixels does (2,7) <b>not</b> give?",
     "o": [
      [
       "(2,-2)",
       "Correct. Symmetry changes signs or exchanges x and y; it never repeats one coordinate. ‡"
      ],
      [
       "(7,2)",
       "This is a mirror image: x and y are exchanged (45° line)."
      ],
      [
       "(-2,-7)",
       "This is a mirror image: both signs are changed."
      ],
      [
       "(-7,2)",
       "This is a mirror image: exchanged, and one sign changed."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement describes circle versions 1 and 2?",
     "o": [
      [
       "They use only integer additions",
       "That describes incremental algorithms such as Bresenham's line."
      ],
      [
       "They need massive floating-point computation",
       "Correct. Square root in version 1, sine and cosine in version 2, and rounding for each pixel."
      ],
      [
       "They compute one eighth and mirror it",
       "Version 1 runs x from -R to R and version 2 runs over all 360 degrees."
      ],
      [
       "They choose between E and SE",
       "That choice belongs to the midpoint circle algorithm."
      ]
     ],
     "a": 1
    },
    {
     "q": "A scan line crosses a polygon at x = 12, 3, 9, 6. Which parts are filled?",
     "o": [
      [
       "From 12 to 3 and from 9 to 6",
       "The intersections were not sorted before the pairs were made."
      ],
      [
       "From 3 to 12",
       "The part between 6 and 9 has even parity, so it lies outside."
      ],
      [
       "From 3 to 6 and from 9 to 12",
       "Correct. Sort to 3, 6, 9, 12, then fill between the first pair and the second pair."
      ],
      [
       "From 6 to 9",
       "After two intersections the parity is even again: this is exactly the part to skip."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the odd-parity rule, the parity starts",
     "o": [
      [
       "even, and pixels are drawn when it is odd",
       "Correct. Left of the polygon we are outside; the first intersection makes the parity odd, inside."
      ],
      [
       "odd, and pixels are drawn when it is odd",
       "Then the pixels left of the polygon would be drawn too."
      ],
      [
       "even, and pixels are drawn when it is even",
       "This would colour the outside and leave the inside empty."
      ],
      [
       "odd, and it never changes on a scan line",
       "Each intersection inverts the parity bit."
      ]
     ],
     "a": 0
    },
    {
     "q": "An edge goes from (5,2) to (9,12). Its intersection with the scan line y = 2 is x = 5. What is x at y = 4?",
     "o": [
      [
       "10",
       "This adds the slope 2.5 twice. The increment of x is 1/m, not m."
      ],
      [
       "5.4",
       "This is x at y = 3, after one step only."
      ],
      [
       "7",
       "x does not grow by 1 per row here: 1/m = 4/10."
      ],
      [
       "5.8",
       "Correct. m = 10/4 = 2.5, 1/m = 0.4, and two steps give 5 + 0.8."
      ]
     ],
     "a": 3
    },
    {
     "q": "In flood filling, the \"seed\" is",
     "o": [
      [
       "the colour used for the border",
       "The border only tells where to stop. The seed is a position."
      ],
      [
       "the initial pixel defined by the user",
       "Correct. The filling starts there and spreads to the surrounding 8 pixels."
      ],
      [
       "the first intersection of a scan line",
       "Intersections belong to the scan line polygon algorithm."
      ],
      [
       "the vertex with the smallest y",
       "Flood filling does not know vertices, only pixels."
      ]
     ],
     "a": 1
    },
    {
     "q": "A rectangle has the corners (3,2) and (8,6). How many pixels does the filling loop write?",
     "o": [
      [
       "20",
       "This is 5 × 4: the + 1 for both end values was forgotten."
      ],
      [
       "25",
       "This is 5 × 5: the + 1 is missing for the columns."
      ],
      [
       "30",
       "Correct. (8 - 3 + 1) × (6 - 2 + 1) = 6 × 5 = 30."
      ],
      [
       "48",
       "This multiplies 8 by 6 and ignores where the rectangle starts."
      ]
     ],
     "a": 2
    },
    {
     "q": "In display memory a character takes two bytes: the ASCII code and the attributes.",
     "o": [
      [
       "True",
       "Correct. The attributes byte holds blink, background, intensity and foreground information."
      ],
      [
       "False",
       "The book gives exactly these two bytes; one byte alone could not hold colour and blinking."
      ]
     ],
     "a": 0
    },
    {
     "q": "The increments of d in the midpoint circle algorithm are constant, as in the midpoint line algorithm.",
     "o": [
      [
       "True",
       "For the line they are dy and dy - dx. For the circle they contain the current x and y."
      ],
      [
       "False",
       "Correct. 2x + 3 and 2x - 2y + 5 change from row to row."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 5,
   "title": "2D Transformations",
   "notes": [
    {
     "h": "Matrix multiplication: the tool of this chapter",
     "pts": [
      "To multiply matrices you need two things: <b>the method</b> of multiplying them, and to know whether they are <b>compatible</b> with each other.",
      "<b>Method</b>: each entry in a row of the first matrix is multiplied by the corresponding entry in a column of the second matrix, and the products are summed up. This gives one entry of the result. The same row is then multiplied by the rest of the columns, and the process is repeated for the next rows.",
      "<b>Example, 2×3 times 3×2 gives 2×2</b>: \\[\\begin{bmatrix}1&2&3\\\\4&5&6\\end{bmatrix}\\begin{bmatrix}3&5\\\\7&5\\\\3&2\\end{bmatrix}=\\begin{bmatrix}26&21\\\\65&57\\end{bmatrix}\\] Row 1: 1·3 + 2·7 + 3·3 = 26 and 1·5 + 2·5 + 3·2 = 21. Row 2: 4·3 + 5·7 + 6·3 = 65 and 4·5 + 5·5 + 6·2 = 57.",
      "‡ The slide (and the older matrix multiplication sheet) prints <b>56</b> in place of 65 and writes 6*5 where it must be 6·3. Row 2 times column 1 is 4·3 + 5·7 + 6·3 = 12 + 35 + 18 = <b>65</b>.",
      "<b>Now in reverse</b>, 3×2 times 2×3 gives 3×3: \\[\\begin{bmatrix}3&5\\\\7&5\\\\3&2\\end{bmatrix}\\begin{bmatrix}1&2&3\\\\4&5&6\\end{bmatrix}=\\begin{bmatrix}23&31&39\\\\27&39&51\\\\11&16&21\\end{bmatrix}\\] The rows of the first and the columns of the second decide the size. A different order gives a different result: \\(AB\\ne BA\\).",
      "<b>Compatibility</b>: a matrix is compatible with another ONLY IF the number of columns in the first matrix is equal to the number of rows in the second. 2×3 with 3×3 is compatible. 2×3 with 2×3 is not: the second needs one more row.",
      "‡ The slide says that 2×3 times 3×3 \"will produce a 3x3 matrix\". It produces a <b>2×3</b> matrix: \\[\\begin{bmatrix}1&2&3\\\\4&5&6\\end{bmatrix}\\begin{bmatrix}3&5&1\\\\7&5&2\\\\3&2&4\\end{bmatrix}=\\begin{bmatrix}26&21&17\\\\65&57&38\\end{bmatrix}\\]",
      "<b>Exercise 1</b>, both products of A and B: \\[A=\\begin{bmatrix}1&-1&1\\\\-3&2&-1\\\\-2&1&0\\end{bmatrix}\\] \\[B=\\begin{bmatrix}1&2&3\\\\2&4&6\\\\1&2&3\\end{bmatrix}\\] \\[\\begin{bmatrix}1&-1&1\\\\-3&2&-1\\\\-2&1&0\\end{bmatrix}\\begin{bmatrix}1&2&3\\\\2&4&6\\\\1&2&3\\end{bmatrix}=\\begin{bmatrix}0&0&0\\\\0&0&0\\\\0&0&0\\end{bmatrix}\\] \\[\\begin{bmatrix}1&2&3\\\\2&4&6\\\\1&2&3\\end{bmatrix}\\begin{bmatrix}1&-1&1\\\\-3&2&-1\\\\-2&1&0\\end{bmatrix}\\] \\[=\\begin{bmatrix}-11&6&-1\\\\-22&12&-2\\\\-11&6&-1\\end{bmatrix}\\] AB is the zero matrix and BA is not: the clearest proof that the order matters.",
      "<b>Exercise 2</b>, every possible product of two of these (squares included): \\[A=\\begin{bmatrix}1&3\\\\4&5\\end{bmatrix}\\quad B=\\begin{bmatrix}5\\\\6\\\\2\\end{bmatrix}\\quad D=\\begin{bmatrix}1\\\\-2\\end{bmatrix}\\] \\[C=\\begin{bmatrix}2&5&-3\\\\-8&1&0\\\\6&5&-1\\end{bmatrix}\\] \\[E=\\begin{bmatrix}1&3&8\\end{bmatrix}\\quad F=\\begin{bmatrix}1&-3\\end{bmatrix}\\] Exactly 12 products are possible; they are in the table.",
      "<b>How to find them</b>: write the size of each matrix and pair \"columns of the first\" with \"rows of the second\". A row times a column gives one number (EB = 39), a column times a row gives a full matrix (BE is 3×3). Only the square matrices A and C can be squared."
     ],
     "table": [
      [
       "Product",
       "Sizes",
       "Result (rows separated by ;)"
      ],
      [
       "AA",
       "2×2 · 2×2",
       "13 18 ; 24 37"
      ],
      [
       "AD",
       "2×2 · 2×1",
       "-5 ; -6"
      ],
      [
       "BE",
       "3×1 · 1×3",
       "5 15 40 ; 6 18 48 ; 2 6 16"
      ],
      [
       "BF",
       "3×1 · 1×2",
       "5 -15 ; 6 -18 ; 2 -6"
      ],
      [
       "CB",
       "3×3 · 3×1",
       "34 ; -34 ; 58"
      ],
      [
       "CC",
       "3×3 · 3×3",
       "-54 0 -3 ; -24 -39 24 ; -34 30 -17"
      ],
      [
       "DE",
       "2×1 · 1×3",
       "1 3 8 ; -2 -6 -16"
      ],
      [
       "DF",
       "2×1 · 1×2",
       "1 -3 ; -2 6"
      ],
      [
       "EB",
       "1×3 · 3×1",
       "39"
      ],
      [
       "EC",
       "1×3 · 3×3",
       "26 48 -11"
      ],
      [
       "FA",
       "1×2 · 2×2",
       "-11 -12"
      ],
      [
       "FD",
       "1×2 · 2×1",
       "7"
      ]
     ],
     "formula": [
      "(m x n) times (n x p) gives (m x p)",
      "columns of the first = rows of the second"
     ],
     "fig": [
      "cg-5-mult"
     ],
     "figAt": {
      "cg-5-mult": 5
     },
     "figH": {
      "cg-5-mult": "Row times column, one entry at a time"
     }
    },
    {
     "h": "Geometric transformations: what they are, uses and types",
     "pts": [
      "<b>Geometric transformations</b> are functions that map points from one place to another. They can be applied to drawing primitives (lines, triangles) and to the pixel coordinates of an image.",
      "<b>Uses in computer graphics</b>: map points from one coordinate system to another, change the shape of objects, position objects in a scene, create multiple copies of objects in the scene, projection for virtual cameras, and animations.",
      "<b>Types of transformations</b> (table above). Each type also allows everything in the types before it: a rotation keeps distances, so it also keeps angles and parallel lines. ‡ Strictly, a reflection keeps distances too; the slide lists it under similarity, so answer with the slide.",
      "<b>Basic types of 2D transformations for an object</b>: translation, rotation and scaling (the slide writes \"Scalar\"). The others on the slides are reflection and shearing.",
      "Any point can be written in matrix form. The identity matrix changes nothing: \\[\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}\\]"
     ],
     "table": [
      [
       "Type",
       "What it preserves",
       "Examples"
      ],
      [
       "Rigid body",
       "distances",
       "translation and rotations"
      ],
      [
       "Similarity",
       "angles",
       "reflections, uniform scale"
      ],
      [
       "Affine",
       "parallel lines",
       "non-uniform scales, shears"
      ],
      [
       "Projective",
       "lines remain lines",
       "(no example on the slide)"
      ],
      [
       "Non-linear",
       "nothing of these: lines become curves",
       "twists, bends, warps"
      ]
     ]
    },
    {
     "h": "Translation",
     "pts": [
      "<b>Definition</b>: translation is a process of changing the position of an object in a <b>straight-line path</b> from one coordinate location to another. Moving an object is called a translation.",
      "We translate a point by <b>adding</b> the translation distances tx and ty to its x and y. If the original position is (x, y), the new position is (x', y').",
      "In matrix form it is an <b>addition</b>, not a multiplication: \\[\\begin{bmatrix}x'\\\\y'\\end{bmatrix}=\\begin{bmatrix}t_x\\\\t_y\\end{bmatrix}+\\begin{bmatrix}x\\\\y\\end{bmatrix}\\]",
      "We translate an object by translating <b>each vertex</b> of the object (the house on the slide moves tx to the right and ty up). Its size, shape and direction stay the same.",
      "<b>Find the distances from two points</b>: tx = new x - old x and ty = new y - old y. From P(3,2) to Q(5,5): tx = 2, ty = 3 (Midterm Summer 2023/2024)."
     ],
     "formula": [
      "x' = x + tx",
      "y' = y + ty"
     ]
    },
    {
     "h": "Scaling",
     "pts": [
      "<b>Definition</b>: a scaling transformation changes the <b>size</b> of an object. For polygons, multiply the coordinate values (x, y) of each vertex by the scaling factors sx and sy to produce the transformed coordinates (x', y').",
      "Matrix form: \\[\\begin{bmatrix}x'\\\\y'\\end{bmatrix}=\\begin{bmatrix}s_x&0\\\\0&s_y\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}\\]",
      "<b>Uniform scaling</b>: sx = sy, the shape keeps its proportions. <b>Non-uniform</b> (\"un-uniform\") <b>scaling</b>: sx and sy are different, so the shape is stretched or squashed. In the slide figure the letters CG become smaller in the first case, and wide and short in the second.",
      "A factor greater than 1 enlarges, between 0 and 1 shrinks, and 1 changes nothing. ‡",
      "Scaling is about the <b>origin</b>, so it also <b>moves</b> the object: with sx = sy = 2, the corner (1, 1) goes to (2, 2). Only a point at the origin stays in place.",
      "<b>Solved problem</b>: scale the point P = (1, 1) by sx = sy = 2. \\[\\begin{bmatrix}2&0\\\\0&2\\end{bmatrix}\\begin{bmatrix}1\\\\1\\end{bmatrix}=\\begin{bmatrix}2\\\\2\\end{bmatrix}\\]",
      "<b>Find the factors from two points</b>: sx = new x / old x and sy = new y / old y. From P(6,2) to Q(3,4): sx = 3/6 = 0.5, sy = 4/2 = 2 (Midterm Summer 2023/2024)."
     ],
     "formula": [
      "x' = x . sx",
      "y' = y . sy"
     ]
    },
    {
     "h": "Rotation and where its matrix comes from",
     "pts": [
      "<b>Definition</b>: rotation is the transformation along <b>circular paths</b>. The <b>rotation angle</b> determines the amount of rotation for each vertex. To generate a rotation about the origin we specify the angle θ.",
      "<b>Positive rotation is counterclockwise</b>; a negative angle is clockwise.",
      "<b>Polar form</b>: the point is at distance r from the origin, at angle φ from the x axis. Original point: \\[x=r\\cos\\phi,\\quad y=r\\sin\\phi\\] After rotation by θ (r does not change): \\[x'=r\\cos(\\phi+\\theta)\\] \\[y'=r\\sin(\\phi+\\theta)\\]",
      "<b>Angle sum formulas</b> (the slide calls them \"double angle formulas\" ‡): \\[\\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B\\] \\[\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B\\] so \\[x'=r\\cos\\theta\\cos\\phi-r\\sin\\theta\\sin\\phi\\] \\[y'=r\\sin\\theta\\cos\\phi+r\\cos\\theta\\sin\\phi\\]",
      "Replace \\(r\\cos\\phi\\) by x and \\(r\\sin\\phi\\) by y: \\[x'=x\\cos\\theta-y\\sin\\theta\\] \\[y'=x\\sin\\theta+y\\cos\\theta\\] \\[\\begin{bmatrix}x'\\\\y'\\end{bmatrix}=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}\\]",
      "<b>Solved problem</b>: rotate p = (1, 0) by 45° anticlockwise about the origin. \\[\\begin{bmatrix}\\tfrac1{\\sqrt2}&-\\tfrac1{\\sqrt2}\\\\\\tfrac1{\\sqrt2}&\\tfrac1{\\sqrt2}\\end{bmatrix}\\begin{bmatrix}1\\\\0\\end{bmatrix}=\\begin{bmatrix}\\tfrac1{\\sqrt2}\\\\\\tfrac1{\\sqrt2}\\end{bmatrix}\\] So p goes to about (0.707, 0.707). ‡ The sheet writes \"45° (or π/2 radians)\": 45° is π/4.",
      "<b>Angles to know</b>: \\[R(90^\\circ)=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}\\] \\[R(-90^\\circ)=\\begin{bmatrix}0&1\\\\-1&0\\end{bmatrix}\\] \\[R(180^\\circ)=\\begin{bmatrix}-1&0\\\\0&-1\\end{bmatrix}\\] So 90° sends (x, y) to (-y, x), and -90° sends it to (y, -x)."
     ],
     "formula": [
      "x' = x cos(theta) - y sin(theta)",
      "y' = x sin(theta) + y cos(theta)"
     ],
     "fig": [
      "cg-5-rotate"
     ],
     "figAt": {
      "cg-5-rotate": 4
     },
     "figH": {
      "cg-5-rotate": "Turn the point and watch the two equations"
     }
    },
    {
     "h": "Homogeneous coordinates: 3 × 3 matrices",
     "pts": [
      "<b>Why</b>: scaling and rotation are multiplications, but translation is an addition. To represent a translation as a matrix <b>multiplication</b> too, we use 3×3 matrices and pad our points to become 3×1 matrices: \\[P=\\begin{bmatrix}x\\\\y\\\\1\\end{bmatrix}\\]",
      "<b>Definition</b>: the coordinate system that uses three values to represent a 2D point is called <b>homogeneous coordinates</b>.",
      "<b>Translation</b>: the distances stand in the last column. \\[T(t_x,t_y)=\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\] \\[\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\1\\end{bmatrix}=\\begin{bmatrix}x +t_x\\\\y +t_y\\\\1\\end{bmatrix}\\]",
      "<b>Scaling</b>: the factors stand on the diagonal. \\[S(s_x,s_y)=\\begin{bmatrix}s_x&0&0\\\\0&s_y&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Rotation</b>: the 2×2 matrix with a border of 0, 0, 1. \\[R(\\theta)=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Solved problem</b>: translate the triangle A(2,3), B(3,3), C(5,5) by tx = 3, ty = 1. \\[\\begin{bmatrix}1&0&3\\\\0&1&1\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}5\\\\4\\\\1\\end{bmatrix}\\] \\[\\begin{bmatrix}1&0&3\\\\0&1&1\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}3\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}6\\\\4\\\\1\\end{bmatrix}\\] \\[\\begin{bmatrix}1&0&3\\\\0&1&1\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}5\\\\5\\\\1\\end{bmatrix}=\\begin{bmatrix}8\\\\6\\\\1\\end{bmatrix}\\] New triangle: (5,4), (6,4), (8,6).",
      "The last row is always 0 0 1. If your last number is not 1 after one of these transformations, there is a mistake."
     ]
    },
    {
     "h": "Reflection",
     "pts": [
      "<b>Definition</b>: reflection is a transformation that produces a <b>mirror image</b> of an object. It is obtained by rotating the object by <b>180 degrees</b> about the reflection axis.",
      "<b>About the x axis (y = 0)</b>: y changes its sign. <b>About the y axis (x = 0)</b>: x changes its sign. \\[F_x=\\begin{bmatrix}1&0&0\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\] \\[F_y=\\begin{bmatrix}-1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>About the origin</b> (about x and y): both change. \\[F_o=\\begin{bmatrix}-1&0&0\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\] The book adds: this is in fact just a <b>rotation by π</b> (180°).",
      "<b>About the line y = x</b>: x and y are exchanged. \\[\\begin{bmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}2\\\\1\\\\1\\end{bmatrix}=\\begin{bmatrix}1\\\\2\\\\1\\end{bmatrix}\\] This is the slide example: A(2,1) goes to A'(1,2).",
      "<b>Count the entries</b> (exam MCQ): the matrix for y = 0 has nine entries: <b>six</b> are 0, two are 1 and one is -1.",
      "<b>Sheet 4, Q3</b>: the figure shows A(-2,4), B(2,3), C(-1,1) and below the axis A'(-2,-4), B'(2,-3), C'(-1,-1). x stays, y changes its sign: reflection about the x axis. \\[\\begin{bmatrix}1&0&0\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}-2\\\\4\\\\1\\end{bmatrix}=\\begin{bmatrix}-2\\\\-4\\\\1\\end{bmatrix}\\]"
     ],
     "table": [
      [
       "Reflection about",
       "x'",
       "y'",
       "Matrix rows"
      ],
      [
       "x axis (line y = 0)",
       "x",
       "-y",
       "1 0 0 | 0 -1 0 | 0 0 1"
      ],
      [
       "y axis (line x = 0)",
       "-x",
       "y",
       "-1 0 0 | 0 1 0 | 0 0 1"
      ],
      [
       "the origin (x and y)",
       "-x",
       "-y",
       "-1 0 0 | 0 -1 0 | 0 0 1"
      ],
      [
       "line y = x",
       "y",
       "x",
       "0 1 0 | 1 0 0 | 0 0 1"
      ]
     ],
     "fig": [
      "cg-5-mirror"
     ],
     "figAt": {
      "cg-5-mirror": 5
     },
     "figH": {
      "cg-5-mirror": "Four mirrors, four matrices"
     }
    },
    {
     "h": "Shearing",
     "pts": [
      "<b>Definition</b>: shear is a transformation that <b>distorts the shape</b> of an object such that the transformed shape appears as if the object were composed of <b>internal layers that had been caused to slide over each other</b>. Shearing is also termed <b>skewing</b>. ‡",
      "Two common shearing transformations: those that shift coordinate x values and those that shift y values.",
      "<b>In x direction</b> x changes by an amount proportional to y. <b>In y direction</b> y changes by an amount proportional to x. \\[SH_x=\\begin{bmatrix}1&sh_x&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\] \\[SH_y=\\begin{bmatrix}1&0&0\\\\sh_y&1&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Count the entries</b> (exam MCQ): the 3×3 shear in x has <b>three</b> entries equal to 1 (the diagonal), one shear factor and five zeros.",
      "Shear matrices have a <b>determinant of 1</b>: the area of the sheared figure stays the same.",
      "<b>Solved problem</b>: shear the unit square (0,0), (1,0), (0,1), (1,1) in x direction by 2 (table above). \\[\\begin{bmatrix}1&2&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\1\\end{bmatrix}=\\begin{bmatrix}x +2\\,y\\\\y\\\\1\\end{bmatrix}\\] The bottom side stays; the top side slides 2 units to the right.",
      "<b>The reverse question</b>: the sheet also gives the two pictures (square, then (0,0), (1,0), (2,1), (3,1)) and asks for the matrix. (0,1) went to (2,1), so shx = 2."
     ],
     "table": [
      [
       "(x, y)",
       "(x', y') = (x + 2y, y)"
      ],
      [
       "(0, 0)",
       "(0, 0)"
      ],
      [
       "(1, 0)",
       "(1, 0)"
      ],
      [
       "(0, 1)",
       "(2, 1)"
      ],
      [
       "(1, 1)",
       "(3, 1)"
      ]
     ],
     "formula": [
      "shear in x:  x' = x + shx . y ,  y' = y",
      "shear in y:  y' = y + shy . x ,  x' = x"
     ],
     "fig": [
      "cg-5-shear"
     ],
     "figAt": {
      "cg-5-shear": 4
     },
     "figH": {
      "cg-5-shear": "Slide the layers: the area never changes"
     }
    },
    {
     "h": "Composite transformations: the order",
     "pts": [
      "<b>Several transformations on one point</b>, the slide example: first translate, then scale, then rotate. \\[P_2=T_{3,1}P_1\\] \\[P_3=S_{2,2}P_2\\] \\[P_4=R_{30}P_3\\] In one matrix: \\[M=R_{30}\\,S_{2,2}\\,T_{3,1},\\qquad P_4=MP_1\\]",
      "<b>Remember</b> (slide): matrix multiplication is <b>associative, not commutative</b>. Transform matrices must be <b>pre-multiplied</b>. The first transformation you want to perform will be at the <b>far right, just before the point</b>.",
      "Numbers for the slide example. First the two on the right: \\[\\begin{bmatrix}2&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&3\\\\0&1&1\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}2&0&6\\\\0&2&2\\\\0&0&1\\end{bmatrix}\\] Then rotate by 30°: \\[M=\\begin{bmatrix}\\sqrt3 /2&-1/2&0\\\\1/2&\\sqrt3 /2&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}2&0&6\\\\0&2&2\\\\0&0&1\\end{bmatrix}\\] \\[M=\\begin{bmatrix}\\sqrt3&-1&3\\,\\sqrt3 -1\\\\1&\\sqrt3&3+\\sqrt3\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Two translations add</b>, T1 then T2: \\[T_2T_1=\\begin{bmatrix}1&0&t_{x2}\\\\0&1&t_{y2}\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&t_{x1}\\\\0&1&t_{y1}\\\\0&0&1\\end{bmatrix}\\] \\[T_2T_1=\\begin{bmatrix}1&0&t_{x1} +t_{x2}\\\\0&1&t_{y1} +t_{y2}\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Two scales multiply</b>: \\[S_2S_1=\\begin{bmatrix}s_{x1} \\,s_{x2}&0&0\\\\0&s_{y1} \\,s_{y2}&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Two rotations add</b> their angles: \\[R(\\theta_2)\\,R(\\theta_1)=R(\\theta_1+\\theta_2)\\]",
      "‡ On these slides the matrices are drawn 4×4 (the 3D form) although the topic is 2D, and one entry is printed \"sx1 * dx2\": it must be sx1 * sx2. The rules are the same."
     ],
     "fig": [
      "cg-5-play"
     ],
     "figAt": {
      "cg-5-play": 1
     },
     "figH": {
      "cg-5-play": "Playground: build a sequence, then change its order"
     }
    },
    {
     "h": "Rotation about a pivot point (the big exam question)",
     "pts": [
      "The matrix R(θ) only rotates about the origin. If we use it alone for another point, the object also swings away around the origin: \"that is not what we want to do\". So we transform it to a known case.",
      "<b>The three steps</b>: (1) Translate the object so that the pivot position is moved to the coordinate origin. (2) Rotate the object about the coordinate origin. (3) Translate the object so that the pivot point is returned to its original position.",
      "<b>IMPORTANT: order.</b> The first step stands at the right: \\[M=T(x_r,y_r)\\,R(\\theta)\\,T(-x_r,-y_r)\\]",
      "<b>General result</b>. Rotate after the first translation: \\[R\\,T=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&-x_r\\\\0&1&-y_r\\\\0&0&1\\end{bmatrix}\\] \\[\\footnotesize R\\,T=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&-x_r \\,\\cos\\theta +y_r \\,\\sin\\theta\\\\\\sin\\theta&\\cos\\theta&-x_r \\,\\sin\\theta -y_r \\,\\cos\\theta\\\\0&0&1\\end{bmatrix}\\] Then translate back: \\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&x_r \\,(1-\\cos\\theta)+y_r \\,\\sin\\theta\\\\\\sin\\theta&\\cos\\theta&y_r \\,(1-\\cos\\theta)-x_r \\,\\sin\\theta\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Solved problem and final question</b>: rotate a line object around P = (2, 2) by 90°. cos 90° = 0, sin 90° = 1. First the two on the right: \\[\\begin{bmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&-2\\\\0&1&-2\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}0&-1&2\\\\1&0&-2\\\\0&0&1\\end{bmatrix}\\] Then translate back: \\[\\begin{bmatrix}1&0&2\\\\0&1&2\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}0&-1&2\\\\1&0&-2\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Check that always works</b>: the pivot must not move. \\[\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}2\\\\2\\\\1\\end{bmatrix}=\\begin{bmatrix}2\\\\2\\\\1\\end{bmatrix}\\]",
      "<b>Slide example</b>: rotate AP around the point A by -90° (clockwise): \\[M=T(A_x,A_y)\\,R(-90^\\circ)\\,T(-A_x,-A_y)\\] First A goes to the origin, then P turns clockwise, then everything is put back.",
      "<b>Sheet 4, Q4 (i)</b>: triangle A(2,2), B(4,2), C(3,4), θ = 90°, pivot (2,2). The matrix is the one above, x' = 4 - y and y' = x: A'(2,2), B'(2,4), C'(0,3). Comment: same size and shape, turned counterclockwise around A, which stays."
     ],
     "fig": [
      "cg-5-pivot"
     ],
     "figAt": {
      "cg-5-pivot": 5
     },
     "figH": {
      "cg-5-pivot": "Rotate about (2,2): go to the origin, turn, come back"
     }
    },
    {
     "h": "Scaling about a fixed point",
     "pts": [
      "<b>The three steps</b>: (1) Translate the object so that the fixed point coincides with the coordinate origin. (2) Scale the object with respect to the coordinate origin. (3) Use the inverse translation of step 1 to return the object to its original position.",
      "\\[M=T(x_f,y_f)\\,S(s_x,s_y)\\,T(-x_f,-y_f)\\] \\[M=\\begin{bmatrix}s_x&0&x_f \\,(1-s_x)\\\\0&s_y&y_f \\,(1-s_y)\\\\0&0&1\\end{bmatrix}\\] The fixed point does not move; everything else moves away from it or towards it.",
      "<b>Sheet 4, Q4 (ii)</b>: scale the triangle A(2,2), B(4,2), C(3,4) by sx = -1, sy = 2 with fixed point (3,3). \\[\\begin{bmatrix}-1&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&-3\\\\0&1&-3\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}-1&0&3\\\\0&2&-6\\\\0&0&1\\end{bmatrix}\\] \\[\\begin{bmatrix}1&0&3\\\\0&1&3\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}-1&0&3\\\\0&2&-6\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}-1&0&6\\\\0&2&-3\\\\0&0&1\\end{bmatrix}\\]",
      "So x' = 6 - x and y' = 2y - 3: A'(4,1), B'(2,1), C'(3,5). Check: (3,3) gives (3,3).",
      "<b>(iii) Comment</b>: the negative factor sx = -1 mirrors the triangle about the vertical line x = 3 (A and B change sides), and sy = 2 makes it twice as tall: from height 2 (y from 2 to 4) to height 4 (y from 1 to 5). So it is a scaling and a reflection together."
     ],
     "fig": [
      "cg-5-fixed"
     ],
     "figAt": {
      "cg-5-fixed": 4
     },
     "figH": {
      "cg-5-fixed": "Scale about (3,3): the red point never moves"
     }
    },
    {
     "h": "Solved: a sequence on the unit square",
     "pts": [
      "<b>Sheet 4, Q2</b>: R(90) T(0,1) R(90) T(2,0) on a unit square at the origin. Draw the four positions, write the matrix for each position, and give the matrix of the entire sequence. The figure of the sheet goes START, T(2,0), R(90), T(0,1), R(90), so T(2,0) is applied <b>first</b>: the printed list is the matrix product, read from right to left.",
      "<b>Position 1</b>, T(2,0): \\[M_1=\\begin{bmatrix}1&0&2\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\] <b>Position 2</b>, then R(90): \\[\\footnotesize M_2=\\begin{bmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&2\\\\0&1&0\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}0&-1&0\\\\1&0&2\\\\0&0&1\\end{bmatrix}\\]",
      "<b>Position 3</b>, then T(0,1): \\[\\footnotesize M_3=\\begin{bmatrix}1&0&0\\\\0&1&1\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}0&-1&0\\\\1&0&2\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}0&-1&0\\\\1&0&3\\\\0&0&1\\end{bmatrix}\\] This is the full answer when the question stops after three steps (Final 2023/2024 asks T(2,0), R(90), T(0,1)).",
      "<b>Position 4</b>, then R(90) again. The entire sequence: \\[M=\\begin{bmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}0&-1&0\\\\1&0&3\\\\0&0&1\\end{bmatrix}\\] \\[=\\begin{bmatrix}-1&0&-3\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\] The two rotations add up to 180°, so the 2×2 part is -1, 0, 0, -1.",
      "<b>Which step is first? The arrows of the figure decide.</b> Both papers say \"the following sequence\", but they print it in opposite directions. <b>Sheet 4</b> prints R(90) T(0,1) R(90) T(2,0): this is the matrix product, so the <b>last</b> name printed is done first. <b>Final 2023/2024</b> prints T(2,0) R(90) T(0,1): this is the time order, so the <b>first</b> name printed is done first. The figures prove it: in both, the first arrow after START is T(2,0).",
      "<b>Method</b>: (1) follow the arrows from START and number the steps. (2) Write the matrices from right to left, step 1 at the far right. Final: \\[M=T(0,1)\\,R(90)\\,T(2,0)\\] Sheet: \\[M=R(90)\\,T(0,1)\\,R(90)\\,T(2,0)\\] (3) Compare with the drawing. If you copy the list of the final as a product you get \\[T(2,0)\\,R(90)\\,T(0,1)=\\begin{bmatrix}0&-1&1\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\] which puts the square back on its start place, but the figure shows it at x from -1 to 0 and y from 3 to 4. So that reading is wrong. If a question has no figure and no word like \"then\", write your assumption first, for example \"T(2,0) is applied first\". ‡",
      "<b>Quick check</b>: multiply M by one corner. \\[\\begin{bmatrix}-1&0&-3\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\1\\\\1\\end{bmatrix}=\\begin{bmatrix}-4\\\\-1\\\\1\\end{bmatrix}\\] It is the third corner of position 4."
     ],
     "table": [
      [
       "Position",
       "Corners, starting from (0,0) (1,0) (1,1) (0,1)"
      ],
      [
       "1: after T(2,0)",
       "(2,0) (3,0) (3,1) (2,1)"
      ],
      [
       "2: after R(90)",
       "(0,2) (0,3) (-1,3) (-1,2)"
      ],
      [
       "3: after T(0,1)",
       "(0,3) (0,4) (-1,4) (-1,3)"
      ],
      [
       "4: after R(90)",
       "(-3,0) (-4,0) (-4,-1) (-3,-1)"
      ]
     ],
     "fig": [
      "cg-5-square"
     ],
     "figAt": {
      "cg-5-square": 5
     },
     "figH": {
      "cg-5-square": "The same square, two ways of printing the sequence"
     }
    },
    {
     "h": "Solved: write the matrix from a drawing",
     "pts": [
      "<b>The question</b> (solved problems sheet and Final 2022/2023): four drawings, each with a vector a and its image. Write the matrix in 2D homogeneous coordinates for each.",
      "<b>1) rotate(60°)</b>: \\[\\begin{bmatrix}0.5&-0.866&0\\\\0.866&0.5&0\\\\0&0&1\\end{bmatrix}\\] because cos 60° = 0.5 and sin 60° = 0.866.",
      "<b>2) translate(2,2)</b>: \\[\\begin{bmatrix}1&0&2\\\\0&1&2\\\\0&0&1\\end{bmatrix}\\]",
      "<b>3) shear-x(2)</b>: \\[\\begin{bmatrix}1&2&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\] ‡ The sheet prints 1 as the last entry of the first row. It must be 0: with a 1 there, the drawing would also move one unit to the right.",
      "<b>4) scale(2,2)</b>: \\[\\begin{bmatrix}2&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\]",
      "<b>How to recognise a drawing</b>: same length but another direction = rotation; parallel copy in another place = translation; one side fixed and the rest slides = shear; same direction but longer or shorter = scale; upside down or left to right = reflection."
     ]
    },
    {
     "h": "From the course book: linear transformations and decomposition",
     "pts": [
      "<b>Linear transformation</b>: takes in a 2-vector and produces another 2-vector by a simple matrix multiplication. \\[\\begin{bmatrix}a&b\\\\d&e\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}a \\,x +b \\,y\\\\d \\,x +e \\,y\\end{bmatrix}\\] The book draws a clock as a set of points: scale(0.5, 0.5) halves it; scale(0.5, 1.5) makes the square outline a rectangle and the circular face an ellipse; a shear makes the outline a parallelogram and the face an ellipse.",
      "<b>Shear as a tilt</b>: shear-x(1) turns vertical lines into 45° lines leaning to the right. Tilting the vertical axis clockwise by φ, and the horizontal axis counterclockwise by φ: \\[\\begin{bmatrix}1&\\tan\\phi\\\\0&1\\end{bmatrix}\\qquad\\begin{bmatrix}1&0\\\\\\tan\\phi&1\\end{bmatrix}\\]",
      "<b>Rotation matrices are orthogonal</b>: each row has norm 1 and the rows are orthogonal. The columns are where (1,0) and (0,1) go. Clockwise 30° is a rotation by -30°: \\[\\begin{bmatrix}0.866&0.5\\\\-0.5&0.866\\end{bmatrix}\\]",
      "<b>Order matters, with numbers</b>. Scale y by one half, then rotate 45° (M = RS, right side first): \\[\\begin{bmatrix}0.707&-0.707\\\\0.707&0.707\\end{bmatrix}\\begin{bmatrix}1&0\\\\0&0.5\\end{bmatrix}\\] \\[\\approx\\begin{bmatrix}0.707&-0.353\\\\0.707&0.353\\end{bmatrix}\\] Rotate first, then scale: \\[\\begin{bmatrix}1&0\\\\0&0.5\\end{bmatrix}\\begin{bmatrix}0.707&-0.707\\\\0.707&0.707\\end{bmatrix}\\] \\[\\approx\\begin{bmatrix}0.707&-0.707\\\\0.353&0.353\\end{bmatrix}\\]",
      "<b>Scaling along a tilted axis</b> is rotate, scale, rotate back, written \\(RSR^T\\). rotate(-45°) scale(1.5, 1) rotate(45°) gives \\[\\begin{bmatrix}1.25&-0.25\\\\-0.25&1.25\\end{bmatrix}\\]",
      "<b>Decomposition</b> = taking a transformation apart into simpler pieces. A <b>symmetric</b> matrix is always \\(A=RSR^T\\) (eigenvalue decomposition): the columns of R are the eigenvectors, the diagonal of S holds the eigenvalues. It is a scale along perpendicular axes that are not the coordinate axes. Example: \\[\\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}\\] = rotate(31.7°) scale(2.618, 0.382) rotate(-31.7°).",
      "<b>SVD</b> (singular value decomposition): <b>any</b> 2D matrix can be written as rotation, scale, rotation. Book example: shear-x(1) = rotate(31.7°) scale(1.618, 0.618) rotate(-58.3°), so the circle must become an ellipse."
     ],
     "fig": [
      "cg-5-svd"
     ],
     "figAt": {
      "cg-5-svd": 6
     },
     "figH": {
      "cg-5-svd": "Rotate, scale, rotate: how the circle becomes an ellipse"
     }
    }
   ],
   "cards": [
    [
     "When are two matrices compatible for multiplication?",
     "Only if the number of columns in the first equals the number of rows in the second. (m × n)(n × p) gives m × p."
    ],
    [
     "Geometric transformations: definition",
     "Functions that map points from one place to another. Applied to drawing primitives (lines, triangles) and pixel coordinates of an image."
    ],
    [
     "Six uses of transformations in computer graphics",
     "Map points between coordinate systems; change the shape of objects; position objects in a scene; create multiple copies; projection for virtual cameras; animations."
    ],
    [
     "Types of transformations and what each preserves",
     "Rigid body: distances. Similarity: angles. Affine: parallel lines. Projective: lines remain lines. Non-linear: lines become curves."
    ],
    [
     "The basic geometric transformations",
     "Translation, rotation and scaling. Then: reflection and shearing."
    ],
    [
     "Translation: definition and equations",
     "Changing the position of an object in a straight-line path. x' = x + tx, y' = y + ty."
    ],
    [
     "Scaling: definition and equations",
     "Changes the size of an object. x' = x . sx, y' = y . sy. Uniform when sx = sy."
    ],
    [
     "Rotation: equations and positive direction",
     "x' = x cos θ - y sin θ, y' = x sin θ + y cos θ. Positive is counterclockwise."
    ],
    [
     "Point before and after rotation in polar form",
     "Before: x = r cos φ, y = r sin φ. After: x' = r cos(φ + θ), y' = r sin(φ + θ)."
    ],
    [
     "Homogeneous coordinates: what and why",
     "Three values (x, y, 1) for a 2D point. With 3 × 3 matrices, translation becomes a matrix multiplication like scaling and rotation."
    ],
    [
     "3 × 3 translation matrix",
     "\\[\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\]"
    ],
    [
     "3 × 3 scaling and rotation matrices",
     "\\[\\begin{bmatrix}s_x&0&0\\\\0&s_y&0\\\\0&0&1\\end{bmatrix}\\]\\[\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Reflection: definition and angle",
     "Produces a mirror image of an object. Obtained by rotating the object 180 degrees about the reflection axis."
    ],
    [
     "Reflection rules: x axis, y axis, origin, line y = x",
     "(x, -y); (-x, y); (-x, -y); (y, x)"
    ],
    [
     "Shear: definition",
     "Distorts the shape of an object as if it were composed of internal layers that had been caused to slide over each other. Also termed skewing. ‡"
    ],
    [
     "Shear matrices in x and in y",
     "\\[\\begin{bmatrix}1&sh_x&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\]\\[\\begin{bmatrix}1&0&0\\\\sh_y&1&0\\\\0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Composite matrix: where does the first transformation go?",
     "At the far right, just before the point. T, then S, then R: \\(M=R\\,S\\,T\\)."
    ],
    [
     "Two translations, two scales, two rotations in sequence",
     "Translations add, scales multiply, rotations add (their angles)."
    ],
    [
     "Rotation about a pivot (xr, yr)",
     "\\[M=T(x_r,y_r)\\,R(\\theta)\\,T(-x_r,-y_r)\\]"
    ],
    [
     "Scaling about a fixed point (xf, yf)",
     "\\[M=T(x_f,y_f)\\,S(s_x,s_y)\\,T(-x_f,-y_f)\\]\\[\\begin{bmatrix}s_x&0&x_f \\,(1-s_x)\\\\0&s_y&y_f \\,(1-s_y)\\\\0&0&1\\end{bmatrix}\\]"
    ]
   ],
   "qa": [
    [
     "A line object is to be rotated around point P = (2, 2) by angle 90°. Write down the steps and the matrix representing the entire sequence of the transformations.",
     "Steps: (1) translate by (-2, -2) so that P is at the origin; (2) rotate by 90° about the origin, cos 90° = 0, sin 90° = 1; (3) translate back by (2, 2). \\[M=\\begin{bmatrix}1&0&2\\\\0&1&2\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\] times \\[\\begin{bmatrix}1&0&-2\\\\0&1&-2\\\\0&0&1\\end{bmatrix}\\] The last two give \\[\\begin{bmatrix}0&-1&2\\\\1&0&-2\\\\0&0&1\\end{bmatrix}\\] and the total is \\[M=\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\] Check: (2, 2) stays (2, 2).",
     "Lecture: solved problems, Final Summer 2023/2024"
    ],
    [
     "Suppose we have the sequence R(90) T(0,1) R(90) T(2,0) on a unit square at the origin. Give the positions, the matrix for each position and the matrix of the entire sequence.",
     "The arrows of the figure start with T(2,0), so the printed list is the matrix product and T(2,0), at the far right, is applied first. \\[M_1=\\begin{bmatrix}1&0&2\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\] corners (2,0) (3,0) (3,1) (2,1). \\[\\footnotesize M_2=\\begin{bmatrix}0&-1&0\\\\1&0&2\\\\0&0&1\\end{bmatrix}\\] corners (0,2) (0,3) (-1,3) (-1,2). \\[M_3=\\begin{bmatrix}0&-1&0\\\\1&0&3\\\\0&0&1\\end{bmatrix}\\] corners (0,3) (0,4) (-1,4) (-1,3). Entire sequence: \\[M_4=\\begin{bmatrix}-1&0&-3\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\] corners (-3,0) (-4,0) (-4,-1) (-3,-1).",
     "Sheet 4"
    ],
    [
     "Write a transformation matrix for the figure: A(-2,4), B(2,3), C(-1,1) become A'(-2,-4), B'(2,-3), C'(-1,-1).",
     "x stays and y changes its sign, so it is a reflection about the x axis (y = 0): \\[\\begin{bmatrix}1&0&0\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\]",
     "Sheet 4"
    ],
    [
     "Triangle A(2,2), B(4,2), C(3,4): (i) rotate by 90° with pivot (2,2); (ii) scale by sx = -1, sy = 2 with fixed point (3,3); (iii) comment on the results.",
     "(i) \\[M=\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\] A'(2,2), B'(2,4), C'(0,3). (ii) M = T(3,3) S(-1,2) T(-3,-3): \\[M=\\begin{bmatrix}-1&0&6\\\\0&2&-3\\\\0&0&1\\end{bmatrix}\\] A'(4,1), B'(2,1), C'(3,5). (iii) The rotated triangle has the same size and shape and turns around A. The scaled one is mirrored about x = 3 (because of -1) and is twice as tall (because of 2).",
     "Sheet 4"
    ],
    [
     "Translate the triangle A(2,3), B(3,3), C(5,5) by tx = 3 and ty = 1.",
     "Multiply each vertex by the same matrix: \\[\\begin{bmatrix}1&0&3\\\\0&1&1\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}5\\\\4\\\\1\\end{bmatrix}\\] In the same way B' = (6, 4) and C' = (8, 6).",
     "Lecture: solved problems"
    ],
    [
     "Derive the rotation equations of a point (x, y) about the origin by an angle θ.",
     "Let the point be at distance r and angle φ: \\(x=r\\cos\\phi,\\ y=r\\sin\\phi\\). After the rotation: \\[x'=r\\cos(\\phi+\\theta)\\] \\[=r\\cos\\phi\\cos\\theta-r\\sin\\phi\\sin\\theta\\] \\[=x\\cos\\theta-y\\sin\\theta\\] \\[y'=r\\sin(\\phi+\\theta)\\] \\[=r\\cos\\phi\\sin\\theta+r\\sin\\phi\\cos\\theta\\] \\[=x\\sin\\theta+y\\cos\\theta\\]"
    ],
    [
     "Why do we use homogeneous coordinates in 2D transformations?",
     "Scaling and rotation are matrix multiplications but translation is an addition. If we add a third value 1 to the point and use 3 × 3 matrices, translation becomes a multiplication too. Then any sequence of transformations can be multiplied into one matrix that is applied to every point."
    ],
    [
     "A triangle is to be scaled about a fixed point (xf, yf). Write the steps and the composite matrix.",
     "(1) Translate so that the fixed point coincides with the origin. (2) Scale with respect to the origin. (3) Use the inverse translation to return the object. \\[M=T(x_f,y_f)\\,S(s_x,s_y)\\,T(-x_f,-y_f)\\] \\[M=\\begin{bmatrix}s_x&0&x_f \\,(1-s_x)\\\\0&s_y&y_f \\,(1-s_y)\\\\0&0&1\\end{bmatrix}\\]"
    ]
   ],
   "quiz": [
    {
     "q": "The triangle A(2,3), B(3,3), C(5,5) is translated by tx = 3 and ty = 1. Where is the vertex C?",
     "o": [
      [
       "(6, 8)",
       "The distances are exchanged: 3 was added to y and 1 to x. tx belongs to x."
      ],
      [
       "(15, 5)",
       "This multiplies the coordinates, which is scaling. Translation adds the distances."
      ],
      [
       "(8, 6)",
       "Correct. x' = 5 + 3 = 8 and y' = 5 + 1 = 6, using the matrix with 3 and 1 in the last column."
      ],
      [
       "(2, 4)",
       "The distances were subtracted. That is the translation back by (-3, -1)."
      ]
     ],
     "a": 2,
     "src": "Sheet: solved problems"
    },
    {
     "q": "The point p = (1, 0) is rotated by 45° anticlockwise about the origin. Find its new coordinates.",
     "o": [
      [
       "\\((\\frac{1}{\\sqrt2},\\frac{1}{\\sqrt2})\\)",
       "Correct. The first column of the rotation matrix is \\((\\cos45^\\circ,\\sin45^\\circ)\\), and both are \\(1/\\sqrt2\\approx0.707\\)."
      ],
      [
       "\\((\\frac{1}{\\sqrt2},-\\frac{1}{\\sqrt2})\\)",
       "This is the clockwise rotation, by -45°. Anticlockwise takes the point above the x axis."
      ],
      [
       "(0, 1)",
       "This is a rotation by 90° (π/2), the wrong radian value that the sheet prints for 45°."
      ],
      [
       "(1, 1)",
       "Its distance from the origin is \\(\\sqrt2\\), but a rotation keeps the distance, which is 1 here."
      ]
     ],
     "a": 0,
     "src": "Sheet: solved problems"
    },
    {
     "q": "The unit square (0,0), (1,0), (0,1), (1,1) is sheared in x direction by 2. Where does the corner (1,1) go?",
     "o": [
      [
       "(1, 3)",
       "This is a shear in y direction: y + 2x. In x direction y does not change."
      ],
      [
       "(3, 1)",
       "Correct. x' = x + 2y = 1 + 2 = 3 and y' = y = 1."
      ],
      [
       "(2, 1)",
       "This is the image of the corner (0,1). For (1,1) the old x = 1 must be added too."
      ],
      [
       "(2, 2)",
       "This is uniform scaling by 2, which multiplies both coordinates."
      ]
     ],
     "a": 1,
     "src": "Sheet: solved problems"
    },
    {
     "q": "A line object is rotated around the point P = (2,2) by 90°. Which matrix represents the entire sequence?",
     "o": [
      [
       "\\(\\begin{bmatrix}0&-1&-4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\)",
       "This is T(-2,-2) R T(2,2): the two translations are exchanged. It does not keep (2,2) in place."
      ],
      [
       "\\(\\begin{bmatrix}0&1&0\\\\-1&0&4\\\\0&0&1\\end{bmatrix}\\)",
       "This rotates about (2,2) too, but by -90° (clockwise): the minus sign is in the wrong row."
      ],
      [
       "\\(\\begin{bmatrix}0&-1&2\\\\1&0&-2\\\\0&0&1\\end{bmatrix}\\)",
       "This is only R T(-2,-2). The last step, translating back by (2,2), is missing."
      ],
      [
       "\\(\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\)",
       "Correct. T(2,2) R(90) T(-2,-2): x' = 4 - y and y' = x, and (2,2) goes to itself."
      ]
     ],
     "a": 3,
     "src": "Sheet: solved problems"
    },
    {
     "q": "For the sequence R(90) T(0,1) R(90) T(2,0), where T(2,0) is applied first, what is the matrix of the entire sequence?",
     "o": [
      [
       "\\(\\begin{bmatrix}-1&0&-3\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\)",
       "Correct. Two rotations of 90° make 180°, and the origin travels (2,0), (0,2), (0,3), (-3,0)."
      ],
      [
       "\\(\\begin{bmatrix}0&-1&0\\\\1&0&3\\\\0&0&1\\end{bmatrix}\\)",
       "This is the matrix after three steps. The last R(90) has not been applied yet."
      ],
      [
       "\\(\\begin{bmatrix}-1&0&2\\\\0&-1&1\\\\0&0&1\\end{bmatrix}\\)",
       "This just writes the translations (2,0) and (0,1) next to a 180° turn. The rotations also turn the earlier translations."
      ],
      [
       "\\(\\begin{bmatrix}-1&0&3\\\\0&-1&0\\\\0&0&1\\end{bmatrix}\\)",
       "The sign is lost: rotating the point (0,3) by 90° gives (-3,0), not (3,0)."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "In a figure A(-2,4), B(2,3), C(-1,1) become A'(-2,-4), B'(2,-3), C'(-1,-1). Which transformation is it?",
     "o": [
      [
       "Reflection about the y axis",
       "That would change the sign of x: A would go to (2,4). Here x does not change."
      ],
      [
       "Reflection about the origin",
       "That changes both signs: A would go to (2,-4). Here only y changes."
      ],
      [
       "Reflection about the x axis",
       "Correct. x stays and y changes its sign, so the diagonal of the matrix is 1, -1, 1."
      ],
      [
       "Translation by (0, -8)",
       "It fits A only (4 - 8 = -4). B would go to (2,-5), not (2,-3)."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "The triangle A(2,2), B(4,2), C(3,4) is rotated by 90° with pivot point (2,2). Where is C?",
     "o": [
      [
       "(-4, 3)",
       "This is the rotation about the origin, (-y, x). The pivot (2,2) was ignored."
      ],
      [
       "(0, 3)",
       "Correct. The matrix about (2,2) gives x' = 4 - y = 4 - 4 = 0 and y' = x = 3."
      ],
      [
       "(4, 1)",
       "This is a rotation by -90°, clockwise. A positive angle is counterclockwise."
      ],
      [
       "(-2, 1)",
       "This is the point after steps 1 and 2 only: (1,2) turned to (-2,1). It must be translated back by (2,2)."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "The triangle A(2,2), B(4,2), C(3,4) is scaled by sx = -1 and sy = 2 with fixed point (3,3). Where is C?",
     "o": [
      [
       "(-3, 8)",
       "This is the scaling about the origin: (-1·3, 2·4). The fixed point was not used."
      ],
      [
       "(0, 2)",
       "This is C after steps 1 and 2. It is still near the origin and must be translated back by (3,3)."
      ],
      [
       "(3, 4)",
       "C is on the line x = 3, so its x stays, but y is 1 above the fixed point and must become 2 above."
      ],
      [
       "(3, 5)",
       "Correct. x' = 6 - 3 = 3 and y' = 2·4 - 3 = 5."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "A is 2×2, B is 3×1, C is 3×3 and E is 1×3. Which product is possible?",
     "o": [
      [
       "EC",
       "Correct. E has 3 columns and C has 3 rows, so the result is 1×3."
      ],
      [
       "CE",
       "C has 3 columns but E has only 1 row. The reversed product EC is the possible one."
      ],
      [
       "BA",
       "B has 1 column but A has 2 rows, so they are not compatible."
      ],
      [
       "AE",
       "A has 2 columns but E has 1 row, so they are not compatible."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "We first translate a point by \\(T_{3,1}\\), then scale it by \\(S_{2,2}\\), then rotate it by \\(R_{30}\\). Which composite matrix is right for column vectors?",
     "o": [
      [
       "\\(M=T_{3,1}\\,S_{2,2}\\,R_{30}\\)",
       "Read from the right this rotates first and translates last: the reverse of the question."
      ],
      [
       "\\(M=S_{2,2}\\,R_{30}\\,T_{3,1}\\)",
       "The translation is first, but then it rotates before it scales. The required order is scale, then rotate."
      ],
      [
       "\\(M=R_{30}\\,S_{2,2}\\,T_{3,1}\\)",
       "Correct. The first transformation stands at the far right, just before the point."
      ],
      [
       "\\(M=R_{30}\\,T_{3,1}\\,S_{2,2}\\)",
       "Here the scaling is done first, so the translation (3,1) would not be scaled."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Which transformation preserves parallel lines but, in general, changes angles?",
     "o": [
      [
       "Rotation",
       "A rotation is a rigid body transformation: it keeps distances and angles."
      ],
      [
       "Non-uniform scaling",
       "Correct. It is affine: parallel lines stay parallel, but the angles of a tilted shape change."
      ],
      [
       "Uniform scaling",
       "It is a similarity transformation, so all angles are preserved."
      ],
      [
       "Bending",
       "It is non-linear: lines become curves, so even parallel lines are not preserved."
      ]
     ],
     "a": 1
    },
    {
     "q": "The point (2, 3) is rotated by 90° about the origin. Where does it go?",
     "o": [
      [
       "(3, -2)",
       "This is the clockwise result, (y, -x), for -90°."
      ],
      [
       "(3, 2)",
       "This exchanges x and y, which is the reflection about y = x."
      ],
      [
       "(-2, -3)",
       "This is the result of 180°, where both signs change."
      ],
      [
       "(-3, 2)",
       "Correct. x' = -y = -3 and y' = x = 2, because cos 90° = 0 and sin 90° = 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "The point (4, -1) is reflected about the line y = x. What is its image?",
     "o": [
      [
       "(-1, 4)",
       "Correct. This reflection exchanges the two coordinates and changes no sign."
      ],
      [
       "(1, -4)",
       "This exchanges the coordinates and also changes both signs: that is the reflection about y = -x."
      ],
      [
       "(4, 1)",
       "This is the reflection about the x axis, where only y changes its sign."
      ],
      [
       "(-4, -1)",
       "This is the reflection about the y axis, where only x changes its sign."
      ]
     ],
     "a": 0
    },
    {
     "q": "The point (2, 1) is first translated by T(1, 2) and then scaled about the origin by S(3, 3). What is the result?",
     "o": [
      [
       "(7, 5)",
       "This scales first, (6,3), and then translates. The order matters."
      ],
      [
       "(6, 3)",
       "This only scales the original point (2,1). The translation by (1,2) was forgotten."
      ],
      [
       "(9, 9)",
       "Correct. After the translation it is (3,3), and then both coordinates are multiplied by 3."
      ],
      [
       "(6, 6)",
       "This adds 3 to both coordinates of (3,3). Scaling multiplies by the factor, it does not add."
      ]
     ],
     "a": 2
    },
    {
     "q": "True or False: R(30) followed by T(4, 0) gives the same matrix as T(4, 0) followed by R(30).",
     "o": [
      [
       "True",
       "Matrix multiplication is not commutative. In the second order the rotation also turns the translation (4,0)."
      ],
      [
       "False",
       "Correct. The first keeps (4,0) in the last column; the second gives (4 cos 30°, 4 sin 30°) = (3.46, 2)."
      ]
     ],
     "a": 1
    },
    {
     "q": "An object is rotated about the origin by 35° and then by 25°. Which single transformation does the same?",
     "o": [
      [
       "A rotation by 875°",
       "The angles were multiplied. Only the factors of two scales multiply."
      ],
      [
       "A rotation by 60°",
       "Correct. Two rotations about the same point add: \\(R(\\theta_2)R(\\theta_1)=R(\\theta_1+\\theta_2)\\)."
      ],
      [
       "A rotation by 10°",
       "The angles were subtracted, as if the second rotation were clockwise."
      ],
      [
       "It cannot be one matrix",
       "Any sequence of such transformations can be multiplied into one matrix."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which matrix doubles the size of an object about the fixed point (1, 4)?",
     "o": [
      [
       "\\(\\begin{bmatrix}2&0&1\\\\0&2&4\\\\0&0&1\\end{bmatrix}\\)",
       "This is T(1,4) S(2,2) without the first translation. It sends (1,4) to (3,12)."
      ],
      [
       "\\(\\begin{bmatrix}2&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\)",
       "This doubles about the origin, so (1,4) moves to (2,8) and is not fixed."
      ],
      [
       "\\(\\begin{bmatrix}2&0&-2\\\\0&2&-8\\\\0&0&1\\end{bmatrix}\\)",
       "This is S(2,2) T(-1,-4) only. The translation back by (1,4) is missing."
      ],
      [
       "\\(\\begin{bmatrix}2&0&-1\\\\0&2&-4\\\\0&0&1\\end{bmatrix}\\)",
       "Correct. The last column is xf(1 - sx) = -1 and yf(1 - sy) = -4, and (1,4) goes to itself."
      ]
     ],
     "a": 3
    },
    {
     "q": "Why is a third value 1 added to a 2D point in homogeneous coordinates?",
     "o": [
      [
       "So that a translation can be written as a matrix multiplication",
       "Correct. With 3×3 matrices the distances in the last column are multiplied by this 1 and added to x and y."
      ],
      [
       "To store the depth z of the point",
       "The third value is not a depth: a 2D point has no z. A 3D point needs a fourth value for the same reason."
      ],
      [
       "Because a rotation cannot be written as a 2×2 matrix",
       "Rotation has a normal 2×2 matrix. Translation is the one that does not."
      ],
      [
       "To keep the area of the object constant",
       "The third value has no effect on area. Scaling still changes the area in homogeneous coordinates."
      ]
     ],
     "a": 0
    },
    {
     "q": "A translation is applied to an object by",
     "o": [
      [
       "Repositioning it along with circular path",
       "Moving along a circular path is rotation: \"rotation is the transformation along circular paths\" on the slides."
      ],
      [
       "Repositioning it along with straight line path",
       "Correct. Translation adds the same (tx, ty) to every point, so the object moves along a straight line from one position to another, without changing size or direction. (L5, Translation)"
      ],
      [
       "Changing its size",
       "Changing the size is scaling (multiply by sx and sy). Translation keeps the size as it is."
      ],
      [
       "All of the mentioned",
       "The circular path is rotation, so not every choice in the list describes a translation."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "The transformation that is used to alter the size of an object is",
     "o": [
      [
       "Reflection",
       "Reflection gives the mirror image of the object; its size stays the same, only the side changes."
      ],
      [
       "Rotation",
       "Rotation turns the object around a point by an angle; all lengths stay the same."
      ],
      [
       "Translation",
       "Translation only moves the object to a new position; nothing in its size changes."
      ],
      [
       "Scaling",
       "Correct. \"A scaling transformation changes the size of an object\": every x is multiplied by sx and every y by sy. (L5, Scaling)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "In a 2D reflection transformation, by how much angle is the object rotated?",
     "o": [
      [
       "45 degree",
       "A 45 degree turn leaves the shape half way out of the plane; it does not land on the mirror image."
      ],
      [
       "90 degree",
       "After 90 degrees the shape stands on its edge; only a turn of 180 degrees reaches the other side of the axis."
      ],
      [
       "180 degree",
       "Correct. The slides say the reflection is obtained by rotating the object 180 degrees about the reflection axis. (L5, Reflection) The turn is about the mirror line itself, out of the plane, so it is not an ordinary 2D rotation. ‡"
      ],
      [
       "360 degree",
       "A 360 degree turn brings the object back to where it started, so there would be no reflection at all."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "If a '3 x 3' matrix shears in X direction, how many elements of it are '1'?",
     "o": [
      [
       "2",
       "The 2 x 2 shear matrix has two ones, but the homogeneous 3 x 3 matrix has one more 1 in the last corner."
      ],
      [
       "3",
       "Correct. The x-shear matrix is [1 shx 0; 0 1 0; 0 0 1]. The three elements on the diagonal are 1, one element is the shear value and the other five are 0. (L5, Shearing in x direction)"
      ],
      [
       "6",
       "Only the diagonal holds ones. Six ones would leave just three places, but five elements must be 0."
      ],
      [
       "5",
       "Five is the number of zeros in this matrix, not the number of ones."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "The original coordinates of the point in polar coordinates are",
     "o": [
      [
       "X'=r cos(Φ+Ɵ) and Y'=r cos(Φ+Ɵ)",
       "Y uses the sine of the angle, not the cosine. With this pair x and y would always be equal."
      ],
      [
       "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ+Ɵ)",
       "Correct. This is the only pair with cosine for x and sine for y at the same angle Φ + Ɵ, as on the slide. (L5, Analysis of 2D rotation) Strictly these are the coordinates after the rotation: the original point is x = r cosΦ, y = r sinΦ, which no option gives."
      ],
      [
       "X'=r cos(Φ-Ɵ) and Y'=r cos(Φ-Ɵ)",
       "Two mistakes: Y needs the sine, and Φ - Ɵ would be a clockwise rotation, while positive is counterclockwise."
      ],
      [
       "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ-Ɵ)",
       "The two coordinates of one point must use the same angle; here x uses Φ + Ɵ but y uses Φ - Ɵ."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "The basic geometric transformations are",
     "o": [
      [
       "Translation",
       "Translation is a basic one, but rotation and scaling are basic too, so this choice alone is not complete."
      ],
      [
       "Rotation",
       "Rotation is a basic one, but translation and scaling are basic too, so this choice alone is not complete."
      ],
      [
       "Scaling",
       "Scaling is a basic one, but translation and rotation are basic too, so this choice alone is not complete."
      ],
      [
       "All of the mentioned",
       "Correct. Translation, scaling and rotation are the three basic transformations; reflection and shearing come after them. (L5, 2D transformations)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "The transformations that produces a parallel mirror image of an object are called",
     "o": [
      [
       "Scaling",
       "Scaling makes the object bigger or smaller; with positive factors it never gives a mirror image."
      ],
      [
       "Reflection",
       "Correct. A reflection produces the mirror image of the object about an axis, for example x' = x, y' = -y about the x axis. (L5, Reflection)"
      ],
      [
       "Translation",
       "Translation moves the object in a straight line and keeps its direction, so left stays left."
      ],
      [
       "Rotation",
       "Rotation turns the object around a point. The order of its corners stays the same, unlike a mirror image."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Shearing is also termed as ______",
     "o": [
      [
       "Selecting",
       "Selecting means choosing an object. It changes no coordinate, so it is not a transformation."
      ],
      [
       "Sorting",
       "Sorting puts items in order. In this course it appears only in polygon filling, not in transformations."
      ],
      [
       "Scaling",
       "Scaling is another transformation: it changes the size, while a shear slants the shape."
      ],
      [
       "Skewing",
       "Correct. Shearing pushes the points sideways in proportion to the other coordinate, so a square leans into a parallelogram; this is also called skewing. ‡ (L5, Shearing)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Reflection about the line y=0, the axis, is accomplished with the transformation matrix with how many elements as '0'?",
     "o": [
      [
       "8",
       "Eight zeros leave one element only. The matrix needs 1, -1 and 1 on its diagonal."
      ],
      [
       "6",
       "Correct. The line y = 0 is the x axis, and the matrix is [1 0 0; 0 -1 0; 0 0 1]. Only the three diagonal elements are not zero, so 9 - 3 = 6 zeros. (L5, Reflection about X)"
      ],
      [
       "4",
       "Four zeros would leave five other elements, but a reflection about an axis has only the three on the diagonal."
      ],
      [
       "9",
       "Nine zeros is the zero matrix, which sends every point to the origin and is not a reflection."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "To generate a rotation transformation, we must specify",
     "o": [
      [
       "Rotation angle Ɵ",
       "Correct. The rotation matrix [cosƟ -sinƟ; sinƟ cosƟ] is built from the angle: \"rotation angle determines the amount of rotation for each vertex\". (L5, Analysis of 2D rotation) A pivot point is also needed when it is not the origin."
      ],
      [
       "Distances dx and dy",
       "These are the values of a translation: they say how far to move the object in x and in y."
      ],
      [
       "Rotation distance",
       "A rotation is measured by an angle, not by a distance; points far from the centre travel further with the same angle."
      ],
      [
       "All of the mentioned",
       "dx and dy belong to translation, so not all the choices describe a rotation."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer, Exam 2023/24"
    }
   ]
  },
  {
   "n": 6,
   "title": "3D Transformations",
   "notes": [
    {
     "h": "3D transformations: what, why and which",
     "pts": [
      "Transformations are a fundamental part of computer graphics. They are the movement of the object in the Cartesian plane.",
      "<b>Why we use them</b>: to position objects, to shape objects, to change viewing positions, and even how something is viewed. In simple words, for <b>(1) modeling</b> and <b>(2) viewing</b>.",
      "When the transformation takes place in 3D it is called a <b>3D transformation</b>. The methods are <b>extended from the two-dimensional methods by including the z coordinate</b>.",
      "This is straightforward for translation and scaling; <b>rotation is more difficult</b>, because in 3D we must also choose the rotation axis.",
      "The five transformations: translation, rotation, scaling, reflections, shearing. The slides group them as in the table."
     ],
     "table": [
      [
       "Simple transformations",
       "Complex & conjugate transformations"
      ],
      [
       "Translation",
       "Reflection"
      ],
      [
       "Rotation",
       "Shearing"
      ],
      [
       "Scaling",
       ""
      ]
     ],
     "fig": [
      "cg-6-box"
     ],
     "figAt": {
      "cg-6-box": 4
     },
     "figH": {
      "cg-6-box": "One box, five transformations: move it and watch the 4 × 4 matrix"
     }
    },
    {
     "h": "3D points and the 4 × 4 matrix",
     "pts": [
      "We consider points as <b>column vectors</b>. In homogeneous coordinates a 3D point has <b>4 components</b>: \\[P=\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}\\quad\\rightarrow\\quad P=\\begin{bmatrix}x\\\\y\\\\z\\\\1\\end{bmatrix}\\]",
      "<b>Why homogeneous</b>: we don't lose anything; the main advantage is that it is easier to <b>compose translation and rotation</b>; everything is matrix multiplication.",
      "3D transformations are represented by <b>4×4 matrices</b>: \\[M=\\begin{bmatrix}a&b&c&t_x\\\\d&e&f&t_y\\\\g&h&i&t_z\\\\0&0&0&1\\end{bmatrix}\\] The upper left 3×3 part does the rotation, scaling, reflection and shearing; the last column does the translation; the last row is always 0 0 0 1.",
      "The transformed point is \\(P'=M\\,P\\). For a sequence, the first transformation stands at the far right, exactly as in 2D."
     ]
    },
    {
     "h": "Coordinate systems, planes and axes",
     "pts": [
      "<b>Left hand coordinate system</b> (the slide figure): thumb = +x, index finger = +y, middle finger = +z of the left hand; z points away from the viewer, into the screen.",
      "<b>Right hand coordinate system</b>: the same with the right hand; z points out of the screen, toward the viewer ‡. The figures of the rotation slides and of the book are drawn this way.",
      "<b>Translate the words of the question</b>: the rotation \"in the x-y plane\" is about the axis that is <b>missing</b> from the name, z. The reflection \"with respect to the y-z plane\" changes the sign of the coordinate that is missing, x."
     ],
     "table": [
      [
       "The question says",
       "Rotation about",
       "Reflection changes"
      ],
      [
       "x-y plane",
       "z axis",
       "z to -z"
      ],
      [
       "y-z plane",
       "x axis",
       "x to -x"
      ],
      [
       "z-x plane",
       "y axis",
       "y to -y"
      ]
     ],
     "fig": [
      "cg-6-planes"
     ],
     "figAt": {
      "cg-6-planes": 2
     },
     "figH": {
      "cg-6-planes": "Find the missing letter"
     }
    },
    {
     "h": "3D translation",
     "pts": [
      "<b>Definition</b>: moving of an object is called translation. An object is translated by transforming <b>each of the defining points</b> (each vertex) of the object.",
      "\\(P'=T\\cdot P\\): \\[\\begin{bmatrix}x'\\\\y'\\\\z'\\\\1\\end{bmatrix}=\\begin{bmatrix}1&0&0&t_x\\\\0&1&0&t_y\\\\0&0&1&t_z\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\z\\\\1\\end{bmatrix}\\] tx, ty, tz are the translation distances for the directions x, y, z and can be any real value.",
      "<b>Exam example</b> (three finals): P = (5, 7, 3), T = (-2, -1, 3). \\[\\begin{bmatrix}1&0&0&-2\\\\0&1&0&-1\\\\0&0&1&3\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}5\\\\7\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}3\\\\6\\\\6\\\\1\\end{bmatrix}\\] The answer is (3, 6, 6)."
     ],
     "formula": [
      "x' = x + tx",
      "y' = y + ty",
      "z' = z + tz"
     ]
    },
    {
     "h": "3D rotation about the coordinate axes",
     "pts": [
      "In general, rotations are specified by a <b>rotation axis and an angle</b>. In two dimensions there is only one choice of a rotation axis that leaves points in the plane.",
      "The easiest rotation axes are those that are <b>parallel to the coordinate axes</b>. Positive rotation angles produce <b>counterclockwise</b> rotations about a coordinate axis, if we are looking along the positive half of the axis toward the coordinate origin.",
      "<b>About z</b> (in the x-y plane), the same as 2D: \\[R_z(\\theta)=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>About x</b> (in the y-z plane): \\[R_x(\\theta)=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\theta&-\\sin\\theta&0\\\\0&\\sin\\theta&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>About y</b> (in the z-x plane): the minus sign is in the <b>third</b> row. \\[R_y(\\theta)=\\begin{bmatrix}\\cos\\theta&0&\\sin\\theta&0\\\\0&1&0&0\\\\-\\sin\\theta&0&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>Cyclic permutation</b>: the other rotations come from the z rotation by replacing \\[x\\rightarrow y\\rightarrow z\\rightarrow x\\] From z to x: put y for x and z for y. From z to y: put z for x and x for y.",
      "<b>Memory check</b>: the coordinate of the axis does not change, so its row and its column are those of the identity matrix."
     ],
     "formula": [
      "about z:  x' = x cos - y sin ,  y' = x sin + y cos ,  z' = z",
      "about x:  y' = y cos - z sin ,  z' = y sin + z cos ,  x' = x",
      "about y:  z' = z cos - x sin ,  x' = z sin + x cos ,  y' = y"
     ],
     "fig": [
      "cg-6-turn"
     ],
     "figAt": {
      "cg-6-turn": 6
     },
     "figH": {
      "cg-6-turn": "Turn the point (1, 2, 3) about x, y or z"
     }
    },
    {
     "h": "Solved: rotate (1, 2, 3) by 90° about each axis",
     "pts": [
      "<b>X axis</b>: x stays 1; y' = 2·0 - 3·1 = -3; z' = 2·1 + 3·0 = 2. \\[\\begin{bmatrix}1&0&0&0\\\\0&0&-1&0\\\\0&1&0&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}1\\\\-3\\\\2\\\\1\\end{bmatrix}\\]",
      "<b>Y axis</b>: x' = 3·1 + 1·0 = 3; y stays 2; z' = 3·0 - 1·1 = -1. \\[\\begin{bmatrix}0&0&1&0\\\\0&1&0&0\\\\-1&0&0&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}3\\\\2\\\\-1\\\\1\\end{bmatrix}\\] ‡ The sheet prints \"Znew = Yold cosθ - Xold sinθ\"; it must be <b>Zold</b> cosθ - Xold sinθ. Its result is right.",
      "<b>Z axis</b>: x' = 1·0 - 2·1 = -2; y' = 1·1 + 2·0 = 1; z stays 3. \\[\\begin{bmatrix}0&-1&0&0\\\\1&0&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}-2\\\\1\\\\3\\\\1\\end{bmatrix}\\]"
     ],
     "table": [
      [
       "Axis",
       "Equations with cos 90 = 0, sin 90 = 1",
       "New point"
      ],
      [
       "X",
       "x' = x, y' = -z, z' = y",
       "(1, -3, 2)"
      ],
      [
       "Y",
       "x' = z, y' = y, z' = -x",
       "(3, 2, -1)"
      ],
      [
       "Z",
       "x' = -y, y' = x, z' = z",
       "(-2, 1, 3)"
      ]
     ]
    },
    {
     "h": "3D scaling, about the origin and about a fixed point",
     "pts": [
      "<b>Definition</b>: scaling changes the size of an object. You either expand or compress its dimensions, by multiplying the original coordinates by the scaling factors.",
      "<b>About the origin</b>, \\(P'=S\\cdot P\\): \\[S=\\begin{bmatrix}s_x&0&0&0\\\\0&s_y&0&0\\\\0&0&s_z&0\\\\0&0&0&1\\end{bmatrix}\\] It changes the size <b>and repositions</b> the object relative to the coordinate origin.",
      "<b>Uniform scaling</b> (sx = sy = sz) preserves the original shape. If the factors are not all equal, the relative dimensions change (book).",
      "<b>About any fixed point</b>, three steps: (1) Translate the object so that the fixed point coincides with the origin. (2) Scale the object with respect to the origin. (3) Use the inverse translation of step 1 to return the object to its original position.",
      "\\[M=T(x_f,y_f,z_f)\\,S(s_x,s_y,s_z)\\,T(-x_f,-y_f,-z_f)\\] \\[M=\\begin{bmatrix}s_x&0&0&(1-s_x)\\,x_f\\\\0&s_y&0&(1-s_y)\\,y_f\\\\0&0&s_z&(1-s_z)\\,z_f\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>Example</b>: scale by 2 in all directions about (1, 2, 3). The last column is (1 - 2) times the point: -1, -2, -3. \\[\\begin{bmatrix}2&0&0&-1\\\\0&2&0&-2\\\\0&0&2&-3\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}1\\\\2\\\\3\\\\1\\end{bmatrix}\\] The fixed point stays.",
      "<b>Book: the homogeneous trick</b>. Uniform scaling by s can also be done by changing only the last coordinate: \\[\\begin{bmatrix}1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1/s\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\z\\\\1\\end{bmatrix}=\\begin{bmatrix}x\\\\y\\\\z\\\\1/s\\end{bmatrix}\\] The last number must be normalized to 1, so divide by 1/s: the point becomes (sx, sy, sz), that is s times (x, y, z)."
     ],
     "formula": [
      "x' = x . sx",
      "y' = y . sy",
      "z' = z . sz"
     ],
     "fig": [
      "cg-6-fixed"
     ],
     "figAt": {
      "cg-6-fixed": 5
     },
     "figH": {
      "cg-6-fixed": "Scale by 2 and keep one corner fixed"
     }
    },
    {
     "h": "3D reflection",
     "pts": [
      "Reflection in computer graphics is used to emulate <b>reflective objects like mirrors and shiny surfaces</b>. It may be in the x-y plane, the y-z plane or the z-x plane.",
      "<b>About the x-y plane</b>: x' = x, y' = y, z' = -z. \\[F_{xy}=\\begin{bmatrix}1&0&0&0\\\\0&1&0&0\\\\0&0&-1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>About the y-z plane</b>: x' = -x, y' = y, z' = z. \\[F_{yz}=\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>About the z-x plane</b>: x' = x, y' = -y, z' = z. \\[F_{zx}=\\begin{bmatrix}1&0&0&0\\\\0&-1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>About an axis</b>: equivalent to a <b>180° rotation about that axis</b>. About the z axis, for example, (x, y, z) goes to (-x, -y, z).",
      "‡ The slide also says that a reflection relative to a <b>plane</b> is equivalent to a 180 degree rotation. That is the exam wording, but no rotation inside 3D space changes only one sign: a plane reflection turns a right hand system into a left hand one.",
      "<b>Solved problem</b>: reflect the triangle A(3,4,1), B(6,4,2), C(5,6,3) on the XY plane. Only z changes: A'(3,4,-1), B'(6,4,-2), C'(5,6,-3). \\[\\begin{bmatrix}1&0&0&0\\\\0&1&0&0\\\\0&0&-1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}3\\\\4\\\\1\\\\1\\end{bmatrix}=\\begin{bmatrix}3\\\\4\\\\-1\\\\1\\end{bmatrix}\\]"
     ],
     "table": [
      [
       "Plane",
       "New point",
       "Diagonal of the matrix"
      ],
      [
       "x-y",
       "(x, y, -z)",
       "1, 1, -1, 1"
      ],
      [
       "y-z",
       "(-x, y, z)",
       "-1, 1, 1, 1"
      ],
      [
       "z-x",
       "(x, -y, z)",
       "1, -1, 1, 1"
      ]
     ],
     "fig": [
      "cg-6-mirror"
     ],
     "figAt": {
      "cg-6-mirror": 6
     },
     "figH": {
      "cg-6-mirror": "Six mirrors: three planes and three axes"
     }
    },
    {
     "h": "3D shearing",
     "pts": [
      "<b>Definition</b>: a transformation that distorts the shape of an object such that the transformed shape appears as if the object were composed of <b>internal layers that had been caused to slide over each other</b>. In 2D we shear relative to the x or y axis; in 3D also relative to the z axis.",
      "It modifies object shapes and is <b>useful for perspective projections</b>: for example to draw a cube (3D) on a screen (2D), alter the values of x and y by an amount proportional to the distance from z<sub>ref</sub>.",
      "<b>With respect to the z axis</b>: x and y change by an amount proportional to <b>z</b>; z is unchanged. Planes perpendicular to the z axis are shifted by an amount proportional to z. \\[SH_z=\\begin{bmatrix}1&0&sh_x&0\\\\0&1&sh_y&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>With respect to the x axis</b>: y and z change by an amount proportional to <b>x</b>. \\[SH_x=\\begin{bmatrix}1&0&0&0\\\\sh_y&1&0&0\\\\sh_z&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>With respect to the y axis</b>: x and z change by an amount proportional to <b>y</b>. \\[SH_y=\\begin{bmatrix}1&sh_x&0&0\\\\0&1&0&0\\\\0&sh_z&1&0\\\\0&0&0&1\\end{bmatrix}\\] The parameters can be any real values.",
      "‡ Be careful: in 2D \"shear in x direction\" means that x <b>changes</b>. In 3D \"shear with respect to the x axis\" means that x <b>stays</b> and the other two change.",
      "<b>Unit cube with shx = shy = 1</b> (z axis, slide figure): the face z = 0 stays; the face z = 1 slides by (1, 1). So (0,0,1) goes to (1,1,1) and (1,1,1) goes to (2,2,1).",
      "<b>Solved problem</b>: triangle A(0,0,0), B(1,1,2), C(1,1,3), shear in X axis with shy = 2, shz = 3. \\[\\begin{bmatrix}1&0&0&0\\\\2&1&0&0\\\\3&0&1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\1\\\\2\\\\1\\end{bmatrix}=\\begin{bmatrix}1\\\\3\\\\5\\\\1\\end{bmatrix}\\] \\[\\begin{bmatrix}1&0&0&0\\\\2&1&0&0\\\\3&0&1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\1\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}1\\\\3\\\\6\\\\1\\end{bmatrix}\\] Result: (0,0,0), (1,3,5), (1,3,6)."
     ],
     "table": [
      [
       "Shear w.r.t.",
       "x'",
       "y'",
       "z'"
      ],
      [
       "Z axis",
       "x + z.shx",
       "y + z.shy",
       "z"
      ],
      [
       "X axis",
       "x",
       "y + x.shy",
       "z + x.shz"
      ],
      [
       "Y axis",
       "x + y.shx",
       "y",
       "z + y.shz"
      ]
     ],
     "fig": [
      "cg-6-layers"
     ],
     "figAt": {
      "cg-6-layers": 6
     },
     "figH": {
      "cg-6-layers": "A shear is layers that slide"
     }
    },
    {
     "h": "The two-step exam matrix (1): rotate, then reflect",
     "pts": [
      "<b>Sheet 4 Q1, Final 2025/2026, Final Summer 2023/2024</b>: a point (x,y,z) is rotated by an angle θ around the origin in x-y plane. Then it is reflected with respect to y-z plane. Give the matrix at each step and the matrix of the entire sequence.",
      "<b>Step 1</b>: in the x-y plane = about z. <b>Step 2</b>: y-z plane, so x changes its sign. \\[R=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] \\[F=\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>Entire sequence</b>: the rotation is first, so it stands at the right, \\(M=F\\,R\\). \\[\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] \\[=\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "As equations: \\[x'=-x\\cos\\theta+y\\sin\\theta\\] \\[y'=x\\sin\\theta+y\\cos\\theta,\\qquad z'=z\\]",
      "<b>The usual mistake</b> is the order \\(R\\,F\\) (reflect first), which gives another matrix: \\[\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] \\[=\\begin{bmatrix}-\\cos\\theta&-\\sin\\theta&0&0\\\\-\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]"
     ],
     "fig": [
      "cg-6-two"
     ],
     "figAt": {
      "cg-6-two": 4
     },
     "figH": {
      "cg-6-two": "The exam sequence, in the right and in the wrong order"
     }
    },
    {
     "h": "The two-step exam matrix (2): two rotations",
     "pts": [
      "<b>Solved problems 3b, Final 2023/2024, Final 2022/2023</b>: a point is rotated by an angle θ around the origin in x-y plane. Then it is rotated by an angle β around the origin in y-z plane. Derive the transformation matrix for this two step process.",
      "Step 1 is about <b>z</b> by θ and step 2 is about <b>x</b> by β, so \\(M=R_x(\\beta)\\,R_z(\\theta)\\). \\[R_x(\\beta)=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\beta&-\\sin\\beta&0\\\\0&\\sin\\beta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\] \\[R_z(\\theta)=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "The slide solution stops at the product; the multiplied result is \\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\cos\\beta \\,\\sin\\theta&\\cos\\beta \\,\\cos\\theta&-\\sin\\beta&0\\\\\\sin\\beta \\,\\sin\\theta&\\sin\\beta \\,\\cos\\theta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>How row 2 is made</b> (short: c = cos, s = sin): row 2 of \\(R_x\\) is (0, c<sub>β</sub>, -s<sub>β</sub>, 0). It takes c<sub>β</sub> times row 2 of \\(R_z\\) minus s<sub>β</sub> times row 3. \\[\\begin{bmatrix}1&0&0\\\\0&c_{\\beta}&-s_{\\beta}\\\\0&s_{\\beta}&c_{\\beta}\\end{bmatrix}\\begin{bmatrix}c&-s&0\\\\s&c&0\\\\0&0&1\\end{bmatrix}\\] \\[=\\begin{bmatrix}c&-s&0\\\\c_{\\beta} \\,s&c_{\\beta} \\,c&-s_{\\beta}\\\\s_{\\beta} \\,s&s_{\\beta} \\,c&c_{\\beta}\\end{bmatrix}\\]",
      "<b>Check with numbers</b>: θ = β = 90° and the point (1, 2, 3). Step 1 gives (-2, 1, 3), step 2 gives (-2, -3, 1). With the matrix: \\[\\begin{bmatrix}0&-1&0&0\\\\0&0&-1&0\\\\1&0&0&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\\\3\\\\1\\end{bmatrix}=\\begin{bmatrix}-2\\\\-3\\\\1\\\\1\\end{bmatrix}\\]"
     ]
    },
    {
     "h": "Solved: a composite with four matrices",
     "pts": [
      "<b>Example 1 of the solved problems</b>: an object is scaled by a factor of 2 in the X direction about the origin. Then it is rotated by 45° positively about the X axis, keeping the point (1,1,1) fixed. Calculate the composite matrix.",
      "<b>Four matrices in order of work</b>: \\[M_1=S(2,1,1)=\\begin{bmatrix}2&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] \\[M_2=T(-1,-1,-1)=\\begin{bmatrix}1&0&0&-1\\\\0&1&0&-1\\\\0&0&1&-1\\\\0&0&0&1\\end{bmatrix}\\] \\[M_3=R_x(45^\\circ)=\\begin{bmatrix}1&0&0&0\\\\0&\\tfrac1{\\sqrt2}&-\\tfrac1{\\sqrt2}&0\\\\0&\\tfrac1{\\sqrt2}&\\tfrac1{\\sqrt2}&0\\\\0&0&0&1\\end{bmatrix}\\] \\[M_4=T(1,1,1)=\\begin{bmatrix}1&0&0&1\\\\0&1&0&1\\\\0&0&1&1\\\\0&0&0&1\\end{bmatrix}\\]",
      "\\[C=M_4\\,M_3\\,M_2\\,M_1\\] The sheet stops here. Continue, first the two on the right: \\[M_2M_1=\\begin{bmatrix}1&0&0&-1\\\\0&1&0&-1\\\\0&0&1&-1\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}2&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] \\[M_2M_1=\\begin{bmatrix}2&0&0&-1\\\\0&1&0&-1\\\\0&0&1&-1\\\\0&0&0&1\\end{bmatrix}\\]",
      "Then the rotation, then the translation back: \\[M_3M_2M_1=\\begin{bmatrix}2&0&0&-1\\\\0&\\tfrac1{\\sqrt2}&-\\tfrac1{\\sqrt2}&0\\\\0&\\tfrac1{\\sqrt2}&\\tfrac1{\\sqrt2}&-\\sqrt2\\\\0&0&0&1\\end{bmatrix}\\] \\[C=\\begin{bmatrix}2&0&0&0\\\\0&\\tfrac1{\\sqrt2}&-\\tfrac1{\\sqrt2}&1\\\\0&\\tfrac1{\\sqrt2}&\\tfrac1{\\sqrt2}&1-\\sqrt2\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>Check</b>: the point that must stay fixed during the rotation is (1,1,1). Before the scaling it was (0.5, 1, 1), and C sends (0.5, 1, 1) to (1, 1, 1)."
     ],
     "fig": [
      "cg-6-composite"
     ],
     "figAt": {
      "cg-6-composite": 4
     },
     "figH": {
      "cg-6-composite": "Build the composite one matrix at a time"
     }
    },
    {
     "h": "From the course book: any axis, pitch, yaw and roll",
     "pts": [
      "The three <b>canonical rotation axes</b> are the coordinate axes X, Y, Z. In aviation terms the rotations about them are <b>pitch</b> (X), <b>yaw or heading</b> (Y) and <b>roll</b> (Z). \"Roll\" is also sometimes used generically as a synonym for rotation.",
      "Combinations of coordinate axis rotations, along with appropriate translations, can specify <b>any general rotation</b>.",
      "<b>Axis parallel to a coordinate axis</b>: (1) translate the object so the rotation axis coincides with the coordinate axis; (2) rotate through the specified angle; (3) translate the object so the rotation axis returns to its original position.",
      "<b>Arbitrary axis</b>, five steps: (1) translate the object so the rotation axis passes through the origin; (2) rotate the object so the rotation axis coincides with a principal axis; (3) rotate through the specified angle; (4) return the rotation axis to its original orientation; (5) return the rotation axis to its original position.",
      "Step 2 in the book uses two rotations: about the <b>x axis</b> to place the rotation axis in the xz plane, then about the <b>y axis</b> to align it with the z axis. In our column convention: ‡ \\[M=T^{-1}R_x^{-1}R_y^{-1}\\] \\[\\times\\,R_z(\\theta)\\,R_y\\,R_x\\,T\\] Seven matrices, and the last three undo the first three in reverse order.",
      "‡ On that page the book prints the translation with -x<sub>1</sub>, -y<sub>1</sub>, -z<sub>1</sub> in the last <b>row</b>. That is the row-vector form. With our column vectors they stand in the last <b>column</b>."
     ],
     "fig": [
      "cg-6-anyaxis"
     ],
     "figAt": {
      "cg-6-anyaxis": 4
     },
     "figH": {
      "cg-6-anyaxis": "Seven matrices turn a box about any axis"
     }
    },
    {
     "h": "From the course book: elementary shears and rigid transformations",
     "pts": [
      "<b>Basic form of a 3D shear</b>: the 4×4 identity matrix with <b>one non-zero off-diagonal element</b> in the upper left 3×3 part. There are <b>six</b> possibilities. \\[H_{XZ}(s)=\\begin{bmatrix}1&0&s&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
      "<b>Read the name</b>: the 1st subscript is the coordinate that is changed (the <b>row</b> of s); the 2nd subscript is the coordinate that \"does\" the shearing (the <b>column</b> of s).",
      "<b>Shears along planes</b> put two factors in one <b>column</b> (the three slide matrices: along y-z, x-z and x-y). <b>Shears parallel to an axis</b> put two factors in one <b>row</b>, for example x' = x + sh<sub>x1</sub>·y + sh<sub>x2</sub>·z.",
      "<b>Rigid transformation</b>: a combination of rotation and translation <b>without scaling</b>. It \"moves\" an object from one 3D pose to another. \\[M=T\\,R=\\begin{bmatrix}r_{11}&r_{12}&r_{13}&\\Delta x\\\\r_{21}&r_{22}&r_{23}&\\Delta y\\\\r_{31}&r_{32}&r_{33}&\\Delta z\\\\0&0&0&1\\end{bmatrix}\\]"
     ],
     "table": [
      [
       "Name",
       "Changes",
       "By",
       "Equation"
      ],
      [
       "HXY(s)",
       "x",
       "y",
       "x' = x + s.y"
      ],
      [
       "HXZ(s)",
       "x",
       "z",
       "x' = x + s.z"
      ],
      [
       "HYX(s)",
       "y",
       "x",
       "y' = y + s.x"
      ],
      [
       "HYZ(s)",
       "y",
       "z",
       "y' = y + s.z"
      ],
      [
       "HZX(s)",
       "z",
       "x",
       "z' = z + s.x"
      ],
      [
       "HZY(s)",
       "z",
       "y",
       "z' = z + s.y"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is transformation used for, in simple words?",
     "(1) Modeling and (2) viewing: to position objects, shape them, change viewing positions and how something is viewed."
    ],
    [
     "How are 3D methods obtained from 2D?",
     "By including the z coordinate. Points get 4 homogeneous components and matrices become 4 × 4."
    ],
    [
     "Simple and complex 3D transformations",
     "Simple: translation, rotation, scaling. Complex & conjugate: reflection, shearing."
    ],
    [
     "Main advantage of homogeneous coordinates",
     "We don't lose anything, and it is easier to compose translation and rotation: everything is matrix multiplication."
    ],
    [
     "3D translation matrix",
     "\\[\\begin{bmatrix}1&0&0&t_x\\\\0&1&0&t_y\\\\0&0&1&t_z\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "What specifies a rotation in 3D?",
     "A rotation axis and an angle. (In 2D there is only one possible axis.)"
    ],
    [
     "Positive rotation in 3D",
     "Counterclockwise about the axis, when looking along the positive half of the axis toward the origin."
    ],
    [
     "Rotation in the x-y, y-z, z-x plane: about which axis?",
     "About z, x and y in this order: the letter missing from the plane name."
    ],
    [
     "Rotation about z",
     "\\[\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Rotation about x",
     "\\[\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\theta&-\\sin\\theta&0\\\\0&\\sin\\theta&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Rotation about y",
     "\\[\\begin{bmatrix}\\cos\\theta&0&\\sin\\theta&0\\\\0&1&0&0\\\\-\\sin\\theta&0&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Cyclic permutation",
     "\\(x\\rightarrow y\\rightarrow z\\rightarrow x\\): gives the x and y rotations from the z rotation."
    ],
    [
     "Steps of scaling about a fixed point",
     "Translate the fixed point to the origin, scale about the origin, use the inverse translation to return."
    ],
    [
     "Last column of scaling about (xf, yf, zf)",
     "\\((1-s_x)x_f,\\ (1-s_y)y_f,\\ (1-s_z)z_f\\)"
    ],
    [
     "Reflection about the x-y, y-z, z-x plane",
     "x-y: z' = -z. y-z: x' = -x. z-x: y' = -y. The other two stay."
    ],
    [
     "Reflection about an axis in 3D",
     "Equivalent to a 180° rotation about that axis: the other two coordinates change sign."
    ],
    [
     "Shear with respect to the z axis",
     "\\(x'=x+z\\,sh_x,\\ y'=y+z\\,sh_y,\\ z'=z\\)"
    ],
    [
     "Two-step matrix: rotate θ in the x-y plane, then reflect in the y-z plane",
     "\\[\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Pitch, yaw, roll (book)",
     "Rotations about X (pitch), Y (yaw or heading) and Z (roll)."
    ],
    [
     "Rigid transformation (book)",
     "Combination of rotation and translation without scaling: M = T R. It moves an object from one 3D pose to another."
    ]
   ],
   "qa": [
    [
     "In a 3D system a point (x,y,z) is rotated by an angle θ around the origin in x-y plane. Then the point is reflected with respect to y-z plane. Give the matrix at each step and the matrix of the entire sequence.",
     "Step 1, about the z axis: \\[R=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] Step 2, x changes its sign: \\[F=\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] The first step stands at the right, \\(M=F\\,R\\): \\[M=\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "Sheet 4, Final 2025/2026"
    ],
    [
     "A point is rotated by θ around the origin in x-y plane, then by β around the origin in y-z plane. Derive the transformation matrix for this two step process.",
     "About z by θ, then about x by β: \\(M=R_x(\\beta)\\,R_z(\\theta)\\). \\[R_x=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\beta&-\\sin\\beta&0\\\\0&\\sin\\beta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\] \\[R_z=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\] \\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\cos\\beta \\,\\sin\\theta&\\cos\\beta \\,\\cos\\theta&-\\sin\\beta&0\\\\\\sin\\beta \\,\\sin\\theta&\\sin\\beta \\,\\cos\\theta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "Lecture: solved problems, Final 2023/2024"
    ],
    [
     "An object is scaled by 2 in the X direction about the origin, then rotated by 45° about the X axis keeping (1,1,1) fixed. Calculate the composite matrix.",
     "\\[C=T(1,1,1)\\,R_x(45^\\circ)\\] \\[\\times\\,T(-1,-1,-1)\\,S(2,1,1)\\] \\[C=\\begin{bmatrix}2&0&0&0\\\\0&\\tfrac1{\\sqrt2}&-\\tfrac1{\\sqrt2}&1\\\\0&\\tfrac1{\\sqrt2}&\\tfrac1{\\sqrt2}&1-\\sqrt2\\\\0&0&0&1\\end{bmatrix}\\] Check: C sends (0.5, 1, 1), which becomes (1, 1, 1) after the scaling, to (1, 1, 1).",
     "Lecture: solved problems"
    ],
    [
     "Given a triangle (0,0,0), (1,1,2), (1,1,3), apply shearing in X axis with 2 on the Y axis and 3 on the Z axis.",
     "\\(x'=x,\\ y'=y+2x,\\ z'=z+3x\\). \\[\\begin{bmatrix}1&0&0&0\\\\2&1&0&0\\\\3&0&1&0\\\\0&0&0&1\\end{bmatrix}\\begin{bmatrix}1\\\\1\\\\2\\\\1\\end{bmatrix}=\\begin{bmatrix}1\\\\3\\\\5\\\\1\\end{bmatrix}\\] A'(0,0,0), B'(1,3,5), C'(1,3,6).",
     "Lecture: solved problems"
    ],
    [
     "Given the point (1, 2, 3), apply a rotation of 90 degrees about the X, Y and Z axes and find the new points.",
     "X: y' = -z, z' = y gives (1, -3, 2). Y: x' = z, z' = -x gives (3, 2, -1). Z: x' = -y, y' = x gives (-2, 1, 3).",
     "Lecture: solved problems"
    ],
    [
     "Reflect the triangle A(3,4,1), B(6,4,2), C(5,6,3) on the XY plane.",
     "Only z changes its sign: \\[F_{xy}=\\begin{bmatrix}1&0&0&0\\\\0&1&0&0\\\\0&0&-1&0\\\\0&0&0&1\\end{bmatrix}\\] A'(3,4,-1), B'(6,4,-2), C'(5,6,-3).",
     "Lecture: solved problems"
    ],
    [
     "Write the procedure and the composite matrix of 3D scaling with respect to an arbitrary fixed point.",
     "(1) Translate the object so that the fixed point coincides with the origin. (2) Scale the object with respect to the origin. (3) Use the inverse translation of step 1 to return the object to its original position. \\[M=\\begin{bmatrix}s_x&0&0&(1-s_x)\\,x_f\\\\0&s_y&0&(1-s_y)\\,y_f\\\\0&0&s_z&(1-s_z)\\,z_f\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "How do you rotate an object about an arbitrary axis in space?",
     "(1) Translate the object so the rotation axis passes through the origin. (2) Rotate the object so the rotation axis coincides with a principal axis (for z: rotate about x to bring it into the xz plane, then about y). (3) Rotate through the specified angle. (4) Return the rotation axis to its original orientation. (5) Return it to its original position.",
     "Lecture: course book"
    ]
   ],
   "quiz": [
    {
     "q": "The point B(1, 1, 2) is sheared in X axis with parameter 2 on the Y axis and 3 on the Z axis. Find the new point.",
     "o": [
      [
       "(3, 4, 2)",
       "This adds 2 to x and 3 to y like a translation. In a shear with respect to X, x stays."
      ],
      [
       "(5, 7, 2)",
       "This is the shear with respect to the Z axis: x + 2z and y + 3z."
      ],
      [
       "(1, 3, 5)",
       "Correct. x' = 1, y' = 1 + 2·1 = 3 and z' = 2 + 3·1 = 5."
      ],
      [
       "(1, 2, 3)",
       "The products 2x and 3x replaced y and z instead of being added to them."
      ]
     ],
     "a": 2,
     "src": "Sheet: solved problems"
    },
    {
     "q": "The point (1, 2, 3) is rotated by 90° about the X axis. What is the new point?",
     "o": [
      [
       "(1, -3, 2)",
       "Correct. x stays; y' = 2·0 - 3·1 = -3 and z' = 2·1 + 3·0 = 2."
      ],
      [
       "(1, 3, -2)",
       "This is the rotation by -90°: the minus sign went to the wrong coordinate."
      ],
      [
       "(3, 2, -1)",
       "This is the rotation about the Y axis, where y = 2 stays."
      ],
      [
       "(-2, 1, 3)",
       "This is the rotation about the Z axis, where z = 3 stays."
      ]
     ],
     "a": 0,
     "src": "Sheet: solved problems"
    },
    {
     "q": "The point A(3, 4, 1) is reflected on the XY plane. What is its image?",
     "o": [
      [
       "(-3, -4, 1)",
       "This is a reflection about the z axis (180° rotation), which changes two signs."
      ],
      [
       "(3, 4, -1)",
       "Correct. x and y stay and z changes its sign, because z measures the distance from the XY plane."
      ],
      [
       "(-3, 4, 1)",
       "This is the reflection on the YZ plane, where x changes its sign."
      ],
      [
       "(3, -4, 1)",
       "This is the reflection on the XZ plane, where y changes its sign."
      ]
     ],
     "a": 1,
     "src": "Sheet: solved problems"
    },
    {
     "q": "An object is scaled by \\(M_1\\), then translated by \\(M_2=T(-1,-1,-1)\\), rotated by \\(M_3\\), and translated back by \\(M_4=T(1,1,1)\\). What is the composite matrix?",
     "o": [
      [
       "\\(C=M_1\\,M_2\\,M_3\\,M_4\\)",
       "This is the order of writing for row vectors. With column vectors it would perform the translation back first."
      ],
      [
       "\\(C=M_4\\,M_2\\,M_3\\,M_1\\)",
       "M3 stands to the right of M2, so the rotation would happen before the translation to the origin."
      ],
      [
       "\\(C=M_1\\,M_4\\,M_3\\,M_2\\)",
       "M1 stands at the left, so the scaling would be performed last instead of first."
      ],
      [
       "\\(C=M_4\\,M_3\\,M_2\\,M_1\\)",
       "Correct. The first transformation, the scaling, is at the far right next to the point."
      ]
     ],
     "a": 3,
     "src": "Sheet: solved problems"
    },
    {
     "q": "A point is rotated by θ around the origin in x-y plane, then reflected with respect to y-z plane. What is the first row of the total matrix?",
     "o": [
      [
       "\\(\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\end{bmatrix}\\)",
       "This is the rotation alone. The reflection must still change the sign of the new x."
      ],
      [
       "\\(\\begin{bmatrix}-\\cos\\theta&-\\sin\\theta&0&0\\end{bmatrix}\\)",
       "This is the first row of R F, the reflection done before the rotation."
      ],
      [
       "\\(\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\end{bmatrix}\\)",
       "Correct. F multiplies the first row of R by -1: x' = -(x cos θ - y sin θ)."
      ],
      [
       "\\(\\begin{bmatrix}\\cos\\theta&\\sin\\theta&0&0\\end{bmatrix}\\)",
       "This is the first row of a rotation by -θ. No reflection has been applied to x."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "A rotation around the origin in the z-x plane is a rotation about which axis?",
     "o": [
      [
       "The y axis",
       "Correct. The axis is perpendicular to the plane: it is the letter missing from its name."
      ],
      [
       "The z axis",
       "The z axis lies inside the z-x plane. A rotation about z happens in the x-y plane."
      ],
      [
       "The x axis",
       "The x axis lies inside the z-x plane. A rotation about x happens in the y-z plane."
      ],
      [
       "Any axis through the origin",
       "Only the axis perpendicular to a plane keeps the points in that plane."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which rotation has the matrix \\(\\begin{bmatrix}\\cos\\theta&0&\\sin\\theta&0\\\\0&1&0&0\\\\-\\sin\\theta&0&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\)?",
     "o": [
      [
       "About the x axis",
       "Then the first row would be 1 0 0 0, because x would not change."
      ],
      [
       "About the z axis",
       "Then the third row would be 0 0 1 0, because z would not change."
      ],
      [
       "About the line x = y = z",
       "About that line all three coordinates change. Here one row is 0 1 0 0, so y stays."
      ],
      [
       "About the y axis",
       "Correct. The second row and column are those of the identity, so y stays, and the minus sign is in the third row."
      ]
     ],
     "a": 3
    },
    {
     "q": "A translation moves (1, -2, 4) to (4, 3, -1). What are (tx, ty, tz)?",
     "o": [
      [
       "(-3, -5, 5)",
       "This is old minus new, the translation that goes back."
      ],
      [
       "(3, 5, -5)",
       "Correct. New minus old: 4 - 1 = 3, 3 - (-2) = 5 and -1 - 4 = -5."
      ],
      [
       "(3, 1, -5)",
       "The sign of -2 was lost: 3 - (-2) is 5, not 1."
      ],
      [
       "(5, 1, 3)",
       "The coordinates were added. The distances are differences."
      ]
     ],
     "a": 1
    },
    {
     "q": "An object is scaled by S(2, 3, 1) about the fixed point (1, 2, 5). What is the last column of the composite matrix?",
     "o": [
      [
       "(1, 2, 5, 1)",
       "This keeps only the translation back. The scaled first translation must be added to it."
      ],
      [
       "(-2, -6, -5, 1)",
       "This is S T(-1,-2,-5). The translation back by (1,2,5) is missing."
      ],
      [
       "(-1, -4, 0, 1)",
       "Correct. (1 - 2)·1 = -1, (1 - 3)·2 = -4 and (1 - 1)·5 = 0."
      ],
      [
       "(1, 4, 0, 1)",
       "The signs are reversed: the factor is (1 - s), not (s - 1)."
      ]
     ],
     "a": 2
    },
    {
     "q": "The point (1, 2, 3) is sheared with respect to the y axis with shx = 2 and shz = -1. What is the result?",
     "o": [
      [
       "(5, 2, 1)",
       "Correct. x' = 1 + 2·2 = 5, y stays 2, z' = 3 + 2·(-1) = 1."
      ],
      [
       "(7, 2, 3)",
       "This used z = 3 for x. With respect to the y axis, both amounts are proportional to y."
      ],
      [
       "(3, 2, 2)",
       "This adds the factors 2 and -1 without multiplying them by y = 2."
      ],
      [
       "(1, 4, 2)",
       "This changes y and z and keeps x, which is a shear with respect to the x axis."
      ]
     ],
     "a": 0
    },
    {
     "q": "In a 3D shear with respect to the z axis, which statement is right?",
     "o": [
      [
       "z changes by an amount proportional to x and y",
       "This is the reverse. The coordinate of the named axis is the one that stays."
      ],
      [
       "x, y and z are all multiplied by constant factors",
       "That describes a scaling. A shear adds an amount proportional to another coordinate."
      ],
      [
       "x and y change by the same constant for every point",
       "That describes a translation. In a shear the amount depends on the z of the point."
      ],
      [
       "x and y change by an amount proportional to z, and z is unchanged",
       "Correct. Planes perpendicular to the z axis are shifted by an amount proportional to z."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: a 3D reflection about an axis is equivalent to a 180° rotation about that axis.",
     "o": [
      [
       "True",
       "Correct. Both change the sign of the two other coordinates, for example (x, y, z) to (-x, -y, z) for the z axis."
      ],
      [
       "False",
       "The slide states exactly this equivalence, and the matrices are equal: cos 180° = -1 and sin 180° = 0."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the difference between specifying a rotation in 2D and in 3D?",
     "o": [
      [
       "In 3D the angle is given in radians only",
       "The unit of the angle has nothing to do with the number of dimensions."
      ],
      [
       "In 3D the rotation axis must also be chosen",
       "Correct. In 2D only one axis leaves the points in the plane, so the angle alone is enough."
      ],
      [
       "In 3D positive angles are clockwise",
       "Positive stays counterclockwise, looking along the positive half of the axis toward the origin."
      ],
      [
       "In 3D only rotations about z are possible",
       "Rotations about x, y, z and even about an arbitrary axis are possible."
      ]
     ],
     "a": 1
    },
    {
     "q": "The point (0, 1, 0) is rotated by 90° about the x axis in the positive direction. Where does it go?",
     "o": [
      [
       "(0, 0, -1)",
       "This is the negative direction, -90°. Positive takes +y toward +z."
      ],
      [
       "(-1, 0, 0)",
       "This is a rotation about the z axis. About x the coordinate x stays 0."
      ],
      [
       "(0, 0, 1)",
       "Correct. y' = 1·0 - 0·1 = 0 and z' = 1·1 + 0·0 = 1, so the y direction turns to z."
      ],
      [
       "(0, 1, 0)",
       "Only points on the x axis stay in place. This point is on the y axis."
      ]
     ],
     "a": 2
    },
    {
     "q": "In which order do the matrices stand if a point is first reflected (F), then translated (T), then rotated (R)?",
     "o": [
      [
       "\\(P'=R\\,T\\,F\\,P\\)",
       "Correct. Reading from the point to the left gives F, T, R, the order of work."
      ],
      [
       "\\(P'=F\\,T\\,R\\,P\\)",
       "Here R touches the point first, so the rotation would be the first step."
      ],
      [
       "\\(P'=T\\,R\\,F\\,P\\)",
       "F is first, but R comes before T here. The translation must be done before the rotation."
      ],
      [
       "\\(P'=R\\,F\\,T\\,P\\)",
       "Here the translation is performed first and the reflection second."
      ]
     ],
     "a": 0
    },
    {
     "q": "In aviation terms (course book), what are the rotations about X, Y and Z called, in this order?",
     "o": [
      [
       "Roll, pitch, yaw",
       "Roll is about Z in the convention of the book, and pitch is about X."
      ],
      [
       "Yaw, roll, pitch",
       "Yaw (heading) is about the vertical axis Y, not about X."
      ],
      [
       "Pitch, roll, yaw",
       "Pitch is right for X, but yaw belongs to Y and roll to Z."
      ],
      [
       "Pitch, yaw, roll",
       "Correct. Pitch about X, yaw or heading about Y, roll about Z."
      ]
     ],
     "a": 3
    },
    {
     "q": "If the original point P = (5, 7, 3) and the translation factor, T = (-2, -1, 3), then what will be the value of the final point P1?",
     "o": [
      [
       "(7, 8, 6)",
       "x and y here come from adding 2 and 1, but the factors are -2 and -1, so they must go down."
      ],
      [
       "(3, 6, 0)",
       "x and y are right, but z is 3 + 3 = 6. A zero would come from subtracting the factor."
      ],
      [
       "(7, 8, 0)",
       "All three signs are reversed: this is P minus T, while a translation is P plus T."
      ],
      [
       "(3, 6, 6)",
       "Correct. Add each factor to its own coordinate: x = 5 - 2 = 3, y = 7 - 1 = 6, z = 3 + 3 = 6, so P1 = (3, 6, 6). (L6, 3D translation)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24"
    }
   ]
  },
  {
   "n": 7,
   "title": "2D Viewing and Clipping",
   "notes": [
    {
     "h": "Viewing transformation: from the picture to the device",
     "pts": [
      "<b>What this chapter does:</b> it explains the objective of 2D viewing, defines clipping, and shows how to clip <b>points, lines and polygons</b>. (The outline also promises an OpenGL implementation, but no slide shows one; the code here is the pseudo code of the slides.)",
      "<b>Viewing transformation:</b> displaying an image of a picture involves mapping the coordinates of its points and lines from the <b>picture coordinates</b> into the appropriate coordinates on the device or workstation (<b>device coordinates</b>), where the image is to be displayed.",
      "So this transformation <b>maps coordinates from one coordinate system to another system</b>.",
      "<b>Two rectangles to keep apart:</b> the <b>window</b> is the part of the world we choose to show, in world coordinates. The <b>viewport</b> is the region of the screen where that part is displayed, in device coordinates."
     ]
    },
    {
     "h": "The three coordinate systems",
     "pts": [
      "<b>Why more than one?</b> The programmer wants to define the graphical elements in a coordinate system related to the application, while each visual device has its own specific coordinate system.",
      "<b>World space</b> provides the <b>natural coordinate system for the problem in hand</b>, so the graphics are independent of screen or window sizes. The slide shows a bicycle measured in metres (2 m by 1.25 m). The object space, where the application model is defined, is this world coordinate system.",
      "<b>NDC</b> is an intermediate \"rendering space\" between world and screen. It is similar to screen space, but <b>without any hardware display dependencies</b>. The slide draws a teapot on axes that go from -1 to 1.",
      "<b>Range of NDC, two versions:</b> one definition slide and the first figure say each coordinate is in the interval <b>0 to 1</b>. All the mapping slides and formulas use <b>-1 to 1</b>. Use -1 to 1 in calculations, and mention 0 to 1 if you are asked for the definition.",
      "<b>Screen space</b> is where we ultimately display images; <b>pixels are addressed in screen-space coordinates</b>. It depends on: (1) the <b>resolution</b> of the display (the number of pixels in x and y), (2) the <b>size of the window</b> that displays our graphics, (3) the window <b>aspect ratio</b> = width / height."
     ],
     "table": [
      [
       "System",
       "What it is",
       "Range"
      ],
      [
       "World coordinate system",
       "Allows the user to set any dimension without being forced by any output device",
       "Any units (metres, km, ...)"
      ],
      [
       "Normalized device coordinates (NDC)",
       "Used before the final conversion to the specific device, so the graphics can match any output device",
       "-1 to 1 (mapping slides); 0 to 1 (definition slide)"
      ],
      [
       "Device coordinate system",
       "The coordinates of the specific device (the screen)",
       "(0,0) to (Xmax, Ymax)"
      ]
     ]
    },
    {
     "h": "World to NDC, then NDC to screen",
     "pts": [
      "<b>Mapping sequence:</b> World space → (world to NDC mapping) → NDC → (NDC to screen mapping) → Screen space.",
      "<b>World to NDC is a simple scale and offset.</b> The left edge world.l goes to -1 and the right edge world.r goes to +1. Two transformations: (1) <b>scaling</b> with sx and sy, (2) <b>translation</b> with dx and dy: \\[s_xX_w+d_x=X_{ND}\\] \\[s_yY_w+d_y=Y_{ND}\\]",
      "<b>Finding sx and dx:</b> write the equation for the two edges and solve: \\[s_x\\,w.l+d_x=-1\\] \\[s_x\\,w.r+d_x=1\\] Subtracting gives \\[s_x=\\frac{2}{w.r-w.l}\\] \\[d_x=-\\frac{w.r+w.l}{w.r-w.l}\\]",
      "<b>The same in y</b> with bottom and top (the slide says \"solving for Sx and dx\" here too; it means Sy and dy ‡): \\[s_y=\\frac{2}{w.t-w.b}\\] \\[d_y=-\\frac{w.t+w.b}{w.t-w.b}\\]",
      "<b>As a matrix</b> (the mapping is linear, so one matrix multiplication does it): \\[\\begin{bmatrix}x\\\\y\\\\1\\end{bmatrix}=\\begin{bmatrix}s_x&0&d_x\\\\0&s_y&d_y\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}x_w\\\\y_w\\\\1\\end{bmatrix}\\]",
      "<b>NDC to screen:</b> now -1 goes to Dxmin and 1 goes to Dxmin + width: sx(-1) + dx = Dxmin and sx(1) + dx = Dxmin + width. Solving: \\[s_x=\\frac{width}{2}\\] \\[d_x=\\frac{width}{2}+D_{xmin}\\] In y: \\[s_y=\\frac{height}{2}\\] \\[d_y=\\frac{height}{2}+D_{ymin}\\]",
      "<b>The matrix slide writes the offset another way:</b> \\(d_x=\\frac{D_{xmax}+D_{xmin}}{2}\\). It is the same number, because Dxmax = Dxmin + width.",
      "<b>Book slip:</b> the course book sets up this step backwards (screen to -1 and 1) but prints the results above. The results are right for NDC to screen ‡."
     ]
    },
    {
     "h": "Window to viewport directly (course book) with a solved example",
     "pts": [
      "<b>Direct transformation:</b> a window is defined as (WXmin, WXmax, WYmin, WYmax), a viewport as (VXmin, VXmax, VYmin, VYmax), and the world point (WX, WY) goes to (VX, VY) by the formulas above.",
      "<b>How to read it:</b> distance from the left edge of the window, times the scale (viewport width over window width), plus the left edge of the viewport.",
      "<b>Example.</b> Window x: 2 to 4, y: 3 to 5. Viewport x: 20 to 50, y: 20 to 25. Point (2.5, 3.5). \\[V_X=\\frac{50-20}{4-2}(2.5-2)+20=27.5\\] \\[V_Y=\\frac{25-20}{5-3}(3.5-3)+20=21.25\\] The point on the screen is <b>(27.5, 21.25)</b>. (The book table prints \"VXmin = 20\" twice; the second one is VYmin ‡)",
      "<b>Same example through NDC:</b> x: sx = 2/2 = 1, dx = -6/2 = -3, so 2.5 - 3 = -0.5. y: sy = 1, dy = -8/2 = -4, so 3.5 - 4 = -0.5. Then the screen: x = 15(-0.5) + 35 = 27.5 and y = 2.5(-0.5) + 22.5 = 21.25. Both ways agree."
     ],
     "formula": [
      "VX = (VXmax - VXmin)/(WXmax - WXmin)",
      "     * (WX - WXmin) + VXmin",
      "VY = (VYmax - VYmin)/(WYmax - WYmin)",
      "     * (WY - WYmin) + VYmin"
     ],
     "fig": [
      "cg-7-map"
     ],
     "figAt": {
      "cg-7-map": 3
     },
     "figH": {
      "cg-7-map": "One point, three coordinate systems: World, NDC, Screen"
     }
    },
    {
     "h": "Clipping, and clipping a point",
     "pts": [
      "<b>Clipping refers to the removal of part of a scene.</b> A rectangular window is specified, and only the part of the object that lies <b>inside the window</b> is drawn.",
      "<b>Three kinds:</b> (1) point clipping, (2) line clipping, (3) polygon clipping. The window is given by its corners (xmin, ymin) and (xmax, ymax).",
      "<b>Point clipping:</b> assume the window is a rectangle in standard position. We save the point P = (x, y) for display if \\[x_{min}\\le x\\le x_{max}\\] \\[y_{min}\\le y\\le y_{max}\\]",
      "<b>If any one of the 4 inequalities is not satisfied, the point is clipped</b> (removed). A point exactly on the border satisfies the test, so it stays.",
      "<b>Example:</b> window x from 0 to 5, y from 0 to 3. (2, 3) stays (it is on the top border). (4, 5) is clipped, because 5 is greater than 3, although its x is fine."
     ],
     "fig": [
      "cg-7-point"
     ],
     "figAt": {
      "cg-7-point": 4
     },
     "figH": {
      "cg-7-point": "Point clipping: four inequalities, one failure is enough"
     }
    },
    {
     "h": "Clipping a line: why, the easy cases, and solving equations",
     "pts": [
      "<b>The problem:</b> we assumed that all primitives (lines, triangles, polygons) lie entirely within the viewport. In general this does not hold. Clipping means <b>analytically calculating the portions of primitives within the viewport</b>.",
      "<b>Why clip?</b> (1) It is a bad idea to rasterize outside the frame buffer bounds. (2) Do not waste time scan converting pixels outside the window: there could be <b>billions of pixels</b> for very close objects.",
      "<b>Trivial accept:</b> test both endpoints. If both are inside all the edges of the viewport, the whole segment is inside: draw it, no clipping.",
      "<b>Trivial reject:</b> if both endpoints are on the wrong side of the <b>same</b> edge, the line is completely outside: draw nothing.",
      "<b>Otherwise</b> reduce to the trivial cases by splitting the line into two segments at a window edge.",
      "<b>Approach A, solving equations:</b> for a line F(x, y) that is not trivially accepted, find its intersection with each edge line Fi(x, y): the shared pixels are the roots of { F(x, y) = 0, Fi(x, y) = 0 }. The rectangle has <b>four edges, so much work</b> is needed.",
      "<b>Approach B, Cohen-Sutherland:</b> it uses region codes to find the trivial cases quickly and to choose which edge to clip against. This is the one the exams ask."
     ]
    },
    {
     "h": "Cohen-Sutherland: 9 regions and the 4-bit code T B R L",
     "pts": [
      "The four window edges, extended, <b>divide the plane into 9 regions</b> (the window and its 8 surrounding regions). Nine regions need <b>4 bits</b>. Each endpoint of the line gets the code of the region in which it lies. The table above is drawn as the regions lie on the plane.",
      "<b>Order T B R L:</b> T = 1 above the window, B = 1 below it, R = 1 to its right, L = 1 to its left; otherwise the bit is 0.",
      "<b>Sign function</b> (how a program finds the code): take the sign of a difference; if it is negative the bit is 1, if it is zero or positive the bit is 0: \\[T:\\ y_{max}-y\\qquad B:\\ y-y_{min}\\] \\[R:\\ x_{max}-x\\qquad L:\\ x-x_{min}\\]",
      "<b>What the code tells us:</b> 0000 means inside (a point on the border also gets 0000). <b>Any nonzero bit means the point is outside</b> the clipping window.",
      "<b>Impossible codes:</b> T and B cannot both be 1, and R and L cannot both be 1. So only 9 of the 16 codes appear ‡.",
      "<b>Two slide details that confuse:</b> one page says \"first bit: left, second: right, third: below, fourth: above\" and calls the codes LRBT. That counts the bits from the <b>right</b> end of T B R L. All tables and examples write T first: do the same. Sheet 5 prints \"L = 1 for any region on the right\"; it must be <b>left</b> ‡."
     ],
     "table": [
      [
       "",
       "Left",
       "Middle",
       "Right"
      ],
      [
       "Above",
       "1001",
       "1000",
       "1010"
      ],
      [
       "Middle",
       "0001",
       "0000 (window)",
       "0010"
      ],
      [
       "Below",
       "0101",
       "0100",
       "0110"
      ]
     ],
     "fig": [
      "cg-7-codes"
     ],
     "figAt": {
      "cg-7-codes": 2
     },
     "figH": {
      "cg-7-codes": "Move the point through the 9 regions and read T B R L"
     }
    },
    {
     "h": "Cohen-Sutherland: the algorithm",
     "pts": [
      "<b>Step 1.</b> Compute the 4-bit outcode of each endpoint.",
      "<b>Step 2, trivially visible:</b> if both outcodes are 0000, that is <b>code1 OR code2 = 0000</b>, pass the endpoints to the draw routine. Accept the whole line.",
      "<b>Step 3, trivially invisible:</b> if both outcodes have a 1 in the same bit position, that is <b>code1 AND code2 is not 0000</b>, both ends are outside the same edge. Reject the entire line; draw nothing.",
      "<b>Step 4, the indeterminate case:</b> the line may be partially visible or not visible. Take an endpoint that is outside, read its code from <b>left to right</b>, and at the first 1 compute the intersection of the line with that window edge: \\[y-y_0=\\frac{y_1-y_0}{x_1-x_0}(x-x_0)\\]",
      "<b>Which edge, and what do we calculate?</b> T: y = ymax, find x. B: y = ymin, find x. R: x = xmax, find y. L: x = xmin, find y. With m = (y1 - y0)/(x1 - x0): \\[x=x_0+\\frac{y-y_0}{m}\\] \\[y=y_0+m(x-x_0)\\]",
      "<b>Step 5.</b> Replace the outside endpoint by the intersection, <b>recode it</b>, and go back to step 2 until the line is accepted or rejected.",
      "<b>The flowchart says the same:</b> find the codes → OR = 0000? yes: trivially accepted, next line → AND = 0000? no: rejected (completely invisible), next line; yes: extract the nonzero bits from left to right (T, B, R, L), clip → recode the clipped point → back to the OR test.",
      "<b>Slide slips ‡:</b> the explanation takes P0 as the outside point but then says \"read P1's code\": read the code of the point that is <b>outside</b>. The short algorithm sheet writes \"C0/C1 = 0000\" and \"C0/C1 ≠ 0000\" without the words: the first is <b>OR</b>, the second is <b>AND</b>."
     ],
     "code": "Input:  x0, y0, x1, y1 (the line segment)\nOutput: x0, y0, x1, y1 (the result)\n\nrepeat\n  Check for trivial reject or accept\n  Pick the point outside the rectangle\n  if TOP\n    x = x0 + (x1-x0)*(ymax-y0)/(y1-y0)\n    y = ymax\n  else if BOTTOM\n    x = x0 + (x1-x0)*(ymin-y0)/(y1-y0)\n    y = ymin\n  else if RIGHT\n    y = y0 + (y1-y0)*(xmax-x0)/(x1-x0)\n    x = xmax\n  else if LEFT\n    y = y0 + (y1-y0)*(xmin-x0)/(x1-x0)\n    x = xmin\n  end all ifs\nuntil done",
     "fig": [
      "cg-7-cohen"
     ],
     "figAt": {
      "cg-7-cohen": 5
     },
     "figH": {
      "cg-7-cohen": "Cohen-Sutherland explorer: the exam line, Sheet 5 and your own line"
     }
    },
    {
     "h": "Worked example: the line of all four final exams",
     "pts": [
      "<b>Question:</b> a window is defined as x = 0, y = 0, x = 5 and y = 3. Find the visible portion of the line joining P1(-1, 0) and P2(4, 5).",
      "<b>Codes:</b> P1 has x = -1 &lt; 0, so it is left: <b>0001</b>. P2 has y = 5 &gt; 3, so it is above; its x = 4 is within 0 to 5: <b>1000</b>.",
      "<b>Tests:</b> OR = 1001, not 0000, so no trivial accept. AND = 0000, so no trivial reject. Clip.",
      "<b>Slope:</b> m = (5 - 0)/(4 - (-1)) = 5/5 = 1.",
      "<b>Clip P1, bit L:</b> x = 0, y = 0 + 1(0 - (-1)) = 1. The new point is (0, 1), code 0000.",
      "<b>Clip P2, bit T:</b> y = 3, x = 4 + (3 - 5)/1 = 2. The new point is (2, 3), code 0000.",
      "<b>Test again:</b> 0000 OR 0000 = 0000, accept. <b>The visible part is from (0, 1) to (2, 3).</b>",
      "<b>Quick check:</b> both points satisfy y = x + 1, and both lie on the border of the window. In an exam also draw the window and the line."
     ],
     "table": [
      [
       "Point",
       "T B R L",
       "Edge",
       "New point"
      ],
      [
       "P1(-1, 0)",
       "0001",
       "Left, x = 0",
       "(0, 1)"
      ],
      [
       "P2(4, 5)",
       "1000",
       "Top, y = 3",
       "(2, 3)"
      ]
     ]
    },
    {
     "h": "Worked examples: Sheet 5, questions 2 and 3",
     "pts": [
      "<b>Q2.</b> Window (2, 2) to (5, 4), A = (1, 1), B = (3, 5). Signs for A: T: 4 - 1 = 3 → 0; B: 1 - 2 = -1 → 1; R: 5 - 1 = 4 → 0; L: 1 - 2 = -1 → 1. So A = <b>0101</b>. For B only T: 4 - 5 = -1 is negative, so B = <b>1000</b>. OR = 1101, AND = 0000: clip. m = 4/2 = 2.",
      "<b>A, first 1 is the B bit:</b> y = 2, x = 1 + (2 - 1)/2 = 1.5 → (1.5, 2). Its new code is <b>0001</b>: still outside! <b>Then the L bit:</b> x = 2, y = 1 + 2(2 - 1) = 3 → (2, 3), code 0000.",
      "<b>B, T bit:</b> y = 4, x = 1 + (4 - 1)/2 = 2.5 → (2.5, 4), code 0000. <b>The visible part of AB is from (2, 3) to (2.5, 4).</b>",
      "<b>Q3 b.</b> Window (3, 3) to (6, 5). (i) Point X is above the window: code 1000, not zero, so it is <b>outside</b>. (ii) A and B are both 0000, OR = 0000: AB is <b>totally visible</b>. (iii) In the figure K is below left (0101) and L is above left (1001): AND = 0001, not zero, so KL is <b>totally invisible</b>.",
      "<b>Q3 c.</b> E = (4, 1) → 0100 and I = (8, 6) → 1010. OR = 1110, AND = 0000: clip. m = 5/4 = 1.25. <b>E, B bit:</b> y = 3, x = 4 + 2/1.25 = 5.6 → (5.6, 3), code 0000.",
      "<b>I, T bit first:</b> y = 5, x = 4 + 4/1.25 = 7.2 → (7.2, 5), code 0010: still outside. <b>Then the R bit:</b> x = 6, y = 1 + 1.25(6 - 4) = 3.5 → (6, 3.5), code 0000. <b>The visible part of EI is from (5.6, 3) to (6, 3.5).</b>",
      "<b>Lesson:</b> an endpoint with two 1 bits may need two clips. That is why every new point must be recoded."
     ]
    },
    {
     "h": "Worked example: the categories of four lines",
     "pts": [
      "<b>Slide example:</b> window with lower left corner (-3, 1) and upper right corner printed \"(92, 6)\". Find the category of ab, ed, ef and hj. The slide fills only the rows of ab and ed; the table above completes the other two.",
      "<b>Misprint ‡:</b> the slide gives (3, 8) the code 1010, so x = 3 is to the right of the window. That needs xmax smaller than 3, so \"(92, 6)\" cannot be right: the corner must be <b>(2, 6)</b>, a typing slip of \"9\" for \"(\". With 92 the code would be 1000. The categories and the visible parts are the same either way.",
      "<b>ab, clip:</b> m = 5/3. Left edge x = -3: y = 2 + 5/3 = 3.67. Top edge y = 6: x = -4 + 4/(5/3) = -1.6. Visible part: (-3, 3.67) to (-1.6, 6).",
      "<b>ed, clip:</b> m = 3/4. (-1, 5) is inside. For (3, 8) the T bit comes first: y = 6, x = -1 + 1/(3/4) = 0.33, new code 0000. Visible part: (-1, 5) to (0.33, 6).",
      "<b>ef</b> is trivially accepted (OR = 0000). <b>hj</b> is trivially rejected: both ends are above the window (AND = 1000).",
      "<b>A line can also be rejected late ‡:</b> window (0, 0) to (5, 3), line (-2, 2) to (2, 6). Codes 0001 and 1000, AND = 0000. Clip the left end: (0, 4), code 1000. Now AND = 1000: rejected. AND = 0000 at the start does not promise a visible part."
     ],
     "table": [
      [
       "Line",
       "Codes",
       "OR",
       "AND",
       "Category"
      ],
      [
       "ab (-4,2) (-1,7)",
       "0001, 1000",
       "1001",
       "0000",
       "Clip"
      ],
      [
       "ed (-1,5) (3,8)",
       "0000, 1010",
       "1010",
       "0000",
       "Clip"
      ],
      [
       "ef (-2,3) (1,2)",
       "0000, 0000",
       "0000",
       "0000",
       "Accept"
      ],
      [
       "hj (-4,7) (-2,10)",
       "1001, 1000",
       "1001",
       "1000",
       "Reject"
      ]
     ]
    },
    {
     "h": "Polygon clipping: why it is harder",
     "pts": [
      "<b>Polygon clipping differs from line clipping in several respects:</b> (1) the input to the clipper is a <b>polygon</b>, viewed for simplicity as a <b>list of vertices</b>; (2) the output is <b>one or more polygons</b>; (3) the process may <b>generate vertices that do not lie on any of the edges of the original polygon</b>.",
      "The new vertices of (3) are corners of the window. So it is <b>not just clipping all the boundary lines</b>: we may have to introduce new line segments along the window edges.",
      "<b>What happens to a triangle?</b> Possible results: triangle, quadrilateral, 5-gon... A clipped triangle can have at most <b>seven</b> sides: its own 3 plus one new side for each of the 4 window edges.",
      "<b>A really tough case:</b> clipping a <b>concave</b> polygon can give <b>multiple polygons</b>.",
      "<b>Classes of polygons:</b> triangles, convex, concave, holes and self-intersection."
     ]
    },
    {
     "h": "Sutherland-Hodgeman: clip against one edge at a time",
     "pts": [
      "<b>Basic idea:</b> consider each edge of the viewport <b>individually</b>; clip the polygon against the edge equation; <b>after doing all edges, the polygon is fully clipped</b>. The output of one edge is the input of the next one. The slides go right, bottom, left, top.",
      "<b>Input:</b> list of polygon vertices in order. <b>Output:</b> list of clipped polygon vertices consisting of old vertices (maybe) and new vertices (maybe).",
      "<b>Basic routine:</b> go around the polygon one vertex at a time and decide from two questions: is this vertex p[i] inside or outside? Is the previous vertex p[i-1] inside or outside? This gives the <b>4 cases</b> of the table above.",
      "<b>Memory aid:</b> crossing the edge always saves the intersection p; ending inside always saves the end vertex p[i].",
      "For i = 0 the previous vertex is the last one: p[-1] = p[n-1], so the polygon is closed.",
      "<b>Similar to Cohen-Sutherland line clipping:</b> the inside/outside tests are like the outcodes, and the intersection of a segment with an edge uses the window-edge coordinates.",
      "<b>Figure slips ‡:</b> in the four small pictures, \"Output p\" has its two labels swapped (the arrow starts at the previous vertex, v(k-1), which is inside), and so has \"No output\". The last picture prints \"Output vk, p\"; the order in the list is <b>p, then vk</b>, as the code shows. The code also lacks its last closing bracket and prints p[I] for p[i]; the version above is complete."
     ],
     "table": [
      [
       "Edge goes from",
       "to",
       "We save"
      ],
      [
       "inside",
       "inside",
       "the second vertex p[i]"
      ],
      [
       "inside",
       "outside",
       "the intersection p"
      ],
      [
       "outside",
       "outside",
       "nothing"
      ],
      [
       "outside",
       "inside",
       "the intersection p, then p[i]"
      ]
     ],
     "code": "clipPolygonToEdge(p[n], edge) {\n  for (i = 0; i < n; i++) {\n    if (p[i] inside edge) {\n      if (p[i-1] inside edge)\n        output p[i];     // p[-1] = p[n-1]\n      else {\n        p = intersect(p[i-1], p[i], edge);\n        output p, p[i];\n      }\n    } else {        // p[i] is outside edge\n      if (p[i-1] inside edge) {\n        p = intersect(p[i-1], p[i], edge);\n        output p;\n      }\n    }\n  }\n}",
     "fig": [
      "cg-7-cases"
     ],
     "figAt": {
      "cg-7-cases": 3
     },
     "figH": {
      "cg-7-cases": "The four cases: what does this polygon edge save?"
     }
    },
    {
     "h": "Sutherland-Hodgeman: two examples step by step",
     "pts": [
      "<b>Slide example (one edge).</b> The polygon is p0 to p7. Inside: p0, p3, p6, p7. Outside: p1, p2, p4, p5. Call the crossing points a (p0p1), b (p2p3), c (p3p4), d (p5p6). The table above shows what each vertex adds.",
      "<b>Result:</b> p0, a, b, p3, c, d, p6, p7. It has 8 vertices, 4 old and 4 new.",
      "The polygon is concave, yet this algorithm gives <b>one</b> list: parts are joined by lines that run along the clip edge (a to b, c to d), as the slide drawing shows.",
      "<b>Example with numbers (ours):</b> triangle (1,1), (6,1), (1,6); window (0,0) to (4,4). <b>Right edge x = 4:</b> only (6,1) is outside. Going to it saves (4,1), coming back saves (4,3). List: (1,1), (4,1), (4,3), (1,6).",
      "<b>Bottom edge y = 0 and left edge x = 0:</b> every vertex is inside, no change.",
      "<b>Top edge y = 4:</b> only (1,6) is outside. The edge (4,3) to (1,6) crosses at (3,4); the edge (1,6) to (1,1) crosses at (1,4). <b>Result:</b> (1,1), (4,1), (4,3), (3,4), (1,4): the triangle became a <b>5-gon</b>."
     ],
     "table": [
      [
       "p[i]",
       "Previous → this",
       "Output"
      ],
      [
       "p0",
       "in → in",
       "p0"
      ],
      [
       "p1",
       "in → out",
       "a"
      ],
      [
       "p2",
       "out → out",
       "nothing"
      ],
      [
       "p3",
       "out → in",
       "b, p3"
      ],
      [
       "p4",
       "in → out",
       "c"
      ],
      [
       "p5",
       "out → out",
       "nothing"
      ],
      [
       "p6",
       "out → in",
       "d, p6"
      ],
      [
       "p7",
       "in → in",
       "p7"
      ]
     ],
     "fig": [
      "cg-7-walk",
      "cg-7-poly"
     ],
     "figAt": {
      "cg-7-walk": 2,
      "cg-7-poly": 5
     },
     "figH": {
      "cg-7-walk": "The slide's polygon p0 to p7, vertex by vertex",
      "cg-7-poly": "Clip a whole polygon: right, bottom, left, top"
     }
    }
   ],
   "cards": [
    [
     "Viewing transformation",
     "The coordinate transformation that maps the points and lines of a picture from the picture (world) coordinates into the device coordinates where the image is displayed."
    ],
    [
     "Window and viewport",
     "Window: the rectangle of the world chosen to be shown (world coordinates). Viewport: the region of the screen where it is displayed (device coordinates)."
    ],
    [
     "The three coordinate systems",
     "(1) World coordinate system. (2) Normalized device coordinates (NDC). (3) Device coordinate system."
    ],
    [
     "World coordinate system",
     "Allows the user to set any dimension without being forced by any output device. It is the natural system of the problem; the application model is defined in it."
    ],
    [
     "NDC: what is it for?",
     "An intermediate space between world and screen, similar to screen space but without any hardware display dependencies. Mapping slides: -1 to 1 (the definition slide says 0 to 1)."
    ],
    [
     "Screen space depends on what?",
     "The resolution of the display, the size of the window that displays the graphics, and the window aspect ratio."
    ],
    [
     "Aspect ratio",
     "width / height"
    ],
    [
     "World to NDC: sx and dx",
     "\\(s_x=\\frac{2}{w.r-w.l}\\) and \\(d_x=-\\frac{w.r+w.l}{w.r-w.l}\\). In y use top and bottom."
    ],
    [
     "NDC to screen: sx and dx",
     "sx = width/2 and dx = width/2 + Dxmin. sy = height/2 and dy = height/2 + Dymin."
    ],
    [
     "Window to viewport directly (VX)",
     "\\(V_X=\\frac{VX_{max}-VX_{min}}{WX_{max}-WX_{min}}(W_X-WX_{min})+VX_{min}\\)"
    ],
    [
     "Clipping",
     "The removal of part of a scene: only the part of the object that lies inside the rectangular window is drawn."
    ],
    [
     "Point clipping condition (to keep the point)",
     "xmin ≤ x ≤ xmax and ymin ≤ y ≤ ymax. If any one of the 4 inequalities fails, the point is clipped."
    ],
    [
     "Trivial accept and trivial reject",
     "Accept: both endpoints inside all edges (code1 OR code2 = 0000). Reject: both endpoints outside the same edge (code1 AND code2 is not 0000)."
    ],
    [
     "Cohen-Sutherland code order",
     "T B R L: top, bottom, right, left. A bit is 1 when the point is outside on that side."
    ],
    [
     "The 9 region codes, row by row",
     "Above: 1001, 1000, 1010. Middle: 0001, 0000, 0010. Below: 0101, 0100, 0110."
    ],
    [
     "Sign functions of the code",
     "T from ymax - y, B from y - ymin, R from xmax - x, L from x - xmin. Negative gives 1; zero or positive gives 0."
    ],
    [
     "Intersection with a horizontal edge (T or B)",
     "y is the edge value and x = x0 + (y - y0)/m."
    ],
    [
     "Intersection with a vertical edge (R or L)",
     "x is the edge value and y = y0 + m(x - x0)."
    ],
    [
     "Polygon clipping: 3 differences from line clipping",
     "(1) The input is a polygon, a list of vertices. (2) The output is one or more polygons. (3) It may generate vertices that do not lie on any edge of the original polygon."
    ],
    [
     "Sutherland-Hodgeman: basic idea",
     "Consider each edge of the viewport individually and clip the whole polygon against it. After doing all edges, the polygon is fully clipped."
    ],
    [
     "Sutherland-Hodgeman: the 4 cases",
     "in to in: save the second vertex. in to out: save the intersection. out to out: save nothing. out to in: save the intersection, then the inside vertex."
    ]
   ],
   "qa": [
    [
     "Sheet 5, Q1. What is the region code in Cohen-Sutherland's algorithm for clipping a line? How does the region code tell us that a point is outside the window?",
     "There are 9 regions: the viewing window and its surrounding 8 regions. To code 9 regions we need 4 bits, T B R L. T = 1 for any region above the window, B = 1 below it, R = 1 to its right, L = 1 to its left, and 0 anywhere else. Codes: above 1001, 1000, 1010; middle 0001, 0000, 0010; below 0101, 0100, 0110. The bits come from the signs of ymax - y, y - ymin, xmax - x and x - xmin (negative gives 1). If the code of a point has a nonzero bit, the point is outside the clipping window; 0000 means inside.",
     "Sheet 5"
    ],
    [
     "Sheet 5, Q2. Window (xmin, ymin) = (2, 2), (xmax, ymax) = (5, 4). (a) Use the sign function to find the codes of A = (1, 1) and B = (3, 5). (b) Clip the line AB with Cohen-Sutherland.",
     "(a) A: ymax - y = 3 gives T = 0; y - ymin = -1 gives B = 1; xmax - x = 4 gives R = 0; x - xmin = -1 gives L = 1. A = 0101. B: -1 gives T = 1; 3 gives B = 0; 2 gives R = 0; 1 gives L = 0. B = 1000. (b) OR = 1101 and AND = 0000, so clip. m = (5 - 1)/(3 - 1) = 2. A with the bottom edge y = 2: x = 1 + 1/2 = 1.5, point (1.5, 2), code 0001. Again with the left edge x = 2: y = 1 + 2(1) = 3, point (2, 3), code 0000. B with the top edge y = 4: x = 1 + 3/2 = 2.5, point (2.5, 4), code 0000. OR = 0000, accept. The visible part is from (2, 3) to (2.5, 4).",
     "Sheet 5"
    ],
    [
     "Sheet 5, Q3 a and b. Write down the 4-bit region code. How does it tell us that point X (above the window) is outside, line AB (inside) is totally visible, and line KL (on the left) is totally invisible?",
     "The code is T B R L with the 9 values 1001, 1000, 1010 / 0001, 0000, 0010 / 0101, 0100, 0110. (i) X has code 1000: it has a nonzero bit, so X is outside. (ii) A and B both have code 0000, so code(A) OR code(B) = 0000: AB is totally visible (trivially accepted). (iii) K is below left, 0101, and L is above left, 1001: code(K) AND code(L) = 0001, not 0000, so both ends are left of the window and KL is totally invisible (trivially rejected).",
     "Sheet 5"
    ],
    [
     "Sheet 5, Q3 c. Window (3, 3) to (6, 5). Use Cohen-Sutherland to find the visible part of the line EI, with E = (4, 1) and I = (8, 6).",
     "E = 0100 and I = 1010. OR = 1110, AND = 0000, so clip. m = (6 - 1)/(8 - 4) = 1.25. E with the bottom edge y = 3: x = 4 + 2/1.25 = 5.6, point (5.6, 3), code 0000. I with the top edge y = 5: x = 4 + 4/1.25 = 7.2, point (7.2, 5), code 0010, still outside. Then with the right edge x = 6: y = 1 + 1.25(2) = 3.5, point (6, 3.5), code 0000. OR = 0000, accept. The visible part is from (5.6, 3) to (6, 3.5).",
     "Sheet 5"
    ],
    [
     "A window has the corners (0, 0) and (5, 3). Find the visible portion of the line from P1(-1, 0) to P2(4, 5). Show every step.",
     "P1 is left of the window: 0001. P2 is above it: 1000. OR = 1001 is not 0000 (no trivial accept). AND = 0000 (no trivial reject). m = 5/5 = 1. P1 with the left edge x = 0: y = 0 + 1(0 + 1) = 1, giving (0, 1), code 0000. P2 with the top edge y = 3: x = 4 + (3 - 5)/1 = 2, giving (2, 3), code 0000. OR = 0000, accept. The visible portion is from (0, 1) to (2, 3)."
    ],
    [
     "Describe the Cohen-Sutherland line clipping algorithm.",
     "(1) Divide the plane into 9 regions and give each endpoint its 4-bit code T B R L. (2) If code1 OR code2 = 0000, the line is trivially visible: draw it. (3) If code1 AND code2 is not 0000, the line is trivially invisible: reject it. (4) Otherwise take an endpoint outside the window and read its code from left to right. At the first 1, find the intersection with that edge: T: y = ymax, B: y = ymin, with x = x0 + (y - y0)/m; R: x = xmax, L: x = xmin, with y = y0 + m(x - x0). (5) Replace the endpoint by the intersection, recode it and repeat from step 2."
    ],
    [
     "What are the three coordinate systems of 2D viewing, and in what order are they used?",
     "(1) World coordinate system: allows the user to set any dimension without being forced by any output device; the application model is defined in it. (2) Normalized device coordinates: an intermediate space without hardware dependencies, from -1 to 1 on the mapping slides (0 to 1 on the definition slide). (3) Device coordinate system: the coordinates of the specific device, from (0, 0) to (Xmax, Ymax). The order is world, then NDC, then device (screen)."
    ],
    [
     "Window: x from 2 to 4, y from 3 to 5. Viewport: x from 20 to 50, y from 20 to 25. Find the viewport point of the world point (2.5, 3.5).",
     "VX = (50 - 20)/(4 - 2) × (2.5 - 2) + 20 = 15 × 0.5 + 20 = 27.5. VY = (25 - 20)/(5 - 3) × (3.5 - 3) + 20 = 2.5 × 0.5 + 20 = 21.25. The point is (27.5, 21.25).",
     "Book example"
    ],
    [
     "Explain the Sutherland-Hodgeman polygon clipping algorithm and its four cases.",
     "The polygon is an ordered list of vertices. It is clipped against one window edge at a time; the resulting list is clipped against the next edge, and after all four edges it is fully clipped. For each polygon edge, from the previous vertex to the current one: (1) outside to outside: output nothing. (2) outside to inside: output the intersection and the inside vertex. (3) inside to outside: output the intersection. (4) inside to inside: output the second vertex (the first was saved before)."
    ]
   ],
   "quiz": [
    {
     "q": "Window (xmin, ymin) = (2, 2) and (xmax, ymax) = (5, 4). Apply the sign function method: what is the 4-bit region code (T B R L) of the end point A = (1, 1)?",
     "o": [
      [
       "1001",
       "This is above and left. A has y = 1, which is below ymin = 2, so the bit B is 1, not T."
      ],
      [
       "0110",
       "This is below and right. A has x = 1, smaller than xmin = 2, so it is on the left side."
      ],
      [
       "0101",
       "Correct. y - ymin = -1 is negative, so B = 1; x - xmin = -1 is negative, so L = 1; the other two differences are positive."
      ],
      [
       "0001",
       "This is only left. It forgets that y = 1 is also below the window, so the bit B is missing."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "Window (2, 2) to (5, 4). Clip the line AB with Cohen-Sutherland, A = (1, 1) and B = (3, 5). What is the visible part?",
     "o": [
      [
       "(2, 3) to (2.5, 4)",
       "Correct. m = 2. A goes to (1.5, 2), is still left, then goes to (2, 3). B meets the top edge y = 4 at x = 2.5."
      ],
      [
       "(1.5, 2) to (2.5, 4)",
       "This stops after the first clip of A. The point (1.5, 2) has code 0001: it is still left of x = 2 and must be clipped again."
      ],
      [
       "(2, 2) to (3, 4)",
       "These come from moving each point to the edge without using the line equation. Neither (2, 2) nor (3, 4) lies on y = 2x - 1."
      ],
      [
       "(2, 3) to (3, 4)",
       "The first point is right, but for B only y was changed to 4 and x was left at 3. At y = 4 the line has x = 2.5."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "Window (3, 3) to (6, 5). Which part of the line EI is visible, with E = (4, 1) and I = (8, 6)?",
     "o": [
      [
       "(5.6, 3) to (7.2, 5)",
       "E is clipped correctly, but (7.2, 5) has code 0010: it is still to the right of x = 6 and needs a second clip."
      ],
      [
       "(4, 3) to (6, 5)",
       "The points were moved to the edges without the line equation: at y = 3 the line has x = 5.6, not 4."
      ],
      [
       "(6.5, 3) to (6, 2.6)",
       "This uses the slope upside down, 4/5 instead of 5/4. Both points then fall outside the window or off the line."
      ],
      [
       "(5.6, 3) to (6, 3.5)",
       "Correct. m = 1.25. E meets y = 3 at x = 5.6; I meets the top edge at (7.2, 5), then the right edge x = 6 at y = 3.5."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "In the figure of Sheet 5, K lies below and left of the window and L lies above and left of it. How does the region code tell us that the line KL is totally invisible?",
     "o": [
      [
       "code(K) OR code(L) = 0000",
       "An OR of 0000 means that both ends are inside: this is the test for a totally visible line."
      ],
      [
       "code(K) AND code(L) = 0001, which is not 0000",
       "Correct. K = 0101 and L = 1001 share the bit L, so both ends are left of the window and the whole line is outside."
      ],
      [
       "code(K) and code(L) are different",
       "Different codes prove nothing: the ends of a partly visible line have different codes too."
      ],
      [
       "code(K) OR code(L) = 1101, which is not 0000",
       "The OR value is right, but a nonzero OR only says \"not trivially accepted\". A line that is partly visible also gives it."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "If the region code of a point has a nonzero bit, this tells us that the point is outside the clipping window.",
     "o": [
      [
       "True",
       "Correct. Each bit that is 1 means the point is outside one of the edges; only 0000 is the code of the window itself."
      ],
      [
       "False",
       "A point inside the window or on its border gives four differences that are zero or positive, so its code is always 0000."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "Window with lower left corner (-3, 1) and upper edge y = 6. The line ab goes from (-4, 2) to (-1, 7). Which row is right?",
     "o": [
      [
       "Codes 0001 and 1000, OR = 1001, AND = 1001, rejected",
       "The AND is wrong: the two codes have no 1 in the same position, so AND = 0000 and the line is not trivially rejected."
      ],
      [
       "Codes 0000 and 1000, OR = 1000, AND = 0000, clipped",
       "The first code is wrong: x = -4 is smaller than xmin = -3, so the point (-4, 2) is left of the window, 0001."
      ],
      [
       "Codes 0001 and 1000, OR = 1001, AND = 0000, clipped",
       "Correct. One end is left and the other is above, so the OR is not 0000 and the AND is 0000: the line must be clipped."
      ],
      [
       "Codes 0010 and 0100, OR = 0110, AND = 0000, clipped",
       "These bits mean right and below. The points are left of the window and above it, so T B R L was read in the wrong order."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "What is the largest number of sides that a triangle can have after it is clipped by a rectangular window?",
     "o": [
      [
       "Three",
       "Triangle to triangle is one of the drawn outcomes, but not the largest; the slides also show results with 4 and 5 sides."
      ],
      [
       "Five",
       "A 5-gon is one of the outcomes drawn on the slide, but not the largest: a long thin triangle across the window gives more."
      ],
      [
       "Unlimited",
       "Each of the 4 window edges can add at most one side to a triangle, so the number cannot grow without limit."
      ],
      [
       "Seven",
       "Correct. The slide answers \"seven\": the 3 sides of the triangle and at most one new side for each of the 4 window edges."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The world window goes from x = 0 to x = 10. NDC goes from -1 to 1. What is the NDC x of the world point x = 7.5?",
     "o": [
      [
       "0.75",
       "This maps the window to the range 0 to 1. With the range -1 to 1 the scale is 2/10 and there is an offset of -1."
      ],
      [
       "0.5",
       "Correct. sx = 2/(10 - 0) = 0.2 and dx = -(10 + 0)/10 = -1, so x = 0.2 × 7.5 - 1 = 0.5."
      ],
      [
       "1.5",
       "The scale 0.2 × 7.5 = 1.5 is right, but the offset dx = -1 was forgotten. The result is even outside -1 to 1."
      ],
      [
       "2.5",
       "Here the offset was added with the wrong sign: 1.5 + 1. The formula has dx = -(r + l)/(r - l)."
      ]
     ],
     "a": 1
    },
    {
     "q": "A screen region starts at Dxmin = 100 and has width = 400. Which screen x belongs to the NDC value 0.5?",
     "o": [
      [
       "100",
       "Only the scaling was done: 200 × 0.5 = 100. The offset dx = width/2 + Dxmin = 300 is missing."
      ],
      [
       "300",
       "This is the screen x of the NDC value 0, the centre of the region. It treats 0.5 as the middle of the range 0 to 1."
      ],
      [
       "400",
       "Correct. sx = 400/2 = 200 and dx = 200 + 100 = 300, so x = 200 × 0.5 + 300 = 400."
      ],
      [
       "500",
       "The scale was taken as the whole width: 400 × 0.5 + 300. NDC is 2 units wide, so the scale is width/2."
      ]
     ],
     "a": 2
    },
    {
     "q": "A window has x from 10 to 30 and its viewport has x from 100 to 300. Which VX belongs to WX = 15?",
     "o": [
      [
       "250",
       "WXmin was not subtracted: 10 × 15 + 100. The formula scales the distance from the left edge, WX - WXmin."
      ],
      [
       "50",
       "The scaled distance 10 × 5 = 50 is right, but VXmin = 100 must still be added."
      ],
      [
       "100.5",
       "The scale was turned upside down: 20/200 = 0.1. It must be viewport width over window width, 200/20 = 10."
      ],
      [
       "150",
       "Correct. VX = (300 - 100)/(30 - 10) × (15 - 10) + 100 = 10 × 5 + 100 = 150."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which of these does screen space NOT depend on, according to the slides?",
     "o": [
      [
       "The units in which the model is defined",
       "Correct. Those belong to world space, which is independent of screen and window sizes. Screen space depends on the other three."
      ],
      [
       "The resolution of the display",
       "The slide lists it first: the resolution is the number of pixels in x and y, and pixels are addressed in screen space."
      ],
      [
       "The size of the window that displays our graphics",
       "This is the second item of the slide list: a larger display window has more pixel positions."
      ],
      [
       "The window aspect ratio",
       "This is the third item of the slide list; the aspect ratio is width / height."
      ]
     ],
     "a": 0
    },
    {
     "q": "In Sutherland-Hodgeman, a polygon edge goes from a vertex outside the clip edge to a vertex inside it. What is saved?",
     "o": [
      [
       "Nothing",
       "Nothing is saved only when both vertices are outside. Here part of the edge is inside."
      ],
      [
       "The intersection point and then the inside vertex",
       "Correct. The edge crosses the clip edge, so the intersection is new, and it ends inside, so its end vertex is saved too."
      ],
      [
       "The intersection point only",
       "This is the case inside to outside: the edge leaves, so its end vertex is dropped."
      ],
      [
       "The inside vertex only",
       "This is the case inside to inside, where there is no crossing. Here the edge crosses, so an intersection is needed."
      ]
     ],
     "a": 1
    },
    {
     "q": "Window (0, 0) to (8, 6). Which part of the line from (-2, 1) to (6, 9) is visible?",
     "o": [
      [
       "(0, 1) to (6, 6)",
       "Only one coordinate of each end was changed. On the line y = x + 3, x = 0 gives y = 3 and y = 6 gives x = 3."
      ],
      [
       "(0, 3) to (6, 9)",
       "The second end was not clipped: y = 9 is above ymax = 6, so its code is 1000."
      ],
      [
       "(0, 3) to (3, 6)",
       "Correct. m = 8/8 = 1. Left edge x = 0: y = 1 + 2 = 3. Top edge y = 6: x = 6 + (6 - 9)/1 = 3."
      ],
      [
       "No part of it",
       "The codes are 0001 and 1000 with AND = 0000, and after clipping the OR is 0000, so a part is visible."
      ]
     ],
     "a": 2
    },
    {
     "q": "Why do we clip before scan conversion?",
     "o": [
      [
       "To give the object its final colours before it is drawn",
       "Colouring has nothing to do with clipping; clipping only removes the parts that lie outside the window."
      ],
      [
       "To change world coordinates into normalized coordinates",
       "That is the world to NDC mapping, a scale and an offset. Clipping does not change the coordinate system."
      ],
      [
       "To make every polygon convex",
       "Clipping gives no such guarantee; a concave polygon may even become several polygons."
      ],
      [
       "To avoid work on pixels outside the window and writing outside the frame buffer",
       "Correct. The slide says it is a bad idea to rasterize outside the frame buffer bounds, and a waste to scan convert pixels outside the window."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is a viewport in 2D viewing?",
     "o": [
      [
       "A window that displays graphics",
       "The near trap: the window is chosen in world coordinates. The viewport is the region of the screen it is mapped to, so it is not itself the window."
      ],
      [
       "A tool for creating graphics",
       "A viewport creates nothing: it is only a rectangle given by its minimum and maximum x and y on the device."
      ],
      [
       "A region of the screen where graphics are displayed",
       "Correct. The window is the part of the world we choose to show; the viewport is the area of the display, in device coordinates, where that part is drawn. (L7, Window to viewport mapping)"
      ],
      [
       "A type of graphic",
       "It is an area for showing graphics, not a kind of picture such as raster or vector graphics."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following is defined as the process of elimination of parts of a scene outside a window or a viewport?",
     "o": [
      [
       "Editing",
       "Editing means changing the content of a drawing. It is not the name of removing what lies outside a window."
      ],
      [
       "Cutting",
       "The word sounds near, but it is not the graphics term: the slides and the book call this process clipping."
      ],
      [
       "Plucking",
       "This is not a computer graphics term at all; nothing in the viewing chapter uses it."
      ],
      [
       "Clipping",
       "Correct. \"Clipping refers to the removal of part of a scene\": only the part of the object inside the window is drawn. (L7, Clipping)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2023/24 Summer, Exam 2023/24"
    },
    {
     "q": "The object space or the space in which the application model is defined is called ______",
     "o": [
      [
       "World co-ordinate system",
       "Correct. The world coordinate system lets the user define the graphics in the natural units of the problem, without being tied to any device. (L7, Coordinate systems)"
      ],
      [
       "Screen co-ordinate system",
       "Screen coordinates address the pixels of one display; the model is changed to them only at the end."
      ],
      [
       "World window",
       "The window is only the rectangle of the world chosen to be shown, not the whole space of the model."
      ],
      [
       "Interface window",
       "This is a term of user interfaces. The chapter names only world, normalized and device coordinates."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer, Exam 2023/24"
    }
   ]
  },
  {
   "n": 8,
   "title": "Colour Models",
   "notes": [
    {
     "h": "What a colour model is, and its two types",
     "pts": [
      "<b>Definition:</b> a colour model is an <b>orderly system for creating a whole range of colours from a small set of primary colours</b>.",
      "<b>Two types:</b> additive and subtractive. <b>Additive</b> models use <b>light</b> to display colour; the colours we perceive are the result of <b>transmitted light</b>. <b>Subtractive</b> models use <b>printing inks</b>; the colours we perceive are the result of <b>reflected light</b>.",
      "There are several established models in computer graphics. The two most common are <b>RGB</b> (Red-Green-Blue) for <b>computer display</b> and <b>CMYK</b> (Cyan-Magenta-Yellow-Black) for <b>printing</b>.",
      "<b>The figure:</b> two sets of three overlapping circles. In the additive set (red, green, blue) the centre is <b>white</b>. In the subtractive set (cyan, magenta, yellow) the centre is <b>dark, ideally black</b>."
     ],
     "table": [
      [
       "",
       "Additive",
       "Subtractive"
      ],
      [
       "Uses",
       "light",
       "printing inks"
      ],
      [
       "Colours come from",
       "transmitted light",
       "reflected light"
      ],
      [
       "Common example",
       "RGB",
       "CMYK"
      ],
      [
       "Used for",
       "computer display",
       "printing"
      ]
     ],
     "fig": [
      "cg-8-mix"
     ],
     "figAt": {
      "cg-8-mix": 3
     },
     "figH": {
      "cg-8-mix": "Three lamps, or three inks"
     }
    },
    {
     "h": "The RGB colour model",
     "pts": [
      "<b>RGB is an additive colour model for computer displays.</b> It uses light to display colour, and its colours result from transmitted light. The primary colours are <b>red, green and blue</b>.",
      "<b>Red + Green + Blue = White.</b> No light at all gives black.",
      "<b>Where two primaries overlap we see a new colour:</b> green + blue = <b>cyan</b> (a greenish blue), red + blue = <b>magenta</b> (a bluish red; the slide prints \"blushed red\"), red + green = <b>yellow</b> (a bright yellow).",
      "Each primary light can be dimmed from fully off (0) to fully on (1), and the mixtures give all the colours the monitor can show (course book).",
      "<b>In a monitor (book):</b> an RGB image consists of <b>3 component images</b>, one for each primary colour. They combine on the phosphor screen to produce one composite colour image. Acquiring a colour image is the reverse: <b>3 filters</b> sensitive to red, green and blue."
     ]
    },
    {
     "h": "The RGB cube and the number of colours",
     "pts": [
      "<b>The cube:</b> R, G and B are three axes, each from 0 to 1. Any RGB colour is a point in the cube. The table above gives its 8 corners.",
      "<b>Grey scale:</b> the dotted diagonal from <b>black (0,0,0) to white (1,1,1)</b>. On it R = G = B.",
      "<b>Opposite corners are complementary colours:</b> red and cyan, green and magenta, blue and yellow. Their coordinates add up to (1,1,1).",
      "<b>Levels:</b> usually one byte for each component, an integer from 0 to 255, so 256 levels each. The total number of different colours is \\[(2^8)^3=2^{24}=16{,}777{,}216\\]",
      "<b>Pixel depth:</b> the number of bits used to represent each pixel in RGB space. Three bytes give 24 bits: \"24-bit colour\"."
     ],
     "table": [
      [
       "Colour",
       "(R, G, B)",
       "Colour",
       "(R, G, B)"
      ],
      [
       "black",
       "(0, 0, 0)",
       "white",
       "(1, 1, 1)"
      ],
      [
       "red",
       "(1, 0, 0)",
       "cyan",
       "(0, 1, 1)"
      ],
      [
       "green",
       "(0, 1, 0)",
       "magenta",
       "(1, 0, 1)"
      ],
      [
       "blue",
       "(0, 0, 1)",
       "yellow",
       "(1, 1, 0)"
      ]
     ],
     "fig": [
      "cg-8-cube",
      "cg-8-levels"
     ],
     "figAt": {
      "cg-8-cube": 2,
      "cg-8-levels": 4
     },
     "figH": {
      "cg-8-cube": "Walk from black to white",
      "cg-8-levels": "Where does 16,777,216 come from?"
     }
    },
    {
     "h": "The CMYK colour model",
     "pts": [
      "<b>CMYK is a subtractive colour model</b>, the <b>standard colour model used in offset printing</b> for full-colour documents. Because such printing uses inks of these four basic colours, it is often called <b>four-color printing</b>.",
      "<b>The letters:</b> C = cyan, M = magenta, Y = yellow, K = the <b>key</b> colour, black.",
      "<b>The equations above:</b> + means additive mixing of light, - means subtraction of light, W is white. For example cyan is what remains of white light when red is taken away.",
      "<b>Complementary colour:</b> in each equation, the colour on the left is the complementary colour of the one at the extreme right. Cyan is the complement of red, <b>magenta of green</b>, yellow of blue.",
      "<b>With numbers from 0 to 1</b> white is 1, so \\[C=1-R\\] \\[M=1-G\\] \\[Y=1-B\\] Example: RGB (0.2, 0.5, 0.9) is CMY (0.8, 0.5, 0.1). (The book leaves a blank where this equation should be; it follows from the slide ‡)"
     ],
     "formula": [
      "C (cyan)    = G + B = W - R",
      "M (magenta) = R + B = W - G",
      "Y (yellow)  = R + G = W - B"
     ],
     "fig": [
      "cg-8-to-cmy"
     ],
     "figAt": {
      "cg-8-to-cmy": 4
     },
     "figH": {
      "cg-8-to-cmy": "The ink is what is missing from white"
     }
    },
    {
     "h": "The process of reflection: how inks make colours",
     "pts": [
      "<b>Cyan ink</b> means ink that, when it is applied to white paper and illuminated by white light, will <b>absorb the red component</b>, allowing the green and blue, which combine to produce cyan, to be <b>reflected back</b>.",
      "<b>Cyan + yellow = green:</b> put a layer of yellow over the cyan. The yellow ink absorbs the blue light and the cyan absorbs the red, so only green comes back.",
      "<b>Cyan + magenta = blue</b> and <b>magenta + yellow = red</b>, by the same reasoning.",
      "<b>All three together absorb all the incident light, producing black.</b>",
      "These subtractive primaries are the ones an <b>artist working in conventional media</b> must use: a range of colours is produced by mixing primary coloured paint. (The figure shows magenta, yellow and cyan crayons and the colour wheel they give.)"
     ],
     "table": [
      [
       "Dye colour",
       "Absorbs",
       "Reflects"
      ],
      [
       "cyan",
       "red",
       "blue and green"
      ],
      [
       "magenta",
       "green",
       "blue and red"
      ],
      [
       "yellow",
       "blue",
       "red and green"
      ],
      [
       "black",
       "all",
       "none"
      ]
     ],
     "fig": [
      "cg-8-ink"
     ],
     "figAt": {
      "cg-8-ink": 3
     },
     "figH": {
      "cg-8-ink": "Follow the light down to the paper and back"
     }
    },
    {
     "h": "Why black (K) is added",
     "pts": [
      "In theory C + M + Y = black. In practice there are three problems: (1) combining actual inks of all three colours <b>does not produce a very good black</b>; (2) applying three different inks is <b>not very good for the paper</b>; (3) it leads to <b>longer drying times</b>.",
      "<b>So in magazine and book printing the three subtractive primaries are augmented with black</b>, and CMY becomes CMYK.",
      "The course book gives the same reason in short: equal amounts of cyan, magenta and yellow produce black, but in practice black is a dominant colour in printing, so black is added to the model.",
      "<b>The figure</b> shows the same green traffic light in RGB and in CMYK: the CMYK picture looks duller."
     ]
    },
    {
     "h": "Gamut: which colours each model can produce",
     "pts": [
      "<b>Gamut</b> = the range of colours that a model or device can produce.",
      "<b>The CMYK gamut is smaller than RGB, but it is not a strict subset:</b> there are CMYK colours that fall outside the RGB gamut, <b>and vice versa</b>.",
      "<b>The CMYK gamut is not triangular</b>, because of the different colour mixing method and the presence of the black. In the diagram the RGB gamut is a triangle and the CMYK gamut has more sides.",
      "<b>Practical meaning:</b> a bright colour on the screen may have no exact ink mixture, so the printed page can look different."
     ],
     "fig": [
      "cg-8-gamut"
     ],
     "figAt": {
      "cg-8-gamut": 2
     },
     "figH": {
      "cg-8-gamut": "Three colours, two gamuts"
     }
    },
    {
     "h": "The HSV colour model",
     "pts": [
      "<b>Hue, Saturation, Value (HSV)</b> describes colours (<b>hue</b> or tint) in terms of their shade (<b>saturation</b>) and their brightness (<b>value</b>). <b>HSV and HSB are the same</b> (B = brightness).",
      "It is based on <b>polar coordinates</b>, developed in the <b>1970s</b> for computer graphics applications. It is used today in <b>colour pickers</b>, in <b>image editing software</b>, and less commonly in image analysis and computer vision.",
      "<b>Hue (H):</b> the colour type (such as red, green), an angle from <b>0 to 360 degrees</b>. The table above gives the six main angles on the colour wheel.",
      "<b>Saturation (S):</b> from <b>0 to 100%</b>, also called the <b>purity</b>. The lower the saturation, the more <b>greyness</b> is present and the more <b>faded</b> the colour will appear.",
      "<b>Value (V):</b> the brightness, from <b>0 to 100%</b>. At V = 0 every colour is black ‡.",
      "<b>The figure is a cylinder:</b> hue goes around it, saturation from the axis outwards, value from bottom to top. HSV is a <b>nonlinear transformation of the RGB colour space</b>: it rearranges the geometry of RGB to be more <b>intuitive and perceptually relevant</b>, based on the colour wheel."
     ],
     "table": [
      [
       "Hue",
       "Colour",
       "Hue",
       "Colour"
      ],
      [
       "0°",
       "red",
       "180°",
       "cyan"
      ],
      [
       "60°",
       "yellow",
       "240°",
       "blue"
      ],
      [
       "120°",
       "green",
       "300°",
       "magenta"
      ]
     ],
     "fig": [
      "cg-8-hsv"
     ],
     "figAt": {
      "cg-8-hsv": 5
     },
     "figH": {
      "cg-8-hsv": "Turn the hue, fade it, darken it"
     }
    },
    {
     "h": "Colour pickers",
     "pts": [
      "<b>HSV picker:</b> we control the V value, the corresponding slice through the cylinder is displayed as a disk, and a colour is selected by <b>clicking on a point in the disk</b>. The point fixes the hue (its angle) and the saturation (its distance from the centre).",
      "<b>RGB picker:</b> simply uses <b>sliders</b> to control the three components.",
      "<b>Spectrum picker:</b> lets you pick your colour <b>directly by clicking</b> on the spectrum."
     ]
    },
    {
     "h": "RGB and CMYK compared",
     "pts": [
      "This comparison is an exam question by itself (Final 2022/2023): define the colour model first, then give the rows of the table above.",
      "<b>The link between them:</b> the secondary colours of one are the primary colours of the other. Two lights of RGB give cyan, magenta or yellow; two inks of CMY give red, green or blue.",
      "<b>Easy to confuse:</b> green + blue <b>light</b> gives cyan, but cyan + yellow <b>ink</b> gives green. Always ask: light or ink?"
     ],
     "table": [
      [
       "",
       "RGB",
       "CMYK"
      ],
      [
       "Primary colours",
       "red, green, blue",
       "cyan, magenta, yellow + black (key)"
      ],
      [
       "Type",
       "additive",
       "subtractive"
      ],
      [
       "Uses",
       "light",
       "printing inks"
      ],
      [
       "Colours result from",
       "transmitted light",
       "reflected light"
      ],
      [
       "Used for",
       "computer displays",
       "offset (four-color) printing"
      ],
      [
       "All primaries together",
       "white",
       "black"
      ],
      [
       "Nothing added",
       "black (no light)",
       "white (the paper)"
      ],
      [
       "Gamut",
       "larger, a triangle",
       "smaller, not a triangle, not a strict subset"
      ]
     ],
     "fig": [
      "cg-8-compare"
     ],
     "figAt": {
      "cg-8-compare": 1
     },
     "figH": {
      "cg-8-compare": "One colour, made twice"
     }
    },
    {
     "h": "Course book: describing coloured light",
     "pts": [
      "<b>Three basic quantities describe a chromatic light source.</b> <b>Radiance</b> (watt): the total amount of energy that flows from the light source. <b>Luminance</b> (lumens, lm): the amount of energy an observer <b>perceives</b> from the source; it varies with the distance from the source, the wavelength, etc. <b>Brightness</b>: a <b>subjective</b> descriptor of the colour sensation.",
      "<b>X-ray example:</b> the source can have a large radiance, but the eye sees nothing, so its luminance is almost zero ‡.",
      "<b>Primary colours of light:</b> red (700 nm), green (546.1 nm), blue (435.8 nm). Of the cones in the eye, <b>65%</b> are sensitive to red light, <b>33%</b> to green and <b>2%</b> to blue. Mixing R, G and B may <b>not</b> generate all visible colours.",
      "<b>Colours are distinguished by brightness, hue and saturation.</b> Hue: the dominant wavelength, the dominant colour as perceived by an observer (when we call an object red we give its hue). Saturation: the relative purity, or the amount of <b>white light</b> mixed with a hue. <b>Hue and saturation together are called chromaticity.</b>"
     ]
    },
    {
     "h": "Course book: the chromaticity diagram and the gamut",
     "pts": [
      "<b>Tri-stimulus values</b> X, Y, Z are the amounts of red, green and blue needed to form a particular colour. The <b>trichromatic coefficients</b> are \\[x=\\frac{X}{X+Y+Z}\\] \\[y=\\frac{Y}{X+Y+Z}\\] \\[z=\\frac{Z}{X+Y+Z}\\]",
      "Since <b>x + y + z = 1</b>, x and y alone are enough to draw the diagram. Example: X = 2, Y = 3, Z = 5 gives x = 0.2, y = 0.3, z = 0.5.",
      "<b>CIE chromaticity diagram</b> (tongue shape): x axis = red, y axis = green. Colours on the <b>boundary are completely saturated</b>. As a point leaves the boundary and approaches the <b>point of equal energy</b>, more white is added and it becomes less saturated; at that point the <b>saturation is zero</b>.",
      "<b>Colour gamut:</b> any 3 points in the diagram can produce all the colours <b>within their triangle</b>. Because of the tongue shape, <b>no mixing of three primary colours can produce all possible colours</b>."
     ]
    },
    {
     "h": "Course book: RYB, HSI and NTSC (YIQ)",
     "pts": [
      "<b>RYB</b> (red, yellow, blue): a <b>subtractive</b> model for mixing <b>painting pigments</b>. The chapter lists RGB for displays, CMYK for printing and RYB for paints.",
      "<b>HSI</b> (hue, saturation, intensity) corresponds to the way <b>humans describe and interpret colour</b>: nobody describes a car by percentages of the primary colours. <b>Hue</b> describes the pure colour, <b>saturation</b> the degree to which a pure colour is diluted by white light, <b>intensity</b> is a key factor in describing the colour sensation.",
      "HSI is constructed by looking at the RGB cube <b>from the top</b> (along the grey diagonal, which gives a hexagon ‡). Hue and saturation lie in a plane <b>perpendicular to the intensity axis</b>.",
      "<b>NTSC colour space (YIQ):</b> used in <b>television in the USA</b>. Its advantage: the <b>grey-scale information is separated from the colour data</b>, so the same signal is used for monochrome and colour TV. Three components: <b>luminance Y</b> (grey scale), <b>hue I</b> and <b>saturation Q</b> (colour), as the book names them.",
      "The book leaves the NTSC equation blank. The usual luminance formula is \\[Y=0.299R+0.587G+0.114B\\] ‡"
     ]
    },
    {
     "h": "Course book: indexed images and MATLAB",
     "pts": [
      "<b>An indexed image has 2 components:</b> a <b>data matrix</b> and a <b>colour map matrix</b>. The colour of each pixel is found by using the value of the data matrix as a <b>pointer into the map</b>.",
      "<b>Colour maps:</b> autumn (red, orange, yellow); cool (cyan to magenta); copper (black to bright copper); gray (linear grey scale); hot (black, red, orange, yellow, white).",
      "<b>More maps:</b> jet (blue to red through cyan, yellow, orange); pink (pastel shades of pink); spring (magenta and yellow); summer (green and yellow); winter (blue and green). (For jet the book also prints \"shade of gray\"; the jet map contains no grey ‡)",
      "<b>The code above:</b> <code>i(:,:,1)</code> takes the red component, <code>cat(3,...)</code> joins three components into one image, <code>imcomplement</code> converts RGB to CMY and back (it is 1 minus each value), <code>gray2ind</code>, <code>ind2rgb</code> and <code>rgb2ntsc</code> convert between image types.",
      "<b>Spatial filtering of colour images:</b> use the filters described for grey-scale images without any changes."
     ],
     "code": "i = im2double(imread('peppers.png'));\nir = i(:,:,1);   % red\nig = i(:,:,2);   % green\nib = i(:,:,3);   % blue\nfigure, imshow(ir);\nrgb_image = cat(3, ir, ig, ib);\n\nx = imread('trees.tif');\nfigure, imshow(x, copper);\n\nj = imread('cameraman.tif');\ng = gray2ind(j, 255);\nfigure, imshow(g, jet(255));\nrgb2 = ind2rgb(g, jet(255));\n\nyiq = rgb2ntsc(rgb_image);\nY = yiq(:,:,1);  % luminance\nI = yiq(:,:,2);  % hue\nQ = yiq(:,:,3);  % saturation\n\ncmy  = imcomplement(rgb_image);\nback = imcomplement(cmy);"
    }
   ],
   "cards": [
    [
     "Colour model",
     "An orderly system for creating a whole range of colours from a small set of primary colours."
    ],
    [
     "Additive colour models",
     "Use light to display colour. The colours perceived are the result of transmitted light. Example: RGB."
    ],
    [
     "Subtractive colour models",
     "Use printing inks. The colours perceived are the result of reflected light. Example: CMYK."
    ],
    [
     "RGB: type, use, sum of primaries",
     "Additive; computer displays; Red + Green + Blue = White."
    ],
    [
     "Mixing two lights",
     "G + B = cyan, R + B = magenta, R + G = yellow."
    ],
    [
     "Corners of the RGB cube",
     "black (0,0,0), white (1,1,1), red (1,0,0), green (0,1,0), blue (0,0,1), yellow (1,1,0), magenta (1,0,1), cyan (0,1,1)."
    ],
    [
     "Where is the grey scale in the RGB cube?",
     "On the diagonal from black (0,0,0) to white (1,1,1), where R = G = B."
    ],
    [
     "Number of colours with 256 levels per component",
     "(2^8)^3 = 2^24 = 16,777,216 colours (24 bits per pixel)."
    ],
    [
     "Pixel depth",
     "The number of bits used to represent each pixel in RGB space."
    ],
    [
     "CMYK",
     "Cyan, Magenta, Yellow, Key (black). Subtractive; the standard model of offset printing; also called four-color printing."
    ],
    [
     "The three CMY equations",
     "C = G + B = W - R;  M = R + B = W - G;  Y = R + G = W - B"
    ],
    [
     "Complementary colours",
     "Cyan and red, magenta and green, yellow and blue."
    ],
    [
     "What does each ink absorb?",
     "Cyan absorbs red, magenta absorbs green, yellow absorbs blue, black absorbs all."
    ],
    [
     "Mixing two inks",
     "C + Y = green, C + M = blue, M + Y = red."
    ],
    [
     "Why is K added to CMY?",
     "Three real inks do not give a very good black, three inks are not good for the paper, and they need longer drying times."
    ],
    [
     "CMYK gamut compared with RGB",
     "Smaller than RGB but not a strict subset; not triangular, because of the mixing method and the presence of black."
    ],
    [
     "HSV",
     "Hue, Saturation, Value: based on polar coordinates, developed in the 1970s, used in colour pickers and image editing software. The same as HSB."
    ],
    [
     "Hue angles",
     "red 0, yellow 60, green 120, cyan 180, blue 240, magenta 300 degrees."
    ],
    [
     "Saturation and value",
     "Saturation (purity), 0 to 100%: lower means more grey and more faded. Value (brightness), 0 to 100%."
    ],
    [
     "Radiance, luminance, brightness (book)",
     "Radiance: total energy flowing from the source (watt). Luminance: energy an observer perceives (lumens). Brightness: a subjective descriptor."
    ],
    [
     "Chromaticity (book)",
     "Hue and saturation together."
    ],
    [
     "NTSC (YIQ) advantage (book)",
     "The grey-scale information Y is separated from the colour data I and Q, so the same signal serves monochrome and colour TV."
    ]
   ],
   "qa": [
    [
     "What is the colour model? State its types and explain the RGB model.",
     "A colour model is an orderly system for creating a whole range of colours from a small set of primary colours. Types: (1) additive models use light, and the colours perceived result from transmitted light (RGB); (2) subtractive models use printing inks, and the colours perceived result from reflected light (CMYK). RGB: the primaries are red, green and blue. It is additive and used for computer displays. R + G + B = white and no light is black. G + B = cyan, R + B = magenta, R + G = yellow. It is drawn as a cube with black at (0,0,0) and white at (1,1,1), and the grey scale on the diagonal between them. With 256 levels per component it gives 2^24 = 16,777,216 colours.",
     "Exam 2023/24"
    ],
    [
     "Explain what is meant by the CMY colour model.",
     "CMY is the subtractive colour model whose primaries are cyan, magenta and yellow. It uses printing inks, and the colours seen come from reflected light. Each ink takes one colour out of white light: C = W - R, M = W - G, Y = W - B. So cyan ink absorbs red, magenta absorbs green and yellow absorbs blue. Two inks give C + Y = green, C + M = blue, M + Y = red, and all three absorb all the light and give black in theory. Real inks do not give a very good black, three inks are not good for the paper and dry slowly, so black (K) is added: CMYK, the standard of offset printing.",
     "Exam Summer 2023/24"
    ],
    [
     "Compare the RGB and CMYK colour models.",
     "RGB: red, green, blue; additive; uses light; colours from transmitted light; computer displays; all primaries together give white; starts from black; larger, triangular gamut. CMYK: cyan, magenta, yellow and black; subtractive; uses printing inks; colours from reflected light; offset (four-color) printing; the three inks together give black; starts from white paper; smaller gamut that is not triangular and not a strict subset of RGB. The link: C = W - R, M = W - G, Y = W - B.",
     "Exam 2022/23"
    ],
    [
     "Explain, using the process of reflection, why cyan ink looks cyan and why cyan and yellow inks together look green.",
     "White light falls on ink on white paper. Cyan ink absorbs the red component and lets green and blue be reflected back; green + blue = cyan. If a yellow layer is added, the yellow ink absorbs the blue light as well. Red and blue are now both absorbed, so only green is reflected."
    ],
    [
     "Why do printers add black ink, although C + M + Y should give black?",
     "(1) Combining actual inks of all three colours does not produce a very good black. (2) Applying three different inks is not very good for the paper. (3) It leads to longer drying times. So in magazine and book printing the three subtractive primaries are augmented with black, and the model is CMYK."
    ],
    [
     "Explain the three components of HSV and give the hue angles of the main colours.",
     "Hue is the colour type, an angle from 0 to 360 degrees: red 0, yellow 60, green 120, cyan 180, blue 240, magenta 300. Saturation, from 0 to 100%, is the purity: the lower it is, the more greyness and the more faded the colour. Value, from 0 to 100%, is the brightness. HSV is based on polar coordinates, is a nonlinear transformation of RGB and is the same as HSB."
    ],
    [
     "A colour has the RGB values (0.2, 0.5, 0.9), each from 0 to 1. Find its CMY values.",
     "Each ink value is white minus the colour it absorbs: C = 1 - 0.2 = 0.8, M = 1 - 0.5 = 0.5, Y = 1 - 0.9 = 0.1. CMY = (0.8, 0.5, 0.1)."
    ],
    [
     "What are radiance, luminance and brightness?",
     "Radiance is the total amount of energy that flows from the light source, in watts. Luminance is a measure of the energy an observer perceives from the source, in lumens. Brightness is a subjective descriptor of the colour sensation. (Course book)"
    ]
   ],
   "quiz": [
    {
     "q": "In an additive colour model, the colours we perceive are the result of what?",
     "o": [
      [
       "Reflected light",
       "This belongs to subtractive models: printed ink reflects part of the light that falls on the paper."
      ],
      [
       "Transmitted light",
       "Correct. Additive models use light to display colour, and what reaches the eye is the light that is sent out."
      ],
      [
       "Absorbed light",
       "Absorbed light never reaches the eye. Inks absorb a component and we see the part that is left."
      ],
      [
       "Printing inks",
       "Inks are what subtractive models use. A computer display has no ink."
      ]
     ],
     "a": 1
    },
    {
     "q": "Cyan ink is applied to white paper and illuminated by white light. Which component does it absorb?",
     "o": [
      [
       "Green",
       "Green is reflected by cyan ink. The ink that absorbs green is magenta."
      ],
      [
       "Blue",
       "Blue is reflected by cyan ink. The ink that absorbs blue is yellow."
      ],
      [
       "Red",
       "Correct. C = W - R: red is absorbed, and green and blue are reflected and combine to cyan."
      ],
      [
       "All of them",
       "Only black absorbs all the components. Then nothing would be reflected."
      ]
     ],
     "a": 2
    },
    {
     "q": "What colour do cyan and yellow inks produce together on white paper?",
     "o": [
      [
       "Green",
       "Correct. Cyan absorbs red and yellow absorbs blue, so only green is reflected."
      ],
      [
       "Blue",
       "Blue comes from cyan and magenta. Here the yellow ink absorbs the blue light."
      ],
      [
       "Red",
       "Red comes from magenta and yellow. Here the cyan ink absorbs the red light."
      ],
      [
       "White",
       "White needs all the light to come back. Every ink layer takes a part of the light away."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which colour is the complementary colour of blue?",
     "o": [
      [
       "Cyan",
       "Cyan is W - R, so it is the complement of red. It even contains blue: C = G + B."
      ],
      [
       "Magenta",
       "Magenta is W - G, so it is the complement of green. It also contains blue: M = R + B."
      ],
      [
       "Red",
       "Red is another primary. Red + blue gives magenta, not white, so they are not complementary."
      ],
      [
       "Yellow",
       "Correct. Y = R + G = W - B: yellow is white without blue, so yellow + blue light gives white."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which colour is at the corner (1, 1, 0) of the RGB cube?",
     "o": [
      [
       "Magenta",
       "Magenta is red + blue, the corner (1, 0, 1). Here the blue value is 0."
      ],
      [
       "Yellow",
       "Correct. The order is (R, G, B): red and green are fully on and blue is off, and R + G = yellow."
      ],
      [
       "Cyan",
       "Cyan is green + blue, the corner (0, 1, 1). Here the red value is 1."
      ],
      [
       "White",
       "White needs all three at 1: the corner (1, 1, 1)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The CMYK gamut is a strict subset of the RGB gamut.",
     "o": [
      [
       "True",
       "It is smaller, but the slide says it is not a strict subset: some CMYK colours fall outside the RGB gamut."
      ],
      [
       "False",
       "Correct. The CMYK gamut is smaller than RGB, yet there are CMYK colours outside the RGB gamut, and vice versa."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these is NOT a reason for adding black ink to C, M and Y?",
     "o": [
      [
       "Three real inks do not produce a very good black",
       "This is the first reason on the slide, so it is not the exception."
      ],
      [
       "Three different inks are not very good for the paper",
       "The slide gives this reason, so it is not the exception."
      ],
      [
       "Without black the inks cannot produce green or blue",
       "Correct. Green is C + Y and blue is C + M; black is not needed for them. It is added for a good black, for the paper and for drying."
      ],
      [
       "Three inks lead to longer drying times",
       "The slide gives this reason too: more ink on the paper needs more time to dry."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the HSV model, which colour has the hue 240 degrees?",
     "o": [
      [
       "Red",
       "Red is at 0 degrees, the start of the colour wheel."
      ],
      [
       "Green",
       "Green is at 120 degrees, one third of the way around the wheel."
      ],
      [
       "Cyan",
       "Cyan is at 180 degrees, opposite to red."
      ],
      [
       "Blue",
       "Correct. The three primaries are 120 degrees apart: red 0, green 120, blue 240."
      ]
     ],
     "a": 3
    },
    {
     "q": "What happens when the saturation of a colour is lowered?",
     "o": [
      [
       "The colour looks more grey and more faded",
       "Correct. Saturation is the purity: the lower it is, the more greyness is present and the more faded the colour appears."
      ],
      [
       "The colour changes from red to green",
       "That is a change of hue, the angle on the colour wheel."
      ],
      [
       "The colour becomes purer",
       "It is the opposite: a higher saturation means a purer colour."
      ],
      [
       "The colour uses fewer bits",
       "The number of bits per pixel is the pixel depth. It does not depend on the saturation."
      ]
     ],
     "a": 0
    },
    {
     "q": "Each of R, G and B is stored with 256 levels. How many different colours can be produced?",
     "o": [
      [
       "768",
       "This adds the levels, 256 × 3. The levels are chosen independently, so they must be multiplied."
      ],
      [
       "65,536",
       "This is 256 × 256, only two components. The third factor is missing."
      ],
      [
       "16,777,216",
       "Correct. 256 × 256 × 256 = 2^24 = 16,777,216, with 24 bits per pixel."
      ],
      [
       "2,097,152",
       "This is 2^21, as if each component had 7 bits (128 levels). 256 levels need 8 bits."
      ]
     ],
     "a": 2
    },
    {
     "q": "Values run from 0 to 1. What are the CMY values of the RGB colour (0.2, 0.5, 0.9)?",
     "o": [
      [
       "(0.2, 0.5, 0.9)",
       "These are the RGB values unchanged. Each ink value is white minus the colour that the ink absorbs."
      ],
      [
       "(0.8, 0.5, 0.1)",
       "Correct. C = 1 - 0.2, M = 1 - 0.5, Y = 1 - 0.9."
      ],
      [
       "(0.1, 0.5, 0.8)",
       "The subtraction is right but the order is reversed: C belongs to red, and Y belongs to blue."
      ],
      [
       "(1.4, 1.1, 0.7)",
       "These are the sums G + B, R + B and R + G of the numbers. A value above 1 is not possible in this range."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which statement about HSV is right?",
     "o": [
      [
       "It is a subtractive model for printing",
       "That is CMYK. HSV describes colours by hue, saturation and value and does not describe inks."
      ],
      [
       "It is a linear transformation of RGB",
       "The slide says the opposite: it is a nonlinear transformation of the RGB colour space."
      ],
      [
       "Its value V is an angle from 0 to 360 degrees",
       "The angle is the hue H. The value V is the brightness, from 0 to 100%."
      ],
      [
       "It is based on polar coordinates and used in colour pickers",
       "Correct. The hue is the angle and the saturation is the distance from the axis; pickers let us click on that disk."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which row compares RGB and CMYK correctly?",
     "o": [
      [
       "RGB: all primaries give white; CMYK: C + M + Y give black",
       "Correct. Adding lights ends at white; adding inks absorbs all the light and ends, in theory, at black."
      ],
      [
       "RGB: reflected light; CMYK: transmitted light",
       "The two are exchanged. A display sends light out; printed paper reflects it."
      ],
      [
       "RGB: offset printing; CMYK: computer displays",
       "The uses are exchanged. CMYK is the standard model of offset printing."
      ],
      [
       "RGB: smaller gamut; CMYK: larger gamut",
       "The slide says that the CMYK gamut is the smaller one, although it is not a strict subset."
      ]
     ],
     "a": 0
    },
    {
     "q": "Why is the CMYK gamut not triangular in the chromaticity diagram?",
     "o": [
      [
       "Because RGB has only three primaries",
       "That explains why the RGB gamut is a triangle, not why the CMYK gamut is not one."
      ],
      [
       "Because CMYK has more colours than RGB",
       "Its gamut is smaller than the RGB gamut. The number of colours is not what gives it its shape."
      ],
      [
       "Because of the different mixing method and the presence of black",
       "Correct. These are the two reasons given on the gamut slide."
      ],
      [
       "Because printing paper is white",
       "White paper is the starting point of subtractive colour, but the slide does not give it as the reason for the shape."
      ]
     ],
     "a": 2
    }
   ]
  },
  {
   "n": 9,
   "title": "Labs: 2D Game Development with Godot",
   "notes": [
    {
     "h": "How to use this lecture, and what Godot is",
     "pts": [
      "<b>This lecture is for the practical part.</b> No past midterm or final in our files asks any lab content. The lab work has its own 10 marks. Read it before the lab and while you build your game, and give the written exam time to Lectures 1 to 8.",
      "<b>Godot Engine</b> is a game engine that is <b>free, open source and MIT licensed</b>. The labs use version <b>4.4</b> and build one 2D platformer game in six parts.",
      "Three reasons to choose it: <b>100% free</b> (no subscription fees, no royalties, no forced splash screens, you own everything); <b>open source</b> (the source code is public: modify anything and ship without restrictions); <b>GDScript</b> (a Python-like language built for games, with native engine integration and no boilerplate).",
      "The table compares Godot with Unity as the lab gives it: the main points are the price, the dedicated 2D engine and the small download.",
      "<b>Setting up a project, 5 steps:</b> (1) Download Godot 4.4 from godotengine.org, Standard build (GDScript): no install, just unzip and run. (2) New Project, pick a folder, Renderer: <b>Forward+</b> (modern) or <b>Compatibility</b> (older hardware). (3) Project, Project Settings: window size <b>1280×720</b>, Stretch Mode <code>canvas_items</code>. (4) Folder structure: <code>/scenes</code>, <code>/scripts</code>, <code>/assets/sprites</code>, <code>/assets/audio</code>. (5) New 2D Scene, save as <code>main.tscn</code>, press <b>F5</b> to run the game.",
      "Small notes on step 3 and step 5 ‡: the lab suggests <code>canvas_items</code> for pixel art, while the Godot manual recommends <code>viewport</code> for a pixel-perfect look. The lab writes \"File, New Scene\"; in Godot 4 the menu is called <b>Scene</b>."
     ],
     "table": [
      [
       "Feature",
       "Godot 4.4",
       "Unity"
      ],
      [
       "Price",
       "Free forever",
       "Free tier + paid plans"
      ],
      [
       "2D engine",
       "Dedicated, pixel-perfect",
       "General purpose"
      ],
      [
       "File size",
       "~40 MB",
       "~1 GB+"
      ],
      [
       "Scripting",
       "GDScript / C#",
       "C# only"
      ]
     ]
    },
    {
     "h": "Part 1: the editor, nodes, scenes and instancing",
     "pts": [
      "<b>Four panels.</b> <b>Scene Tree</b> (left): all nodes of the current scene as a hierarchy; parent and child relationships decide how objects move and group together. <b>FileSystem</b> (bottom): all project assets (sprites, audio, scripts); drag files into the scene. <b>Inspector</b> (right): all properties of the selected node (position, rotation, scale, scripts, materials). <b>Viewport</b> (center): the heart of the editor, where you design the scene visually.",
      "<b>In Godot, everything is a Node.</b> A node is the fundamental building block. It has a <b>name</b>, a <b>type</b> and <b>properties</b>. Combine nodes into a tree and you get a <b>Scene</b>.",
      "A <b>Scene</b> is a <code>.tscn</code> file: a saved tree of nodes. Any scene can be <b>instantiated</b> (reused) inside another scene.",
      "<b>Instancing, 4 steps:</b> (1) Create <code>Enemy.tscn</code>: sprite, collision shape and script. (2) Instance it in <code>Level.tscn</code> as a child: drag it from FileSystem or press Ctrl+Shift+A. (3) Duplicate freely: 20 enemies, 100 coins, 5 checkpoints, each a lightweight reference. (4) <b>Edit once, update all</b>: change <code>Enemy.tscn</code> and every instance in every level updates.",
      "The table lists the node types that come back in every lab."
     ],
     "table": [
      [
       "Node",
       "Job"
      ],
      [
       "Node2D",
       "Base for all 2D objects: position, rotation, scale"
      ],
      [
       "Sprite2D",
       "Renders an image in the scene"
      ],
      [
       "CharacterBody2D",
       "Physics body for player and enemies"
      ],
      [
       "CollisionShape2D",
       "Defines the collision boundary"
      ],
      [
       "Area2D",
       "Detects overlaps: triggers and pickups"
      ]
     ],
     "fig": [
      "cg-9-tree"
     ],
     "figAt": {
      "cg-9-tree": 3
     },
     "figH": {
      "cg-9-tree": "Move the parent, edit the file"
     }
    },
    {
     "h": "GDScript basics: variables, if, match, functions",
     "pts": [
      "<b>Variable:</b> <code>var name : type = value</code>. The four types of the lab are <b>int, String, bool, float</b>. The type may be left out: <code>var namePlayer = \"sara\"</code>, <code>var jump = 1.7 #float</code>. A comment starts with <code>#</code>.",
      "<b>Blocks are made by indentation</b> and a colon, as in Python. There are no braces.",
      "<b>Two separate ifs are both tested.</b> With x = 10, y = 15: <code>if x &gt; 1</code> prints good, then <code>if x &lt; y</code> prints game over. Both lines are printed.",
      "<b>if / elif / else runs one branch only:</b> the first true one. With x = 5, y = 10: x == 3 is false, y == 10 is true, so it prints <b>knife</b> and never reaches else.",
      "<b>Strings are case sensitive:</b> \"godot\" is not equal to \"Godot\". With y = \"Godot\", the test <code>y == \"godot\"</code> fails and the elif <code>y == \"Godot\"</code> prints num two win.",
      "<b>match</b> is the switch of GDScript: it compares one value with several patterns. The lab matches x with 1, 2, 3 and prints 100, 200, 300. With x = 5 no pattern fits, so <b>nothing is printed</b>; the pattern <code>_</code> is the default case ‡.",
      "<b>Functions:</b> <code>func car(name, speed):</code> is called with <code>car(\"Audi\", \"240\")</code> and prints <b>Audi 240</b>. The parts are joined with +, so both must be strings; a number needs <code>str(240)</code> ‡.",
      "<b>pass</b> means \"do nothing\". It is needed only in an empty block; after other lines, as on the lab slides, it is allowed but useless ‡.",
      "<b>The slides do not run as typed ‡.</b> Correct them: <code>Func</code>, <code>Fun</code>, <code>Var</code>, <code>If</code>, <code>Elif</code>, <code>Match</code>, <code>Print</code> must be lowercase (<code>func</code>, <code>var</code>, ...); <code>_read()</code> must be <code>_ready()</code>; text needs quotes, <code>print(\"win\")</code>; <code>if z == true</code> needs a colon; <code>Car()</code> does not find <code>car()</code>; <code>name + \" \" = speed</code> needs + in place of =."
     ],
     "code": "var x = 5\nvar y = 10\n\nfunc _ready():\n    if x == 3:\n        print(\"gun\")\n    elif y == 10:\n        print(\"knife\")   # printed\n    else:\n        print(\"hand\")\n    car(\"Audi\", \"240\")   # Audi 240\n\nfunc car(name, speed):\n    print(name + \" \" + speed)"
    },
    {
     "h": "Script life cycle, @onready and signals",
     "pts": [
      "<code>extends Node2D</code> declares <b>which node type the script attaches to</b>.",
      "<code>_ready()</code> runs <b>once</b>, when the node enters the scene tree. <code>_process(delta)</code> runs <b>every frame</b>. <code>_physics_process(delta)</code> runs at a <b>fixed 60 Hz</b> and is the place for physics code.",
      "So <code>print(\"one\")</code> in <code>_ready</code> appears once, and <code>print(\"two\")</code> in <code>_physics_process</code> repeats about 60 times a second. A function of your own, like <code>car()</code>, runs only when something calls it.",
      "<b>delta</b> = seconds since the last frame. <code>position.x += speed * delta</code> makes the speed frame-rate independent. With speed 200: at 50 fps, delta = 0.02 and each frame moves 4 px; at 100 fps, delta = 0.01 and each frame moves 2 px. Both give <b>200 px per second</b>.",
      "<code>@onready var sprite = $Sprite2D</code> gets a node reference <b>when the scene is ready</b>. Cache references this way and never call <code>$Node</code> inside <code>_process()</code>.",
      "<b>Signals</b> are the event system: nodes communicate <b>without directly knowing each other</b>, so the code stays modular and easy to maintain (decoupled).",
      "<b>Three steps of a signal:</b> declare (<code>signal collected(value)</code>), connect (<code>coin.collected.connect(_on_coin_collected)</code>), emit (<code>emit_signal('collected', 10)</code>, or the Godot 4 style <code>collected.emit(10)</code>).",
      "<b>Coin example:</b> the coin emits <code>collected</code> with 10 and removes itself with <code>queue_free()</code>. The player's function receives 10 and adds it to score. <b>Rule: the coin does not need to know the player exists.</b> Adding or removing either node breaks nothing."
     ],
     "code": "# Coin.gd\nsignal collected(value)\n\nfunc _on_body_entered(body):\n    emit_signal('collected', 10)\n    queue_free()\n\n# Player.gd\nfunc _ready():\n    coin.collected.connect(_on_coin_collected)\n\nfunc _on_coin_collected(val):\n    score += val",
     "fig": [
      "cg-9-delta",
      "cg-9-signal"
     ],
     "figAt": {
      "cg-9-delta": 3,
      "cg-9-signal": 7
     },
     "figH": {
      "cg-9-delta": "One second on a slow and a fast screen",
      "cg-9-signal": "The coin sends, the player listens"
     }
    },
    {
     "h": "Part 2: physics bodies and the player scene",
     "pts": [
      "<b>StaticBody2D:</b> floors, walls, fixed platforms. It never moves; other bodies collide against it.",
      "<b>CharacterBody2D:</b> player and enemies. <b>You</b> control the movement by code. Best for a character that needs precise game feel.",
      "<b>RigidBody2D:</b> crates, balls, ragdolls. <b>The physics engine</b> controls the movement automatically using forces.",
      "<b>Player scene:</b> the root is a CharacterBody2D and every element is a child node (tree above). The collision shape is a <b>CapsuleShape2D</b>: better than a box because it slides up steps and onto slopes smoothly.",
      "<b>Camera2D</b> as a child follows the player. Enable <b>Position Smoothing</b> (speed 5) for fluid motion. One <b>AnimationPlayer</b> controls all animations: idle, run, jump, hurt, die."
     ],
     "code": "Player (CharacterBody2D)\n├── Sprite2D          texture or spritesheet\n├── AnimationPlayer   idle, run, jump, hurt\n├── CollisionShape2D  use CapsuleShape2D\n└── Camera2D          follows the player"
    },
    {
     "h": "Input Map and the movement code",
     "pts": [
      "<b>Input Map:</b> define named <b>actions</b> once in Project, Project Settings, Input Map, then test the action name in code, not the key. It works for keyboard, gamepad and touch, and players can remap the controls without changing a line of code.",
      "The table gives the four actions of the lab with a primary and an alternative key.",
      "<code>Input.get_axis('move_left', 'move_right')</code> returns <b>-1</b> for left, <b>1</b> for right and <b>0</b> for none or both ‡. <code>Input.is_action_just_pressed('jump')</code> is true only in the frame where the key goes down ‡.",
      "<b>The movement code has four jobs:</b> (1) in the air, add gravity: <code>velocity.y += gravity * delta</code>; (2) jump pressed and <code>is_on_floor()</code>: <code>velocity.y = JUMP_VELOCITY</code>; (3) horizontal: <code>velocity.x = dir * SPEED</code>; (4) <code>move_and_slide()</code>.",
      "<code>is_on_floor()</code> must be checked before a jump: it <b>prevents double-jumping</b>. <code>move_and_slide()</code> moves the body, handles collisions and slides along slopes, all automatically.",
      "<b>Why is JUMP_VELOCITY negative?</b> On the screen y grows <b>downward</b>, so up is negative ‡. Gravity is added, so it pulls velocity.y back to 0 and then down.",
      "<b>Where delta goes:</b> gravity is multiplied by delta, but <code>velocity.x = dir * SPEED</code> is not. <code>move_and_slide()</code> uses delta itself, so multiplying the velocity again would make the player almost stand still ‡.",
      "<b>Worked example ‡:</b> with the default gravity 980 px/s², a jump of -450 reaches the top after 450 / 980 = <b>0.46 s</b>, at a height of 450² / (2 × 980) = <b>103 px</b>, a little over three 32 px tiles."
     ],
     "table": [
      [
       "Action",
       "Primary",
       "Alt"
      ],
      [
       "move_left",
       "Arrow Left",
       "A"
      ],
      [
       "move_right",
       "Arrow Right",
       "D"
      ],
      [
       "jump",
       "Space",
       "W"
      ],
      [
       "attack",
       "Z",
       "J"
      ]
     ],
     "code": "extends CharacterBody2D\nconst SPEED = 200.0\nconst JUMP_VELOCITY = -450.0\nvar gravity = ProjectSettings.get_setting(\n    'physics/2d/default_gravity')\n\nfunc _physics_process(delta):\n    if not is_on_floor():\n        velocity.y += gravity * delta\n    if Input.is_action_just_pressed('jump') and is_on_floor():\n        velocity.y = JUMP_VELOCITY\n    var dir = Input.get_axis('move_left', 'move_right')\n    velocity.x = dir * SPEED\n    move_and_slide()",
     "fig": [
      "cg-9-jump"
     ],
     "figAt": {
      "cg-9-jump": 7
     },
     "figH": {
      "cg-9-jump": "The jump, and the second press"
     }
    },
    {
     "h": "Animation, health and game feel",
     "pts": [
      "<b>AnimationPlayer, 4 steps:</b> (1) New Animation: name it run, idle, jump or hurt. (2) Add keyframes: select Sprite2D and add a key for the texture at time 0. (3) Change frames: move the timeline to 0.1 s, change <code>frame_coords</code>, repeat for each sprite frame. (4) Loop: <b>on for idle and run, off for jump, hurt and die</b>, which play once.",
      "Choose the animation in code: in the air play jump, else if <code>velocity.x != 0</code> play run, else play idle (the last line is cut off the slide ‡).",
      "<b>take_damage(amount):</b> if invincible, return; subtract the amount; emit <code>health_changed</code>; if health is 0 or less emit <code>player_died</code>, otherwise <code>start_invincibility()</code>.",
      "<b>Invincibility frames:</b> after a hit the player is invincible for about 1 second, which prevents instant-kill chain hits. The slide does not write <code>start_invincibility()</code>; a simple version ‡ sets <code>is_invincible = true</code>, waits <code>await get_tree().create_timer(1.0).timeout</code>, then sets it to false.",
      "<b>Who listens?</b> The health bar listens to <code>health_changed</code> and updates itself. The Game Manager listens to <code>player_died</code> and starts the Game Over sequence.",
      "<b>Example:</b> health 100 and separate hits of 30 give 70, 40, 10, -20. The player dies on the <b>4th</b> hit. A hit during the invincible second changes nothing.",
      "<b>Sprite flip:</b> <code>flip_h = true</code> mirrors the sprite when velocity.x is below 0 and false when it is above 0, so no left-facing spritesheet is needed. At velocity.x = 0 the last direction stays.",
      "<b>Coyote time:</b> the player may still jump for <b>0.15 s (150 ms)</b> after walking off a ledge. On the floor the timer is set to 0.15; in the air delta is subtracted; <code>can_jump = is_on_floor() or coyote_timer &gt; 0</code>. Set the timer to 0 when a jump starts, or a second jump is possible inside the window ‡.",
      "<b>Jump buffer:</b> the opposite case. A jump pressed <b>100 to 150 ms before landing</b> is remembered and done on landing."
     ],
     "code": "signal health_changed(new_health)\nsignal player_died\n\nfunc take_damage(amount: int):\n    if is_invincible: return\n    current_health -= amount\n    health_changed.emit(current_health)\n    if current_health <= 0:\n        player_died.emit()\n    else:\n        start_invincibility()",
     "fig": [
      "cg-9-coyote"
     ],
     "figAt": {
      "cg-9-coyote": 8
     },
     "figH": {
      "cg-9-coyote": "How late, or how early, may you press?"
     }
    },
    {
     "h": "Part 3: tilemaps, TileSet and terrains",
     "pts": [
      "<b>Tilemap:</b> the world is not one giant image but a <b>grid of small reusable tiles</b> (for example 32×32 px). One spritesheet can build an entire world.",
      "<b>Three benefits:</b> fast level design (paint in the editor; change a tile type and every instance updates), built-in collision (shapes are attached to the tiles), high performance (tile batching renders thousands of tiles efficiently).",
      "In Godot 4.4 the old <b>TileMap</b> node is replaced by <b>TileMapLayer</b>: each layer is an independent node. The <b>TileSet</b> is the resource that defines the tile types, textures and collision shapes.",
      "<b>Setup, 6 steps:</b> (1) Add a TileMapLayer node. (2) Inspector: TileSet, New TileSet. (3) TileSet panel: New Texture Atlas, choose the spritesheet. (4) Set the tile size (32×32); the engine slices the sheet. (5) Paint the level in the Viewport. (6) Add collision: select a tile, Physics Layers, draw the shape.",
      "<b>Terrains</b> (autotile): you paint freely and Godot picks corners, edges and centers automatically. Steps: create a terrain set (for example Ground), assign the terrain bits of each tile, switch from Tiles Mode to <b>Terrains Mode</b>, paint.",
      "<b>Layers:</b> use several TileMapLayer nodes with different <b>Z index</b> values (table). A higher Z is drawn in front.",
      "<b>In code:</b> <code>set_cell(Vector2i(5, 3), source_id, atlas_coord)</code> places a tile, <code>erase_cell()</code> removes it, <code>get_cell_tile_data()</code> reads it. <code>local_to_map()</code> turns a position in pixels into a cell; <code>map_to_local()</code> turns a cell into pixels.",
      "<b>Example with 32 px tiles ‡:</b> the pixel (170, 100) lies in cell (floor(170/32), floor(100/32)) = <b>(5, 3)</b>. <code>map_to_local</code> of (5, 3) gives the <b>center</b> of that cell: (5×32+16, 3×32+16) = <b>(176, 112)</b>."
     ],
     "table": [
      [
       "Layer",
       "Z",
       "Content",
       "Collision"
      ],
      [
       "Background decoration",
       "-2",
       "Distant trees, mountains, clouds; scrolls slowest",
       "No"
      ],
      [
       "Ground / solid tiles",
       "0",
       "Floors and walls, the main playfield",
       "Yes"
      ],
      [
       "Foreground decoration",
       "1",
       "Grass, small rocks in front of the player",
       "No"
      ],
      [
       "Interactive layer",
       "0",
       "Doors, spikes, pressure plates",
       "With Area2D for triggers"
      ]
     ],
     "fig": [
      "cg-9-tiles"
     ],
     "figAt": {
      "cg-9-tiles": 7
     },
     "figH": {
      "cg-9-tiles": "From pixel to cell, and tiles that fit themselves"
     }
    },
    {
     "h": "Parallax and Camera2D",
     "pts": [
      "<b>Parallax:</b> layers that move at different speeds give an illusion of depth. <b>Closer layers move faster, distant layers barely move.</b>",
      "The tree is a <b>ParallaxBackground</b> with ParallaxLayer children, each with a Sprite2D and a <b>Motion Scale</b>: 0.1 sky and far mountains, 0.4 mid-distance hills, 0.7 near trees and bushes.",
      "<b>Motion Scale 0.0</b> = the layer does not move at all (static background). <b>1.0</b> = it moves at the same speed as the camera (foreground objects). If the camera moves 100 px, the three layers move 10, 40 and 70 px.",
      "<b>Mirroring</b> repeats the background seamlessly: good for infinite scrollers. Newer Godot 4 versions also offer the simpler <code>Parallax2D</code> node ‡.",
      "<b>Camera2D settings:</b> Enabled = true, Position Smoothing on with speed 5.0 (the camera follows with a small lag and feels cinematic), Drag Horizontal = true.",
      "<b>Limits</b> stop the camera from showing empty space outside the level. They are in pixels and equal the level size: left 0, top 0, right 3200, bottom 1200 in the lab.",
      "<b>Zoom</b> for pixel art: <code>Vector2(2, 2)</code> or 3×, because 32 px tiles look tiny on a 1080p screen. A larger zoom shows less of the world: a 1280×720 window at zoom 2 shows 640×360 px ‡."
     ],
     "code": "camera.limit_left   = 0\ncamera.limit_top    = 0\ncamera.limit_right  = 3200\ncamera.limit_bottom = 1200\ncamera.zoom = Vector2(2, 2)",
     "fig": [
      "cg-9-parallax"
     ],
     "figAt": {
      "cg-9-parallax": 5
     },
     "figH": {
      "cg-9-parallax": "Walk through the level"
     }
    },
    {
     "h": "Part 4: the enemy and its state machine",
     "pts": [
      "<b>Enemy scene</b> (CharacterBody2D) has: Sprite2D, AnimationPlayer (idle, walk, attack, die), CollisionShape2D, <b>DetectionArea</b> (Area2D with a circle of radius 200), <b>HitboxArea</b> (small Area2D, active only during the attack) and <b>NavigationAgent2D</b> (pathfinding).",
      "<b>State machine:</b> keeps the enemy in <b>exactly one state at any moment</b>. Each state has Enter, Update and Exit logic, so there is no spaghetti code.",
      "The table gives the <b>six states</b> and where each one goes next.",
      "<b>In code:</b> an <code>enum State</code> holds the names, <code>match current_state</code> in <code>_physics_process</code> runs the function of the current state, and <code>change_state()</code> switches: if the state is already the same it returns, otherwise it stores the new state and starts its animation. The slide's enum leaves out HURT, although the states slide has it; add it ‡.",
      "<b>Patrol</b> (speed 80): <code>velocity.x = patrol_dir * patrol_speed</code>. At a wall <b>or</b> when there is no floor ahead, <code>patrol_dir *= -1</code> turns the enemy around. <code>_floor_ahead()</code> is a function you write yourself, usually with a RayCast2D pointing down in front of the feet ‡.",
      "<b>Chase</b> (speed 150): <code>dir</code> = (player position - enemy position).<code>normalized()</code>, a vector of length 1. Then <code>velocity.x = dir.x * 150</code>. If the distance is <b>less than 40</b>, change to ATTACK.",
      "<b>Example:</b> enemy at (100, 100), player at (130, 140). The difference is (30, 40), the distance is √(900 + 1600) = <b>50</b>, dir = (0.6, 0.8), velocity.x = 0.6 × 150 = <b>90</b>. 50 is not below 40, so it still chases."
     ],
     "table": [
      [
       "State",
       "What the enemy does",
       "Next"
      ],
      [
       "IDLE",
       "Stands still, waiting",
       "PATROL or CHASE"
      ],
      [
       "PATROL",
       "Walks back and forth between waypoints or wall edges",
       "CHASE when the player is detected"
      ],
      [
       "CHASE",
       "Follows the player",
       "ATTACK when close enough"
      ],
      [
       "ATTACK",
       "Executes the attack animation",
       "CHASE"
      ],
      [
       "HURT",
       "Hit reaction animation",
       "CHASE"
      ],
      [
       "DEAD",
       "Death animation",
       "queue_free() removes the enemy"
      ]
     ],
     "code": "enum State { IDLE, PATROL, CHASE, ATTACK, DEAD }\nvar current_state = State.PATROL\n\nfunc _physics_process(delta):\n    match current_state:\n        State.PATROL: patrol_state(delta)\n        State.CHASE:  chase_state(delta)\n        State.ATTACK: attack_state(delta)\n        State.DEAD:   pass\n\nfunc change_state(new_state):\n    if current_state == new_state: return\n    current_state = new_state\n    match new_state:\n        State.CHASE:  anim.play('run')\n        State.ATTACK: anim.play('attack')\n        State.DEAD:   _die()",
     "fig": [
      "cg-9-enemy"
     ],
     "figAt": {
      "cg-9-enemy": 6
     },
     "figH": {
      "cg-9-enemy": "Come closer to the enemy"
     }
    },
    {
     "h": "Detection, hitbox and hurtbox, layers, pathfinding",
     "pts": [
      "<b>Detection:</b> the DetectionArea signal <code>body_entered</code> is connected in <code>_ready()</code>. If the body is in the group player, the enemy stores it and changes to <b>CHASE</b>.",
      "<b>Hitbox = deals damage. Hurtbox = receives damage.</b> They are separate for precise control over when and where hits land.",
      "<b>Keep the hitbox disabled by default</b> and enable it only during the attack frames, with AnimationPlayer keyframes. This prevents passive damage from just touching the enemy.",
      "<b>Groups</b> are logical tags for finding nodes in code: <code>add_to_group('player')</code>, <code>is_in_group('player')</code>, <code>get_tree().get_first_node_in_group('player')</code>. <b>Collision layers</b> are physical: who interacts with whom.",
      "<b>Layer</b> says \"I exist here\". <b>Mask</b> says \"I detect these layers\". Always set both. So the DetectionArea has the mask of the player layer only.",
      "The table gives the layer numbers of the lab (it gives no use for layer 3).",
      "<b>Pathfinding, 4 steps:</b> (1) Add a <b>NavigationRegion2D</b> to the level: the walkable area. (2) Draw its <b>NavigationPolygon</b> over the walkable surfaces. (3) Add a <b>NavigationAgent2D</b> as a child of the enemy. (4) In code set <code>nav.target_position</code> to the player position and follow <code>nav.get_next_path_position()</code>.",
      "The agent only <b>calculates</b> the path; your code must still move the body. The code above completes the slide, whose last lines are cut off the page ‡."
     ],
     "table": [
      [
       "Layer",
       "Who"
      ],
      [
       "1",
       "Player body"
      ],
      [
       "2",
       "Enemy body"
      ],
      [
       "4",
       "Player hitbox"
      ],
      [
       "5",
       "Enemy hitbox"
      ]
     ],
     "code": "@onready var nav = $NavigationAgent2D\n\nfunc chase_with_pathfinding():\n    nav.target_position = player.global_position\n    if nav.is_navigation_finished(): return\n    var next = nav.get_next_path_position()\n    var dir = (next - global_position).normalized()\n    velocity = dir * chase_speed\n    move_and_slide()"
    },
    {
     "h": "Part 5: UI, inventory, pause and scene changes",
     "pts": [
      "<b>All UI is built from Control nodes</b> (table). The slide says Label supports BBCode; in Godot 4 that is the job of <b>RichTextLabel</b>, a Label shows plain text ‡.",
      "<b>CanvasLayer</b> is an independent rendering layer. With <code>layer</code> 1 or more, the <b>HUD</b> (health bar, score, minimap) is always drawn above the game world, wherever the Camera2D is. Lab tree: CanvasLayer, then HUD (Control, Full Rect), then HealthBar (HBoxContainer with a heart TextureRect and a ProgressBar), ScoreLabel (Label) and MiniMap (TextureRect).",
      "<b>Anchors</b> position a Control relative to its parent, so the UI fits every screen size. Top-left: health bar, lives. Top-right: minimap, clock. Bottom-center: action bar, hotkeys. Center: pause menu, dialogs, popups. Full Rect: overlays, fade panels, loading screens. In code, 0.0 is the left or top edge.",
      "<b>Inventory: separate data from view.</b> <code>ItemData</code> extends <b>Resource</b> (item_name, icon, description, max_stack = 99). <code>Inventory</code> extends <b>Node</b>, keeps the slots and emits <code>inventory_changed</code>. <code>InventoryUI</code> listens and rebuilds the grid.",
      "<b>refresh():</b> delete the old children with <code>queue_free()</code>, then for each slot instantiate <code>InventorySlot.tscn</code>, call <code>setup(item, count)</code> and <code>add_child</code>. The inventory does not know about the UI.",
      "The lab's <code>add_item</code> always adds a <b>new slot</b>: adding the same potion twice gives two slots, and <code>max_stack</code> is never checked. To stack, first look for a slot with the same item and room in it ‡.",
      "<b>Pause:</b> <code>get_tree().paused = !get_tree().paused</code> freezes the game. The PauseMenu node needs <b>Process Mode = Always</b>, or its own buttons freeze too.",
      "<b>Tween:</b> animates a property from code without AnimationPlayer: <code>tween_property(object, property, final value, seconds)</code>. Fade in: <code>'modulate:a'</code> from 0.0 to 1.0 in 0.3 s. A damage number floats up 60 px in 0.8 s.",
      "<b>Change scene:</b> <code>get_tree().change_scene_to_file(path)</code>. With a fade: tween the black overlay to 1.0 in 0.5 s, <code>await tween.finished</code>, then change.",
      "<b>Autoload (singleton):</b> a script added in Project Settings, Autoload (for example GameData.gd). It stays loaded across scenes, so any scene can write <code>GameData.player_score = 500</code>."
     ],
     "table": [
      [
       "Control node",
       "Use"
      ],
      [
       "Label",
       "Displays text"
      ],
      [
       "Button",
       "Pressable, has the pressed() signal; TextureButton for custom art"
      ],
      [
       "TextureRect",
       "Image in the UI: icons, hearts, item images"
      ],
      [
       "ProgressBar",
       "Health, stamina, loading: set min, max, value"
      ],
      [
       "Panel",
       "Styled background: inventory panel, dialog box"
      ],
      [
       "GridContainer",
       "Arranges children in a grid; Columns = inventory width (e.g. 5)"
      ]
     ],
     "code": "# Inventory.gd\nclass_name Inventory extends Node\nsignal inventory_changed\nvar slots: Array[Dictionary] = []\n\nfunc add_item(item: ItemData, count = 1):\n    slots.append({ 'item': item, 'count': count })\n    inventory_changed.emit()\n\n# InventoryUI.gd\nfunc refresh():\n    for child in grid.get_children(): child.queue_free()\n    for slot in inventory.slots:\n        var ui = slot_scene.instantiate()\n        ui.setup(slot['item'], slot['count'])\n        grid.add_child(ui)",
     "fig": [
      "cg-9-inventory"
     ],
     "figAt": {
      "cg-9-inventory": 5
     },
     "figH": {
      "cg-9-inventory": "The data and its picture"
     }
    },
    {
     "h": "Part 6: game manager, saving, audio, export",
     "pts": [
      "<b>GameManager</b> is an Autoload that lives for the entire session. It holds <code>score = 0</code>, <code>lives = 3</code>, <code>current_level = 1</code> and the signals <code>score_changed</code>, <code>level_completed</code>, <code>game_over</code>. <code>add_score()</code> adds and emits; <code>lose_life()</code> subtracts 1 and emits <code>game_over</code> at 0, so on the 3rd lost life.",
      "The table gives the <b>six states</b> of the game loop.",
      "<b>Save:</b> put the data in a dictionary, open <code>user://save.json</code> with <code>FileAccess.WRITE</code>, write <code>JSON.stringify(data)</code>, close. <b>Load:</b> if the file does not exist return; open with READ, <code>JSON.parse_string(f.get_as_text())</code>, copy the values back.",
      "<b>Always save to <code>user://</code>, not <code>res://</code></b>: res:// is the project folder and is read-only in an exported game ‡. The lab saves <code>player_hp</code> but its load function never puts it back; add that line ‡.",
      "<b>Audio:</b> <b>AudioStreamPlayer</b> is global (music, UI sounds): position does not affect the volume. <b>AudioStreamPlayer2D</b> is positional (footsteps, explosions): quieter with distance from the listener. <code>play_music()</code> returns if the same track is already set, so the music does not restart.",
      "<b>Audio buses</b> control the volume per category: Master, Music, SFX. The slide draws Master, Music, SFX as a chain; in practice Music and SFX both feed Master, so each has its own volume ‡. Bus 0 is Master, so <code>set_bus_volume_db(1, ...)</code> changes the next one, Music ‡.",
      "The slider gives 0.0 to 1.0 but the bus needs decibels: <code>linear_to_db(val)</code>. It is 20 × log10(val): 1.0 gives <b>0 dB</b>, 0.5 gives about <b>-6 dB</b> ‡.",
      "<b>Export, 6 steps:</b> (1) Download the <b>export templates</b> (required, for each target platform). (2) Configure the project: name, window size, icon, splash screen. (3) Project, Export, Add: choose the platform (Windows, Web, Android). (4) Configure the preset: icon, permissions; <b>Embed PCK</b> gives a single file. (5) Export Project, choose the output folder. (6) <b>Test the build outside the editor</b> on the target device.",
      "<b>Performance:</b> <b>object pooling</b> reuses inactive bullets in place of instantiate and free each time: <code>get_bullet()</code> returns the first inactive one and creates a new one only if none is free. Also cache node references, and switch off off-screen nodes with VisibleOnScreenNotifier2D and <code>set_physics_process(false)</code>.",
      "<b>Publish on itch.io:</b> export for Web (index.html), ZIP all files (index.html, .pck, .wasm), New Project with Kind: HTML, upload the ZIP, tick \"This file will be played in the browser\". itch.io supports SharedArrayBuffer, so Godot 4 web games need no special server."
     ],
     "table": [
      [
       "State",
       "What happens"
      ],
      [
       "MAIN_MENU",
       "Start screen: title, Start, Load, Settings, Quit"
      ],
      [
       "PLAYING",
       "Game loop active: player controls, enemies move, HUD updates"
      ],
      [
       "PAUSED",
       "Game tree frozen, UI still runs: Resume or Quit"
      ],
      [
       "LEVEL_COMPLETE",
       "Show the score, then load the next level scene"
      ],
      [
       "GAME_OVER",
       "Show the final score: Try Again or Main Menu"
      ],
      [
       "LOADING",
       "Loading screen while large scenes stream in"
      ]
     ],
     "code": "func save_game():\n    var data = {\n        'score':     GameManager.score,\n        'level':     GameManager.current_level,\n        'player_hp': player.current_health\n    }\n    var f = FileAccess.open('user://save.json', FileAccess.WRITE)\n    f.store_string(JSON.stringify(data))\n    f.close()\n\nfunc load_game():\n    if not FileAccess.file_exists('user://save.json'): return\n    var f = FileAccess.open('user://save.json', FileAccess.READ)\n    var data = JSON.parse_string(f.get_as_text())\n    GameManager.score = data['score']\n    GameManager.current_level = data['level']"
    },
    {
     "h": "Older labs: Unity and OpenTK (older slides)",
     "pts": [
      "Earlier years did the same lab with other tools. The table is enough; this year's labs are Godot. <b>(older slides)</b>",
      "<b>Unity to Godot:</b> prefab = scene instance, Start() = _ready(), Update() = _process(), Rigidbody2D = RigidBody2D, tag = group ‡.",
      "<b>OpenTK triangle:</b> each <code>GL.Vertex2(x, y)</code> takes the last <code>GL.Color3</code> set before it, so three corners with three colors give a blended triangle. The scan conversion labs (DDA and the others) draw their pixels with the same Points primitive.",
      "<b>Slips on the older OpenTK slides ‡:</b> <code>NWSettings.Title</code> should be <code>Window.Title</code>, and <code>ResizeHandler()</code> needs the two event parameters (object, EventArgs) like the other handlers."
     ],
     "table": [
      [
       "Tool",
       "Item",
       "What it is"
      ],
      [
       "Unity",
       "Making a game",
       "Design, development, testing, deployment; tools: designing apps, game engine, code editor"
      ],
      [
       "Unity",
       "GameObject / Component",
       "An object of the game (camera, light, tile map) / a part that adds functionality to it"
      ],
      [
       "Unity",
       "Prefab",
       "Template of an object with its components, reused many times: drag it from Hierarchy to Assets"
      ],
      [
       "Unity",
       "Rigidbody / Collider",
       "Gravity and movement / collisions with other objects"
      ],
      [
       "Unity",
       "MonoBehaviour",
       "Base class of scripts: Start() runs once, Update() runs every frame"
      ],
      [
       "Unity",
       "Ball game",
       "Input.GetKey + transform.position to move, transform.Rotate to roll, AddForce to jump only when is_standing_on_floor; past x = 10 the ball returns at x = -9, and past -10 at 9"
      ],
      [
       "OpenTK",
       "What it is",
       "Open Toolkit: C# bindings to OpenGL (Open Graphics Library), which has no official C# support"
      ],
      [
       "C#",
       "Data types",
       "Primitive: int, long, short, double, float, decimal, char, bool. Reference: string, arrays"
      ],
      [
       "OpenTK",
       "Window",
       "new GameWindow(500, 500), Location, Title, Run()"
      ],
      [
       "OpenTK",
       "Events",
       "Load: once, initialise. Resize: size changed. RenderFrame: draws every frame. UpdateFrame. Subscribe with +="
      ],
      [
       "OpenTK",
       "Each frame",
       "GL.Clear(ColorBufferBit) first, draw, then SwapBuffers() shows the back buffer"
      ],
      [
       "OpenTK",
       "Resize",
       "GL.Viewport sets the drawing area, GL.Ortho(0, 500, 0, 500, -1, 1) the coordinates"
      ],
      [
       "OpenTK",
       "Drawing",
       "GL.Begin(Triangles / Quads / Points), GL.Color3, GL.Vertex2, GL.End(); GL.PointSize(8) before Begin makes a point visible"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is a Node in Godot?",
     "The fundamental building block. It has a name, a type and properties. In Godot everything is a node."
    ],
    [
     "What is a Scene, and what is instancing?",
     "A scene is a .tscn file: a saved tree of nodes. Instancing means reusing it inside another scene. Edit the file once and every instance updates."
    ],
    [
     "The four panels of the Godot editor",
     "Scene Tree (left), Viewport (center), Inspector (right), FileSystem (bottom)."
    ],
    [
     "_ready(), _process(delta), _physics_process(delta)",
     "_ready: once, when the node enters the scene tree. _process: every frame. _physics_process: fixed 60 Hz, for physics code."
    ],
    [
     "What is delta?",
     "The seconds since the last frame. Multiplying a speed by delta makes the movement the same on all frame rates."
    ],
    [
     "What is a signal? Its three steps",
     "A message that lets nodes communicate without knowing each other. Declare it, connect it, emit it."
    ],
    [
     "StaticBody2D, CharacterBody2D, RigidBody2D",
     "Static: never moves (floors, walls). Character: moved by your code (player, enemies). Rigid: moved by the physics engine with forces (crates, balls)."
    ],
    [
     "What does move_and_slide() do?",
     "Moves the body by its velocity, handles collisions and slides along slopes, automatically."
    ],
    [
     "Why use the Input Map?",
     "The code tests action names, not keys. It works for keyboard, gamepad and touch, and controls can be remapped without changing code."
    ],
    [
     "Coyote time and jump buffer",
     "Coyote time: a jump is still allowed for 0.15 s after leaving a ledge. Jump buffer: a jump pressed 100 to 150 ms before landing is remembered."
    ],
    [
     "TileMapLayer, TileSet, Terrains",
     "TileMapLayer: node that holds the painted tiles. TileSet: tile types, textures and collision shapes. Terrains: Godot picks corners, edges and centers automatically."
    ],
    [
     "Motion Scale 0.0, 0.1 and 1.0 in parallax",
     "0.0: the layer does not move. 0.1: moves slowly, far away. 1.0: moves at the speed of the camera."
    ],
    [
     "What is a state machine? The six enemy states",
     "It keeps the enemy in exactly one state at any moment. States: IDLE, PATROL, CHASE, ATTACK, HURT, DEAD."
    ],
    [
     "Hitbox vs hurtbox",
     "Hitbox deals damage. Hurtbox receives damage. Keep the hitbox disabled except during the attack frames."
    ],
    [
     "Collision layer vs mask",
     "Layer: I exist here. Mask: I detect these layers."
    ],
    [
     "What is CanvasLayer for?",
     "An independent rendering layer. With layer 1 or more the HUD is drawn above the game world, wherever the camera is."
    ],
    [
     "Autoload (singleton)",
     "A script or scene that stays loaded for the whole session, so data is shared across scenes. Used for GameManager and SoundManager."
    ],
    [
     "Where and how is a game saved?",
     "In user://save.json, with FileAccess and JSON.stringify. Not in res://, the project folder."
    ],
    [
     "AudioStreamPlayer vs AudioStreamPlayer2D",
     "AudioStreamPlayer is global (music, UI sounds). AudioStreamPlayer2D is positional: quieter with distance (footsteps, explosions)."
    ],
    [
     "What is object pooling?",
     "Reusing inactive objects, such as bullets, in place of creating and destroying them each time."
    ]
   ],
   "qa": [
    [
     "What is Godot, and how does it differ from Unity in the lab comparison?",
     "Godot is a free, open source, MIT licensed game engine.\nPrice: free forever; Unity has a free tier and paid plans.\n2D engine: dedicated and pixel-perfect; Unity is general purpose.\nFile size: about 40 MB; Unity about 1 GB or more.\nScripting: GDScript or C#; Unity uses C# only."
    ],
    [
     "Explain the difference between StaticBody2D, CharacterBody2D and RigidBody2D, with an example of each.",
     "StaticBody2D never moves: floors and walls.\nCharacterBody2D is moved by your own code: player and enemies. It gives precise game feel.\nRigidBody2D is moved by the physics engine using forces: crates and balls."
    ],
    [
     "Write the steps of the platformer movement code in _physics_process.",
     "1. If the body is not on the floor, add gravity: velocity.y += gravity * delta.\n2. If jump was just pressed and is_on_floor(), set velocity.y = JUMP_VELOCITY (negative, because y grows downward).\n3. Read the direction with Input.get_axis and set velocity.x = dir * SPEED.\n4. Call move_and_slide() to move the body and handle collisions."
    ],
    [
     "What are signals, and why does the coin example use one?",
     "Signals are the event system of Godot. A node emits a signal and any connected function runs. The coin emits collected(10) and frees itself; the player adds 10 to the score. The coin does not know the player exists, so either node can be added or removed without breaking the other (decoupling)."
    ],
    [
     "How do you build a level with TileMapLayer?",
     "1. Add a TileMapLayer node.\n2. Create a new TileSet in the Inspector.\n3. Add a texture atlas (the spritesheet).\n4. Set the tile size, for example 32×32.\n5. Paint the level in the Viewport.\n6. Add collision shapes to the tiles in Physics Layers."
    ],
    [
     "Describe the enemy state machine and its transitions.",
     "The enemy is in exactly one state at a time.\nIDLE goes to PATROL or CHASE.\nPATROL turns at walls and ledges and goes to CHASE when the DetectionArea finds the player.\nCHASE goes to ATTACK when the distance is below 40.\nATTACK returns to CHASE. HURT returns to CHASE.\nDEAD plays the death animation, then queue_free()."
    ],
    [
     "How is the inventory split into data and view?",
     "ItemData (Resource) describes one item type: name, icon, description, max stack.\nInventory (Node) keeps the slots and emits inventory_changed.\nInventoryUI listens to the signal and rebuilds the grid with one InventorySlot scene per slot.\nThe Inventory does not know about the UI."
    ],
    [
     "How do you save and load the game?",
     "Save: build a dictionary, open user://save.json with FileAccess.WRITE, store JSON.stringify(data), close.\nLoad: if the file does not exist, return. Open with FileAccess.READ, parse the text with JSON.parse_string, and copy the values into GameManager.\nUse user://, because res:// is read-only after export."
    ]
   ],
   "quiz": [
    {
     "q": "With <code>x = 5</code> and <code>y = 10</code>, what does this print?<pre>if x == 3:\n    print(\"gun\")\nelif y == 10:\n    print(\"knife\")\nelse:\n    print(\"hand\")</pre>",
     "o": [
      [
       "gun",
       "gun needs x == 3, but x is 5, so the first branch is skipped."
      ],
      [
       "hand",
       "else runs only when every condition above it is false; here y == 10 is true."
      ],
      [
       "knife",
       "Correct. x == 3 is false, then the elif y == 10 is true, so only its branch runs."
      ],
      [
       "knife, then hand",
       "An if / elif / else chain runs one branch only, so hand is never printed after knife."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "With <code>x = 10</code> and <code>y = 15</code>, what is printed?<pre>if x &gt; 1:\n    print(\"good\")\nif x &lt; y:\n    print(\"game over\")</pre>",
     "o": [
      [
       "good, then game over",
       "Correct. These are two separate ifs; both conditions are true, so both print."
      ],
      [
       "good only",
       "This would be right if the second line were an elif. A new if is always tested."
      ],
      [
       "game over only",
       "The first condition 10 > 1 is also true, so good is printed before it."
      ],
      [
       "Nothing is printed",
       "Both conditions are true: 10 is greater than 1 and less than 15."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "<code>var y = \"Godot\"</code>. The script tests <code>if y == \"godot\"</code> (num one win), then <code>elif y == \"Godot\"</code> (num two win). What is printed?",
     "o": [
      [
       "num one win",
       "\"godot\" with a small g is a different string from \"Godot\", so the first test is false."
      ],
      [
       "Both lines",
       "if and elif belong to one chain, so at most one of the two lines can print."
      ],
      [
       "Nothing, strings cannot be compared with ==",
       "GDScript compares strings with == normally; the second test is true."
      ],
      [
       "num two win",
       "Correct. String comparison is case sensitive, so only the second test matches."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "<code>func car(name, speed): print(name + \" \" + speed)</code> is called as <code>car(\"Audi\", \"240\")</code>. What is printed?",
     "o": [
      [
       "Audi240",
       "The middle string \" \" adds one space between the two parts."
      ],
      [
       "Audi 240",
       "Correct. The + joins the three strings: Audi, one space, and 240."
      ],
      [
       "name speed",
       "The parameters are variables; their values are printed, not their names."
      ],
      [
       "240 Audi",
       "Arguments are matched by order: Audi goes to name and is printed first."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which function runs once, when the node enters the scene tree?",
     "o": [
      [
       "_process(delta)",
       "_process runs every frame, many times a second, not once."
      ],
      [
       "_physics_process(delta)",
       "This one repeats at a fixed 60 Hz and is for physics code."
      ],
      [
       "_ready()",
       "Correct. _ready() is called one time, so it is used for set-up and for connecting signals."
      ],
      [
       "move_and_slide()",
       "This is a method you call to move a body; the engine does not call it at start-up."
      ]
     ],
     "a": 2
    },
    {
     "q": "<code>position.x += speed * delta</code> with speed = 300. How far does the node move in one frame at 60 fps?",
     "o": [
      [
       "5 px",
       "Correct. delta = 1/60 s, so the step is 300 / 60 = 5 px, and one second gives 300 px."
      ],
      [
       "300 px",
       "300 px is the distance in one second, that is after 60 frames, not one."
      ],
      [
       "60 px",
       "60 is the number of frames per second; it is not a distance."
      ],
      [
       "0.2 px",
       "This is 60 / 300, the division the wrong way round."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which body type should a crate use if the physics engine must push it with forces?",
     "o": [
      [
       "StaticBody2D",
       "A StaticBody2D never moves; it is for floors, walls and fixed platforms."
      ],
      [
       "CharacterBody2D",
       "A CharacterBody2D moves only by your own code, which suits the player and enemies."
      ],
      [
       "Area2D",
       "An Area2D only detects overlaps; it is not a solid body pushed by forces."
      ],
      [
       "RigidBody2D",
       "Correct. The engine moves a RigidBody2D automatically using forces: crates, balls, ragdolls."
      ]
     ],
     "a": 3
    },
    {
     "q": "Why is <code>JUMP_VELOCITY</code> a negative number (-450)?",
     "o": [
      [
       "Gravity is negative, so the jump must match its sign",
       "Gravity is positive here: it is added to velocity.y and pulls the player down."
      ],
      [
       "On the screen y grows downward, so up is negative",
       "Correct. A negative velocity.y moves the player up; gravity then adds to it until it falls."
      ],
      [
       "It marks the jump as disabled until the floor is touched",
       "The floor test is done by is_on_floor(), not by the sign of the velocity."
      ],
      [
       "move_and_slide() reverses every velocity it receives",
       "move_and_slide() uses the velocity as it is; it does not reverse it."
      ]
     ],
     "a": 1
    },
    {
     "q": "max health is 100. The player takes separate hits of 25, 40 and 20, and none of them falls inside the invincible second. What does the last <code>health_changed</code> signal carry?",
     "o": [
      [
       "20",
       "20 is the amount of the last hit; the signal sends current_health, not the damage."
      ],
      [
       "85",
       "85 is the total damage. The remaining health is 100 - 85."
      ],
      [
       "15",
       "Correct. 100 - 25 = 75, 75 - 40 = 35, 35 - 20 = 15. The signal sends the new health."
      ],
      [
       "35",
       "35 is the value after two hits; the third hit takes 20 more."
      ]
     ],
     "a": 2
    },
    {
     "q": "A parallax layer has Motion Scale X = 0.4. The camera moves 250 px to the right. How far does the layer move?",
     "o": [
      [
       "100 px",
       "Correct. The layer moves 0.4 × 250 = 100 px, slower than the camera, so it looks far away."
      ],
      [
       "250 px",
       "That is Motion Scale 1.0, the speed of the camera itself."
      ],
      [
       "150 px",
       "150 is 250 - 100, the difference between the camera and the layer."
      ],
      [
       "0 px",
       "Only a layer with Motion Scale 0.0 stays completely still."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does the Terrains feature of a TileSet do?",
     "o": [
      [
       "It moves distant layers more slowly than near ones, to give an illusion of depth",
       "That is parallax, set by the Motion Scale of each ParallaxLayer."
      ],
      [
       "It defines the walkable area that enemies use to find their way",
       "The walkable area is a NavigationRegion2D with a NavigationPolygon."
      ],
      [
       "It stops the camera at the borders of the level",
       "The camera is stopped by the limit properties of Camera2D."
      ],
      [
       "It picks the corner, edge or center tile automatically while you paint",
       "Correct. You paint freely and Godot chooses the tile variant that fits each position."
      ]
     ],
     "a": 3
    },
    {
     "q": "An enemy is at (200, 100) and the player at (230, 100). Chase changes to ATTACK when the distance is below 40. What happens?",
     "o": [
      [
       "It keeps chasing, because the distance is 30",
       "The distance is right, but 30 is less than 40, so the condition is true."
      ],
      [
       "It changes to ATTACK, because the distance is 30",
       "Correct. The points differ by 30 in x and 0 in y, so the distance is 30, which is below 40."
      ],
      [
       "It returns to PATROL, because the player is on the right",
       "The side of the player only sets the direction; it does not return the enemy to PATROL."
      ],
      [
       "It keeps chasing, because the distance is 230",
       "230 is the x of the player, not the distance between the two points."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the difference between a hitbox and a hurtbox?",
     "o": [
      [
       "The hitbox receives damage, the hurtbox deals it",
       "This is the reverse: hit = deals damage, hurt = receives damage."
      ],
      [
       "The hitbox belongs to the player and the hurtbox to enemies",
       "Both the player and the enemy can have a hitbox and a hurtbox."
      ],
      [
       "The hitbox deals damage, the hurtbox receives it",
       "Correct. They are separate zones, so you control exactly when and where hits land."
      ],
      [
       "The hitbox detects the player at a distance and starts CHASE",
       "That is the DetectionArea, a large circle, not the hitbox."
      ]
     ],
     "a": 2
    },
    {
     "q": "The player presses Pause and the game freezes, but the buttons of the pause menu do not react. What is missing?",
     "o": [
      [
       "Process Mode = Always on the PauseMenu node",
       "Correct. Without it the menu is frozen together with the rest of the game tree."
      ],
      [
       "A NavigationAgent2D under the PauseMenu node",
       "NavigationAgent2D calculates paths for enemies; it has nothing to do with buttons."
      ],
      [
       "A second call to move_and_slide() while the game is paused",
       "move_and_slide() moves physics bodies, it does not make UI nodes react."
      ],
      [
       "Mirroring enabled on the pause menu",
       "Mirroring repeats a parallax background; a menu does not have it."
      ]
     ],
     "a": 0
    },
    {
     "q": "Where should the save file of an exported Godot game be written?",
     "o": [
      [
       "res://save.json",
       "res:// is the project folder; it is read-only once the game is exported."
      ],
      [
       "/scenes/save.json",
       "This is a project folder for .tscn files, so it has the same problem as res://."
      ],
      [
       "GameManager.gd",
       "GameManager holds values while the game runs; it is a script, not a save file."
      ],
      [
       "user://save.json",
       "Correct. user:// is the writable folder of the player's data on every platform."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which node should play an explosion that gets quieter as the player walks away?",
     "o": [
      [
       "AudioStreamPlayer",
       "This player is global, for music and UI sounds; position does not change its volume."
      ],
      [
       "AudioStreamPlayer2D",
       "Correct. It is positional: the volume drops with the distance from the listener."
      ],
      [
       "AnimationPlayer",
       "AnimationPlayer controls animations with keyframes; it is not the positional sound node."
      ],
      [
       "CanvasLayer",
       "CanvasLayer draws the UI above the game world and plays no sound."
      ]
     ],
     "a": 1
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "Second term · 2 hours · 60 marks · CS340 Computer Graphics · second level · Dr. Mohamed Awad, Dr. Mohamed Abd El Fattah",
   "note": "Transcribed from two clear photos of both printed pages. There is no official key: every answer is solved from the lectures, and every table and matrix is checked by a program. The colour model question asks for \"the main properties of the RGB color model\". Options such as \"Only b\" are written out here with what they mean.",
   "sections": [
    {
     "title": "Question 1 · Line algorithms and displays",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for DDA algorithm for slope of line less than 1. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nm  = dy / dx\nx = x0\ny = y0\nWritePixel(x, Round(y))\nwhile (x &lt; x1)\n{\n   x = x + 1\n   y = y + m\n   WritePixel(x, Round(y))\n}</pre><b>Idea:</b> step x by 1 and add the slope m to y each time (y<sub>i+1</sub> = y<sub>i</sub> + m), then light the nearest pixel, where Round(y) = Floor(0.5 + y). The loop runs dx times. (L3, DDA algorithm)"
      },
      {
       "type": "written",
       "q": "b) Indicate which raster locations would be chosen by Bresenham's algorithm when scan converting a line from screen coordinate (5, 3) to screen coordinate (15, 10). (5)",
       "ans": "Δx = 15 - 5 = 10, Δy = 10 - 3 = 7.<br>P<sub>0</sub> = 2Δy - Δx = 14 - 10 = 4.<br>If P &lt; 0: y stays, add 2Δy = 14. Otherwise: y + 1, add 2Δy - 2Δx = -6.<pre> k    Pk   x(k+1),y(k+1)\n -     -   (5,3) start\n 0     4   (6,4)\n 1    -2   (7,4)\n 2    12   (8,5)\n 3     6   (9,6)\n 4     0   (10,7)\n 5    -6   (11,7)\n 6     8   (12,8)\n 7     2   (13,9)\n 8    -4   (14,9)\n 9    10   (15,10)</pre><b>Pixels:</b> (5,3) (6,4) (7,4) (8,5) (9,6) (10,7) (11,7) (12,8) (13,9) (14,9) (15,10)<pre> 10 | . . . . . . . . . . #\n  9 | . . . . . . . . # # .\n  8 | . . . . . . . # . . .\n  7 | . . . . . # # . . . .\n  6 | . . . . # . . . . . .\n  5 | . . . # . . . . . . .\n  4 | . # # . . . . . . . .\n  3 | # . . . . . . . . . .\n     x = 5 to 15</pre>(L3, Bresenham algorithm)"
      },
      {
       "type": "written",
       "q": "c) Explain how does LED monitor display pictures? (5)",
       "ans": "<b>An LED monitor depends on an array of light emitting diodes that give red, green and blue light.</b><br>1. The screen is a grid of pixels. Each pixel has three small parts (subpixels): one red, one green and one blue LED.<br>2. An LED is a semiconductor device. When current passes through it, it gives light, and more current gives stronger light.<br>3. The frame buffer holds the R, G and B values of each pixel. They control how strong each of the three LEDs shines.<br>4. From a distance the eye cannot separate the three subpixels, so it sees one mixed colour. All the pixels together form the picture.<br><b>LED as a back light:</b> the slides also show the LED array behind an LCD panel (\"full array LED backlight\"). There the LEDs give the white light, and the liquid crystal of each pixel blocks it or lets it pass.<br><b>Properties from the slides:</b> excellent brightness, large viewing angle, low power and voltage, fast (&lt; 1 microsecond), can be made large or small. (L2, Light emitting diode arrays)"
      }
     ]
    },
    {
     "title": "Question 2 · Transformations",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) A triangular object is to be rotated around point P = (xr, yr) by an angle Ɵ. Write the steps and give the matrix representing the entire sequence of transformations. (10) [Figure: a triangle in the first quadrant with the point P(xr, yr) inside it]",
       "ans": "<b>Steps</b> (rotation about a point that is not the origin):<br>1. Translate the object so that P moves to the origin: \\(T(-x_r,-y_r)\\).<br>2. Rotate about the origin by the angle Ɵ (positive = counterclockwise): \\(R(\\theta)\\).<br>3. Translate back so that P returns to its place: \\(T(x_r,y_r)\\).<br><b>The sequence</b> (column vectors, the first step stands at the right):\\[M=T(x_r,y_r)\\,R(\\theta)\\,T(-x_r,-y_r)\\]\\[\\footnotesize M=\\begin{bmatrix}1&0&x_r\\\\0&1&y_r\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&-x_r\\\\0&1&-y_r\\\\0&0&1\\end{bmatrix}\\]<b>Result:</b>\\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&x_r(1-\\cos\\theta)+y_r\\sin\\theta\\\\\\sin\\theta&\\cos\\theta&y_r(1-\\cos\\theta)-x_r\\sin\\theta\\\\0&0&1\\end{bmatrix}\\]Then every corner of the triangle: \\(P'=M\\,P\\). Check: M sends (x<sub>r</sub>, y<sub>r</sub>) to itself. (L5, Rotation about a pivot point)"
      },
      {
       "type": "written",
       "q": "b) In a 3D system a point (x,y,z) is rotated by an angle Ɵ around the origin in x-y plane. Then the point is reflected with respect to y-z plane. 1. Determine the transformation matrix in homogeneous coordinates for the point at each step. 2. Write the matrix representing the entire sequence of the transformations. (5)",
       "ans": "<b>1. The matrix of each step</b> (column vectors, 4×4 homogeneous).<br>Step 1, rotation by Ɵ in the x-y plane = rotation about the z axis:\\[R=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]Step 2, reflection with respect to the y-z plane: x changes its sign, x' = -x:\\[F=\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]<b>2. The whole sequence.</b> The first step stands at the right, next to the point, so \\(P'=F\\,R\\,P\\):\\[M=FR=\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]So x' = -x cosƟ + y sinƟ, y' = x sinƟ + y cosƟ, z' = z. (L6, Rotation about z and reflection about the y-z plane; Sheet 4, Q1)"
      }
     ]
    },
    {
     "title": "Question 3 · Multiple choice",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "What is the graphics pipeline?",
       "o": [
        "A sequence of stages that process 3D models to produce a 2D image",
        "A sequence of stages that process 2D images to produce a 3D model",
        "A sequence of stages that process audio files to produce visual content",
        "A sequence of stages that process text documents to produce visual content"
       ],
       "a": 0,
       "why": "Correct. The pipeline is a sequence of stages (application, geometry, rasterization) that takes the 3D models of a scene and produces a 2D image on the display. (L1, Graphics rendering pipeline)",
       "ow": [
        null,
        "This is the reverse direction: the pipeline starts from the 3D scene and ends with the image, not the other way round.",
        "Audio is not an input of the pipeline; its input is the geometry of the scene (3D models) and the user input.",
        "Text documents are not what the pipeline processes; it works on vertices and polygons of 3D models."
       ]
      },
      {
       "type": "mcq",
       "q": "What is a viewport in 2D viewing?",
       "o": [
        "A window that displays graphics",
        "A tool for creating graphics",
        "A region of the screen where graphics are displayed",
        "A type of graphic"
       ],
       "a": 2,
       "why": "Correct. The window is the part of the world we choose to show; the viewport is the area of the display, in device coordinates, where that part is drawn. (L7, Window to viewport mapping)",
       "ow": [
        "The near trap: the window is chosen in world coordinates. The viewport is the region of the screen it is mapped to, so it is not itself the window.",
        "A viewport creates nothing: it is only a rectangle given by its minimum and maximum x and y on the device.",
        null,
        "It is an area for showing graphics, not a kind of picture such as raster or vector graphics."
       ]
      },
      {
       "type": "mcq",
       "q": "A translation is applied to an object by",
       "o": [
        "Repositioning it along with circular path",
        "Repositioning it along with straight line path",
        "Changing its size",
        "All of the mentioned"
       ],
       "a": 1,
       "why": "Correct. Translation adds the same (tx, ty) to every point, so the object moves along a straight line from one position to another, without changing size or direction. (L5, Translation)",
       "ow": [
        "Moving along a circular path is rotation: \"rotation is the transformation along circular paths\" on the slides.",
        null,
        "Changing the size is scaling (multiply by sx and sy). Translation keeps the size as it is.",
        "The circular path is rotation, so not every choice in the list describes a translation."
       ]
      },
      {
       "type": "mcq",
       "q": "The transformation that is used to alter the size of an object is",
       "o": [
        "Reflection",
        "Rotation",
        "Translation",
        "Scaling"
       ],
       "a": 3,
       "why": "Correct. \"A scaling transformation changes the size of an object\": every x is multiplied by sx and every y by sy. (L5, Scaling)",
       "ow": [
        "Reflection gives the mirror image of the object; its size stays the same, only the side changes.",
        "Rotation turns the object around a point by an angle; all lengths stay the same.",
        "Translation only moves the object to a new position; nothing in its size changes.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In a 2D reflection transformation, by how much angle is the object rotated?",
       "o": [
        "45 degree",
        "90 degree",
        "180 degree",
        "360 degree"
       ],
       "a": 2,
       "why": "Correct. The slides say the reflection is obtained by rotating the object 180 degrees about the reflection axis. (L5, Reflection) The turn is about the mirror line itself, out of the plane, so it is not an ordinary 2D rotation. ‡",
       "ow": [
        "A 45 degree turn leaves the shape half way out of the plane; it does not land on the mirror image.",
        "After 90 degrees the shape stands on its edge; only a turn of 180 degrees reaches the other side of the axis.",
        null,
        "A 360 degree turn brings the object back to where it started, so there would be no reflection at all."
       ]
      },
      {
       "type": "mcq",
       "q": "If the original point P = (5, 7, 3) and the translation factor, T = (-2, -1, 3), then what will be the value of the final point P1?",
       "o": [
        "(7, 8, 6)",
        "(3, 6, 0)",
        "(7, 8, 0)",
        "(3, 6, 6)"
       ],
       "a": 3,
       "why": "Correct. Add each factor to its own coordinate: x = 5 - 2 = 3, y = 7 - 1 = 6, z = 3 + 3 = 6, so P1 = (3, 6, 6). (L6, 3D translation)",
       "ow": [
        "x and y here come from adding 2 and 1, but the factors are -2 and -1, so they must go down.",
        "x and y are right, but z is 3 + 3 = 6. A zero would come from subtracting the factor.",
        "All three signs are reversed: this is P minus T, while a translation is P plus T.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If a '3 x 3' matrix shears in X direction, how many elements of it are '1'?",
       "o": [
        "2",
        "3",
        "6",
        "5"
       ],
       "a": 1,
       "why": "Correct. The x-shear matrix is [1 shx 0; 0 1 0; 0 0 1]. The three elements on the diagonal are 1, one element is the shear value and the other five are 0. (L5, Shearing in x direction)",
       "ow": [
        "The 2 x 2 shear matrix has two ones, but the homogeneous 3 x 3 matrix has one more 1 in the last corner.",
        null,
        "Only the diagonal holds ones. Six ones would leave just three places, but five elements must be 0.",
        "Five is the number of zeros in this matrix, not the number of ones."
       ]
      },
      {
       "type": "mcq",
       "q": "The original coordinates of the point in polar coordinates are",
       "o": [
        "X'=r cos(Φ+Ɵ) and Y'=r cos(Φ+Ɵ)",
        "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ+Ɵ)",
        "X'=r cos(Φ-Ɵ) and Y'=r cos(Φ-Ɵ)",
        "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ-Ɵ)"
       ],
       "a": 1,
       "why": "Correct. This is the only pair with cosine for x and sine for y at the same angle Φ + Ɵ, as on the slide. (L5, Analysis of 2D rotation) Strictly these are the coordinates after the rotation: the original point is x = r cosΦ, y = r sinΦ, which no option gives.",
       "ow": [
        "Y uses the sine of the angle, not the cosine. With this pair x and y would always be equal.",
        null,
        "Two mistakes: Y needs the sine, and Φ - Ɵ would be a clockwise rotation, while positive is counterclockwise.",
        "The two coordinates of one point must use the same angle; here x uses Φ + Ɵ but y uses Φ - Ɵ."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is defined as the process of elimination of parts of a scene outside a window or a viewport?",
       "o": [
        "Editing",
        "Cutting",
        "Plucking",
        "Clipping"
       ],
       "a": 3,
       "why": "Correct. \"Clipping refers to the removal of part of a scene\": only the part of the object inside the window is drawn. (L7, Clipping)",
       "ow": [
        "Editing means changing the content of a drawing. It is not the name of removing what lies outside a window.",
        "The word sounds near, but it is not the graphics term: the slides and the book call this process clipping.",
        "This is not a computer graphics term at all; nothing in the viewing chapter uses it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In Bresenham's line algorithm, if the distances d1 &lt; d2 then decision parameter Pk is ______",
       "o": [
        "Positive",
        "Equal",
        "Negative",
        "Positive or equal (printed: \"Option a or b\")"
       ],
       "a": 2,
       "why": "Correct. Pk = dx(d1 - d2) and dx is positive, so d1 &lt; d2 makes Pk negative. The lower pixel is nearer, so y stays the same. (L3, Bresenham algorithm)",
       "ow": [
        "Pk is positive when d1 > d2: then the upper pixel is nearer and y goes up by 1.",
        "Pk is zero only when d1 = d2, that is when the line passes exactly half way between the two pixels.",
        null,
        "Both of these need d1 to be greater than or equal to d2, the opposite of what the question gives."
       ]
      },
      {
       "type": "mcq",
       "q": "In graphical system, the array of pixels in the picture are stored in",
       "o": [
        "Memory",
        "Frame buffer",
        "Processor",
        "All of the mentioned"
       ],
       "a": 1,
       "why": "Correct. \"The color values of all pixels are stored in the frame buffer (refresh buffer).\" (L2, Raster display)",
       "ow": [
        "The near trap: the frame buffer is a kind of memory, but the graphics system diagram shows it as its own block, apart from the general memory.",
        null,
        "The processor calculates the picture; it does not keep the array of pixels.",
        "The processor does not store the pixel array, so not all the choices can be right."
       ]
      },
      {
       "type": "mcq",
       "q": "In which system, the Shadow mask methods are commonly used",
       "o": [
        "Raster-scan system",
        "Random-scan system",
        "Only random-scan system (printed: \"Only b\")",
        "Both raster-scan and random-scan systems (printed: \"Both a and b\")"
       ],
       "a": 0,
       "why": "Correct. The shadow mask is a way to build colour CRT monitors, and the slides give it under colour raster displays: three guns and three phosphor dots at every pixel. (L2, Color CRT monitors)",
       "ow": [
        null,
        "Random-scan displays draw single lines and use beam penetration when they need a few colours. ‡",
        "Random scan is for line drawing. The dots at every pixel position only make sense on a raster screen.",
        "Only raster scan works pixel by pixel, which the mask with its dot triangles needs."
       ]
      },
      {
       "type": "mcq",
       "q": "The process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer is called",
       "o": [
        "Rasterization",
        "Encoding",
        "Scan conversion",
        "True color system"
       ],
       "a": 2,
       "why": "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)",
       "ow": [
        "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition.",
        "Encoding is a general word for writing data in some code; it is not the process of choosing pixels.",
        null,
        "A true color system is one with 24 bits for each pixel. It names the colours available, not a process."
       ]
      },
      {
       "type": "mcq",
       "q": "Random-scan system mainly designed for",
       "o": [
        "Realistic shaded screen",
        "Fog effect",
        "Line-drawing applications",
        "Only the fog effect (printed: \"Only b\")"
       ],
       "a": 2,
       "why": "Correct. \"Vector system is restricted to line drawing application only\": the beam goes only to the parts of the screen where lines are drawn. (L2, Vector mode)",
       "ow": [
        "Shaded areas need every pixel of the screen, so they belong to raster-scan displays.",
        "Fog is a filled, shaded effect over many pixels. A vector display draws only wire frames.",
        null,
        "A vector display cannot make fog at all, so it was surely not designed for it."
       ]
      },
      {
       "type": "mcq",
       "q": "The basic geometric transformations are",
       "o": [
        "Translation",
        "Rotation",
        "Scaling",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "Correct. Translation, scaling and rotation are the three basic transformations; reflection and shearing come after them. (L5, 2D transformations)",
       "ow": [
        "Translation is a basic one, but rotation and scaling are basic too, so this choice alone is not complete.",
        "Rotation is a basic one, but translation and scaling are basic too, so this choice alone is not complete.",
        "Scaling is a basic one, but translation and rotation are basic too, so this choice alone is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Refresh rate is",
       "o": [
        "The rate at which the number of bit planes are accessed at a given time",
        "The rate at which the picture is redrawn",
        "The frequency at which the aliasing takes place",
        "The frequency at which the contents of the frame buffer is received from display monitor"
       ],
       "a": 1,
       "why": "Correct. To keep the picture on the screen it must be redrawn again and again; the number of times per second is the refresh rate, usually 30 to 60. (L2, Cathode ray tubes) The terms slide says it as the raster lines swept per second.",
       "ow": [
        "Bit planes are about how many bits a pixel has (depth). Refresh is about drawing the whole picture again.",
        null,
        "Aliasing is the stair-step look of lines on a pixel grid. It is not something that happens at a rate.",
        "The direction is wrong: the frame buffer sends its content to the monitor, it receives nothing from it."
       ]
      },
      {
       "type": "mcq",
       "q": "The transformations that produces a parallel mirror image of an object are called",
       "o": [
        "Scaling",
        "Reflection",
        "Translation",
        "Rotation"
       ],
       "a": 1,
       "why": "Correct. A reflection produces the mirror image of the object about an axis, for example x' = x, y' = -y about the x axis. (L5, Reflection)",
       "ow": [
        "Scaling makes the object bigger or smaller; with positive factors it never gives a mirror image.",
        null,
        "Translation moves the object in a straight line and keeps its direction, so left stays left.",
        "Rotation turns the object around a point. The order of its corners stays the same, unlike a mirror image."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following device is not the input device?",
       "o": [
        "Trackball and space ball",
        "Data glove",
        "Impact printers",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "Correct. A printer gives a permanent picture on paper: it is a hardcopy output device, not an input device. (L2, Graphics output devices)",
       "ow": [
        "The track ball is in the slide list of analog input devices, and the space ball is a 3D one of the same family ‡.",
        "The data glove is in the slide list of digital input devices: it measures how the fingers bend.",
        null,
        "One device in the list does not give input: the impact printer is an output device."
       ]
      },
      {
       "type": "mcq",
       "q": "Expansion of line DDA algorithm is",
       "o": [
        "Digital difference analyzer",
        "Direct differential analyzer",
        "Data differential analyzer",
        "Digital differential analyzer"
       ],
       "a": 3,
       "why": "Correct. DDA stands for Digital Differential Analyzer: it steps x by 1 and adds the slope m to y. (L3, Incremental DDA algorithm)",
       "ow": [
        "\"Difference\" is wrong: the algorithm is named after the differential (slope) dy/dx it adds at every step.",
        "The first D stands for \"digital\", because the result is a set of pixels; there is no \"direct\" in the name.",
        "The first D stands for \"digital\", not \"data\"; the algorithm works on coordinates, not on a data set.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Shearing is also termed as ______",
       "o": [
        "Selecting",
        "Sorting",
        "Scaling",
        "Skewing"
       ],
       "a": 3,
       "why": "Correct. Shearing pushes the points sideways in proportion to the other coordinate, so a square leans into a parallelogram; this is also called skewing. ‡ (L5, Shearing)",
       "ow": [
        "Selecting means choosing an object. It changes no coordinate, so it is not a transformation.",
        "Sorting puts items in order. In this course it appears only in polygon filling, not in transformations.",
        "Scaling is another transformation: it changes the size, while a shear slants the shape.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 4 · Clipping and colour",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) A window is defined as x = 0, y = 0, x = 5 and y = 3. Find the visible portions of line joining point P1(-1,0) and point P2(4,5). (5)",
       "ans": "<b>Cohen-Sutherland.</b> Code order T B R L (top, bottom, right, left); window x from 0 to 5, y from 0 to 3.<br><b>1. Codes:</b> P1(-1,0) is left of the window: 0001. P2(4,5) is above it: 1000.<br><b>2. Tests:</b> OR = 1001, not 0000, so not trivially accepted. AND = 0000, so not trivially rejected. We must clip.<br><b>3. Slope:</b> m = (5 - 0)/(4 - (-1)) = 1, so the line is y = x + 1.<br><b>4. Clip P1</b> (L = 1) with the left edge x = 0: y = 0 + 1(0 + 1) = 1. New point P1'(0,1), code 0000.<br><b>5. Clip P2</b> (T = 1) with the top edge y = 3: x = 4 + (3 - 5)/1 = 2. New point P2'(2,3), code 0000.<br><b>6. Again:</b> OR = 0000, accepted.<br><b>The visible part is the line from (0,1) to (2,3).</b> (L7, Cohen-Sutherland clipping)"
      },
      {
       "type": "written",
       "q": "b) What is the color model? State the main properties of the RGB color model. (5)",
       "ans": "<b>Colour model:</b> an orderly system for creating a whole range of colours from a small set of primary colours.<br><b>RGB:</b> its primary colours are red, green and blue.<br>• It is an <b>additive</b> model: it uses light to show colour, and the colours come from transmitted light.<br>• It is the model of computer displays (monitors).<br>• Red + Green + Blue = White; no light at all = Black.<br>• Two primaries together give the secondary colours: G + B = Cyan, R + B = Magenta, R + G = Yellow.<br>• It is drawn as a cube: black at (0,0,0), white at (1,1,1), red (1,0,0), green (0,1,0), blue (0,0,1). The grey shades lie on the diagonal from black to white.<br>• With 8 bits for each colour there are 256 × 256 × 256 = 16,777,216 colours (24 bits per pixel).<br>(L8, RGB colour model)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam Summer 2023/2024",
   "meta": "Summer term · 2 hours · 60 marks · CS340 Computer Graphics · second level · Dr. Mohamed Awad, Dr. Mohamed Abd El Fattah",
   "note": "Transcribed from two photos of both printed pages. The photos lie in a folder named 2025, but the printed header says academic year 2023-2024. The ticks on the paper are a student's, not a key, and some of them are wrong, so they were not used. In Question 4 number 14 two options are equally true; this is explained there.",
   "sections": [
    {
     "title": "Question 1 · Midpoint algorithm",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for mid-point algorithm for slope of line less than 1. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nd  = dy - dx/2\ndE  = dy\ndNE = dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (d &lt; 0)        // E\n      d = d + dE\n   else              // NE\n   {\n      d = d + dNE\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> after each pixel choose between E (same y) and NE (y + 1). The sign of d says on which side of the midpoint the line passes: d &lt; 0 means the line is below the midpoint, so take E; otherwise take NE. The loop runs dx times. (L3, Midpoint algorithm)"
      },
      {
       "type": "written",
       "q": "b) Trace the steps of mid-point algorithm to display the line between the two points (4,8) and (10,12). (10)",
       "ans": "dx = 10 - 4 = 6, dy = 12 - 8 = 4.<br>Start value: d = dy - dx/2 = 4 - 3 = 1.<br>If d &lt; 0 choose E and add ΔE = dy = 4; otherwise choose NE and add ΔNE = dy - dx = -2.<pre> k      d   move   pixel\n -      -   start  (4,8)\n 0      1   NE     (5,9)\n 1     -1   E      (6,9)\n 2      3   NE     (7,10)\n 3      1   NE     (8,11)\n 4     -1   E      (9,11)\n 5      3   NE     (10,12)</pre>Each row shows the d that is tested and the pixel it gives.<br><b>Pixels:</b> (4,8) (5,9) (6,9) (7,10) (8,11) (9,11) (10,12)<pre> 12 | . . . . . . #\n 11 | . . . . # # .\n 10 | . . . # . . .\n  9 | . # # . . . .\n  8 | # . . . . . .\n     x = 4 to 10</pre>(L3, Midpoint line algorithm)"
      }
     ]
    },
    {
     "title": "Question 2 · Transformations",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) A line object in the figure is to be rotated around point P = (2,2) by angle 90°. Write down the steps and matrix representing the entire sequence of the transformations. (10) [Figure: a slanted line near the point P(2,2); no coordinates are printed for its ends]",
       "ans": "<b>Steps:</b><br>1. Translate so that P(2,2) moves to the origin: \\(T(-2,-2)\\).<br>2. Rotate about the origin by 90° counterclockwise: cos 90° = 0, sin 90° = 1.<br>3. Translate back: \\(T(2,2)\\).<br><b>Sequence</b> (first step at the right):\\[M=T(2,2)\\,R(90^\\circ)\\,T(-2,-2)\\]\\[M=\\begin{bmatrix}1&0&2\\\\0&1&2\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}1&0&-2\\\\0&1&-2\\\\0&0&1\\end{bmatrix}\\]First R·T(-2,-2):\\[\\begin{bmatrix}0&-1&2\\\\1&0&-2\\\\0&0&1\\end{bmatrix}\\]Then the full matrix:\\[M=\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\]So x' = 4 - y and y' = x for both ends of the line. Check: (2,2) gives (4-2, 2) = (2,2), so P does not move. (L5, Rotation about a pivot point; the same problem is solved in the course's solved problems)"
      },
      {
       "type": "written",
       "q": "b) In a 3D system a point (x,y,z) is rotated by an angle Ɵ around the origin in x-y plane. Then the point is reflected with respect to y-z plane. 1. Determine the transformation matrix in homogeneous coordinates for the point at each step. 2. Write the matrix representing the entire sequence of the transformations. (5)",
       "ans": "<b>1. The matrix of each step</b> (column vectors, 4×4 homogeneous).<br>Step 1, rotation by Ɵ in the x-y plane = rotation about the z axis:\\[R=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]Step 2, reflection with respect to the y-z plane: x changes its sign, x' = -x:\\[F=\\begin{bmatrix}-1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]<b>2. The whole sequence.</b> The first step stands at the right, next to the point, so \\(P'=F\\,R\\,P\\):\\[M=FR=\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]So x' = -x cosƟ + y sinƟ, y' = x sinƟ + y cosƟ, z' = z. (L6, Rotation about z and reflection about the y-z plane; Sheet 4, Q1)"
      }
     ]
    },
    {
     "title": "Question 3 · Clipping, colour and displays",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) A window is defined as x = 0, y = 0, x = 5 and y = 3. Find the visible portions of line joining point P1(-1,0) and point P2(4,5). (5)",
       "ans": "<b>Cohen-Sutherland.</b> Code order T B R L (top, bottom, right, left); window x from 0 to 5, y from 0 to 3.<br><b>1. Codes:</b> P1(-1,0) is left of the window: 0001. P2(4,5) is above it: 1000.<br><b>2. Tests:</b> OR = 1001, not 0000, so not trivially accepted. AND = 0000, so not trivially rejected. We must clip.<br><b>3. Slope:</b> m = (5 - 0)/(4 - (-1)) = 1, so the line is y = x + 1.<br><b>4. Clip P1</b> (L = 1) with the left edge x = 0: y = 0 + 1(0 + 1) = 1. New point P1'(0,1), code 0000.<br><b>5. Clip P2</b> (T = 1) with the top edge y = 3: x = 4 + (3 - 5)/1 = 2. New point P2'(2,3), code 0000.<br><b>6. Again:</b> OR = 0000, accepted.<br><b>The visible part is the line from (0,1) to (2,3).</b> (L7, Cohen-Sutherland clipping)"
      },
      {
       "type": "written",
       "q": "b) Explain what is meant by CMY color model. (5)",
       "ans": "<b>CMY</b> is the colour model whose primary colours are Cyan, Magenta and Yellow.<br>• It is a <b>subtractive</b> model: it uses printing inks, and the colours we see come from light reflected by the paper.<br>• Each ink takes one colour out of white light:<br><pre>C = G + B = W - R\nM = R + B = W - G\nY = R + G = W - B</pre>• Cyan ink absorbs red, magenta absorbs green and yellow absorbs blue.<br>• Two inks together: C + Y = green, C + M = blue, M + Y = red.<br>• The three inks together absorb all the light and give black (in theory).<br>• In practice they do not give a very good black, three inks are not good for the paper and need a longer time to dry. So a black ink K is added and the model becomes <b>CMYK</b>, the standard of offset printing (four-color printing). (L8, CMYK colour model)"
      },
      {
       "type": "written",
       "q": "c) Explain how does LED monitor display pictures? (5)",
       "ans": "<b>An LED monitor depends on an array of light emitting diodes that give red, green and blue light.</b><br>1. The screen is a grid of pixels. Each pixel has three small parts (subpixels): one red, one green and one blue LED.<br>2. An LED is a semiconductor device. When current passes through it, it gives light, and more current gives stronger light.<br>3. The frame buffer holds the R, G and B values of each pixel. They control how strong each of the three LEDs shines.<br>4. From a distance the eye cannot separate the three subpixels, so it sees one mixed colour. All the pixels together form the picture.<br><b>LED as a back light:</b> the slides also show the LED array behind an LCD panel (\"full array LED backlight\"). There the LEDs give the white light, and the liquid crystal of each pixel blocks it or lets it pass.<br><b>Properties from the slides:</b> excellent brightness, large viewing angle, low power and voltage, fast (&lt; 1 microsecond), can be made large or small. (L2, Light emitting diode arrays)"
      }
     ]
    },
    {
     "title": "Question 4 · Multiple choice",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the following is the process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer?",
       "o": [
        "Scan conversion",
        "True color system",
        "Encoding",
        "Rasterization"
       ],
       "a": 0,
       "why": "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)",
       "ow": [
        null,
        "A true color system is one with 24 bits for each pixel. It names the colours available, not a process.",
        "Encoding is a general word for writing data in some code; it is not the process of choosing pixels.",
        "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a correct abbreviation of DDA algorithm?",
       "o": [
        "Data differential analyzer",
        "Direct differential analyzer",
        "Digital difference analyzer",
        "Digital differential analyzer"
       ],
       "a": 3,
       "why": "Correct. DDA stands for Digital Differential Analyzer: it steps x by 1 and adds the slope m to y. (L3, Incremental DDA algorithm)",
       "ow": [
        "The first D stands for \"digital\", not \"data\"; the algorithm works on coordinates, not on a data set.",
        "The first D stands for \"digital\", because the result is a set of pixels; there is no \"direct\" in the name.",
        "\"Difference\" is wrong: the algorithm is named after the differential (slope) dy/dx it adds at every step.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In Bresenham's line algorithm, if the distances d1 &lt; d2 then decision parameter Pk is ______",
       "o": [
        "Positive",
        "Equal",
        "Negative",
        "Positive or negative (printed: \"Option a or c\")"
       ],
       "a": 2,
       "why": "Correct. Pk = dx(d1 - d2) and dx is positive, so d1 &lt; d2 makes Pk negative. The lower pixel is nearer, so y stays the same. (L3, Bresenham algorithm)",
       "ow": [
        "Pk is positive when d1 > d2: then the upper pixel is nearer and y goes up by 1.",
        "Pk is zero only when d1 = d2, that is when the line passes exactly half way between the two pixels.",
        null,
        "The sign is not open: with d1 &lt; d2 the difference d1 - d2 is surely negative."
       ]
      },
      {
       "type": "mcq",
       "q": "A translation is applied to an object by",
       "o": [
        "Repositioning it along with straight line path",
        "Repositioning it along with circular path",
        "Only the circular path (printed: \"Only b\")",
        "All of the mentioned"
       ],
       "a": 0,
       "why": "Correct. Translation adds the same (tx, ty) to every point, so the object moves along a straight line from one position to another, without changing size or direction. (L5, Translation)",
       "ow": [
        null,
        "Moving along a circular path is rotation: \"rotation is the transformation along circular paths\" on the slides.",
        "The circular path belongs to rotation, so this cannot be the way a translation moves the object.",
        "The circular path is rotation, so not every choice in the list describes a translation."
       ]
      },
      {
       "type": "mcq",
       "q": "The transformation that is used to alter the size of an object is",
       "o": [
        "Reflection",
        "Rotation",
        "Translation",
        "Scaling"
       ],
       "a": 3,
       "why": "Correct. \"A scaling transformation changes the size of an object\": every x is multiplied by sx and every y by sy. (L5, Scaling)",
       "ow": [
        "Reflection gives the mirror image of the object; its size stays the same, only the side changes.",
        "Rotation turns the object around a point by an angle; all lengths stay the same.",
        "Translation only moves the object to a new position; nothing in its size changes.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In a 2D reflection transformation, by how much angle is the object rotated?",
       "o": [
        "45 degree",
        "90 degree",
        "180 degree",
        "360 degree"
       ],
       "a": 2,
       "why": "Correct. The slides say the reflection is obtained by rotating the object 180 degrees about the reflection axis. (L5, Reflection) The turn is about the mirror line itself, out of the plane, so it is not an ordinary 2D rotation. ‡",
       "ow": [
        "A 45 degree turn leaves the shape half way out of the plane; it does not land on the mirror image.",
        "After 90 degrees the shape stands on its edge; only a turn of 180 degrees reaches the other side of the axis.",
        null,
        "A 360 degree turn brings the object back to where it started, so there would be no reflection at all."
       ]
      },
      {
       "type": "mcq",
       "q": "If the original point P = (5, 7, 3) and the translation factor, T = (-2, -1, 3), then what will be the value of the final point P1?",
       "o": [
        "(7, 8, 6)",
        "(3, 6, 0)",
        "(7, 8, 0)",
        "(3, 6, 6)"
       ],
       "a": 3,
       "why": "Correct. Add each factor to its own coordinate: x = 5 - 2 = 3, y = 7 - 1 = 6, z = 3 + 3 = 6, so P1 = (3, 6, 6). (L6, 3D translation)",
       "ow": [
        "x and y here come from adding 2 and 1, but the factors are -2 and -1, so they must go down.",
        "x and y are right, but z is 3 + 3 = 6. A zero would come from subtracting the factor.",
        "All three signs are reversed: this is P minus T, while a translation is P plus T.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If a '3 x 3' matrix shears in X direction, how many elements of it are '1'?",
       "o": [
        "2",
        "3",
        "6",
        "5"
       ],
       "a": 1,
       "why": "Correct. The x-shear matrix is [1 shx 0; 0 1 0; 0 0 1]. The three elements on the diagonal are 1, one element is the shear value and the other five are 0. (L5, Shearing in x direction)",
       "ow": [
        "The 2 x 2 shear matrix has two ones, but the homogeneous 3 x 3 matrix has one more 1 in the last corner.",
        null,
        "Only the diagonal holds ones. Six ones would leave just three places, but five elements must be 0.",
        "Five is the number of zeros in this matrix, not the number of ones."
       ]
      },
      {
       "type": "mcq",
       "q": "The original coordinates of the point in polar coordinates are",
       "o": [
        "X'=r cos(Φ+Ɵ) and Y'=r cos(Φ+Ɵ)",
        "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ+Ɵ)",
        "X'=r cos(Φ-Ɵ) and Y'=r cos(Φ-Ɵ)",
        "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ-Ɵ)"
       ],
       "a": 1,
       "why": "Correct. This is the only pair with cosine for x and sine for y at the same angle Φ + Ɵ, as on the slide. (L5, Analysis of 2D rotation) Strictly these are the coordinates after the rotation: the original point is x = r cosΦ, y = r sinΦ, which no option gives.",
       "ow": [
        "Y uses the sine of the angle, not the cosine. With this pair x and y would always be equal.",
        null,
        "Two mistakes: Y needs the sine, and Φ - Ɵ would be a clockwise rotation, while positive is counterclockwise.",
        "The two coordinates of one point must use the same angle; here x uses Φ + Ɵ but y uses Φ - Ɵ."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is defined as the process of elimination of parts of a scene outside a window or a viewport?",
       "o": [
        "Editing",
        "Cutting",
        "Plucking",
        "Clipping"
       ],
       "a": 3,
       "why": "Correct. \"Clipping refers to the removal of part of a scene\": only the part of the object inside the window is drawn. (L7, Clipping)",
       "ow": [
        "Editing means changing the content of a drawing. It is not the name of removing what lies outside a window.",
        "The word sounds near, but it is not the graphics term: the slides and the book call this process clipping.",
        "This is not a computer graphics term at all; nothing in the viewing chapter uses it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The basic geometric transformations are",
       "o": [
        "Translation",
        "Rotation",
        "Scaling",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "Correct. Translation, scaling and rotation are the three basic transformations; reflection and shearing come after them. (L5, 2D transformations)",
       "ow": [
        "Translation is a basic one, but rotation and scaling are basic too, so this choice alone is not complete.",
        "Rotation is a basic one, but translation and scaling are basic too, so this choice alone is not complete.",
        "Scaling is a basic one, but translation and rotation are basic too, so this choice alone is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Reflection about the line y=0, the axis, is accomplished with the transformation matrix with how many elements as '0'?",
       "o": [
        "8",
        "6",
        "4",
        "9"
       ],
       "a": 1,
       "why": "Correct. The line y = 0 is the x axis, and the matrix is [1 0 0; 0 -1 0; 0 0 1]. Only the three diagonal elements are not zero, so 9 - 3 = 6 zeros. (L5, Reflection about X)",
       "ow": [
        "Eight zeros leave one element only. The matrix needs 1, -1 and 1 on its diagonal.",
        null,
        "Four zeros would leave five other elements, but a reflection about an axis has only the three on the diagonal.",
        "Nine zeros is the zero matrix, which sends every point to the origin and is not a reflection."
       ]
      },
      {
       "type": "mcq",
       "q": "The object space or the space in which the application model is defined is called ______",
       "o": [
        "World co-ordinate system",
        "Screen co-ordinate system",
        "World window",
        "Interface window"
       ],
       "a": 0,
       "why": "Correct. The world coordinate system lets the user define the graphics in the natural units of the problem, without being tied to any device. (L7, Coordinate systems)",
       "ow": [
        null,
        "Screen coordinates address the pixels of one display; the model is changed to them only at the end.",
        "The window is only the rectangle of the world chosen to be shown, not the whole space of the model.",
        "This is a term of user interfaces. The chapter names only world, normalized and device coordinates."
       ]
      },
      {
       "type": "mcq",
       "q": "For a point to be clipped, which of the following conditions must be satisfied by the point?",
       "o": [
        "ywmin &lt; y &lt; ywmax",
        "ywmin > y > ywmax",
        "ywmin = y = ywmax",
        "xwmin &lt; x &lt; xwmax"
       ],
       "a": 0,
       "why": "Correct, with a remark. The slide keeps a point when xmin ≤ x ≤ xmax AND ymin ≤ y ≤ ymax. This option is the y half and xwmin &lt; x &lt; xwmax is the x half: both are needed, so both are equally true and the question has no single full answer. \"Clipped\" here is meant as \"passes the clipping test\"; strictly, a clipped point is one that is removed. (L7, Point clipping)",
       "ow": [
        null,
        "No number can be below the minimum and above the maximum at the same time, so no point satisfies this.",
        "This needs the window to have no height at all: the minimum and the maximum would be the same number.",
        "This is the x half of the same condition and it is equally true; the test needs the x half and the y half together."
       ]
      },
      {
       "type": "mcq",
       "q": "To generate a rotation transformation, we must specify",
       "o": [
        "Rotation angle Ɵ",
        "Distances dx and dy",
        "Rotation distance",
        "All of the mentioned"
       ],
       "a": 0,
       "why": "Correct. The rotation matrix [cosƟ -sinƟ; sinƟ cosƟ] is built from the angle: \"rotation angle determines the amount of rotation for each vertex\". (L5, Analysis of 2D rotation) A pivot point is also needed when it is not the origin.",
       "ow": [
        null,
        "These are the values of a translation: they say how far to move the object in x and in y.",
        "A rotation is measured by an angle, not by a distance; points far from the centre travel further with the same angle.",
        "dx and dy belong to translation, so not all the choices describe a rotation."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "Second term · 2 hours · 60 marks · CS340 Computer Graphics · second level · Dr. Mohamed Awad, Dr. Mohamed Abd El Fattah",
   "note": "Transcribed from two clear screenshots of both printed pages. No key. In Question 2 a) the printed list is START, T(2,0), R(90), T(0,1), so the transformations are applied from left to right. In Question 4 number 14 two options are equally true; this is explained there.",
   "sections": [
    {
     "title": "Question 1 · Bresenham algorithm",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for Bresenham algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nP  = 2*dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (P &lt; 0)\n      P = P + 2*dy\n   else\n   {\n      P = P + 2*(dy - dx)\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> P has the sign of d1 - d2, the distances of the line from the lower and the upper pixel. P &lt; 0: the lower pixel is nearer, y stays. Otherwise y goes up by 1. Only integers are used. The loop runs dx times. (L3, Bresenham algorithm)"
      },
      {
       "type": "written",
       "q": "b) Trace and draw the steps of this algorithm to display the line between the two points (20,41) and (30,44). (10)",
       "ans": "Δx = 30 - 20 = 10, Δy = 44 - 41 = 3.<br>P<sub>0</sub> = 2Δy - Δx = 6 - 10 = -4.<br>If P &lt; 0: y stays, add 2Δy = 6. Otherwise: y + 1, add 2Δy - 2Δx = -14.<pre> k    Pk   x(k+1),y(k+1)\n -     -   (20,41) start\n 0    -4   (21,41)\n 1     2   (22,42)\n 2   -12   (23,42)\n 3    -6   (24,42)\n 4     0   (25,43)\n 5   -14   (26,43)\n 6    -8   (27,43)\n 7    -2   (28,43)\n 8     4   (29,44)\n 9   -10   (30,44)</pre><b>Pixels:</b> (20,41) (21,41) (22,42) (23,42) (24,42) (25,43) (26,43) (27,43) (28,43) (29,44) (30,44)<pre> 44 | . . . . . . . . . # #\n 43 | . . . . . # # # # . .\n 42 | . . # # # . . . . . .\n 41 | # # . . . . . . . . .\n     x = 20 to 30</pre>(L3, Bresenham algorithm)"
      }
     ]
    },
    {
     "title": "Question 2 · Transformations",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Suppose we have the following sequence of 2D transformations: T(2,0) R(90) T(0,1). Assume you have a unit square (extending from 0 to 1 in x and y) at the origin. Draw out the intermediate three positions of the square as each transformation is applied. Write the transformation matrix in 2D homogeneous coordinates for each position. Give the matrix representing the entire sequence of transformations. (9) [Figure: START, then T(2,0), then R(90), then T(0,1)]",
       "ans": "<b>Order:</b> the arrows of the figure go START, T(2,0), R(90), T(0,1), so this paper lists the steps in time order: T(2,0) first, then R(90), then T(0,1). (Sheet 4 prints a similar list the other way round, as a matrix product; its figure also starts with T(2,0).) Start corners: (0,0) (1,0) (1,1) (0,1).<br><b>Position 1, after T(2,0):</b>\\[T_1=\\begin{bmatrix}1&0&2\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\]Corners (2,0) (3,0) (3,1) (2,1): the square is 2 units to the right.<br><b>Position 2, after R(90):</b> x' = -y, y' = x\\[\\footnotesize R=\\begin{bmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\qquad R\\,T_1=\\begin{bmatrix}0&-1&0\\\\1&0&2\\\\0&0&1\\end{bmatrix}\\]Corners (0,2) (0,3) (-1,3) (-1,2): the square lies on the left of the y axis, from y = 2 to 3.<br><b>Position 3, after T(0,1):</b>\\[T_2=\\begin{bmatrix}1&0&0\\\\0&1&1\\\\0&0&1\\end{bmatrix}\\]Corners (0,3) (0,4) (-1,4) (-1,3): one unit up.<br><b>The entire sequence:</b>\\[M=T_2\\,R\\,T_1=\\begin{bmatrix}0&-1&0\\\\1&0&3\\\\0&0&1\\end{bmatrix}\\]Check: M·(0,0,1) = (0,3), the first corner of position 3.<br>Do not copy the printed list as a product: \\[T(2,0)\\,R(90)\\,T(0,1)=\\begin{bmatrix}0&-1&1\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\]would put the square back on its start place, which is not what the figure shows.<br><b>Drawing:</b> each cell is one unit; S = start, 1, 2, 3 = the positions.<pre>y 3..4 |  3  .  .  .\ny 2..3 |  2  .  .  .\ny 1..2 |  .  .  .  .\ny 0..1 |  .  S  .  1\n   x:   -1  0  1  2  3</pre>(L5, Composing transformations)"
      },
      {
       "type": "written",
       "q": "b) In a 3D system a point is rotated by an angle Ɵ around the origin in x-y plane. Then the point is rotated by angle β around the origin in y-z plane. Derive the transformation matrix for this two step process. (6)",
       "ans": "Column vectors, 4×4 homogeneous matrices.<br><b>Step 1:</b> rotation by Ɵ in the x-y plane = about the z axis:\\[R_z(\\theta)=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]<b>Step 2:</b> rotation by β in the y-z plane = about the x axis:\\[R_x(\\beta)=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\beta&-\\sin\\beta&0\\\\0&\\sin\\beta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]<b>Both steps:</b> the first rotation stands at the right, \\(P'=R_x(\\beta)\\,R_z(\\theta)\\,P\\):\\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\cos\\beta\\sin\\theta&\\cos\\beta\\cos\\theta&-\\sin\\beta&0\\\\\\sin\\beta\\sin\\theta&\\sin\\beta\\cos\\theta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]The order matters: R<sub>z</sub>R<sub>x</sub> would give a different matrix. (L6, Coordinate axis rotations)"
      }
     ]
    },
    {
     "title": "Question 3 · Answer only any 3 parts",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Describe the Cohen Sutherland algorithm for clipping line in 2D coordinates system. (5)",
       "ans": "<b>1. Codes.</b> The edges of the window divide the plane into 9 regions. Each end point gets a 4-bit code T B R L: T = 1 above the window (y &gt; ymax), B = 1 below (y &lt; ymin), R = 1 to the right (x &gt; xmax), L = 1 to the left (x &lt; xmin). Inside the window the code is 0000.<pre>1001 | 1000 | 1010\n-----+------+-----\n0001 | 0000 | 0010\n-----+------+-----\n0101 | 0100 | 0110</pre><b>2. Trivially accept:</b> if code1 OR code2 = 0000, both ends are inside; draw the whole line.<br><b>3. Trivially reject:</b> if code1 AND code2 is not 0000, both ends are on the same outer side; draw nothing.<br><b>4. Otherwise clip:</b> take an end point that is outside and read its code from left to right. For the first bit that is 1, find the intersection with that edge, where m = (y1 - y0)/(x1 - x0):<pre>T: y = ymax, x = x0 + (ymax - y0)/m\nB: y = ymin, x = x0 + (ymin - y0)/m\nR: x = xmax, y = y0 + m(xmax - x0)\nL: x = xmin, y = y0 + m(xmin - x0)</pre><b>5.</b> Put the intersection in place of the outside point, find its new code and go back to step 2, until the line is accepted or rejected. (L7, Cohen-Sutherland clipping)"
      },
      {
       "type": "written",
       "q": "b) A window is defined as x = 0, y = 0, x = 5 and y = 3. Find the visible portions of line joining point P1(-1,0) and point P2(4,5). (5)",
       "ans": "<b>Cohen-Sutherland.</b> Code order T B R L (top, bottom, right, left); window x from 0 to 5, y from 0 to 3.<br><b>1. Codes:</b> P1(-1,0) is left of the window: 0001. P2(4,5) is above it: 1000.<br><b>2. Tests:</b> OR = 1001, not 0000, so not trivially accepted. AND = 0000, so not trivially rejected. We must clip.<br><b>3. Slope:</b> m = (5 - 0)/(4 - (-1)) = 1, so the line is y = x + 1.<br><b>4. Clip P1</b> (L = 1) with the left edge x = 0: y = 0 + 1(0 + 1) = 1. New point P1'(0,1), code 0000.<br><b>5. Clip P2</b> (T = 1) with the top edge y = 3: x = 4 + (3 - 5)/1 = 2. New point P2'(2,3), code 0000.<br><b>6. Again:</b> OR = 0000, accepted.<br><b>The visible part is the line from (0,1) to (2,3).</b> (L7, Cohen-Sutherland clipping)"
      },
      {
       "type": "written",
       "q": "c) What is the color model? State its types and explain RGB model. (5)",
       "ans": "<b>Colour model:</b> an orderly system for creating a whole range of colours from a small set of primary colours.<br><b>Types:</b> 1. <b>Additive</b> models use light; the colours we see come from transmitted light (example: RGB). 2. <b>Subtractive</b> models use printing inks; the colours we see come from reflected light (example: CMYK).<br><b>RGB:</b> its primary colours are red, green and blue.<br>• It is an <b>additive</b> model: it uses light to show colour, and the colours come from transmitted light.<br>• It is the model of computer displays (monitors).<br>• Red + Green + Blue = White; no light at all = Black.<br>• Two primaries together give the secondary colours: G + B = Cyan, R + B = Magenta, R + G = Yellow.<br>• It is drawn as a cube: black at (0,0,0), white at (1,1,1), red (1,0,0), green (0,1,0), blue (0,0,1). The grey shades lie on the diagonal from black to white.<br>• With 8 bits for each colour there are 256 × 256 × 256 = 16,777,216 colours (24 bits per pixel).<br>(L8, Colour model types and RGB)"
      },
      {
       "type": "written",
       "q": "d) Explain how does LCD monitor display pictures? (5)",
       "ans": "An LCD <b>produces a picture by passing polarized light through a liquid crystal material that can be aligned to either block or transmit the light.</b><br><b>Construction:</b> two glass plates, each with a light polarizer, and the two polarizers are at right angles to each other. The liquid crystal is between them. Rows of conductors on one plate and columns on the other cross each other; every crossing is a pixel position.<br><b>Work:</b> 1. The back light gives light; the first polarizer lets only one direction of vibration pass.<br>2. Pixel ON: the liquid crystal twists the light by 90 degrees, so it passes the second polarizer and the pixel is bright.<br>3. Pixel OFF: the voltage at that crossing lines the crystals up, the light is not twisted, and the second polarizer blocks it: the pixel is dark.<br>4. A voltage in between gives a middle brightness. Red, green and blue filters over three subpixels give the colours.<br><b>Notes:</b> it is a non-emissive (transmissive) display: it does not make its own light. It uses little power; most of the energy goes to the back light. (L2, Liquid crystal displays)"
      }
     ]
    },
    {
     "title": "Question 4 · Multiple choice",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the following is the process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer?",
       "o": [
        "Scan conversion",
        "True color system",
        "Encoding",
        "Rasterization"
       ],
       "a": 0,
       "why": "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)",
       "ow": [
        null,
        "A true color system is one with 24 bits for each pixel. It names the colours available, not a process.",
        "Encoding is a general word for writing data in some code; it is not the process of choosing pixels.",
        "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a correct abbreviation of DDA algorithm?",
       "o": [
        "Data differential analyzer",
        "Direct differential analyzer",
        "Digital difference analyzer",
        "Digital differential analyzer"
       ],
       "a": 3,
       "why": "Correct. DDA stands for Digital Differential Analyzer: it steps x by 1 and adds the slope m to y. (L3, Incremental DDA algorithm)",
       "ow": [
        "The first D stands for \"digital\", not \"data\"; the algorithm works on coordinates, not on a data set.",
        "The first D stands for \"digital\", because the result is a set of pixels; there is no \"direct\" in the name.",
        "\"Difference\" is wrong: the algorithm is named after the differential (slope) dy/dx it adds at every step.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In Bresenham's line algorithm, if the distances d1 &lt; d2 then decision parameter Pk is ______",
       "o": [
        "Positive",
        "Equal",
        "Negative",
        "Positive or negative (printed: \"Option a or c\")"
       ],
       "a": 2,
       "why": "Correct. Pk = dx(d1 - d2) and dx is positive, so d1 &lt; d2 makes Pk negative. The lower pixel is nearer, so y stays the same. (L3, Bresenham algorithm)",
       "ow": [
        "Pk is positive when d1 > d2: then the upper pixel is nearer and y goes up by 1.",
        "Pk is zero only when d1 = d2, that is when the line passes exactly half way between the two pixels.",
        null,
        "The sign is not open: with d1 &lt; d2 the difference d1 - d2 is surely negative."
       ]
      },
      {
       "type": "mcq",
       "q": "A translation is applied to an object by",
       "o": [
        "Repositioning it along with straight line path",
        "Repositioning it along with circular path",
        "Changing its size",
        "All of the mentioned"
       ],
       "a": 0,
       "why": "Correct. Translation adds the same (tx, ty) to every point, so the object moves along a straight line from one position to another, without changing size or direction. (L5, Translation)",
       "ow": [
        null,
        "Moving along a circular path is rotation: \"rotation is the transformation along circular paths\" on the slides.",
        "Changing the size is scaling (multiply by sx and sy). Translation keeps the size as it is.",
        "The circular path is rotation, so not every choice in the list describes a translation."
       ]
      },
      {
       "type": "mcq",
       "q": "The transformation that is used to alter the size of an object is",
       "o": [
        "Reflection",
        "Rotation",
        "Translation",
        "Scaling"
       ],
       "a": 3,
       "why": "Correct. \"A scaling transformation changes the size of an object\": every x is multiplied by sx and every y by sy. (L5, Scaling)",
       "ow": [
        "Reflection gives the mirror image of the object; its size stays the same, only the side changes.",
        "Rotation turns the object around a point by an angle; all lengths stay the same.",
        "Translation only moves the object to a new position; nothing in its size changes.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In a 2D reflection transformation, by how much angle is the object rotated?",
       "o": [
        "45 degree",
        "90 degree",
        "180 degree",
        "360 degree"
       ],
       "a": 2,
       "why": "Correct. The slides say the reflection is obtained by rotating the object 180 degrees about the reflection axis. (L5, Reflection) The turn is about the mirror line itself, out of the plane, so it is not an ordinary 2D rotation. ‡",
       "ow": [
        "A 45 degree turn leaves the shape half way out of the plane; it does not land on the mirror image.",
        "After 90 degrees the shape stands on its edge; only a turn of 180 degrees reaches the other side of the axis.",
        null,
        "A 360 degree turn brings the object back to where it started, so there would be no reflection at all."
       ]
      },
      {
       "type": "mcq",
       "q": "If the original point P = (5, 7, 3) and the translation factor, T = (-2, -1, 3), then what will be the value of the final point P1?",
       "o": [
        "(7, 8, 6)",
        "(3, 6, 0)",
        "(7, 8, 0)",
        "(3, 6, 6)"
       ],
       "a": 3,
       "why": "Correct. Add each factor to its own coordinate: x = 5 - 2 = 3, y = 7 - 1 = 6, z = 3 + 3 = 6, so P1 = (3, 6, 6). (L6, 3D translation)",
       "ow": [
        "x and y here come from adding 2 and 1, but the factors are -2 and -1, so they must go down.",
        "x and y are right, but z is 3 + 3 = 6. A zero would come from subtracting the factor.",
        "All three signs are reversed: this is P minus T, while a translation is P plus T.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If a '3 x 3' matrix shears in X direction, how many elements of it are '1'?",
       "o": [
        "2",
        "3",
        "6",
        "5"
       ],
       "a": 1,
       "why": "Correct. The x-shear matrix is [1 shx 0; 0 1 0; 0 0 1]. The three elements on the diagonal are 1, one element is the shear value and the other five are 0. (L5, Shearing in x direction)",
       "ow": [
        "The 2 x 2 shear matrix has two ones, but the homogeneous 3 x 3 matrix has one more 1 in the last corner.",
        null,
        "Only the diagonal holds ones. Six ones would leave just three places, but five elements must be 0.",
        "Five is the number of zeros in this matrix, not the number of ones."
       ]
      },
      {
       "type": "mcq",
       "q": "The original coordinates of the point in polar coordinates are",
       "o": [
        "X'=r cos(Φ+Ɵ) and Y'=r cos(Φ+Ɵ)",
        "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ+Ɵ)",
        "X'=r cos(Φ-Ɵ) and Y'=r cos(Φ-Ɵ)",
        "X'=r cos(Φ+Ɵ) and Y'=r sin(Φ-Ɵ)"
       ],
       "a": 1,
       "why": "Correct. This is the only pair with cosine for x and sine for y at the same angle Φ + Ɵ, as on the slide. (L5, Analysis of 2D rotation) Strictly these are the coordinates after the rotation: the original point is x = r cosΦ, y = r sinΦ, which no option gives.",
       "ow": [
        "Y uses the sine of the angle, not the cosine. With this pair x and y would always be equal.",
        null,
        "Two mistakes: Y needs the sine, and Φ - Ɵ would be a clockwise rotation, while positive is counterclockwise.",
        "The two coordinates of one point must use the same angle; here x uses Φ + Ɵ but y uses Φ - Ɵ."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is defined as the process of elimination of parts of a scene outside a window or a viewport?",
       "o": [
        "Editing",
        "Cutting",
        "Plucking",
        "Clipping"
       ],
       "a": 3,
       "why": "Correct. \"Clipping refers to the removal of part of a scene\": only the part of the object inside the window is drawn. (L7, Clipping)",
       "ow": [
        "Editing means changing the content of a drawing. It is not the name of removing what lies outside a window.",
        "The word sounds near, but it is not the graphics term: the slides and the book call this process clipping.",
        "This is not a computer graphics term at all; nothing in the viewing chapter uses it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The basic geometric transformations are",
       "o": [
        "Translation",
        "Rotation",
        "Scaling",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "Correct. Translation, scaling and rotation are the three basic transformations; reflection and shearing come after them. (L5, 2D transformations)",
       "ow": [
        "Translation is a basic one, but rotation and scaling are basic too, so this choice alone is not complete.",
        "Rotation is a basic one, but translation and scaling are basic too, so this choice alone is not complete.",
        "Scaling is a basic one, but translation and rotation are basic too, so this choice alone is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Reflection about the line y=0, the axis, is accomplished with the transformation matrix with how many elements as '0'?",
       "o": [
        "8",
        "6",
        "4",
        "9"
       ],
       "a": 1,
       "why": "Correct. The line y = 0 is the x axis, and the matrix is [1 0 0; 0 -1 0; 0 0 1]. Only the three diagonal elements are not zero, so 9 - 3 = 6 zeros. (L5, Reflection about X)",
       "ow": [
        "Eight zeros leave one element only. The matrix needs 1, -1 and 1 on its diagonal.",
        null,
        "Four zeros would leave five other elements, but a reflection about an axis has only the three on the diagonal.",
        "Nine zeros is the zero matrix, which sends every point to the origin and is not a reflection."
       ]
      },
      {
       "type": "mcq",
       "q": "The object space or the space in which the application model is defined is called ______",
       "o": [
        "World co-ordinate system",
        "Screen co-ordinate system",
        "World window",
        "Interface window"
       ],
       "a": 0,
       "why": "Correct. The world coordinate system lets the user define the graphics in the natural units of the problem, without being tied to any device. (L7, Coordinate systems)",
       "ow": [
        null,
        "Screen coordinates address the pixels of one display; the model is changed to them only at the end.",
        "The window is only the rectangle of the world chosen to be shown, not the whole space of the model.",
        "This is a term of user interfaces. The chapter names only world, normalized and device coordinates."
       ]
      },
      {
       "type": "mcq",
       "q": "For a point to be clipped, which of the following conditions must be satisfied by the point?",
       "o": [
        "ywmin &lt; y &lt; ywmax",
        "ywmin > y > ywmax",
        "ywmin = y = ywmax",
        "xwmin &lt; x &lt; xwmax"
       ],
       "a": 0,
       "why": "Correct, with a remark. The slide keeps a point when xmin ≤ x ≤ xmax AND ymin ≤ y ≤ ymax. This option is the y half and xwmin &lt; x &lt; xwmax is the x half: both are needed, so both are equally true and the question has no single full answer. \"Clipped\" here is meant as \"passes the clipping test\"; strictly, a clipped point is one that is removed. (L7, Point clipping)",
       "ow": [
        null,
        "No number can be below the minimum and above the maximum at the same time, so no point satisfies this.",
        "This needs the window to have no height at all: the minimum and the maximum would be the same number.",
        "This is the x half of the same condition and it is equally true; the test needs the x half and the y half together."
       ]
      },
      {
       "type": "mcq",
       "q": "To generate a rotation transformation, we must specify",
       "o": [
        "Rotation angle Ɵ",
        "Distances dx and dy",
        "Rotation distance",
        "All of the mentioned"
       ],
       "a": 0,
       "why": "Correct. The rotation matrix [cosƟ -sinƟ; sinƟ cosƟ] is built from the angle: \"rotation angle determines the amount of rotation for each vertex\". (L5, Analysis of 2D rotation) A pivot point is also needed when it is not the origin.",
       "ow": [
        null,
        "These are the values of a translation: they say how far to move the object in x and in y.",
        "A rotation is measured by an angle, not by a distance; points far from the centre travel further with the same angle.",
        "dx and dy belong to translation, so not all the choices describe a rotation."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam Summer 2023/2024 (forms A and B)",
   "meta": "Summer term · 1 hour · 20 marks for each form · CS304 Computer Graphics · second level · Examination Board",
   "note": "Both forms are on one photo; it is readable. No key. The two line questions are the same as in the midterm of the second term 2023/2024, whose official model answer gives the same pixels.",
   "sections": [
    {
     "title": "Form A · Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Define: Refresh Rate - Pixel - Resolution. (5)",
       "ans": "<b>Refresh rate:</b> the number of times per second the picture is redrawn on the screen, usually 30 to 60. (The terms slide words it as the amount of raster lines the beam sweeps per second.)<br><b>Pixel (picture cell):</b> the smallest addressable unit on the display surface.<br><b>Resolution:</b> the number of points (pixels) on the screen, for example 800 by 600. A higher resolution gives a sharper and clearer picture but needs more memory.<br>(L2, Display terminologies)"
      },
      {
       "type": "written",
       "q": "b) Give the 2D homogeneous matrix for a point P(6,2) scaled to point Q(3,4). (5)",
       "ans": "Scaling about the origin: x' = s<sub>x</sub>·x and y' = s<sub>y</sub>·y.<br>s<sub>x</sub> = 3/6 = 0.5 &nbsp; s<sub>y</sub> = 4/2 = 2\\[S=\\begin{bmatrix}0.5&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\]Check:\\[\\begin{bmatrix}0.5&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}6\\\\2\\\\1\\end{bmatrix}=\\begin{bmatrix}3\\\\4\\\\1\\end{bmatrix}\\](L5, Scaling in homogeneous coordinates)"
      }
     ]
    },
    {
     "title": "Form A · Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Apply the midpoint algorithm to draw the straight line between the end points (36,42) and (47,51). (5)",
       "ans": "dx = 47 - 36 = 11, dy = 51 - 42 = 9.<br>Start value: d = dy - dx/2 = 9 - 5.5 = 3.5.<br>If d &lt; 0 choose E and add ΔE = dy = 9; otherwise choose NE and add ΔNE = dy - dx = -2.<pre> k      d   move   pixel\n -      -   start  (36,42)\n 0    3.5   NE     (37,43)\n 1    1.5   NE     (38,44)\n 2   -0.5   E      (39,44)\n 3    8.5   NE     (40,45)\n 4    6.5   NE     (41,46)\n 5    4.5   NE     (42,47)\n 6    2.5   NE     (43,48)\n 7    0.5   NE     (44,49)\n 8   -1.5   E      (45,49)\n 9    7.5   NE     (46,50)\n10    5.5   NE     (47,51)</pre>Each row shows the d that is tested and the pixel it gives.<br><b>Pixels:</b> (36,42) (37,43) (38,44) (39,44) (40,45) (41,46) (42,47) (43,48) (44,49) (45,49) (46,50) (47,51)<pre> 51 | . . . . . . . . . . . #\n 50 | . . . . . . . . . . # .\n 49 | . . . . . . . . # # . .\n 48 | . . . . . . . # . . . .\n 47 | . . . . . . # . . . . .\n 46 | . . . . . # . . . . . .\n 45 | . . . . # . . . . . . .\n 44 | . . # # . . . . . . . .\n 43 | . # . . . . . . . . . .\n 42 | # . . . . . . . . . . .\n     x = 36 to 47</pre>(L3, Midpoint line algorithm)"
      },
      {
       "type": "written",
       "q": "b) Create pseudo code for DDA line drawing algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nm  = dy / dx\nx = x0\ny = y0\nWritePixel(x, Round(y))\nwhile (x &lt; x1)\n{\n   x = x + 1\n   y = y + m\n   WritePixel(x, Round(y))\n}</pre><b>Idea:</b> step x by 1 and add the slope m to y each time (y<sub>i+1</sub> = y<sub>i</sub> + m), then light the nearest pixel, where Round(y) = Floor(0.5 + y). The loop runs dx times. (L3, DDA algorithm)"
      }
     ]
    },
    {
     "title": "Form B · Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Define: Image - Phosphor persistence - frame buffer. (5)",
       "ans": "<b>Image:</b> it is represented by a 2D array of pixels with colour coding.<br><b>Phosphor persistence:</b> the time it takes the emitted light to decay to one-tenth of its original intensity. A low persistence requires a higher refresh rate.<br><b>Frame buffer:</b> the memory area that stores the image being displayed: the colour value of every pixel. It is also called the refresh buffer.<br>(L2, Display terminologies)"
      },
      {
       "type": "written",
       "q": "b) Give the 2D homogeneous matrix for a point P(3,2) translated to point Q(5,5). (5)",
       "ans": "Translation: x' = x + t<sub>x</sub> and y' = y + t<sub>y</sub>.<br>t<sub>x</sub> = 5 - 3 = 2 &nbsp; t<sub>y</sub> = 5 - 2 = 3\\[T=\\begin{bmatrix}1&0&2\\\\0&1&3\\\\0&0&1\\end{bmatrix}\\]Check:\\[\\begin{bmatrix}1&0&2\\\\0&1&3\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}3\\\\2\\\\1\\end{bmatrix}=\\begin{bmatrix}5\\\\5\\\\1\\end{bmatrix}\\](L5, Translation in homogeneous coordinates)"
      }
     ]
    },
    {
     "title": "Form B · Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find the pixel positions representing the scan conversion of a line starting from the origin to the point (12,3) using Digital Differential Analyzer (DDA) algorithm. (5)",
       "ans": "dx = 12 - 0 = 12, dy = 3 - 0 = 3, m = dy/dx = 0.25.<br>Start at (0,0); each step x + 1 and y + 0.25. Round(y) = Floor(0.5 + y), so a half goes up.<pre>  x      y   Round(y)  pixel\n  0      0       0     (0,0)\n  1   0.25       0     (1,0)\n  2    0.5       1     (2,1)\n  3   0.75       1     (3,1)\n  4      1       1     (4,1)\n  5   1.25       1     (5,1)\n  6    1.5       2     (6,2)\n  7   1.75       2     (7,2)\n  8      2       2     (8,2)\n  9   2.25       2     (9,2)\n 10    2.5       3     (10,3)\n 11   2.75       3     (11,3)\n 12      3       3     (12,3)</pre><b>Pixels:</b> (0,0) (1,0) (2,1) (3,1) (4,1) (5,1) (6,2) (7,2) (8,2) (9,2) (10,3) (11,3) (12,3)<pre>  3 | . . . . . . . . . . # # #\n  2 | . . . . . . # # # # . . .\n  1 | . . # # # # . . . . . . .\n  0 | # # . . . . . . . . . . .\n     x = 0 to 12</pre>(L3, DDA algorithm)"
      },
      {
       "type": "written",
       "q": "b) Create pseudo code for midpoint line drawing algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nd  = dy - dx/2\ndE  = dy\ndNE = dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (d &lt; 0)        // E\n      d = d + dE\n   else              // NE\n   {\n      d = d + dNE\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> after each pixel choose between E (same y) and NE (y + 1). The sign of d says on which side of the midpoint the line passes: d &lt; 0 means the line is below the midpoint, so take E; otherwise take NE. The loop runs dx times. (L3, Midpoint algorithm)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 (forms A and B)",
   "meta": "Second term · 1 hour · 20 marks for each form · CS304 Computer Graphics · second level · Examination Board",
   "note": "Transcribed from the official printed \"Model Answer\" sheets of forms A and B, so this paper has a real key. Our solutions agree with it in every question.",
   "sections": [
    {
     "title": "Form A · Question 1",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for DDA line drawing algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nm  = dy / dx\nx = x0\ny = y0\nWritePixel(x, Round(y))\nwhile (x &lt; x1)\n{\n   x = x + 1\n   y = y + m\n   WritePixel(x, Round(y))\n}</pre><b>Idea:</b> step x by 1 and add the slope m to y each time (y<sub>i+1</sub> = y<sub>i</sub> + m), then light the nearest pixel, where Round(y) = Floor(0.5 + y). The loop runs dx times. (L3, DDA algorithm)",
       "key": "Official model answer: the same steps as the slide: start values, then a loop with x + 1, y + m and WritePixel(x, Round(y))."
      },
      {
       "type": "written",
       "q": "b) Apply the midpoint algorithm to draw the straight line between the two end points (36,42) and (47,51). (10)",
       "ans": "dx = 47 - 36 = 11, dy = 51 - 42 = 9.<br>Start value: d = dy - dx/2 = 9 - 5.5 = 3.5.<br>If d &lt; 0 choose E and add ΔE = dy = 9; otherwise choose NE and add ΔNE = dy - dx = -2.<pre> k      d   move   pixel\n -      -   start  (36,42)\n 0    3.5   NE     (37,43)\n 1    1.5   NE     (38,44)\n 2   -0.5   E      (39,44)\n 3    8.5   NE     (40,45)\n 4    6.5   NE     (41,46)\n 5    4.5   NE     (42,47)\n 6    2.5   NE     (43,48)\n 7    0.5   NE     (44,49)\n 8   -1.5   E      (45,49)\n 9    7.5   NE     (46,50)\n10    5.5   NE     (47,51)</pre>Each row shows the d that is tested and the pixel it gives.<br><b>Pixels:</b> (36,42) (37,43) (38,44) (39,44) (40,45) (41,46) (42,47) (43,48) (44,49) (45,49) (46,50) (47,51)<pre> 51 | . . . . . . . . . . . #\n 50 | . . . . . . . . . . # .\n 49 | . . . . . . . . # # . .\n 48 | . . . . . . . # . . . .\n 47 | . . . . . . # . . . . .\n 46 | . . . . . # . . . . . .\n 45 | . . . . # . . . . . . .\n 44 | . . # # . . . . . . . .\n 43 | . # . . . . . . . . . .\n 42 | # . . . . . . . . . . .\n     x = 36 to 47</pre>(L3, Midpoint line algorithm)",
       "key": "Official model answer: d = 3.5, 1.5, -0.5, 8.5, 6.5, 4.5, 2.5, 0.5, -1.5, 7.5, 5.5, and the pixels (37,43) to (47,51) drawn on a grid."
      }
     ]
    },
    {
     "title": "Form A · Question 2",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The primary output device in a graphics system is",
       "o": [
        "Scanner",
        "Video monitor",
        "Neither scanner nor video monitor (printed: \"Neither a nor b\")",
        "Printer"
       ],
       "a": 1,
       "why": "Correct. The picture is shown first on the monitor; the devices chapter is mostly about video monitors and how they work. (L2, Graphics output devices)",
       "ow": [
        "An image scanner brings a photo into the computer, so it is an input device.",
        null,
        "The video monitor is exactly the primary output device, so \"neither\" cannot be right.",
        "A printer is an output device too, but for permanent copies on paper; it is not the main one."
       ],
       "key": "Official model answer: b"
      },
      {
       "type": "mcq",
       "q": "The maximum number of points that can be displayed without overlap on a CRT is referred as",
       "o": [
        "Picture",
        "Resolution",
        "Persistence",
        "Neither resolution nor persistence (printed: \"Neither b nor c\")"
       ],
       "a": 1,
       "why": "Correct. Resolution is the number of points on the screen, for example 800 by 600 pixels. (L2, Display terminologies)",
       "ow": [
        "The picture is what the points show together. The number of points has its own name.",
        null,
        "Persistence is a time: how long the phosphor keeps giving light after the beam has passed.",
        "Resolution is exactly this number of points, so \"neither\" cannot be right."
       ],
       "key": "Official model answer: b"
      },
      {
       "type": "mcq",
       "q": "In which system, the Shadow mask methods are commonly used in",
       "o": [
        "Raster-scan system",
        "Random-scan system",
        "Only random-scan system (printed: \"Only b\")",
        "Both raster-scan and random-scan systems (printed: \"Both a and b\")"
       ],
       "a": 0,
       "why": "Correct. The shadow mask is a way to build colour CRT monitors, and the slides give it under colour raster displays: three guns and three phosphor dots at every pixel. (L2, Color CRT monitors)",
       "ow": [
        null,
        "Random-scan displays draw single lines and use beam penetration when they need a few colours. ‡",
        "Random scan is for line drawing. The dots at every pixel position only make sense on a raster screen.",
        "Only raster scan works pixel by pixel, which the mask with its dot triangles needs."
       ],
       "key": "Official model answer: a"
      },
      {
       "type": "mcq",
       "q": "In graphical system, the array of pixels in the picture are stored in",
       "o": [
        "Memory",
        "Processor",
        "Frame buffer",
        "All of the mentioned"
       ],
       "a": 2,
       "why": "Correct. \"The color values of all pixels are stored in the frame buffer (refresh buffer).\" (L2, Raster display)",
       "ow": [
        "The near trap: the frame buffer is a kind of memory, but the graphics system diagram shows it as its own block, apart from the general memory.",
        "The processor calculates the picture; it does not keep the array of pixels.",
        null,
        "The processor does not store the pixel array, so not all the choices can be right."
       ],
       "key": "Official model answer: c"
      },
      {
       "type": "mcq",
       "q": "Refresh rate is:",
       "o": [
        "The rate at which the number of bit planes are accessed at a given time",
        "The frequency at which the contents of the frame buffer is changed",
        "The frequency at which the aliasing takes place",
        "The frequency at which a picture is redrawn on a screen"
       ],
       "a": 3,
       "why": "Correct. To keep the picture on the screen it must be redrawn again and again; the number of times per second is the refresh rate, usually 30 to 60. (L2, Cathode ray tubes) The terms slide says it as the raster lines swept per second.",
       "ow": [
        "Bit planes are about how many bits a pixel has (depth). Refresh is about drawing the whole picture again.",
        "The near trap: the buffer changes only when the picture changes, but the screen is redrawn even when the picture stands still.",
        "Aliasing is the stair-step look of lines on a pixel grid. It is not something that happens at a rate.",
        null
       ],
       "key": "Official model answer: d"
      }
     ]
    },
    {
     "title": "Form B · Question 1",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for midpoint line drawing algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nd  = dy - dx/2\ndE  = dy\ndNE = dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (d &lt; 0)        // E\n      d = d + dE\n   else              // NE\n   {\n      d = d + dNE\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> after each pixel choose between E (same y) and NE (y + 1). The sign of d says on which side of the midpoint the line passes: d &lt; 0 means the line is below the midpoint, so take E; otherwise take NE. The loop runs dx times. (L3, Midpoint algorithm)",
       "key": "Official model answer: the same steps as the slide, with d = dy - dx/2, E when d &lt; 0 and NE otherwise."
      },
      {
       "type": "written",
       "q": "b) Find and draw the pixel positions representing the scan conversion of a line starting from the origin to the point (12,3) using Digital Differential Analyzer (DDA) algorithm. (10)",
       "ans": "dx = 12 - 0 = 12, dy = 3 - 0 = 3, m = dy/dx = 0.25.<br>Start at (0,0); each step x + 1 and y + 0.25. Round(y) = Floor(0.5 + y), so a half goes up.<pre>  x      y   Round(y)  pixel\n  0      0       0     (0,0)\n  1   0.25       0     (1,0)\n  2    0.5       1     (2,1)\n  3   0.75       1     (3,1)\n  4      1       1     (4,1)\n  5   1.25       1     (5,1)\n  6    1.5       2     (6,2)\n  7   1.75       2     (7,2)\n  8      2       2     (8,2)\n  9   2.25       2     (9,2)\n 10    2.5       3     (10,3)\n 11   2.75       3     (11,3)\n 12      3       3     (12,3)</pre><b>Pixels:</b> (0,0) (1,0) (2,1) (3,1) (4,1) (5,1) (6,2) (7,2) (8,2) (9,2) (10,3) (11,3) (12,3)<pre>  3 | . . . . . . . . . . # # #\n  2 | . . . . . . # # # # . . .\n  1 | . . # # # # . . . . . . .\n  0 | # # . . . . . . . . . . .\n     x = 0 to 12</pre>(L3, DDA algorithm)",
       "key": "Official model answer: for x = 1 to 12 the rounded y is 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3."
      }
     ]
    },
    {
     "title": "Form B · Question 2",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "On raster system, lines are plotted with",
       "o": [
        "Lines",
        "Dots",
        "Pixels",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "Correct. A raster display is a matrix of pixels, so every line is approximated by the pixels nearest to it. (L2, Raster display; L3, Scan conversion)",
       "ow": [
        "Real continuous lines are drawn only by a vector (random-scan) display, where the beam follows the line.",
        "The near trap: a pixel looks like a dot, but the unit the raster system stores and lights has its own name, the pixel.",
        null,
        "The right unit is in the list: the smallest addressable unit of a raster display."
       ],
       "key": "Official model answer: c"
      },
      {
       "type": "mcq",
       "q": "The Phosphor persistence is defined as:",
       "o": [
        "The time it takes emitted light to decay to two-tenth of the original intensity",
        "The time it takes emitted light to decay to one-tenth of the original intensity",
        "The time it takes emitted light to decay to half of the original intensity",
        "None of the above"
       ],
       "a": 1,
       "why": "Correct. \"The time it takes emitted light to decay to one-tenth of the original intensity\"; low persistence requires higher refresh rates. (L2, Display terminologies)",
       "ow": [
        "The limit in the definition is one tenth (10%), not two tenths (20%).",
        null,
        "Half of the intensity is reached earlier; the definition waits until only one tenth is left.",
        "The definition of the slides, with one tenth, is in the list."
       ],
       "key": "Official model answer: b"
      },
      {
       "type": "mcq",
       "q": "The process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer is called",
       "o": [
        "Rasterization",
        "Encoding",
        "Scan conversion",
        "True color system"
       ],
       "a": 2,
       "why": "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)",
       "ow": [
        "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition.",
        "Encoding is a general word for writing data in some code; it is not the process of choosing pixels.",
        null,
        "A true color system is one with 24 bits for each pixel. It names the colours available, not a process."
       ],
       "key": "Official model answer: c"
      },
      {
       "type": "mcq",
       "q": "Random-scan system mainly designed for",
       "o": [
        "Realistic shaded screen",
        "Line-drawing applications",
        "Fog effect",
        "Only line-drawing applications (printed: \"Only b\")"
       ],
       "a": 1,
       "why": "Correct. \"Vector system is restricted to line drawing application only\": the beam goes only to the parts of the screen where lines are drawn. (L2, Vector mode)",
       "ow": [
        "Shaded areas need every pixel of the screen, so they belong to raster-scan displays.",
        null,
        "Fog is a filled, shaded effect over many pixels. A vector display draws only wire frames.",
        "It repeats the right choice in other words. Mark the option that states it directly, as the official key does."
       ],
       "key": "Official model answer: b"
      },
      {
       "type": "mcq",
       "q": "Frame buffer is:",
       "o": [
        "The memory area in which the image, being displayed, is stored",
        "The device which controls the refresh rate",
        "The device used for displaying the colors of an image",
        "The memory area in which the graphics package is stored"
       ],
       "a": 0,
       "why": "Correct. The frame buffer (refresh buffer) is the memory that holds the colour values of all pixels of the image being displayed. (L2, Raster display; L1, Frame buffer)",
       "ow": [
        null,
        "The screen is refreshed from the frame buffer, but the buffer only stores; the display hardware sets the rate.",
        "Showing the colours is the job of the monitor. The buffer only keeps their values.",
        "The graphics package is a program and lies in the normal memory. The frame buffer holds pixels."
       ],
       "key": "Official model answer: a"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 (IT403)",
   "meta": "Second term · 2 hours · 50 marks · IT403 Computer Graphics · fourth level, IT · Dr. Mohamed Awad, Dr. Mohamed Abd El Fattah",
   "note": "Transcribed from two photos of a crumpled paper; part of the printed year is folded, but the visible 2022 and the folder name agree. The marks on it are a student's, not a key. The numbers of some choice questions are faded, their text is readable. In Question 4, \"Trackball is\" is not answered by the slides: see its explanation.",
   "sections": [
    {
     "title": "Question 1 · Line algorithms",
     "marks": "13 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for Mid-point algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nd  = dy - dx/2\ndE  = dy\ndNE = dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (d &lt; 0)        // E\n      d = d + dE\n   else              // NE\n   {\n      d = d + dNE\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> after each pixel choose between E (same y) and NE (y + 1). The sign of d says on which side of the midpoint the line passes: d &lt; 0 means the line is below the midpoint, so take E; otherwise take NE. The loop runs dx times. (L3, Midpoint algorithm)"
      },
      {
       "type": "written",
       "q": "b) Trace the steps of DDA algorithm to display the line between two points: start point (4,3) and end point (14,10). Draw the result of your tracing. (5)",
       "ans": "dx = 14 - 4 = 10, dy = 10 - 3 = 7, m = dy/dx = 0.7.<br>Start at (4,3); each step x + 1 and y + 0.7. Round(y) = Floor(0.5 + y), so a half goes up.<pre>  x      y   Round(y)  pixel\n  4      3       3     (4,3)\n  5    3.7       4     (5,4)\n  6    4.4       4     (6,4)\n  7    5.1       5     (7,5)\n  8    5.8       6     (8,6)\n  9    6.5       7     (9,7)\n 10    7.2       7     (10,7)\n 11    7.9       8     (11,8)\n 12    8.6       9     (12,9)\n 13    9.3       9     (13,9)\n 14     10      10     (14,10)</pre><b>Pixels:</b> (4,3) (5,4) (6,4) (7,5) (8,6) (9,7) (10,7) (11,8) (12,9) (13,9) (14,10)<pre> 10 | . . . . . . . . . . #\n  9 | . . . . . . . . # # .\n  8 | . . . . . . . # . . .\n  7 | . . . . . # # . . . .\n  6 | . . . . # . . . . . .\n  5 | . . . # . . . . . . .\n  4 | . # # . . . . . . . .\n  3 | # . . . . . . . . . .\n     x = 4 to 14</pre>(L3, DDA algorithm)"
      },
      {
       "type": "written",
       "q": "c) Compare between DDA and mid-point algorithms by focusing on: ideas, algorithmic equations and accuracy. (3)",
       "ans": "<b>Ideas</b><br>• DDA: step x by 1, add the slope to y and round y to the nearest pixel.<br>• Midpoint: at every step choose between the two pixels E and NE by the sign of a decision variable d, which says on which side of the midpoint the line passes.<br><b>Equations</b><pre>DDA:      m = dy/dx\n          y = y + m\n          pixel (x, Round(y))\nMidpoint: d = dy - dx/2\n          d &lt; 0 : d = d + dy        (E)\n          else  : d = d + dy - dx  (NE)</pre><b>Accuracy</b><br>• DDA uses floating-point numbers and rounding at each step. The rounding error of m can add up on a long line ‡, and it is slower.<br>• Midpoint uses only additions and a sign test, with no rounding of y, so it is more accurate and faster.<br>• For slopes below 1 both choose the nearest pixel, so on short lines they usually give the same pixels. (L3, Comparison of the line algorithms)"
      }
     ]
    },
    {
     "title": "Question 2 · Transformation matrices",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Write the transformation matrix in 2D homogeneous coordinates for each of the following drawings. (6) [Figures: 1) rotate(60°)·a, where a is a horizontal vector; 2) translate(2,2)·a; 3) shear-x(2)·a, where a is a vertical vector; 4) scale(2,2)·a]",
       "ans": "<b>1) rotate(60°)</b>: cos 60° = 0.5, sin 60° = 0.866\\[\\footnotesize \\begin{bmatrix}\\cos60^\\circ&-\\sin60^\\circ&0\\\\\\sin60^\\circ&\\cos60^\\circ&0\\\\0&0&1\\end{bmatrix}=\\begin{bmatrix}0.5&-0.866&0\\\\0.866&0.5&0\\\\0&0&1\\end{bmatrix}\\]<b>2) translate(2,2)</b>\\[\\begin{bmatrix}1&0&2\\\\0&1&2\\\\0&0&1\\end{bmatrix}\\]<b>3) shear-x(2)</b>: x' = x + 2y, y' = y\\[\\begin{bmatrix}1&2&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}\\]<b>4) scale(2,2)</b>\\[\\begin{bmatrix}2&0&0\\\\0&2&0\\\\0&0&1\\end{bmatrix}\\](L5, Basic matrices in homogeneous coordinates) The solved problems sheet prints a 1 in the last place of the first row of shear-x(2); it must be 0, or the drawing would also move. ‡"
      },
      {
       "type": "written",
       "q": "b) In a 3D system a point is rotated by an angle Ɵ around the origin in x-y plane. Then the point is rotated by angle β around the origin in y-z plane. Derive the transformation matrix for this two step process. (4)",
       "ans": "Column vectors, 4×4 homogeneous matrices.<br><b>Step 1:</b> rotation by Ɵ in the x-y plane = about the z axis:\\[R_z(\\theta)=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]<b>Step 2:</b> rotation by β in the y-z plane = about the x axis:\\[R_x(\\beta)=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\beta&-\\sin\\beta&0\\\\0&\\sin\\beta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]<b>Both steps:</b> the first rotation stands at the right, \\(P'=R_x(\\beta)\\,R_z(\\theta)\\,P\\):\\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\cos\\beta\\sin\\theta&\\cos\\beta\\cos\\theta&-\\sin\\beta&0\\\\\\sin\\beta\\sin\\theta&\\sin\\beta\\cos\\theta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]The order matters: R<sub>z</sub>R<sub>x</sub> would give a different matrix. (L6, Coordinate axis rotations)"
      }
     ]
    },
    {
     "title": "Question 3 · Displays, clipping and colour",
     "marks": "12 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Explain how does LED monitor display pictures? (4)",
       "ans": "<b>An LED monitor depends on an array of light emitting diodes that give red, green and blue light.</b><br>1. The screen is a grid of pixels. Each pixel has three small parts (subpixels): one red, one green and one blue LED.<br>2. An LED is a semiconductor device. When current passes through it, it gives light, and more current gives stronger light.<br>3. The frame buffer holds the R, G and B values of each pixel. They control how strong each of the three LEDs shines.<br>4. From a distance the eye cannot separate the three subpixels, so it sees one mixed colour. All the pixels together form the picture.<br><b>LED as a back light:</b> the slides also show the LED array behind an LCD panel (\"full array LED backlight\"). There the LEDs give the white light, and the liquid crystal of each pixel blocks it or lets it pass.<br><b>Properties from the slides:</b> excellent brightness, large viewing angle, low power and voltage, fast (&lt; 1 microsecond), can be made large or small. (L2, Light emitting diode arrays)"
      },
      {
       "type": "written",
       "q": "b) A window is defined as x = 0, y = 0, x = 5 and y = 3. Find the visible portions of line joining point P1(-1,0) and point P2(4,5). (4)",
       "ans": "<b>Cohen-Sutherland.</b> Code order T B R L (top, bottom, right, left); window x from 0 to 5, y from 0 to 3.<br><b>1. Codes:</b> P1(-1,0) is left of the window: 0001. P2(4,5) is above it: 1000.<br><b>2. Tests:</b> OR = 1001, not 0000, so not trivially accepted. AND = 0000, so not trivially rejected. We must clip.<br><b>3. Slope:</b> m = (5 - 0)/(4 - (-1)) = 1, so the line is y = x + 1.<br><b>4. Clip P1</b> (L = 1) with the left edge x = 0: y = 0 + 1(0 + 1) = 1. New point P1'(0,1), code 0000.<br><b>5. Clip P2</b> (T = 1) with the top edge y = 3: x = 4 + (3 - 5)/1 = 2. New point P2'(2,3), code 0000.<br><b>6. Again:</b> OR = 0000, accepted.<br><b>The visible part is the line from (0,1) to (2,3).</b> (L7, Cohen-Sutherland clipping)"
      },
      {
       "type": "written",
       "q": "c) What is the color model? Compare between RGB and CMYK color models. (4)",
       "ans": "<b>Colour model:</b> an orderly system for creating a whole range of colours from a small set of primary colours.<br><b>RGB</b><br>• Red, Green, Blue. Additive: it uses light, and the colours come from transmitted light.<br>• Used for computer displays.<br>• R + G + B = White. It starts from black (no light).<br><b>CMYK</b><br>• Cyan, Magenta, Yellow, Key (black). Subtractive: it uses printing inks, and the colours come from reflected light.<br>• Used for offset printing (four-color printing).<br>• C + M + Y = black in theory. It starts from the white paper. K is added because three inks do not give a very good black, are bad for the paper and dry slowly.<br><b>Relation</b><pre>C = G + B = W - R\nM = R + B = W - G\nY = R + G = W - B</pre><b>Gamut:</b> the CMYK gamut is smaller than the RGB gamut, but it is not a strict subset: a few CMYK colours fall outside RGB. (L8, RGB and CMYK colour models)"
      }
     ]
    },
    {
     "title": "Question 4 · Multiple choice",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The basic geometric transformations are",
       "o": [
        "Translation",
        "Rotation",
        "Scaling",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "Correct. Translation, scaling and rotation are the three basic transformations; reflection and shearing come after them. (L5, 2D transformations)",
       "ow": [
        "Translation is a basic one, but rotation and scaling are basic too, so this choice alone is not complete.",
        "Rotation is a basic one, but translation and scaling are basic too, so this choice alone is not complete.",
        "Scaling is a basic one, but translation and rotation are basic too, so this choice alone is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A translation is applied to an object by",
       "o": [
        "Repositioning it along with straight line path",
        "Repositioning it along with circular path",
        "Only the circular path (printed: \"Only b\")",
        "All of the mentioned"
       ],
       "a": 0,
       "why": "Correct. Translation adds the same (tx, ty) to every point, so the object moves along a straight line from one position to another, without changing size or direction. (L5, Translation)",
       "ow": [
        null,
        "Moving along a circular path is rotation: \"rotation is the transformation along circular paths\" on the slides.",
        "The circular path belongs to rotation, so this cannot be the way a translation moves the object.",
        "The circular path is rotation, so not every choice in the list describes a translation."
       ]
      },
      {
       "type": "mcq",
       "q": "The transformation that is used to alter the size of an object is",
       "o": [
        "Reflection",
        "Rotation",
        "Translation",
        "Scaling"
       ],
       "a": 3,
       "why": "Correct. \"A scaling transformation changes the size of an object\": every x is multiplied by sx and every y by sy. (L5, Scaling)",
       "ow": [
        "Reflection gives the mirror image of the object; its size stays the same, only the side changes.",
        "Rotation turns the object around a point by an angle; all lengths stay the same.",
        "Translation only moves the object to a new position; nothing in its size changes.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The number of pixels stored in the frame buffer of a graphics system is known as",
       "o": [
        "Resolution",
        "Depth",
        "Resalution",
        "Only resolution (printed: \"Only a\")"
       ],
       "a": 0,
       "why": "Correct. On the graphics system slide: \"Resolution: # of pixels. Depth: # of bits/pixel.\" (L2, Graphics system)",
       "ow": [
        null,
        "Depth is the number of bits for each pixel (for example 24), not the number of pixels.",
        "This is a misspelt word put in as a trap; the correct term is written Resolution.",
        "It repeats the first choice in other words. Mark the option that names the term directly."
       ]
      },
      {
       "type": "mcq",
       "q": "The process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer is called",
       "o": [
        "Rasterization",
        "Encoding",
        "Scan conversion",
        "True color system"
       ],
       "a": 2,
       "why": "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)",
       "ow": [
        "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition.",
        "Encoding is a general word for writing data in some code; it is not the process of choosing pixels.",
        null,
        "A true color system is one with 24 bits for each pixel. It names the colours available, not a process."
       ]
      },
      {
       "type": "mcq",
       "q": "The disadvantage of line DDA is",
       "o": [
        "Time consuming",
        "Faster",
        "Neither time consuming nor faster (printed: \"Neither a nor b\")",
        "None of the mentioned"
       ],
       "a": 0,
       "why": "Correct. DDA uses floating-point numbers and rounds y at every step, so it is slower than the midpoint and Bresenham algorithms. (L3, Comparison between DDA and Bresenham)",
       "ow": [
        null,
        "Being faster would be an advantage, and it is not true either: Bresenham with integers is the faster one.",
        "One of them is right: the comparison sheet says DDA is slow because of its real arithmetic.",
        "The slow speed is in the list, and it is the known weakness of the algorithm."
       ]
      },
      {
       "type": "mcq",
       "q": "Refresh rate is",
       "o": [
        "The rate at which the number of bit planes are accessed at a given time",
        "The rate at which the picture is redrawn",
        "The frequency at which the aliasing takes place",
        "The frequency at which the contents of the frame buffer is received from display monitor"
       ],
       "a": 1,
       "why": "Correct. To keep the picture on the screen it must be redrawn again and again; the number of times per second is the refresh rate, usually 30 to 60. (L2, Cathode ray tubes) The terms slide says it as the raster lines swept per second.",
       "ow": [
        "Bit planes are about how many bits a pixel has (depth). Refresh is about drawing the whole picture again.",
        null,
        "Aliasing is the stair-step look of lines on a pixel grid. It is not something that happens at a rate.",
        "The direction is wrong: the frame buffer sends its content to the monitor, it receives nothing from it."
       ]
      },
      {
       "type": "mcq",
       "q": "Trackball is",
       "o": [
        "Two-dimensional positioning device",
        "Three-dimensional positioning device",
        "Pointing device",
        "None of the mentioned"
       ],
       "a": 0,
       "why": "Correct. Rolling the ball gives two values, x and y, so it positions a cursor in two dimensions; the space ball is the three-dimensional one. ‡ The slides only list the track ball among the analog input devices. (L2, Graphics input devices)",
       "ow": [
        null,
        "This describes the space ball, which also senses pushing and pulling. A track ball only rolls in x and y. ‡",
        "True in everyday use, but less exact here: the choices ask in how many dimensions it gives a position. ‡",
        "The track ball is an input device that gives a position, so one of the descriptions fits."
       ]
      },
      {
       "type": "mcq",
       "q": "The transformations that produces a parallel mirror image of an object are called",
       "o": [
        "Scaling",
        "Reflection",
        "Translation",
        "Rotation"
       ],
       "a": 1,
       "why": "Correct. A reflection produces the mirror image of the object about an axis, for example x' = x, y' = -y about the x axis. (L5, Reflection)",
       "ow": [
        "Scaling makes the object bigger or smaller; with positive factors it never gives a mirror image.",
        null,
        "Translation moves the object in a straight line and keeps its direction, so left stays left.",
        "Rotation turns the object around a point. The order of its corners stays the same, unlike a mirror image."
       ]
      },
      {
       "type": "mcq",
       "q": "Which is the device that is constructed with the series of sensors that detects hand and finger motion?",
       "o": [
        "Digitizers",
        "Data glove",
        "Joystick",
        "Track ball"
       ],
       "a": 1,
       "why": "Correct. \"Data glove: a glove with sensors (18 - 22) embedded at finger joints to measure the bending of the fingers.\" (L2, Digital input devices)",
       "ow": [
        "A digitizer turns positions on a drawing or a camera signal into numbers. It is not worn on the hand.",
        null,
        "A joystick is a stick that is tilted to steer; it knows the tilt, not the motion of each finger.",
        "A track ball is a ball rolled by the hand; it measures the rolling, not the fingers."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following device is not the input device?",
       "o": [
        "Trackball and space ball",
        "Data glove",
        "Impact printers",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "Correct. A printer gives a permanent picture on paper: it is a hardcopy output device, not an input device. (L2, Graphics output devices)",
       "ow": [
        "The track ball is in the slide list of analog input devices, and the space ball is a 3D one of the same family ‡.",
        "The data glove is in the slide list of digital input devices: it measures how the fingers bend.",
        null,
        "One device in the list does not give input: the impact printer is an output device."
       ]
      },
      {
       "type": "mcq",
       "q": "On raster system, lines are plotted with",
       "o": [
        "Lines",
        "Dots",
        "Pixels",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "Correct. A raster display is a matrix of pixels, so every line is approximated by the pixels nearest to it. (L2, Raster display; L3, Scan conversion)",
       "ow": [
        "Real continuous lines are drawn only by a vector (random-scan) display, where the beam follows the line.",
        "The near trap: a pixel looks like a dot, but the unit the raster system stores and lights has its own name, the pixel.",
        null,
        "The right unit is in the list: the smallest addressable unit of a raster display."
       ]
      },
      {
       "type": "mcq",
       "q": "Expansion of line DDA algorithm is",
       "o": [
        "Digital difference analyzer",
        "Direct differential analyzer",
        "Data differential analyzer",
        "Digital differential analyzer"
       ],
       "a": 3,
       "why": "Correct. DDA stands for Digital Differential Analyzer: it steps x by 1 and adds the slope m to y. (L3, Incremental DDA algorithm)",
       "ow": [
        "\"Difference\" is wrong: the algorithm is named after the differential (slope) dy/dx it adds at every step.",
        "The first D stands for \"digital\", because the result is a set of pixels; there is no \"direct\" in the name.",
        "The first D stands for \"digital\", not \"data\"; the algorithm works on coordinates, not on a data set.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If a '3 x 3' matrix shears in X direction, how many elements of it are '1'?",
       "o": [
        "2",
        "3",
        "6",
        "5"
       ],
       "a": 1,
       "why": "Correct. The x-shear matrix is [1 shx 0; 0 1 0; 0 0 1]. The three elements on the diagonal are 1, one element is the shear value and the other five are 0. (L5, Shearing in x direction)",
       "ow": [
        "The 2 x 2 shear matrix has two ones, but the homogeneous 3 x 3 matrix has one more 1 in the last corner.",
        null,
        "Only the diagonal holds ones. Six ones would leave just three places, but five elements must be 0.",
        "Five is the number of zeros in this matrix, not the number of ones."
       ]
      },
      {
       "type": "mcq",
       "q": "Shearing is also termed as ______",
       "o": [
        "Selecting",
        "Sorting",
        "Scaling",
        "Skewing"
       ],
       "a": 3,
       "why": "Correct. Shearing pushes the points sideways in proportion to the other coordinate, so a square leans into a parallelogram; this is also called skewing. ‡ (L5, Shearing)",
       "ow": [
        "Selecting means choosing an object. It changes no coordinate, so it is not a transformation.",
        "Sorting puts items in order. In this course it appears only in polygon filling, not in transformations.",
        "Scaling is another transformation: it changes the size, while a shear slants the shape.",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 (C309)",
   "meta": "Second term · 1 hour · 15 marks · C309 Computer Graphics · third level · form A",
   "note": "Transcribed from one clear screenshot. No key. The line in Question 2 a) starts at (12,3) and ends at the origin, while the algorithm of the slides assumes x0 &lt; x1; the answer shows how to handle this.",
   "sections": [
    {
     "title": "Question 1 · Definitions",
     "marks": "5 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Define: Refresh Rate - Pixel - Resolution - Phosphor persistence - frame buffer.",
       "ans": "<b>Refresh rate:</b> the number of times per second the picture is redrawn on the screen, usually 30 to 60. (The terms slide words it as the amount of raster lines the beam sweeps per second.)<br><b>Pixel (picture cell):</b> the smallest addressable unit on the display surface.<br><b>Resolution:</b> the number of points (pixels) on the screen, for example 800 by 600. A higher resolution gives a sharper and clearer picture but needs more memory.<br><b>Phosphor persistence:</b> the time it takes the emitted light to decay to one-tenth of its original intensity. A low persistence requires a higher refresh rate.<br><b>Frame buffer:</b> the memory area that stores the image being displayed: the colour value of every pixel. It is also called the refresh buffer.<br>(L2, Display terminologies)"
      }
     ]
    },
    {
     "title": "Question 2 · Line algorithms",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find the pixel positions representing the scan conversion of a line starting from the point (12,3) to the origin using Digital Differential Analyzer (DDA) algorithm. (5)",
       "ans": "m = (0 - 3)/(0 - 12) = 0.25.<br>The slide algorithm assumes x0 &lt; x1. The line here goes from right to left, so go down in steps: x - 1 and y - 0.25 each time, with Round(y) = Floor(0.5 + y).<pre>  x      y   Round(y)  pixel\n 12      3       3     (12,3)\n 11   2.75       3     (11,3)\n 10    2.5       3     (10,3)\n  9   2.25       2     (9,2)\n  8      2       2     (8,2)\n  7   1.75       2     (7,2)\n  6    1.5       2     (6,2)\n  5   1.25       1     (5,1)\n  4      1       1     (4,1)\n  3   0.75       1     (3,1)\n  2    0.5       1     (2,1)\n  1   0.25       0     (1,0)\n  0      0       0     (0,0)</pre><b>Second way:</b> swap the two ends and run the slide algorithm from (0,0) to (12,3); the set of pixels is the same.<pre>  3 | . . . . . . . . . . # # #\n  2 | . . . . . . # # # # . . .\n  1 | . . # # # # . . . . . . .\n  0 | # # . . . . . . . . . . .\n     x = 0 to 12</pre>(L3, DDA algorithm)"
      },
      {
       "type": "written",
       "q": "b) Create pseudo code for midpoint line drawing algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nd  = dy - dx/2\ndE  = dy\ndNE = dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (d &lt; 0)        // E\n      d = d + dE\n   else              // NE\n   {\n      d = d + dNE\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> after each pixel choose between E (same y) and NE (y + 1). The sign of d says on which side of the midpoint the line passes: d &lt; 0 means the line is below the midpoint, so take E; otherwise take NE. The loop runs dx times. (L3, Midpoint algorithm)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 (IT403)",
   "meta": "Second term · 1 hour · 20 marks · IT403 Computer Graphics · fourth level, IT · form A",
   "note": "Transcribed from one clear screenshot. The green marks on it are a student's, not a key; the mark on number 5 is wrong. In number 2 the paper spells the first choice \"Resalution\"; the correct choice is c.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The process of digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer is called",
       "o": [
        "Rasterization",
        "Encoding",
        "Scan conversion",
        "True color system"
       ],
       "a": 2,
       "why": "Correct. Scan conversion turns the description of a picture (such as the two ends of a line) into the pixels that approximate it, ready for the frame buffer. (L3, Scan conversion)",
       "ow": [
        "The near trap: the two words are very close, but the course uses rasterization for the pipeline stage and \"scan conversion\" for this definition.",
        "Encoding is a general word for writing data in some code; it is not the process of choosing pixels.",
        null,
        "A true color system is one with 24 bits for each pixel. It names the colours available, not a process."
       ]
      },
      {
       "type": "mcq",
       "q": "The number of pixels stored in the frame buffer of a graphics system is known as",
       "o": [
        "Resalution",
        "Depth",
        "Resolution",
        "Only \"Resalution\" (printed: \"Only a\")"
       ],
       "a": 2,
       "why": "Correct. On the graphics system slide: \"Resolution: # of pixels. Depth: # of bits/pixel.\" (L2, Graphics system)",
       "ow": [
        "This is a misspelt word put in as a trap; the correct term is written Resolution.",
        "Depth is the number of bits for each pixel (for example 24), not the number of pixels.",
        null,
        "It points at the misspelt word, so it is as wrong as that choice."
       ]
      },
      {
       "type": "mcq",
       "q": "Random-scan system mainly designed for",
       "o": [
        "Realistic shaded screen",
        "Line-drawing applications",
        "Fog effect",
        "Only line-drawing applications (printed: \"Only b\")"
       ],
       "a": 1,
       "why": "Correct. \"Vector system is restricted to line drawing application only\": the beam goes only to the parts of the screen where lines are drawn. (L2, Vector mode)",
       "ow": [
        "Shaded areas need every pixel of the screen, so they belong to raster-scan displays.",
        null,
        "Fog is a filled, shaded effect over many pixels. A vector display draws only wire frames.",
        "It repeats the right choice in other words. Mark the option that states it directly, as the official key does."
       ]
      },
      {
       "type": "mcq",
       "q": "The primary output device in a graphics system is",
       "o": [
        "Scanner",
        "Video monitor",
        "Neither scanner nor video monitor (printed: \"Neither a nor b\")",
        "Printer"
       ],
       "a": 1,
       "why": "Correct. The picture is shown first on the monitor; the devices chapter is mostly about video monitors and how they work. (L2, Graphics output devices)",
       "ow": [
        "An image scanner brings a photo into the computer, so it is an input device.",
        null,
        "The video monitor is exactly the primary output device, so \"neither\" cannot be right.",
        "A printer is an output device too, but for permanent copies on paper; it is not the main one."
       ]
      },
      {
       "type": "mcq",
       "q": "Refresh rate is:",
       "o": [
        "The rate at which the number of bit planes are accessed at a given time",
        "The frequency at which the contents of the frame buffer is changed",
        "The frequency at which the aliasing takes place",
        "The frequency at which a picture is redrawn on a screen"
       ],
       "a": 3,
       "why": "Correct. To keep the picture on the screen it must be redrawn again and again; the number of times per second is the refresh rate, usually 30 to 60. (L2, Cathode ray tubes) The terms slide says it as the raster lines swept per second.",
       "ow": [
        "Bit planes are about how many bits a pixel has (depth). Refresh is about drawing the whole picture again.",
        "The near trap: the buffer changes only when the picture changes, but the screen is redrawn even when the picture stands still.",
        "Aliasing is the stair-step look of lines on a pixel grid. It is not something that happens at a rate.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Line algorithms",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Create pseudo code for midpoint line drawing algorithm. (5)",
       "ans": "<pre>// assume 0 &lt; m &lt; 1 and x0 &lt; x1\ninput (x0,y0) and (x1,y1)\ndx = x1 - x0\ndy = y1 - y0\nd  = dy - dx/2\ndE  = dy\ndNE = dy - dx\nx = x0\ny = y0\nWritePixel(x, y)\nwhile (x &lt; x1)\n{\n   x = x + 1\n   if (d &lt; 0)        // E\n      d = d + dE\n   else              // NE\n   {\n      d = d + dNE\n      y = y + 1\n   }\n   WritePixel(x, y)\n}</pre><b>Idea:</b> after each pixel choose between E (same y) and NE (y + 1). The sign of d says on which side of the midpoint the line passes: d &lt; 0 means the line is below the midpoint, so take E; otherwise take NE. The loop runs dx times. (L3, Midpoint algorithm)"
      },
      {
       "type": "written",
       "q": "b) Find the pixel positions representing the scan conversion of a line starting from the origin to the point (12,3) using Digital Differential Analyzer (DDA) algorithm. (10)",
       "ans": "dx = 12 - 0 = 12, dy = 3 - 0 = 3, m = dy/dx = 0.25.<br>Start at (0,0); each step x + 1 and y + 0.25. Round(y) = Floor(0.5 + y), so a half goes up.<pre>  x      y   Round(y)  pixel\n  0      0       0     (0,0)\n  1   0.25       0     (1,0)\n  2    0.5       1     (2,1)\n  3   0.75       1     (3,1)\n  4      1       1     (4,1)\n  5   1.25       1     (5,1)\n  6    1.5       2     (6,2)\n  7   1.75       2     (7,2)\n  8      2       2     (8,2)\n  9   2.25       2     (9,2)\n 10    2.5       3     (10,3)\n 11   2.75       3     (11,3)\n 12      3       3     (12,3)</pre><b>Pixels:</b> (0,0) (1,0) (2,1) (3,1) (4,1) (5,1) (6,2) (7,2) (8,2) (9,2) (10,3) (11,3) (12,3)<pre>  3 | . . . . . . . . . . # # #\n  2 | . . . . . . # # # # . . .\n  1 | . . # # # # . . . . . . .\n  0 | # # . . . . . . . . . . .\n     x = 0 to 12</pre>(L3, DDA algorithm)"
      }
     ]
    }
   ]
  }
 ]
};
