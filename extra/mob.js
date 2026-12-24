// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.mob = {
 "1": [
  {
   "q": "A team is configuring and testing its app in release mode. Which phase of the development process is this?",
   "o": [
    [
     "Setup",
     "Setup installs the SDK and prepares AVDs and devices. No app exists yet in that phase."
    ],
    [
     "Development",
     "Development creates the project: source code, resource files and the manifest."
    ],
    [
     "Debugging and testing",
     "That phase builds and runs in debug mode, then debugs and tests with the Android tools."
    ],
    [
     "Publishing",
     "Correct. Preparing for release means configure, build and test in release mode, the first publishing step."
    ]
   ],
   "a": 3
  },
  {
   "q": "Order the files correctly from source to package.",
   "o": [
    [
     ".java, .class, .dex, .apk",
     "Correct. javac gives .class, the Dex compiler gives .dex, and packaging gives .apk."
    ],
    [
     ".java, .dex, .class, .apk",
     "The Dex compiler works on .class files, so .class must come before .dex."
    ],
    [
     ".class, .java, .apk, .dex",
     "You write .java first, and the .dex file is inside the package, so it is made before it."
    ],
    [
     ".java, .class, .apk, .dex",
     "The .apk contains the .dex code, so packaging is the last step."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why does the book count five sections but only four layers?",
   "o": [
    [
     "The hardware is counted as a section",
     "The hardware is under the stack. It is not one of the sections of the software."
    ],
    [
     "Libraries and Android Runtime share one layer",
     "Correct. They are two sections side by side above the kernel, so the layers are one fewer."
    ],
    [
     "The kernel is split into drivers and power",
     "These are boxes inside one section. The figure keeps the kernel as one layer."
    ],
    [
     "Applications are counted twice",
     "System apps and your own apps are both in the same top layer and are counted once."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which service of the framework gives access to strings, colors and layouts?",
   "o": [
    [
     "Activity Manager",
     "It controls the application lifecycle and the activity stack, not the resources."
    ],
    [
     "Notification Manager",
     "It lets apps display alerts and notifications to the user."
    ],
    [
     "Resource Manager",
     "Correct. It provides access to non-code embedded resources such as strings, colors and layouts."
    ],
    [
     "Telephony Manager",
     "It is a box of the framework about phone services, not about the files of res."
    ]
   ],
   "a": 2
  },
  {
   "q": "An app shows a list that depends on @string/app_name. The developer wants an Arabic version of all texts. What is the cleanest way?",
   "o": [
    [
     "Rewrite every layout file in Arabic",
     "The layouts only refer to the texts, so rewriting them all is needless work."
    ],
    [
     "Change the package name in the manifest",
     "The package is a unique identifier of the app. It has no effect on the texts."
    ],
    [
     "Type Arabic texts inside MainActivity.java",
     "Texts in the code cannot be swapped by language, which is what the strings file avoids."
    ],
    [
     "Provide an alternative strings.xml for Arabic",
     "Correct. Texts live in strings.xml, and Android loads the alternative resources by the device language."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement about a service is right according to the slides?",
   "o": [
    [
     "It is a separate process with its own screen",
     "The slide says it is not a separate process or thread, and it has no visual interface."
    ],
    [
     "Other applications can bind to a running one",
     "Correct. The GPS example says an application may bind to the running GPS service."
    ],
    [
     "It stops as soon as the first message arrives",
     "That mixes it with a receiver. A service runs for an indefinite period of time."
    ],
    [
     "Only one may be declared in each application",
     "This limit is not in the material. The one-only rule is about the main activity."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which data goes to Shared Preferences? (older slides)",
   "o": [
    [
     "A small setting saved as a key and its value",
     "Correct. Shared Preferences store data as key-value pairs."
    ],
    [
     "A public photo that all apps can open",
     "Public data that other applications can access goes to the external storage."
    ],
    [
     "A table of students with rows and columns",
     "Structured data like this goes to a private SQLite database."
    ],
    [
     "A backup kept on your own web server",
     "Data on the web with your own server is the network connection option."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which design word matches \"Android kills processes in background as needed\"?",
   "o": [
    [
     "Fast",
     "Fast stands alone on the slide without this explanation."
    ],
    [
     "Responsive",
     "Responsive is about answering the user within 5 seconds."
    ],
    [
     "Seamless",
     "Correct. The system frees memory by itself, so the user moves between apps smoothly."
    ],
    [
     "Secure",
     "Secure is about declaring permissions in the manifest."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the manifest, which tag declares a broadcast receiver?",
   "o": [
    [
     "<code>&lt;broadcast&gt;</code>",
     "There is no tag with this name; the list of the book has activity, service, receiver and provider."
    ],
    [
     "<code>&lt;listener&gt;</code>",
     "A receiver is described as a listener, but the tag does not use that word."
    ],
    [
     "<code>&lt;receiver&gt;</code>",
     "Correct. The tag is the short name of the component, as provider is for a content provider."
    ],
    [
     "<code>&lt;intent-filter&gt;</code>",
     "It is written inside a component to say which messages it accepts. It declares no component."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which pair is a file and its right job?",
   "o": [
    [
     "MainActivity.java: colors of the app",
     "Colors are in res/values/colors.xml. The Java file has the code."
    ],
    [
     "activity_main.xml: design of the screen",
     "Correct. It is the layout file with the Design and Text modes."
    ],
    [
     "build.gradle: list of permissions",
     "Permissions are declared in the manifest. Gradle files hold the build configuration."
    ],
    [
     "strings.xml: package of the app",
     "The package name is in the manifest. strings.xml holds the texts."
    ]
   ],
   "a": 1
  },
  {
   "q": "Each Android application runs in its own process with its own instance of the Dalvik virtual machine.",
   "o": [
    [
     "True",
     "Correct. The book says the Dalvik VM enables every application to run this way."
    ],
    [
     "False",
     "The statement is the book's own sentence about the Android Runtime, so it is not false."
    ]
   ],
   "a": 0
  },
  {
   "q": "Swing and AWT are supported in Android because its apps are written in Java.",
   "o": [
    [
     "True",
     "The language is Java, but the slide says there is no support for libraries like Swing and AWT."
    ],
    [
     "False",
     "Correct. Android uses its own SDK libraries for the user interface instead of Swing and AWT."
    ]
   ],
   "a": 1
  }
 ],
 "2": [
  {
   "q": "Which statement about onStart( ) and onCreate( ) is right?",
   "o": [
    [
     "onStart( ) can be called more than once in one life",
     "Correct. Each time a hidden activity becomes visible again, onStart( ) is called again."
    ],
    [
     "onCreate( ) runs again after every onStop( )",
     "After onStop the path back is onRestart then onStart. onCreate runs again only for a new instance, after a kill or after onDestroy."
    ],
    [
     "onStart( ) runs before onCreate( )",
     "onCreate is the first callback of all; the activity must exist before it is shown."
    ],
    [
     "onStart( ) receives the Bundle",
     "The Bundle is the parameter of onCreate. onStart has empty brackets."
    ]
   ],
   "a": 0
  },
  {
   "q": "The process of a stopped app was killed for memory. The user opens the app again. What is the first callback?",
   "o": [
    [
     "onRestart( )",
     "It needs a stopped activity that still exists. Here the process is gone."
    ],
    [
     "onResume( )",
     "It never comes first: the activity must be created and started before it."
    ],
    [
     "onStart( )",
     "It follows creation. A new instance has to be created first."
    ],
    [
     "onCreate( )",
     "Correct. In the figure the arrow from \"App process killed\" goes to onCreate( )."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which lifetime is between onResume( ) and onPause( )? (older slides)",
   "o": [
    [
     "Complete lifetime",
     "The complete one is from onCreate to onDestroy."
    ],
    [
     "Foreground lifetime",
     "Correct. Between these two the activity is in front and has the focus."
    ],
    [
     "Visible lifetime",
     "The visible one is wider, from onStart to onStop, and includes the time under a dialog."
    ],
    [
     "Background lifetime",
     "The slide has only three lifetimes, and this is not one of them."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which two callbacks let the activity become alive again after them?",
   "o": [
    [
     "onStop( ) and onDestroy( )",
     "After onDestroy the activity is gone, so this pair cannot be right."
    ],
    [
     "onPause( ) and onDestroy( )",
     "onPause is fine, but nothing returns after onDestroy."
    ],
    [
     "onPause( ) and onStop( )",
     "Correct. The slide says these two allow it to become alive again, while onDestroy( ) does not."
    ],
    [
     "onCreate( ) and onDestroy( )",
     "These are the two ends of the life, not killable states with a way back."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why should pending data be written in onPause( ) and not left to onDestroy( )?",
   "o": [
    [
     "onDestroy( ) has no access to the data",
     "Nothing on the slides says this. The problem is whether it runs at all."
    ],
    [
     "onPause( ) runs only once",
     "It can run many times, each time another activity takes the focus."
    ],
    [
     "onPause( ) receives a Bundle to fill",
     "onPause has no parameter. The Bundle is given to onCreate."
    ],
    [
     "Only onPause( ) is guaranteed to complete before a kill",
     "Correct. The process may be killed after it, so later callbacks may never run."
    ]
   ],
   "a": 3
  },
  {
   "q": "You typed a new constant by hand in R.java and then built the project. What happens?",
   "o": [
    [
     "It is kept and gets an ID",
     "IDs come from the resources themselves. The file is not a place to add them."
    ],
    [
     "It is erased",
     "Correct. The file is generated again on every build, so direct changes are lost."
    ],
    [
     "It moves to strings.xml",
     "The connection goes the other way: R is built from strings.xml."
    ],
    [
     "The manifest is updated with it",
     "The manifest lists components and permissions. It does not follow R.java."
    ]
   ],
   "a": 1
  },
  {
   "q": "A file res/drawable/logo.png is in the project. How do you refer to it from Java?",
   "o": [
    [
     "<code>R.logo.drawable</code>",
     "The order is reversed: the type comes first and the name second."
    ],
    [
     "<code>R.drawable.logo.png</code>",
     "The name is written without the file extension."
    ],
    [
     "<code>R.drawable.logo</code>",
     "Correct. The rule is R.resourceType.resourceName."
    ],
    [
     "<code>@drawable/logo</code>",
     "This is how it is written inside an XML file, not in Java."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does the Back button do to the current activity?",
   "o": [
    [
     "Terminates it",
     "Correct. The current activity is terminated and the next one on the stack moves up."
    ],
    [
     "Pushes it down one level",
     "That happens to the previous activity when a new one is started."
    ],
    [
     "Moves it to a new task",
     "A new task starts when an app is launched from the Home Screen."
    ],
    [
     "Restarts it with onRestart( )",
     "onRestart runs for the activity that comes back from stopped, not for the one that leaves."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which log method has the highest priority?",
   "o": [
    [
     "<code>Log.v</code>",
     "Verbose is the lowest: the most detailed everyday messages."
    ],
    [
     "<code>Log.d</code>",
     "Debug is the second from the bottom, for messages about the code."
    ],
    [
     "<code>Log.e</code>",
     "Correct. The order from low to high is v, d, i, w, e."
    ],
    [
     "<code>Log.w</code>",
     "Warning is the second from the top, and error is above it."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which rule fits an activity in the stopped state?",
   "o": [
    [
     "It loses all its state information at once",
     "The slide says it continues to retain all its state information."
    ],
    [
     "It is partly visible behind another one",
     "That describes the paused state. Stopped means its window is hidden."
    ],
    [
     "It keeps the focus until it is destroyed",
     "The focus is lost already at onPause, before it stops."
    ],
    [
     "It may be terminated when its resources are needed",
     "Correct. Its life could be terminated at any point if the resources are needed elsewhere."
    ]
   ],
   "a": 3
  },
  {
   "q": "An activity that is visible always has the focus.",
   "o": [
    [
     "True",
     "A paused activity is a counterexample: it is still visible under a pop-up but lost the focus."
    ],
    [
     "False",
     "Correct. A modal pop-up can partially hide it, so it is visible but not interactive."
    ]
   ],
   "a": 1
  },
  {
   "q": "The programmer starts an activity by writing new MainActivity( ) inside main( ).",
   "o": [
    [
     "True",
     "There is no main method in Android, and we never instantiate an activity ourselves."
    ],
    [
     "False",
     "Correct. The system creates activities and calls their callback methods."
    ]
   ],
   "a": 1
  }
 ],
 "3": [
  {
   "q": "A colleague writes the SQL code that saves an order inside the class that belongs to the View. Which rule of MVC does this break?",
   "o": [
    [
     "The View must not be visible on the screen",
     "The View is exactly the visible part, so this is not a rule of MVC."
    ],
    [
     "Communication with the database is the job of the Model",
     "Correct. The Model handles the domain logic and the database and network layers."
    ],
    [
     "Only the Controller may be written in Java",
     "MVC says nothing about languages. All three parts can contain Java code."
    ],
    [
     "The Model must read its data from the View",
     "The figure shows the opposite: the View gets its data from the Model."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which statement about ViewGroup is true?",
   "o": [
    [
     "It can contain another ViewGroup",
     "Correct. A ViewGroup is also a View, so layouts can be nested and form a tree."
    ],
    [
     "It is the parent class of TextView and Button",
     "These are widgets, and their parent class is View."
    ],
    [
     "It draws a visible frame around its children",
     "Layouts are invisible containers. They arrange the children without a frame."
    ],
    [
     "It is a file in the res/layout folder",
     "The XML file is only a description. ViewGroup is a class of the package android.view."
    ]
   ],
   "a": 0
  },
  {
   "q": "You write a password box that must be exactly under the user name box and aligned with its left side. Which layout describes this best?",
   "o": [
    [
     "FrameLayout",
     "A frame is made for a single child. Two boxes would be drawn over each other."
    ],
    [
     "ListView",
     "A list view shows a scrollable list of items and does not place two separate boxes."
    ],
    [
     "AbsoluteLayout",
     "It fixes exact positions, so the boxes would not adapt when the size of the screen changes."
    ],
    [
     "RelativeLayout",
     "Correct. The position is described in relationship to another widget (below it, aligned left with it)."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the main advantage of declaring the UI in XML and not in Java code?",
   "o": [
    [
     "The app no longer needs an activity",
     "The activity is still needed: it loads the XML file and shows it."
    ],
    [
     "The widgets can no longer be changed at runtime",
     "They can: Java code can still change the state of objects declared in XML."
    ],
    [
     "The presentation is separated from the code that controls the behavior",
     "Correct. You can modify the look, or add layouts for other screens, without touching the source code."
    ],
    [
     "The user can edit the layout on the phone",
     "The XML is compiled into the app. The user never sees or edits it."
    ]
   ],
   "a": 2
  },
  {
   "q": "A LinearLayout has no <code>android:orientation</code> attribute. It holds three buttons with <code>wrap_content</code> sizes. How do they appear?",
   "o": [
    [
     "Beside each other in one row",
     "Correct. The default orientation is horizontal."
    ],
    [
     "Under each other in one column",
     "This needs android:orientation=\"vertical\" to be written."
    ],
    [
     "On top of each other at the same place",
     "Overlapping children are the behavior of a FrameLayout."
    ],
    [
     "They do not appear and the app crashes",
     "Orientation is optional. Only the width and the height are required."
    ]
   ],
   "a": 0
  },
  {
   "q": "A screen is 320 px wide at 160 dpi. A LinearLayout fills it and has <code>android:padding=\"10dp\"</code>. How wide is a child with <code>match_parent</code>?",
   "o": [
    [
     "320 px",
     "This forgets that match_parent is the parent minus its padding."
    ],
    [
     "300 px",
     "Correct. 320 - 10 - 10 = 300, and at 160 dpi 1dp is 1 px."
    ],
    [
     "310 px",
     "This subtracts the padding of one side only, but there is padding at the left and at the right."
    ],
    [
     "340 px",
     "Padding takes space from the child, it is not added to the width of the parent."
    ]
   ],
   "a": 1
  },
  {
   "q": "A vertical LinearLayout is 480 px high. Three widgets have a natural height of 40 px each and weights 1, 1 and 2. What is the final height of the widget with weight 2?",
   "o": [
    [
     "180 px",
     "This is only its share of the extra space (360 x 2/4). Its natural 40 px must be added."
    ],
    [
     "240 px",
     "This divides the whole 480 by the weights, but only the space left after the natural sizes is shared."
    ],
    [
     "160 px",
     "This gives three equal parts and ignores the weights."
    ],
    [
     "220 px",
     "Correct. Extra = 480 - 120 = 360, the share is 360 x 2/4 = 180, and 40 + 180 = 220."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the size of 100dp on a screen of 320 dpi?",
   "o": [
    [
     "100 px",
     "This is right only at 160 dpi, where 1dp equals 1 px."
    ],
    [
     "50 px",
     "This divides by 2. More density means more pixels for each dp, not fewer."
    ],
    [
     "200 px",
     "Correct. px = dp x dpi / 160, so 100 x 320 / 160 = 200 ‡."
    ],
    [
     "320 px",
     "320 is the density of the screen, not the converted size."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which call puts the cursor into a text box when the screen opens?",
   "o": [
    [
     "requestFocus( )",
     "Correct. It gives the focus to a specific view. The XML tag of the same name does the same job."
    ],
    [
     "setVisibility( )",
     "This shows or hides a view and does not move the focus."
    ],
    [
     "setOrientation( )",
     "This changes the direction of a LinearLayout at runtime."
    ],
    [
     "setPadding( )",
     "This changes the space between the boundary of a widget and its contents."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two buttons stand too close to each other. Which attribute adds space <b>between</b> them without making them bigger?",
   "o": [
    [
     "android:padding",
     "Padding is inside the widget. With wrap_content it makes each button bigger."
    ],
    [
     "android:layout_weight",
     "Weight stretches a view into the free space, so the button itself grows."
    ],
    [
     "android:layout_margin",
     "Correct. The margin is the external space between widgets, which are tightly packed by default."
    ],
    [
     "android:gravity",
     "Gravity moves the text inside the button and adds no space between buttons."
    ]
   ],
   "a": 2
  },
  {
   "q": "The Go button is written as follows. What do you see?<pre>&lt;Button\n  android:layout_width=\"140dp\"\n  android:layout_height=\"wrap_content\"\n  android:layout_gravity=\"center\"\n  android:gravity=\"right\"\n  android:text=\"Go\" /&gt;</pre>",
   "o": [
    [
     "The button at the right of the screen with its text in the middle",
     "This exchanges the two attributes: layout_gravity is for the button, gravity is for its text."
    ],
    [
     "The button in the middle of the screen with its text at its right side",
     "Correct. layout_gravity=\"center\" places the button, gravity=\"right\" places the text in it."
    ],
    [
     "The button and its text both in the middle",
     "The text would be in the middle only with gravity=\"center\" as well."
    ],
    [
     "The button as wide as the screen with its text at the right",
     "The width is fixed at 140dp. Only match_parent would fill the row."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which value is <b>not</b> accepted for the width of a widget?",
   "o": [
    [
     "wrap_content",
     "It is accepted: the widget takes its natural width."
    ],
    [
     "125dip",
     "It is accepted: a specific dimension in device independent pixels."
    ],
    [
     "match_parent",
     "It is accepted: the widget becomes as wide as its parent."
    ],
    [
     "horizontal",
     "Correct. Horizontal is a value of android:orientation, not a size."
    ]
   ],
   "a": 3
  }
 ],
 "4": [
  {
   "q": "The user must select <b>several</b> hobbies out of ten. Which component fits?",
   "o": [
    [
     "RadioGroup of RadioButtons",
     "Only one button of a group can be selected."
    ],
    [
     "Spinner",
     "A spinner is a drop-down menu for selecting one option."
    ],
    [
     "CheckBox elements",
     "Correct. Check boxes select some options out of many available options."
    ],
    [
     "Switch",
     "A switch turns one option on or off, it is not a list of choices."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the login example the user types <code>Maria Macarena</code> and clicks Login. What happens?",
   "o": [
    [
     "The label changes and the toast is shown twice",
     "Correct. The first toast is inside the if, the second one stands after it without an else."
    ],
    [
     "The label changes and the toast is shown once",
     "This would need an else before the second toast."
    ],
    [
     "Only the toast is shown, the label stays the same",
     "The condition is true, so setText changes the label to \"OK, please wait...\"."
    ],
    [
     "Nothing, because compareTo returns 0",
     "0 means that the strings are equal, and the code tests exactly == 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "What does this code show if the boxes hold <code>12</code> and <code>5</code>?<pre>String a = e1.getText().toString();\nString b = e2.getText().toString();\ntxt.setText(a + b);</pre>",
   "o": [
    [
     "17",
     "The values are strings and were never converted with Integer.parseInt."
    ],
    [
     "125",
     "Correct. The + joins two strings, so 12 and 5 become 125."
    ],
    [
     "7",
     "No subtraction is written anywhere in the code."
    ],
    [
     "A NumberFormatException",
     "This error comes from parseInt with a wrong text, and parseInt is not called here."
    ]
   ],
   "a": 1
  },
  {
   "q": "An activity calls <code>findViewById(R.id.btnGo)</code> <b>before</b> <code>setContentView(R.layout.main)</code>. What does it get?",
   "o": [
    [
     "The button, but without its text",
     "No button exists at this moment, neither with nor without text."
    ],
    [
     "The number of the id",
     "R.id.btnGo is the number; the method returns a view, not the number."
    ],
    [
     "A new empty Button",
     "findViewById searches in the displayed layout, it never creates a widget."
    ],
    [
     "null, because no layout is loaded yet",
     "Correct. The next call on this variable then crashes the app ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "An activity implements <code>OnClickListener</code> for two buttons. How does <code>onClick(View v)</code> know which one was clicked?",
   "o": [
    [
     "It is called with a different method name",
     "Both buttons call the same method onClick; its name does not change."
    ],
    [
     "It compares <code>v.getId()</code> with the ids of the buttons",
     "Correct. v is the view that was clicked."
    ],
    [
     "It reads the text with <code>v.toString()</code>",
     "toString of a view describes the object and not its caption. The slide uses the id."
    ],
    [
     "It cannot know, so each button needs its own class",
     "One listener for multiple buttons is exactly the second example of the slides."
    ]
   ],
   "a": 1
  },
  {
   "q": "Put the calls for replacing a fragment in order: (1) commit, (2) beginTransaction, (3) getFragmentManager, (4) replace",
   "o": [
    [
     "2, 3, 4, 1",
     "beginTransaction is a method of the FragmentManager, so the manager must come first."
    ],
    [
     "3, 4, 2, 1",
     "replace is a method of the transaction, so the transaction must be started before it."
    ],
    [
     "3, 2, 4, 1",
     "Correct. Manager, start the transaction, replace, then commit to make the change effective."
    ],
    [
     "3, 2, 1, 4",
     "After commit the transaction is finished, so a replace after it comes too late."
    ]
   ],
   "a": 2
  },
  {
   "q": "On a handset, what happens in the slide figure when the user selects an item in Fragment A?",
   "o": [
    [
     "It starts Activity B, which contains Fragment B",
     "Correct. There is no room for both fragments on the small screen."
    ],
    [
     "It updates Fragment B in the same activity",
     "This is the behavior on the tablet, where both fragments are in Activity A."
    ],
    [
     "It replaces Activity A with a service",
     "A service has no user interface and is not part of this figure."
    ],
    [
     "It deletes Fragment A from the app",
     "Fragment A stays in Activity A. The user can return with Back."
    ]
   ],
   "a": 0
  },
  {
   "q": "From which state of the activity can fragments be added, replaced or removed?",
   "o": [
    [
     "Only DESTROYED",
     "A destroyed activity cannot host anything any more."
    ],
    [
     "STARTED or higher",
     "Correct. This is the wording of the slide."
    ],
    [
     "Only before onCreate( )",
     "Before onCreate the activity has no layout and no place for a fragment."
    ],
    [
     "Only STOPPED",
     "A stopped activity is not visible, and it is lower than STARTED."
    ]
   ],
   "a": 1
  },
  {
   "q": "<code>onCreateView( )</code> of a fragment that has <b>no</b> user interface returns:",
   "o": [
    [
     "the root of the activity layout",
     "The activity layout belongs to the host. A fragment returns only its own root."
    ],
    [
     "an empty TextView",
     "Without a user interface no widget is created at all, so there is no TextView to return."
    ],
    [
     "the id of the fragment",
     "The return type of the method is View, not a number."
    ],
    [
     "null",
     "Correct. With a UI it returns the root of the inflated layout, without a UI it returns null."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which pair of fragment callbacks is a mirrored pair?",
   "o": [
    [
     "onAttach( ) and onPause( )",
     "The mirror of onAttach is onDetach: added to and removed from the activity."
    ],
    [
     "onStart( ) and onDestroyView( )",
     "The mirror of onDestroyView is onCreateView."
    ],
    [
     "onCreateView( ) and onDestroyView( )",
     "Correct. One builds the view of the fragment, the other comes when the view is removed."
    ],
    [
     "onResume( ) and onDetach( )",
     "onDetach is the mirror of onAttach, not of onResume."
    ]
   ],
   "a": 2
  },
  {
   "q": "The user must confirm \"Delete this file?\" before the app continues. Which element fits best?",
   "o": [
    [
     "A dialog",
     "Correct. A dialog is a modal pop-up that asks the user to make a decision."
    ],
    [
     "A toast",
     "A toast has no buttons and disappears by itself."
    ],
    [
     "A notification",
     "It is meant for the time outside the normal UI and does not stop the current action."
    ],
    [
     "A text view",
     "It can show the question but takes no answer."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about <code>ImageButton</code> is true?",
   "o": [
    [
     "It is the parent class of ImageView",
     "It is the opposite: ImageButton is a subclass of ImageView."
    ],
    [
     "It is a subclass of TextView",
     "Button is a subclass of TextView. ImageButton comes from ImageView."
    ],
    [
     "It takes its picture from android:text",
     "The picture is given in android:src or android:background."
    ],
    [
     "It adds button behavior to an ImageView",
     "Correct. It responds to click events like a standard Button."
    ]
   ],
   "a": 3
  }
 ],
 "5": [
  {
   "q": "ActivityX reads the two extras of this intent:<pre>i.putExtra(\"a\", \"5\");\ni.putExtra(\"b\", \"7\");\nstartActivity(i);</pre>What does it print with <code>e.getString(\"a\") + e.getString(\"b\")</code>, where <code>e</code> is the received Bundle?",
   "o": [
    [
     "12",
     "The values were stored as strings, so the plus sign joins them. It does not add numbers."
    ],
    [
     "57",
     "Correct. Both values are strings, so + joins \"5\" and \"7\" in this order."
    ],
    [
     "ab",
     "a and b are the keys. getString returns the value that is stored under the key."
    ],
    [
     "75",
     "The code asks for the key \"a\" first, whose value is \"5\", so 5 comes first."
    ]
   ],
   "a": 1
  },
  {
   "q": "A button listener builds <code>Intent i = new Intent(MainActivity.this, SecondActivity.class);</code> and ends there. What happens on a click?",
   "o": [
    [
     "SecondActivity opens",
     "Building the message is only the first step. It must be passed to startActivity() to be sent."
    ],
    [
     "a dialog of apps appears",
     "The dialog comes after an implicit intent is sent and several filters match. Here nothing is sent."
    ],
    [
     "no screen opens",
     "Correct. The intent object is created but never passed to startActivity(i), so the system gets no request."
    ],
    [
     "the code does not compile",
     "The line is valid Java: a context and a class. An unused object is not an error."
    ]
   ],
   "a": 2
  },
  {
   "q": "Inside <code>onClick</code> of <code>new View.OnClickListener() { ... }</code>, why does <code>new Intent(this, Activity2.class)</code> not compile?",
   "o": [
    [
     "<code>this</code> is the listener, not a Context",
     "Correct. In the inner class, this refers to the listener object. Write MainActivity.this, or call a method of the activity."
    ],
    [
     "<code>Activity2.class</code> must be in quotes",
     "The constructor needs a class, not text. Putting it in quotes makes another compile error."
    ],
    [
     "intents are not allowed in listeners",
     "The book builds its intents directly inside onClick, so listeners can use intents freely."
    ],
    [
     "<code>startActivity( )</code> must come first",
     "You cannot send a message before building it, and the order is not what the compiler complains about."
    ]
   ],
   "a": 0
  },
  {
   "q": "An activity has a filter with action <code>SEND</code>, category <code>DEFAULT</code> and data type <code>text/plain</code>. Which implicit intent matches it?",
   "o": [
    [
     "action SEND with type <code>image/png</code>",
     "The action is right but the type is not. The filter accepts text/plain only."
    ],
    [
     "action VIEW with type <code>text/plain</code>",
     "The type is right but the filter lists the action SEND and not VIEW."
    ],
    [
     "action SEND with type <code>audio/mpeg</code>",
     "An audio file is not plain text, so the data element of the filter refuses it."
    ],
    [
     "action SEND with type <code>text/plain</code>",
     "Correct. The action and the type both match the elements of the filter."
    ]
   ],
   "a": 3
  },
  {
   "q": "Exactly one app on the device has an intent filter that matches an implicit intent. What does the system do?",
   "o": [
    [
     "asks the user to pick from a dialog",
     "The dialog is needed when multiple filters are compatible. Here there is only one candidate."
    ],
    [
     "starts that component and delivers the Intent to it",
     "Correct. If the intent matches an intent filter, the system starts that component and delivers it the Intent object."
    ],
    [
     "returns the intent to the sender",
     "A returned result is another idea (startActivityForResult). A matching component is simply started."
    ],
    [
     "adds the class name to the manifest",
     "The manifest is written by the developer. The system only reads the filters from it."
    ]
   ],
   "a": 1
  },
  {
   "q": "(Older slides) Which method reads the component name that an intent holds?",
   "o": [
    [
     "<code>getComponent()</code>",
     "Correct. The slide pairs it with the three setter methods setComponent(), setClass() and setClassName()."
    ],
    [
     "<code>getAction()</code>",
     "It reads the action, the general task of the intent, such as ACTION_VIEW."
    ],
    [
     "<code>getExtras()</code>",
     "It returns the Bundle of key-value pairs that travel with the intent."
    ],
    [
     "<code>setClassName()</code>",
     "It is a setter: it writes the component name. The question asks for the method that reads it."
    ]
   ],
   "a": 0
  },
  {
   "q": "(Older slides) Why is it often important to give the type of the data as well as its URI?",
   "o": [
    [
     "because the URI is optional in every intent",
     "This does not explain the type. The reason in the slide is about choosing a component that can handle the data."
    ],
    [
     "because the type replaces the action",
     "The action still says what to do. The type only describes the data that is acted on."
    ],
    [
     "because an app that shows images may not be able to play audio",
     "Correct. The URI formats could be similar, so the type helps the system find the best component."
    ],
    [
     "because the type hides the data from other apps",
     "Hiding data is a matter of permissions. A MIME type is a description such as text/plain."
    ]
   ],
   "a": 2
  },
  {
   "q": "(Older slides) The category <b>BROWSABLE</b> means that the target component:",
   "o": [
    [
     "displays the home page of the device",
     "This is the meaning of the category HOME in the same list."
    ],
    [
     "is the first activity of the application",
     "The first activity is marked with the action MAIN, not with the category BROWSABLE."
    ],
    [
     "can be added inside components that host gadgets",
     "This is the meaning of the category GADGET in the same list."
    ],
    [
     "can be invoked in browsers to display data",
     "Correct. The slide says the target components can be invoked in browsers to display data or message."
    ]
   ],
   "a": 3
  },
  {
   "q": "The first activity needs an answer back from the second one. According to the book, how does it start it, and where does the answer arrive?",
   "o": [
    [
     "<code>startService()</code>, in <code>onBind()</code>",
     "These belong to services. No service is involved when one screen returns a value to another."
    ],
    [
     "<code>startActivityForResult()</code>, in <code>onActivityResult()</code>",
     "Correct. This is the results arrow of the figure: the callback of the first activity receives the result."
    ],
    [
     "<code>sendBroadcast()</code>, in <code>onReceive()</code>",
     "A broadcast is announced to receivers. It is not how one activity gets the result of another in the book."
    ],
    [
     "<code>startActivity()</code>, in <code>onCreate()</code>",
     "startActivity() opens the screen and expects no answer. onCreate() of the target receives the intent."
    ]
   ],
   "a": 1
  },
  {
   "q": "An Activity context survives as long as the whole application does.",
   "o": [
    [
     "True",
     "This describes the Application context. The Activity context goes away after onDestroy() of its activity."
    ],
    [
     "False",
     "Correct. An Activity context is available only as long as its activity exists."
    ]
   ],
   "a": 1
  },
  {
   "q": "In <code>new Intent(this, SecondActivity.class)</code>, which argument is like the address on the envelope?",
   "o": [
    [
     "the first, <code>this</code>",
     "The first argument is the context, the place where the message is sent from."
    ],
    [
     "the second, <code>SecondActivity.class</code>",
     "Correct. The book says that the class is effectively the address on the envelope of the message."
    ],
    [
     "both arguments together",
     "They have different jobs: one is the current environment and the other is the receiver."
    ],
    [
     "neither, the address is in the extras",
     "Extras carry data values. An explicit intent takes its target from the class argument."
    ]
   ],
   "a": 1
  },
  {
   "q": "A developer writes <code>&lt;action android:name=\"Intent.ACTION_SEND\"/&gt;</code> in the manifest. What is wrong? (Older slides)",
   "o": [
    [
     "the action must be written in <code>onCreate</code>",
     "Filters are declared in the manifest, so the place is right. Only the value is wrong."
    ],
    [
     "the action element cannot have a name",
     "The name attribute is exactly how the action is given, as in the SendActivity example."
    ],
    [
     "the value must be the literal string, not the class constant",
     "Correct. It should be \"android.intent.action.SEND\"."
    ],
    [
     "a filter accepts only the action VIEW",
     "A filter can accept any action. The example of the slide itself accepts SEND."
    ]
   ],
   "a": 2
  }
 ],
 "6": [
  {
   "q": "An activity calls <code>startService( )</code> twice on the same service and then <code>stopService( )</code> once. Which callbacks run, in order?",
   "o": [
    [
     "onCreate, onStartCommand, onCreate, onStartCommand, onDestroy",
     "onCreate( ) is a one-time setup. It is not called when the service is already running."
    ],
    [
     "onCreate, onStartCommand, onStartCommand, onDestroy",
     "Correct. The service is created once, each start request reaches onStartCommand( ) ‡, and one stop destroys it."
    ],
    [
     "onCreate, onStartCommand, onDestroy, onDestroy",
     "There is one service, so it is destroyed once. onDestroy( ) is the last call that it receives."
    ],
    [
     "onCreate, onBind, onBind, onDestroy",
     "onBind( ) needs bindService( ). Here the activity only started the service."
    ]
   ],
   "a": 1
  },
  {
   "q": "(Older slides) A music service is started with <code>startService( )</code>, then an activity binds to it, then <code>stopService( )</code> is called. What happens?",
   "o": [
    [
     "It stops at once and the activity is closed",
     "Stopping a service never closes an activity, and here the bound client still keeps the service alive."
    ],
    [
     "The app crashes because a started service was bound",
     "The older slides give exactly this music player as a normal example of combining the two paths."
    ],
    [
     "onCreate( ) is called again",
     "The service is already running, so there is no new creation and no second setup."
    ],
    [
     "It keeps running until the activity unbinds",
     "Correct. In such cases stopService( ) does not actually stop the service until all of the clients unbind."
    ]
   ],
   "a": 3
  },
  {
   "q": "(Older slides) You write a started service and do not want to allow binding. What should <code>onBind( )</code> do?",
   "o": [
    [
     "return null",
     "Correct. The method must always be implemented, but returning null means that binding is not allowed."
    ],
    [
     "be left out of the class",
     "The slide says that you must always implement this method, even when binding is not wanted."
    ],
    [
     "return an IBinder",
     "An IBinder is the interface that clients use, so returning it allows binding."
    ],
    [
     "call <code>stopSelf( )</code>",
     "stopSelf( ) ends a started service when its work is complete. It does not answer a binding request."
    ]
   ],
   "a": 0
  },
  {
   "q": "(Older slides) Which of these callbacks does <b>not</b> exist in a service?",
   "o": [
    [
     "<code>onUnbind( )</code>",
     "It is in the bounded column of the figure, after all clients call unbindService( )."
    ],
    [
     "<code>onCreate( )</code>",
     "It exists in both columns and does the one-time setup when the service is created."
    ],
    [
     "<code>onStop( )</code>",
     "Correct. The slide notes that there is no onStop( ) callback: the system just destroys the stopped service."
    ],
    [
     "<code>onStartCommand( )</code>",
     "It exists: the system invokes it after a component calls startService( )."
    ]
   ],
   "a": 2
  },
  {
   "q": "(Older slides) When does the <b>active lifetime</b> of a bound service end?",
   "o": [
    [
     "when <code>onBind( )</code> returns",
     "onBind( ) is where the active lifetime begins. The clients then use the service."
    ],
    [
     "when <code>onUnbind( )</code> returns",
     "Correct. For a bound service the active lifetime ends when onUnbind( ) returns, before onDestroy( )."
    ],
    [
     "when <code>onDestroy( )</code> returns",
     "This is the end of the entire lifetime, which starts from onCreate( )."
    ],
    [
     "when the first client leaves",
     "The service stays active while any other client is still bound to it."
    ]
   ],
   "a": 1
  },
  {
   "q": "A background thread finishes a download and then directly changes the text of a TextView. What is wrong?",
   "o": [
    [
     "nothing, background threads may change the UI",
     "The Android UI toolkit is not thread-safe, so only the main thread may change the UI."
    ],
    [
     "downloads must run on the main thread",
     "It is the opposite: a download is a long task and must stay away from the main thread."
    ],
    [
     "the UI is changed from outside the main thread",
     "Correct. It breaks the second rule: do not change the UI at all from a background thread."
    ],
    [
     "a TextView cannot change after <code>onCreate( )</code>",
     "A TextView can be changed at any time, as long as the main thread does it."
    ]
   ],
   "a": 2
  },
  {
   "q": "A developer puts a 30-second download loop directly inside <code>onStartCommand( )</code>, with no new thread. What does the user notice?",
   "o": [
    [
     "The screens of the app freeze",
     "Correct. The service runs on the main thread by default, so the loop blocks events and drawing, and ANR may appear."
    ],
    [
     "Nothing, services have their own thread",
     "This is the misunderstanding of the word \"background\". A service does not create a thread for itself."
    ],
    [
     "A dialog to choose an app",
     "This dialog belongs to implicit intents that match several intent filters."
    ],
    [
     "The download runs in parallel with drawing",
     "Drawing is done by the same main thread, and that thread is busy with the loop."
    ]
   ],
   "a": 0
  },
  {
   "q": "The process of an application is destroyed. What happens to a thread that was running in it?",
   "o": [
    [
     "Android guarantees to restart it",
     "The restart is what Android makes sure of for services. For threads the OS gives no guarantee."
    ],
    [
     "It continues, because it has its own lifecycle",
     "Having its own independent lifecycle is a property of services in the table."
    ],
    [
     "It moves to another process",
     "A thread runs within its own program and process. It cannot leave it."
    ],
    [
     "It is also stopped or killed",
     "Correct. The lifecycle of a thread is dependent on the lifecycle of the containing process."
    ]
   ],
   "a": 3
  },
  {
   "q": "(Older slides) Which value returned by <code>onStartCommand( )</code> asks Android to restart the service after it was killed?",
   "o": [
    [
     "<code>START_NOT_STICKY</code>",
     "The word NOT is the sign: the service is not recreated after being killed ‡. The book example returns it."
    ],
    [
     "<code>START_STICKY</code>",
     "Correct. The older table names START_STICKY and START_REDELIVER_INTENT as the values for restarting."
    ],
    [
     "<code>ACTION_VIEW</code>",
     "This is an action of an intent that displays data. It has nothing to do with restarting."
    ],
    [
     "<code>null</code>",
     "null is what onBind( ) returns to refuse binding. onStartCommand( ) returns an int."
    ]
   ],
   "a": 1
  },
  {
   "q": "An activity must show a picture that takes seconds to process. In the book code, which part runs on the UI thread?",
   "o": [
    [
     "<code>processBitMap(\"image.png\")</code>",
     "This is the long task. It is inside new Thread(...), so that it does not block the UI."
    ],
    [
     "the whole <code>run()</code> method of the new Thread",
     "The outer run() is executed by the new worker thread after start() is called."
    ],
    [
     "<code>imageView.setImageBitmap(bitmap)</code>",
     "Correct. It is sent with imageView.post(...), so the ImageView is changed only by the UI thread."
    ],
    [
     "no part, everything is in the background",
     "Changing the ImageView in the background would break the second rule of the UI thread."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which sentence is the one written in the 2025 slides?",
   "o": [
    [
     "A started service can be a bound service, but a bound service cannot be a started service",
     "The two types are swapped. This is the reversed sentence that the 2025/26 final used as a false statement."
    ],
    [
     "A bound service can be a started service, but a started service cannot be a bound service",
     "Correct. The slide then explains that a bound service may begin with startService( ) and bind after that."
    ],
    [
     "A bound service and a started service can never be the same service",
     "The slide allows one direction, and the older slides describe a service that is started and bound together."
    ],
    [
     "Every started service must also be bound",
     "A started service works with no client at all. Binding is never a condition for it."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the figure \"The Idea of Threads\", what does the mark // on a line mean?",
   "o": [
    [
     "the thread is suspended or resumed",
     "Correct. The legend has three marks: black dot for Begin, circled dot for End, and // for Suspended/Resumed."
    ],
    [
     "the thread has ended",
     "The end is drawn as a dot inside a circle, and nothing follows it on the line."
    ],
    [
     "the thread has begun",
     "The beginning is drawn as a simple black dot at the left of the line."
    ],
    [
     "two threads are joined into one",
     "The figure keeps each thread on its own line. No joining is shown in it."
    ]
   ],
   "a": 0
  }
 ],
 "7": [
  {
   "q": "An app sends this broadcast. Which receiver runs onReceive( )?<pre>Intent i = new Intent();\ni.setAction(\"com.example.Done\");\ni.putExtra(\"MyData\", 1000);\nsendBroadcast(i);</pre>",
   "o": [
    [
     "One with the filter \"MyData\"",
     "MyData is the key of the extra data. A filter is matched with the action string, not with extras."
    ],
    [
     "One with the filter \"com.example.Broadcast\"",
     "The action string is different from the one that was sent, so the key does not match."
    ],
    [
     "One with the filter \"com.example.Done\"",
     "Correct. The filter acts as a key, and it has exactly the action string that was sent."
    ],
    [
     "Every receiver on the device",
     "A broadcast is offered to all, but only receivers whose filter matches it are activated."
    ]
   ],
   "a": 2
  },
  {
   "q": "A static receiver class is called <code>NetReceiver</code>, but the manifest says <code>android:name=\".MyReceiver\"</code> and no such class exists. What is the problem?",
   "o": [
    [
     "The name in the manifest must be the name of the receiver class",
     "Correct. The system creates the class written in android:name, so it cannot find the receiver ‡."
    ],
    [
     "A static receiver must not have a name",
     "The name is how the system knows which class to run, so it cannot be left out."
    ],
    [
     "The name must be the action string of the event",
     "The action string goes in the action element of the intent filter, not in the name of the receiver."
    ],
    [
     "Receivers may be named only in Java code",
     "Only the dynamic type is created in code. The static one is declared by name in the manifest."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which line cancels the registration made by <code>registerReceiver(receiver, filter)</code>?",
   "o": [
    [
     "unregisterReceiver(filter)",
     "The method needs the receiver object, because it cancels that receiver and not the filter."
    ],
    [
     "unregisterReceiver(new MyReceiver())",
     "This is a new object that was never registered. The reference must be to the same object."
    ],
    [
     "stopService(receiver)",
     "stopService( ) takes an intent and stops a service. A receiver is not a service."
    ],
    [
     "unregisterReceiver(receiver)",
     "Correct. It takes a reference to the same receiver object that was registered."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement about a static receiver is <b>wrong</b>?",
   "o": [
    [
     "It may consume more resources",
     "This is a true statement: the performance row says so about the static type."
    ],
    [
     "It is unregistered when its activity is destroyed",
     "Correct choice: this is wrong for static receivers, which exist independently of app components."
    ],
    [
     "It has an intent filter in the manifest",
     "This is a true statement: the filter specifies the type of event the receiver can handle."
    ],
    [
     "It can respond while the app is not running",
     "This is a true statement and the main advantage of the static type."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which of these needs a service and not only a broadcast receiver?",
   "o": [
    [
     "Showing a notification when the charger is connected",
     "This is a quick reaction to an event, which is exactly what a receiver does."
    ],
    [
     "Playing a music album while other apps are used",
     "Correct. Playing music is a long-running background operation, so it is task driven."
    ],
    [
     "Updating a label when airplane mode changes",
     "A dynamic receiver can update the UI in a moment, so no service is needed."
    ],
    [
     "Reducing work when the battery is low",
     "Reacting to ACTION_BATTERY_LOW is a short, event-driven job for a receiver."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a comparison between a broadcast receiver and a click listener, which row is correct?",
   "o": [
    [
     "Receiver: onClick( ); listener: onReceive( )",
     "The two callback methods are swapped. onClick( ) belongs to the listener."
    ],
    [
     "Receiver: attached to a view; listener: a core component",
     "It is the opposite: the receiver is the core component and the listener is attached to a view."
    ],
    [
     "Receiver: may be in the manifest; listener: set in code",
     "Correct. A static receiver is declared in the manifest; a listener is set by setOnClickListener( )."
    ],
    [
     "Receiver: user clicks only; listener: system events only",
     "A receiver waits for broadcasts from the system or apps, and a listener waits for the user."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does the flag <code>FLAG_INCLUDE_STOPPED_PACKAGES</code> do when it is added to a broadcast intent?",
   "o": [
    [
     "It allows the intent to reach components of stopped applications",
     "Correct. Android 3.0 blocks this by default, and the flag says that it is allowed."
    ],
    [
     "It stops every application that receives the intent",
     "The flag stops nothing. It only describes which applications the intent may start."
    ],
    [
     "It keeps the intent on the device for later receivers",
     "Keeping a broadcast for later is the idea of sendStickyBroadcast( ), not of this flag ‡."
    ],
    [
     "It registers the receiver in the manifest automatically",
     "No flag can edit the manifest. Registration is written by the programmer."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which list contains <b>only</b> examples that the lecture gives for events received by broadcast receivers?",
   "o": [
    [
     "Low battery, playing music, incoming SMS",
     "Playing music is an example of a service. It is a long-running task, not an event."
    ],
    [
     "Incoming calls, wifi availability, charger connection",
     "Correct. All three are in the list of the slide, with low battery, SMS and bluetooth."
    ],
    [
     "Contacts, media storage, calendar",
     "These three are the built-in content providers of Lecture 8, not events."
    ],
    [
     "Downloading files, wifi availability, low battery",
     "Downloading files is an example of a service in the comparison table."
    ]
   ],
   "a": 1
  },
  {
   "q": "The Location Change Receiver of the older slides is triggered when:",
   "o": [
    [
     "the device finishes booting up",
     "That is ACTION_BOOT_COMPLETED, the example of the static receivers."
    ],
    [
     "the user opens a map activity",
     "Opening an activity uses an intent to that activity. No location broadcast is sent for it."
    ],
    [
     "the app calls registerReceiver( )",
     "Registration only starts the listening. The event itself comes later from the system."
    ],
    [
     "the location provider settings are changed",
     "Correct. It listens for android.location.PROVIDERS_CHANGED and may update the UI."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the correct order to broadcast an intent, as in the \"aspects\" slide?",
   "o": [
    [
     "Broadcast it, create it, then assign an action",
     "An intent cannot be broadcast before it is created and has an action."
    ],
    [
     "Assign an action, register it, then create the object",
     "The object must exist before it gets an action, and the receiver is registered, not the intent."
    ],
    [
     "Create the object, assign an action, attach the message, broadcast it",
     "Correct. These are the steps of the first aspect, broadcasting an intent, in the slide order."
    ],
    [
     "Extend BroadcastReceiver, override onReceive( ), broadcast it",
     "The first two are the steps of the receiving side, so they do not send anything."
    ]
   ],
   "a": 2
  },
  {
   "q": "Both services and broadcast receivers can be registered at runtime with a Java method instead of the manifest.",
   "o": [
    [
     "True",
     "Only the receiver has the choice. In the table a service has one place: declared in the manifest."
    ],
    [
     "False",
     "Correct. A receiver can be declared in the manifest or registered at runtime; a service only in the manifest."
    ]
   ],
   "a": 1
  },
  {
   "q": "A static receiver handled ACTION_POWER_CONNECTED one time and onReceive( ) has returned. What is true now?",
   "o": [
    [
     "This run is finished, but the receiver stays registered for the next event",
     "Correct. The run ends with onReceive( ), while the manifest declaration remains."
    ],
    [
     "Its code keeps running until the power is disconnected",
     "The code runs only inside onReceive( ). Waiting for a long time is the job of a service."
    ],
    [
     "It must be registered again with registerReceiver( )",
     "This method is for dynamic receivers. The static one is still declared in the manifest."
    ],
    [
     "The receiver was deleted from the manifest file",
     "The manifest is part of the installed app. Running a receiver never changes it."
    ]
   ],
   "a": 0
  }
 ],
 "8": [
  {
   "q": "The 2025 slide calls <code>query(CONTENT_URI, projection, selectionClause, sortOrder)</code>. What is missing to make it the full query of the older slide?",
   "o": [
    [
     "The authority, after CONTENT_URI",
     "The authority is already inside the URI, so it is never passed alone."
    ],
    [
     "The Cursor, as the last argument",
     "The Cursor is the return value. It is not passed to the method."
    ],
    [
     "The table name, before projection",
     "The table is already given by the path of the URI."
    ],
    [
     "selectionArgs, between selectionClause and sortOrder",
     "Correct. The five arguments are Uri, projection, selection, selectionArgs, sortOrder."
    ]
   ],
   "a": 3
  },
  {
   "q": "What do <code>selectionArgs</code> do?",
   "o": [
    [
     "They choose the columns of the result",
     "Choosing the columns is the job of the projection array."
    ],
    [
     "They replace the ? placeholders in the selection",
     "Correct. The values are put in place of the ? marks, in order."
    ],
    [
     "They name the provider that is asked",
     "The provider is named by the authority inside the URI."
    ],
    [
     "They limit the number of returned rows",
     "They only give values to the condition. A limit on the count is a different thing."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which SQL statement is equal to this call?<pre>query(\n Uri.parse(\"content://com.ex.p/books\"),\n new String[] {\"title\"},\n \"year = ?\",\n new String[] {\"2025\"},\n \"title ASC\")</pre>",
   "o": [
    [
     "SELECT title FROM books WHERE year = 2025 ORDER BY title ASC",
     "Correct. Path = books, projection = title, selection with its value = year 2025, then the order."
    ],
    [
     "SELECT year FROM books WHERE title = 2025 ORDER BY title ASC",
     "The column and the condition are swapped. The projection contains title."
    ],
    [
     "SELECT title FROM com.ex.p WHERE year = 2025 ORDER BY title ASC",
     "com.ex.p is the authority of the provider. The table is the path, books."
    ],
    [
     "SELECT * FROM books WHERE year = 2025 ORDER BY year ASC",
     "The star returns every column, and the sort order in the call is by title."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about the content resolver is <b>wrong</b>?",
   "o": [
    [
     "There is one global instance of it in the application",
     "This is true: the slide calls it the single, global instance."
    ],
    [
     "It has methods that match insert, query, update and delete",
     "This is true: they correspond to the abstract methods of the ContentProvider class."
    ],
    [
     "It must know how each provider is implemented",
     "Correct choice: this one is wrong, because the resolver does not know the implementation, nor need to."
    ],
    [
     "It can reach providers of other applications",
     "This is true: it gives access to your and other applications' content providers."
    ]
   ],
   "a": 2
  },
  {
   "q": "Your to do list app wants other apps to be able to read its tasks safely. What should you do?",
   "o": [
    [
     "Call getContentResolver( ) in your app",
     "The resolver is for reading from a provider. Your app must first offer a provider."
    ],
    [
     "Register a dynamic broadcast receiver",
     "A receiver hears short messages. It does not give access to a table of tasks."
    ],
    [
     "Create a subclass of ContentProvider in your app",
     "Correct. This is scenario (b): a new content provider that shares your data with other applications."
    ],
    [
     "Give the other apps the path of the SQLite file",
     "The database file is private to your app, and direct access would skip all permissions."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does this code add to the list, if Temp has the rows (7, Mona) and (9, Ali)?<pre>c.moveToFirst();\nc.moveToNext();\nwhile (!c.isAfterLast()) {\n  list.add(c.getString(1));\n  c.moveToNext();\n}</pre>",
   "o": [
    [
     "Mona, Ali",
     "The extra moveToNext( ) before the loop skips the first row."
    ],
    [
     "Ali",
     "Correct. The pointer is on the second row when the loop starts, and column 1 is the name."
    ],
    [
     "9",
     "Column 0 is the id. getString(1) reads the second column, the name."
    ],
    [
     "Nothing: the loop does not start",
     "After one moveToNext( ) the pointer is on the last row, which is not yet \"after last\"."
    ]
   ],
   "a": 1
  },
  {
   "q": "The table contacts has the ids 1, 2, 3, 4. This call runs. What are the ids after it?<pre>db.delete(\"contacts\", \"id = ? \",\n  new String[] {\"2\"});</pre>",
   "o": [
    [
     "1, 3, 4",
     "Correct. Only the row whose id is 2 is deleted; the other ids do not change."
    ],
    [
     "1, 2, 3",
     "The rows are not renumbered after a delete. The id is stored in the row."
    ],
    [
     "3, 4",
     "The value 2 is compared with the id. It is not the number of rows to delete."
    ],
    [
     "1, 2, 4",
     "This would be true if positions started at 0. The condition uses the id, not the position."
    ]
   ],
   "a": 0
  },
  {
   "q": "When does a SQLiteOpenHelper run <code>onUpgrade( )</code>?",
   "o": [
    [
     "Every time the app is opened",
     "An ordinary start with the same version only opens the database."
    ],
    [
     "When a row is updated",
     "Updating a row is done by db.update( ) and does not touch the structure."
    ],
    [
     "When the database is created for the first time",
     "The first creation calls onCreate( ), which makes the tables."
    ],
    [
     "When the version number of the database grows",
     "Correct. It receives the old and the new version so that the tables can be changed ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the figure of the older slides, which class connects the content provider with <b>synchronizing data with a server</b>?",
   "o": [
    [
     "CursorLoader",
     "The CursorLoader loads data in the user interface in the background."
    ],
    [
     "AbstractThreadedSyncAdapter",
     "Correct. The slide says synchronizing uses an implementation of this class."
    ],
    [
     "SearchRecentSuggestionsProvider",
     "This one returns custom search suggestions through the search framework."
    ],
    [
     "SQLiteOpenHelper",
     "It manages the creation and update of a local database, not a server."
    ]
   ],
   "a": 1
  },
  {
   "q": "Why does <code>isOnline( )</code> test <code>networkInfo != null</code> before <code>isConnected( )</code>?",
   "o": [
    [
     "Because getActiveNetworkInfo( ) returns null when no network is connected",
     "Correct. Without this test, calling isConnected( ) on null would throw an exception."
    ],
    [
     "Because null means that the network is mobile, not Wi-Fi",
     "The type of the network is given by getType( ). null means that there is no connected network."
    ],
    [
     "Because isConnected( ) works only on the main thread",
     "The check has no relation to threads. The rule about threads is for network operations."
    ],
    [
     "Because null means that the permission was granted",
     "A permission is declared in the manifest and is not read from this object."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement describes a <b>repository</b> in the internet chapter?",
   "o": [
    [
     "The folder where the SQLite files are kept",
     "That is the databases folder inside /data/data/ of the package."
    ],
    [
     "A library that sends HTTP requests, like Retrofit",
     "Retrofit is an HTTP client. A repository may use it inside."
    ],
    [
     "A component that survives a screen rotation",
     "That is the ViewModel, which stores and manages UI-related data."
    ],
    [
     "A class that handles data operations behind a clean API",
     "Correct. The callers do not need to know how the data is stored."
    ]
   ],
   "a": 3
  },
  {
   "q": "The call <code>getContentResolver( ).query(...)</code> invokes the query method of the ContentProvider directly.",
   "o": [
    [
     "True",
     "The slide says the opposite: the call invokes the Content Resolver's query method first."
    ],
    [
     "False",
     "Correct. It invokes the Content Resolver's query method, which then calls the provider's."
    ]
   ],
   "a": 1
  }
 ],
 "9": [
  {
   "q": "Which pair is matched correctly?",
   "o": [
    [
     "Xamarin: Dart",
     "Xamarin uses C#. Dart is the language of Flutter."
    ],
    [
     "React Native: JavaScript",
     "Correct. React Native comes from Facebook and its developers use JavaScript."
    ],
    [
     "Flutter: C#",
     "Flutter is from Google and uses Dart. C# belongs to Xamarin."
    ],
    [
     "Ionic: Objective-C",
     "Ionic is in the hybrid list and works with web languages. Objective-C is native iOS."
    ]
   ],
   "a": 1
  },
  {
   "q": "A company wants its app only on the phones of its own employees with iOS. Which distribution fits?",
   "o": [
    [
     "Apple App Store",
     "The App Store publishes the app to the public, which the company does not want."
    ],
    [
     "Ad hoc deployment",
     "Ad hoc is for a limited number of devices, mainly for development and testing."
    ],
    [
     "Google Play",
     "Google Play is the store of Android, not of iOS."
    ],
    [
     "In-house deployment",
     "Correct. In-house is the internal distribution of corporate apps that are not on the App Store."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which one is a CON of native apps?",
   "o": [
    [
     "They cannot use the camera",
     "Native apps use the camera and all the hardware. This is one of their advantages."
    ],
    [
     "They are not listed on the stores",
     "Web apps are not listed. Native apps are downloaded from the stores."
    ],
    [
     "Supporting several platforms costs more",
     "Correct. Each platform needs its own development, maintenance and updates, which raises the cost."
    ],
    [
     "Users are never sure of their security",
     "This is a con of web apps, because they pass no approval process."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which design rule about scrolling comes from the book?",
   "o": [
    [
     "Vertical scrolling is natural for lists, horizontal scrolling should be limited",
     "Correct. Users naturally scroll down a list, but they do not think of scrolling sideways to find items."
    ],
    [
     "Horizontal scrolling is the natural way to read long lists",
     "The book says the opposite: scrolling sideways is not a natural action."
    ],
    [
     "Scrolling should replace the planning of the screens",
     "Careful planning of the interaction is the main answer to a small screen, not scrolling."
    ],
    [
     "All the steps of a long task should be on one scrolling screen",
     "Steps should be distinct screens, and the user is guided through them."
    ]
   ],
   "a": 0
  },
  {
   "q": "Fragmentation mainly means that:",
   "o": [
    [
     "The app is split into several activities",
     "Dividing an app into activities is normal structure. It is not called fragmentation."
    ],
    [
     "The code is divided between front end and back end",
     "Front end and back end are parts of one system. They are not the fragmentation problem."
    ],
    [
     "The battery is used by many services",
     "This is the battery and multitasking consideration, a different point."
    ],
    [
     "The app must run on many devices and system versions that differ",
     "Correct. Android runs on devices with different hardware, screens and features, so testing is harder."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the best step in code before using the camera?",
   "o": [
    [
     "Ask the user to buy a newer phone",
     "The app should adapt to the device instead of refusing it."
    ],
    [
     "Query the OS for the presence of the camera",
     "Correct. The book says to always test first that the feature exists, then ask for the supported settings."
    ],
    [
     "Start the camera and wait until it answers",
     "If there is no camera this fails, and waiting blocks the app."
    ],
    [
     "Draw a picture of a camera on the screen",
     "An image on the interface says nothing about the real hardware."
    ]
   ],
   "a": 1
  },
  {
   "q": "Order the stages: (1) Support (2) Design (3) Initiation (4) Acceptance (5) Development.",
   "o": [
    [
     "3, 2, 5, 1, 4",
     "Support is the last stage. It cannot come before the acceptance of the app."
    ],
    [
     "2, 3, 5, 4, 1",
     "Design cannot start before the requirement is understood in the initiation."
    ],
    [
     "3, 2, 5, 4, 1",
     "Correct. Initiation, Design, Development, Acceptance, Support."
    ],
    [
     "3, 5, 2, 4, 1",
     "The design is made before the development, since the app is built according to it."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which database is a NoSQL database in the lab slides?",
   "o": [
    [
     "Cassandra",
     "Correct. Lab 1 shows Cassandra, MongoDB and Firebase Realtime Database under NoSQL."
    ],
    [
     "Oracle",
     "Oracle is shown under SQL databases, with MySQL and SQL Server."
    ],
    [
     "MySQL",
     "The name itself says SQL. It is a relational database."
    ],
    [
     "SQL Server",
     "It is the relational database of Microsoft, listed under SQL."
    ]
   ],
   "a": 0
  },
  {
   "q": "Ads and paid apps earn differently. What does the book say about ads?",
   "o": [
    [
     "The developer is paid once when the app is installed",
     "A single payment describes the app that is sold for a fee."
    ],
    [
     "The amount for one click is large, so few users are enough",
     "The amount for one click is very small, so many users are needed."
    ],
    [
     "The store keeps all the money of the ads",
     "The developer is paid when an ad is clicked. The store only supplies the service."
    ],
    [
     "The developer earns when users click, so many users are needed",
     "Correct. One click pays very little, so the income depends on the number of users."
    ]
   ],
   "a": 3
  },
  {
   "q": "True or false: a hybrid app reaches the camera because of its native container.",
   "o": [
    [
     "True",
     "Correct. The thin native container gives the web code access to the native features of the platform."
    ],
    [
     "False",
     "A plain HTML5 app in the browser has no camera in the table. The container is exactly the difference."
    ]
   ],
   "a": 0
  },
  {
   "q": "In Android, which TWO things handle multitasking, as the book says?",
   "o": [
    [
     "The sandbox and the ViewController",
     "Both belong to iOS: one is a security limit and the other controls a screen."
    ],
    [
     "The activity lifecycle and services",
     "Correct. The lifecycle handles the move to the background, and services run work without a screen."
    ],
    [
     "The Page class and background agents",
     "These are the two parts in Windows (UWP)."
    ],
    [
     "The manifest and the action bar",
     "The manifest holds settings and permissions, and the action bar is a menu."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which question belongs to the inception phase?",
   "o": [
    [
     "Which color should the buttons have?",
     "Colors belong to the UI design, a later phase."
    ],
    [
     "Why does the app crash when the button is clicked?",
     "Working out crashes is stabilization, after code exists."
    ],
    [
     "How does this app differ from similar apps?",
     "Correct. Competitive advantage is one of the questions asked while the idea is refined."
    ],
    [
     "Which store certificate signs the app?",
     "Signing the app is part of the distribution on Android, at the end."
    ]
   ],
   "a": 2
  }
 ],
 "10": [
  {
   "q": "What is the output?<pre>void main() {\n  List&lt;int&gt; n = [4, 3, 2, 1];\n  n.remove(3);\n  n.add(7);\n  n[0] = 9;\n  print(n);\n  print(n.length);\n}</pre>",
   "o": [
    [
     "[9, 3, 2, 7] then 4",
     "This removes the element at index 3. remove takes a value, so the 3 goes."
    ],
    [
     "[4, 2, 1, 7] then 4",
     "The last statement replaced the element at index 0 with 9."
    ],
    [
     "[9, 2, 1, 7] then 5",
     "One element was removed and one added, so the length is again 4."
    ],
    [
     "[9, 2, 1, 7] then 4",
     "Correct. The value 3 is removed, 7 is added at the end, and index 0 becomes 9."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the output?<pre>class Box {\n  int w = 1;\n  void grow() { w = w * 3; }\n}\nvoid main() {\n  var b = Box()\n    ..grow()\n    ..w = b2(4)\n    ..grow();\n  print(b.w);\n}\nint b2(int x) =&gt; x - 2;</pre>",
   "o": [
    [
     "3",
     "Only the first grow is counted here. Two more steps follow on the same object."
    ],
    [
     "6",
     "Correct. w is 3 after the first grow, then it is set to 2, then the last grow gives 6."
    ],
    [
     "12",
     "b2(4) returns 4 - 2 = 2, not 4, so the last step gives 2 * 3."
    ],
    [
     "A compile error",
     "The cascade works with methods and with setting a field."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the output?<pre>void main() {\n  Map&lt;String, int&gt; m = {'a': 1, 'b': 2};\n  m['b'] = 5;\n  m.addAll({'c': 3});\n  m.remove('a');\n  print(m);\n}</pre>",
   "o": [
    [
     "{b: 5, c: 3}",
     "Correct. b gets a new value, c is added and a is removed."
    ],
    [
     "{b: 2, c: 3}",
     "A key has one value only, and m['b'] = 5 replaced the 2."
    ],
    [
     "{b: 2, b: 5, c: 3}",
     "A map never holds the same key twice; the new value replaces the old."
    ],
    [
     "{a: 1, b: 5, c: 3}",
     "The key a was removed by remove before the map was printed."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about <code>const</code> and <code>final</code> is right?",
   "o": [
    [
     "A const value may come from the user while running",
     "A const value must be known at compile time, before the program runs."
    ],
    [
     "A final variable can be assigned many times",
     "final accepts one assignment. A second one is an error."
    ],
    [
     "A final variable may get its value at run time",
     "Correct. For example the current time: it is not known at compile time, but it is set once."
    ],
    [
     "Both can be declared without a value and set later twice",
     "const must have a value at once, and neither of them accepts two values."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>void main() {\n  for (int i = 1; i &lt;= 5; i++) {\n    if (i == 2) continue;\n    if (i == 4) break;\n    print(i);\n  }\n}</pre>",
   "o": [
    [
     "1 3 5",
     "break ends the whole loop at 4, so 5 is never reached."
    ],
    [
     "1 2 3",
     "continue skips the print when i is 2, so the 2 never appears."
    ],
    [
     "1 3 4",
     "The break comes before the print, so 4 is not printed."
    ],
    [
     "1 3",
     "Correct. 2 is skipped by continue, and break stops the loop at 4."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which call is right for <code>int area({required int w, int h = 2})</code>?",
   "o": [
    [
     "<code>area(3, 2)</code>",
     "Parameters in curly braces are named. They cannot be given by position."
    ],
    [
     "<code>area(h: 5, w: 3)</code>",
     "Correct. Named arguments may come in any order, and the required w is there."
    ],
    [
     "<code>area(h: 5)</code>",
     "w is required, so leaving it out is a compile error."
    ],
    [
     "<code>area[w: 3]</code>",
     "A function is called with round brackets. Square brackets are for lists and maps."
    ]
   ],
   "a": 1
  },
  {
   "q": "Where does the text appear?<pre>Scaffold(\n  body: Text('Hi'),\n)</pre>",
   "o": [
    [
     "At the top left corner of the body",
     "Correct. By default the content of the body starts there. Center is needed for the middle."
    ],
    [
     "In the center of the screen",
     "This needs a Center widget around the Text."
    ],
    [
     "In the app bar",
     "There is no appBar here, and a body never writes in it."
    ],
    [
     "At the bottom right",
     "This is the place of the floating action button."
    ]
   ],
   "a": 0
  },
  {
   "q": "<code>Center(child: Container(width: 48, height: 48, margin: EdgeInsets.all(10), padding: EdgeInsets.all(10)))</code>: how wide is the space left for a child of the Container?",
   "o": [
    [
     "48",
     "The padding is taken from inside the 48, on both sides."
    ],
    [
     "68",
     "This is the box with its margin: 48 + 10 + 10. The margin is outside."
    ],
    [
     "28",
     "Correct. 48 minus 10 on the left and 10 on the right. The margin does not touch the inside."
    ],
    [
     "38",
     "Only one side was subtracted. EdgeInsets.all works on all four sides."
    ]
   ],
   "a": 2
  },
  {
   "q": "Three boxes stand in a Row: the first touches the left edge, the last touches the right edge, and the gaps are equal. Which alignment is it?",
   "o": [
    [
     "MainAxisAlignment.center",
     "center puts all the boxes together in the middle, with no gaps between them."
    ],
    [
     "MainAxisAlignment.spaceAround",
     "spaceAround leaves space also before the first and after the last box."
    ],
    [
     "MainAxisAlignment.end",
     "end pushes all the boxes to the right side."
    ],
    [
     "MainAxisAlignment.spaceBetween",
     "Correct. All the free space goes between the boxes, none at the edges."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the output?<pre>class Animal {\n  void sound() { print('...'); }\n}\nclass Dog extends Animal {\n  @override\n  void sound() {\n    super.sound();\n    print('Woof');\n  }\n}\nvoid main() {\n  Animal a = Dog();\n  a.sound();\n}</pre>",
   "o": [
    [
     "Woof",
     "super.sound( ) runs first and prints the dots."
    ],
    [
     "... then Woof",
     "Correct. The method of Dog runs, and its first statement calls the parent method."
    ],
    [
     "...",
     "The object is a Dog, so the overridden method runs, not only the parent one."
    ],
    [
     "Woof then ...",
     "The call to super is written before the print, so the dots come first."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which pair of modern names replaces RaisedButton and FlatButton?",
   "o": [
    [
     "ElevatedButton and TextButton",
     "Correct. ElevatedButton has the shadow of the raised one, and TextButton is flat."
    ],
    [
     "IconButton and OutlinedButton",
     "IconButton shows an icon only, and OutlinedButton has a border. They are other types."
    ],
    [
     "FloatingActionButton and Slider",
     "One is the round floating button and the other selects a value."
    ],
    [
     "TextField and TextButton",
     "TextField is for typing a text. It is not a button."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output?<pre>void main() {\n  final list = [1, 2];\n  list.add(3);\n  print(list.length);\n  String? s;\n  print(s ?? 'none');\n  print('${7 ~/ 2} ${7 % 2}');\n}</pre>",
   "o": [
    [
     "A compile error, because list is final",
     "final fixes the variable, not the inside of the list, so add is allowed."
    ],
    [
     "3, null, 3.5 1",
     "?? gives the right side when the left is null, and ~/ gives an integer."
    ],
    [
     "3, none, 3 1",
     "Correct. The list has 3 elements, s is null so none is used, 7 ~/ 2 is 3 and 7 % 2 is 1."
    ],
    [
     "2, none, 3 1",
     "add did work on the final list, so the length is 3."
    ]
   ],
   "a": 2
  }
 ]
};
