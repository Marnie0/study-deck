// Mobile Application Development: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.mob = {
 "id": "mob",
 "name": "Mobile Application Development",
 "short": "Mobile Dev",
 "code": "CS207",
 "by": "Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction to Android: Architecture, Components and Project Files",
   "notes": [
    {
     "h": "What is mobile application development? What is Android?",
     "pts": [
      "<b>Mobile application development</b> is the set of <b>processes and procedures</b> involved in <b>writing software</b> for <b>small, wireless computing devices</b> such as smartphones or tablets.",
      "<b>Android</b> is a <b>Linux-based operating system</b> for mobile devices.",
      "It is being developed by the <b>Open Handset Alliance</b> (a society of <b>more than 80</b> technology and mobile business companies) <b>and Google Inc.</b> So the sheet's sentence \"Android is developed by Google\" is <b>False</b>: Google is not alone, and the platform is not owned by it.",
      "Android is an <b>open-source</b> project and is distributed <b>free of charge</b>.",
      "It has a number of <b>native applications</b> supporting: telephony, messaging, emailing, contact management, calendar, entertainment, multimedia experience, location services, mapping, social interaction, etc.",
      "Android uses <b>Linux</b> to provide <b>core system services</b>: (1) security, (2) memory management, (3) process management, (4) power management, (5) hardware drivers.",
      "<b>API (Application Programming Interface):</b> a mechanism that enables <b>two software components to communicate</b> with each other using a set of <b>definitions and protocols</b>. Java developers use the Android API to extend the functionality of the devices.",
      "<b>Example of the slide:</b> the weather software system contains daily weather data. The weather app on your phone \"talks\" to this system via APIs and shows you daily weather updates.",
      "<b>Market:</b> Google provides an online electronic market for developers to sell their custom applications. The book names it <b>Google Play</b> and adds other stores: SlideME, Opera Mobile Store, Mobango, F-droid and the Amazon Appstore."
     ]
    },
    {
     "h": "Open Handset Alliance members: 5 groups",
     "pts": [
      "The slide lists the members in <b>five groups</b>: (1) operators, (2) software companies, (3) commercialization companies, (4) semiconductor companies, (5) handset manufacturers. The table above has them all.",
      "How to tell them apart: <b>operators</b> run the networks, <b>software</b> companies write the programs, <b>commercialization</b> companies bring products to market, <b>semiconductor</b> companies make the chips, <b>handset manufacturers</b> build the phones. ‡"
     ],
     "table": [
      [
       "Group",
       "Members on the slide"
      ],
      [
       "Operators",
       "Bouygues Telecom, China Mobile, China Telecom, China Unicom, KDDI Corp., NTT DoCoMo, Softbank, Sprint Nextel, Telecom Italia, Telefónica, Telus, T-Mobile, Vodafone, ..."
      ],
      [
       "Software companies",
       "Ascender Corp., Borqs, eBay, Esmertec, Google, LivingImage, NMS Comm., Nuance Comm., PacketVideo, SkyPop, SONiVOX, ..."
      ],
      [
       "Commercialization",
       "Accenture, Aplix, Astonishing Tribe, Noser Engineering, Omron Software, Sasken, Teleca, Wind River Systems, ..."
      ],
      [
       "Semiconductor",
       "ARM, Atheros, Audience, Broadcom Corp., CSR Plc., Cypress, Freescale, Gemalto, Intel Corp., Marvell Tech, MediaTek, MIPS Techn., Nvidia Corp, Qualcomm, Renesas Corp, ST-Ericsson, Synaptics, Texas Instrum., Via Telecom"
      ],
      [
       "Handset manufacturers",
       "ACER, ASUS, Dell, Garmin, HTC, Kyocera, Lenovo Mobile, LG, Motorola, NEC, Samsung, Sharp, Sony Ericsson, Toshiba, ..."
      ]
     ]
    },
    {
     "h": "Android apps: from Java code to .dex and APK",
     "pts": [
      "Android apps are <b>built using Java</b> and new <b>SDK libraries</b> (SDK = Software Development Kit). There is <b>no support for some Java libraries like Swing and AWT</b>.",
      "The Java code is compiled into <b>Dalvik byte code (<code>.dex</code>)</b>. It is optimized for mobile devices: better memory management, battery utilization, etc.",
      "<b>Figure of the slide, 4 boxes:</b> Java source code (<code>.java</code>) goes through the Java compiler (<code>javac</code>) and becomes Java bytecode (<code>.class</code>). The dex translator turns it into a Dalvik executable (<code>.dex</code>). The Dalvik VM interprets it.",
      "<b>The Dex compiler</b> is what converts Java byte code into Dalvik byte code. Many class files are converted into <b>one</b> <code>.dex</code> file.",
      "<b>DVM = Dalvik Virtual Machine:</b> the virtual machine used by Android, a kind of Java Virtual Machine <b>optimized for mobile devices</b> (memory, battery life and performance). Book: it was written by Dan Bornstein, and Dalvik is the name of a town in Iceland.",
      "<b>APK = Android Package Kit:</b> the packaged file of the app that is installed on the phone. The book: the <b>Android Assets Packaging Tool (aapt)</b> handles the packaging.",
      "An <b>Integrated Development Environment (IDE)</b> such as Eclipse handles this entire process for you. Today's lectures use <b>Android Studio</b>, which the older slides call Google's official Android IDE; it replaced the Eclipse-based environment.",
      "<b>Older slides (Flutter syllabus), DVM vs ART:</b> starting from the Lollipop version, Dalvik was completely replaced by <b>ART (Android Run Time)</b>. DVM converts the bytecode <b>every time</b> you launch an app; ART converts it <b>once, during the installation</b>, so CPU execution is easier. In the exam the expected virtual machine is still Dalvik."
     ],
     "table": [
      [
       "Tool",
       "Takes",
       "Gives"
      ],
      [
       "javac (Java compiler)",
       ".java source files",
       ".class files (Java byte code)"
      ],
      [
       "dx (Dex compiler)",
       "all the .class files",
       "one .dex file (Dalvik byte code)"
      ],
      [
       "aapt (packaging tool)",
       ".dex file and the resources",
       ".apk file"
      ]
     ],
     "fig": [
      "mo-1-build",
      "mo-1-dvmart"
     ],
     "figAt": {
      "mo-1-build": 3,
      "mo-1-dvmart": 7
     },
     "figH": {
      "mo-1-build": "Build an APK: from .java to the phone",
      "mo-1-dvmart": "Dalvik or ART: who converts, and how often?"
     }
    },
    {
     "h": "Development process and design philosophy",
     "pts": [
      "The figure has <b>four phases</b>: <b>Setup, Development, Debugging and Testing, Publishing</b>. Together they hold <b>8 steps</b>, in the order of the table above.",
      "Notice the modes: you build and run in <b>debug mode</b> while testing, and you configure, build and test in <b>release mode</b> while publishing.",
      "<b>AVD = Android Virtual Device:</b> a software simulation (emulator) of a phone or tablet on your computer. The older slides compare it with a real device: the app runs <b>faster</b> on a real device and it is a better test, but the device must be plugged into the PC.",
      "<b>Android design philosophy.</b> Applications should be: (1) <b>Fast</b>. (2) <b>Responsive:</b> apps must respond to user actions <b>within 5 seconds</b>. (3) <b>Secure:</b> apps declare <b>permissions in the manifest</b>. (4) <b>Seamless:</b> Android <b>kills processes in background</b> as needed."
     ],
     "table": [
      [
       "Phase",
       "Step",
       "What you do"
      ],
      [
       "Setup",
       "1. Set up your development environment",
       "Install the Android SDK, Android Development Tools, and Android platforms."
      ],
      [
       "Setup",
       "2. Set up AVDs and devices for testing",
       "Create Android Virtual Devices and connect hardware devices that will be used for testing."
      ],
      [
       "Development",
       "3. Create your application",
       "Create an Android project with your source code, resource files, and Android manifest file."
      ],
      [
       "Debugging and testing",
       "4. Build and run your application",
       "Build and run your application in debug mode."
      ],
      [
       "Debugging and testing",
       "5. Debug your application",
       "Debug your application using the Android debugging and logging tools."
      ],
      [
       "Debugging and testing",
       "6. Test your application",
       "Test your application using the Android testing and instrumentation framework."
      ],
      [
       "Publishing",
       "7. Prepare your application for release",
       "Configure, build, and test your application in release mode."
      ],
      [
       "Publishing",
       "8. Release your application",
       "Publicize, sell, and distribute your application to users."
      ]
     ]
    },
    {
     "h": "Android architecture: the layers",
     "pts": [
      "The book: Android is a <b>stack of software components</b>, roughly divided into <b>five sections</b> and <b>four main layers</b>. From top to bottom: <b>Applications, Application Framework, Libraries together with Android Runtime, Linux Kernel</b>.",
      "<b>How many layers? Four.</b> Libraries and Android Runtime are two sections in the <b>same</b> layer, that is why there are five sections but four layers.",
      "<b>Lowest layer = Linux Kernel.</b> It <b>directly interacts with the hardware</b>: it contains the essential hardware drivers (camera, keypad, display, etc.), gives a level of abstraction between the device hardware and the rest, and handles networking.",
      "<b>Top layer = Applications:</b> all the apps, yours too, are installed there. <b>But read the choices:</b> the exam and both revision sheets offer only Linux kernel, Android runtime, Application Framework and libraries. Then the answer is <b>Application Framework</b>, the highest one offered.",
      "<b>Application Framework:</b> provides many <b>higher-level services</b> to applications in the form of Java classes. Its purpose in the sheet: <b>provide reusable components and services for the developer</b>.",
      "<b>Libraries:</b> the C/C++ libraries of the system, such as WebKit (browser engine), SQLite (database), SSL (Internet security), libc, and the media libraries that play and record audio and video.",
      "<b>Android Runtime = Core Libraries + Dalvik Virtual Machine.</b> Every Android application runs in <b>its own process</b>, with <b>its own instance</b> of the Dalvik VM. The core libraries let developers write apps in standard Java."
     ],
     "table": [
      [
       "Layer (top to bottom)",
       "Boxes in the figure"
      ],
      [
       "1. Applications",
       "Home, Dialer, SMS/MMS, IM, Browser, Camera, Alarm, Calculator, Contacts, Voice Dial, Email, Calendar, Media Player, Albums, Clock, ..."
      ],
      [
       "2. Application Framework",
       "Activity Manager, Window Manager, Content Providers, View System, Notification Manager, Package Manager, Telephony Manager, Resource Manager, Location Manager, ..."
      ],
      [
       "3. Libraries",
       "Surface Manager, Media Framework, SQLite, OpenGL ES, FreeType, WebKit, SGL, SSL, Libc"
      ],
      [
       "3. Android Runtime (same layer)",
       "Core Libraries, Dalvik Virtual Machine"
      ],
      [
       "4. Linux Kernel",
       "Display Driver, Camera Driver, Bluetooth Driver, Shared Memory Driver, Binder (IPC) Driver, USB Driver, Keypad Driver, WiFi Driver, Audio Drivers, Power Management"
      ]
     ],
     "fig": [
      "mo-1-trip",
      "mo-1-place"
     ],
     "figAt": {
      "mo-1-trip": 2,
      "mo-1-place": 6
     },
     "figH": {
      "mo-1-trip": "One request, going down the four layers",
      "mo-1-place": "Where does this box live?"
     }
    },
    {
     "h": "Course book: framework services and Android libraries",
     "pts": [
      "<b>Key services of the Application Framework (book):</b> (1) <b>Activity Manager:</b> controls all aspects of the application lifecycle and activity stack. (2) <b>Content Providers:</b> allow applications to publish and share data with other applications.",
      "(3) <b>Resource Manager:</b> provides access to non-code embedded resources such as strings, color settings and user interface layouts. (4) <b>Notifications Manager:</b> allows applications to display alerts and notifications. (5) <b>View System:</b> an extensible set of views used to create user interfaces.",
      "The table above lists the <b>Java-based Android libraries</b> of the book. Each name tells its job: <code>android.view</code> has the building blocks of the interface, <code>android.widget</code> has the ready-made components."
     ],
     "table": [
      [
       "Library",
       "What it is for"
      ],
      [
       "android.app",
       "Access to the application model; the cornerstone of all Android applications"
      ],
      [
       "android.content",
       "Content access, publishing and messaging between applications and components"
      ],
      [
       "android.database",
       "Access data published by content providers; includes SQLite classes"
      ],
      [
       "android.opengl",
       "Java interface to the OpenGL ES 3D graphics API"
      ],
      [
       "android.os",
       "Standard operating system services: messages, system services, inter-process communication"
      ],
      [
       "android.text",
       "Render and manipulate text on the display"
      ],
      [
       "android.view",
       "The fundamental building blocks of user interfaces"
      ],
      [
       "android.widget",
       "Pre-built UI components: buttons, labels, list views, layout managers, radio buttons"
      ],
      [
       "android.webkit",
       "Classes for web-browsing capabilities inside applications"
      ]
     ]
    },
    {
     "h": "Core components 1 and 2: activity and service",
     "pts": [
      "An Android application consists of <b>four core components</b>: <b>activity, service, broadcast receiver, content provider</b>. In apps made of multiple parts, <b>collaboration</b> among the independent core components is required for the success of the application.",
      "<b>Activity:</b> a <b>\"single screen\"</b> that is visible to the user. It is roughly equivalent to a Windows-Form and usually shows <b>a single visual user interface (GUI)</b>.",
      "A typical application consists of <b>one or more activities</b>. <b>Only one</b>, known as <b>main</b>, is chosen to be executed first when the application is launched.",
      "An activity may <b>transfer control and data</b> to another activity through an interprocess communication protocol called <b>intents</b>.",
      "<b>Example of the slide, Weather Channel App:</b> three GUIs = three activities. Activity1 shows the weather now (69 degrees, sunny). Pressing Forecast opens Activity2, the list of days. Pressing a day opens Activity3, the details of tomorrow.",
      "<b>Service:</b> a <b>long-running background \"part\" of the app</b> (<b>not</b> a separate process or thread). It has <b>no visual user interface</b> and usually runs in the background for an <b>indefinite period of time</b>, such as playing music or downloading a file.",
      "The slide's words are \"services are a special type of <b>activity</b> that do not have a visual user interface\", and the sheet keys this sentence <b>True</b>. Exactly speaking, a service is a separate component and not a kind of the Activity class ‡.",
      "Applications <b>start their own services</b> or <b>connect to services already active</b>.",
      "<b>Example, GPS service:</b> it runs in the background detecting satellites, phone towers or wifi routers location information. It periodically broadcasts location coordinates to any application listening for that kind of data. An application may also <b>bind</b> to the running GPS service."
     ],
     "fig": [
      "mo-1-weather"
     ],
     "figAt": {
      "mo-1-weather": 4
     },
     "figH": {
      "mo-1-weather": "The weather app: three screens, three activities"
     }
    },
    {
     "h": "Core components 3 and 4: broadcast receiver and content provider",
     "pts": [
      "<b>Broadcast receiver:</b> a component that <b>listens for particular Android system \"events\"</b>, e.g. \"found wireless device\", and <b>responds accordingly</b>. In other words, a <b>dedicated listener</b> that waits for system-wide or locally transmitted messages.",
      "Broadcast receivers <b>do not display a user interface</b>. So the two components that need no user interface in the sheet are <b>service and broadcast receiver</b>.",
      "They register with the system by means of a <b>filter acting as a key</b>. When the broadcasted message <b>matches the key</b>, the receiver is activated.",
      "It responds by either <b>executing a specific activity</b> or using the <b>notification mechanism</b> to request the user's attention.",
      "<b>Figure:</b> background services send yellow, orange and blue signals. The receiver waits for ORANGE signals and ignores all others. When the orange one comes, a method of the foreground activity runs: \"work to be done after receiving an ORANGE message\".",
      "<b>Content provider:</b> <b>manages app data</b> (usually stored in a database) and <b>data access for queries</b>. It is a <b>data-centric service</b> that makes persistent datasets available to <b>any number of applications</b>.",
      "<b>Common global datasets:</b> contacts, pictures, messages, audio files, emails. They are usually stored in a <b>SQLite</b> database, but the developer does not need to be a SQL expert.",
      "The content provider class offers a standard set of <b>\"database-like\" methods</b> to enable other applications to <b>retrieve, delete, update, and insert</b> data items. In the figure: <code>query( )</code>, <code>insert( )</code>, <code>delete( )</code>, <code>update( )</code>.",
      "A content provider is a <b>wrapper</b> that <b>hides the actual physical data</b>. Users interact with their data through a <b>common object interface</b>."
     ],
     "fig": [
      "mo-1-receiver",
      "mo-1-provider"
     ],
     "figAt": {
      "mo-1-receiver": 4,
      "mo-1-provider": 8
     },
     "figH": {
      "mo-1-receiver": "The receiver and its filter",
      "mo-1-provider": "The content provider is a wrapper"
     }
    },
    {
     "h": "Project files: java folder and MainActivity.java",
     "pts": [
      "<b>Figure of the project window (Android Studio):</b> under <code>app</code> there are <b>manifests</b>, <b>java</b> and <b>res</b> (with drawable, layout, mipmap, values), and beside it <b>Gradle Scripts</b>.",
      "<b>java folder:</b> contains all the <b>java source code (<code>.java</code>) files</b> you create during the development. In the older project structure (Eclipse) this folder is called <b><code>src</code></b>, so \"what exists in the src folder?\" = <b>Java source code</b>.",
      "Whenever we create a new project, the class file <b><code>MainActivity.java</code></b> is created <b>automatically</b> under the package name. The slide says it contains the java code to handle all the activities related to our app.",
      "The code above is the <b>default code</b> of the HelloWorld application. <code>onCreate</code> is overridden, <code>super.onCreate</code> is called first, then <b><code>setContentView(R.layout.activity_main)</code></b> shows the layout file <code>res/layout/activity_main.xml</code> on the screen.",
      "<b>Older slides and book, anatomy of an older (Eclipse) project:</b> <code>src</code> (activities, services, receivers and providers go here), <code>gen</code> (generated files, <code>R.java</code>: do not modify it), the Android library with <code>android.jar</code> (the class libraries an app needs), <code>assets</code> (HTML, text files, databases used by the app), <code>res</code> (resources), <code>AndroidManifest.xml</code>."
     ],
     "code": "package com.tutlane.helloworld;\nimport android.support.v7.app.AppCompatActivity;\nimport android.os.Bundle;\npublic class MainActivity extends AppCompatActivity {\n  @Override\n  protected void onCreate(Bundle savedInstanceState) {\n    super.onCreate(savedInstanceState);\n    setContentView(R.layout.activity_main);\n  }\n}"
    },
    {
     "h": "The res (resources) folder",
     "pts": [
      "<b>res</b> contains all <b>non-code resources</b>, such as bitmap images, UI strings and XML layouts. So layouts, strings and drawable are <b>all</b> in it.",
      "<b>drawable:</b> the different types of images. It is a best practice to put all images here <b>other than</b> the app/launcher icons.",
      "<b>layout:</b> all XML layout files that define the user interface, such as <code>activity_main.xml</code>.",
      "<b>mipmap:</b> the <b>app / launcher icons</b> shown on the home screen, in different densities: <b>hdpi, mdpi, xhdpi, xxhdpi, xxxhdpi</b>, to use different icons based on the size of the device.",
      "<b>values:</b> various XML files such as strings, colors, style definitions and a static array of strings or integers. The figure shows <code>colors.xml</code>, <code>strings.xml</code>, <code>styles.xml</code>.",
      "<b><code>res/values/strings.xml</code> contains all the text values</b> the app uses (names of buttons, labels, default text). Example: <pre>&lt;resources&gt;\n &lt;string name=\"app_name\"&gt;\n   HelloWorld&lt;/string&gt;\n&lt;/resources&gt;</pre> In XML you write <code>@string/app_name</code>, in Java <code>R.string.app_name</code>. Benefit: to localize the app you only replace this file.",
      "<b>Alternative resources (book):</b> make a new folder <code>&lt;resources_name&gt;-&lt;config_qualifier&gt;</code>, such as <code>drawable-hdpi</code>, and put files with <b>exactly the same names</b> in it. At runtime Android detects the device configuration and loads the right ones (screen resolution, language)."
     ],
     "table": [
      [
       "Folder",
       "What it holds",
       "Used from"
      ],
      [
       "drawable/",
       "Images (.png, .jpg, .gif) and drawable XML files",
       "R.drawable"
      ],
      [
       "layout/",
       "XML files that define a user interface layout",
       "R.layout"
      ],
      [
       "mipmap/",
       "App / launcher icons in several densities",
       "R.mipmap ‡"
      ],
      [
       "values/",
       "strings.xml, colors.xml, styles.xml, arrays.xml, dimens.xml, integers.xml, bools.xml",
       "R.string, R.color, R.style, R.array, R.dimen, R.integer, R.bool"
      ],
      [
       "anim/ (book)",
       "XML files that define property animations",
       "R.anim"
      ],
      [
       "color/ (book)",
       "XML files that define a state list of colors",
       "R.color"
      ],
      [
       "menu/ (book)",
       "XML files for options, context and sub menus",
       "R.menu"
      ],
      [
       "raw/ (book)",
       "Files saved in their raw form, opened with openRawResource( )",
       "R.raw"
      ],
      [
       "xml/ (book)",
       "XML files read at runtime with getXml( ) (the book prints getXML)",
       "R.xml ‡"
      ]
     ],
     "fig": [
      "mo-1-project"
     ],
     "figAt": {
      "mo-1-project": 5
     },
     "figH": {
      "mo-1-project": "Change something: which file do you open?"
     }
    },
    {
     "h": "AndroidManifest.xml: what it is and why it matters",
     "pts": [
      "<b>What it is:</b> every application must have an <b><code>AndroidManifest.xml</code></b> file, with <b>precisely that name</b>, in its <b>root directory</b>. It presents <b>essential information about the application to the Android system</b>, information the system must have <b>before it can run any of the application's code</b>.",
      "<b>Job 1:</b> it <b>names the Java package</b>. The package name serves as a <b>unique identifier</b> for the application.",
      "<b>Job 2:</b> it <b>describes the components</b>: the activities, services, broadcast receivers, and content providers that the application is composed of.",
      "<b>Job 3:</b> it <b>names the classes</b> that implement each component and <b>publishes their capabilities</b> (for example, which intent messages they can handle). So the system knows what the components are and under what conditions they can be launched.",
      "<b>Job 4:</b> it declares which <b>permissions the application must have</b> to access protected parts of the API and interact with other applications.",
      "<b>Job 5:</b> it declares the <b>permissions that others are required to have</b> in order to interact with the application's components.",
      "<b>Job 6:</b> it lists the <b>libraries</b> the application must be linked with, e.g. the Google Maps library. <b>Job 7:</b> the <b>hardware features required</b>, e.g. a camera with autofocus.",
      "The 2025 slides add: it holds the android version, access permissions and metadata, and it acts <b>as an intermediate between Android OS and our application</b>. An application with several activities must define <b>all</b> of them there.",
      "<b>In short questions:</b> the file for <b>application configuration</b> = Manifest. It contains <b>permissions</b> required by the app; it does <b>not</b> contain source code, the list of strings, or layout information."
     ]
    },
    {
     "h": "AndroidManifest.xml: reading an example",
     "pts": [
      "The code above is the default manifest of the HelloWorld application on the slide. <code>package</code> is the unique name. Inside <code>&lt;application&gt;</code> come the icon, the label (name of the app), the theme and the components.",
      "<code>android.intent.action.<b>MAIN</b></code> = this activity is the <b>entry point</b> of the application. <code>android.intent.category.<b>LAUNCHER</b></code> = the app can be launched from the device's <b>launcher icon</b>. If either is missing, the app icon does not appear in the home screen's list of apps (book).",
      "<b>Tags of the components:</b> <code>&lt;activity&gt;</code> for activities, <code>&lt;service&gt;</code> for services, <code>&lt;receiver&gt;</code> for broadcast receivers, <code>&lt;provider&gt;</code> for content providers.",
      "<b>Second example (older slides and Lecture 2), an earthquake app:</b> package <code>matos.earthquake</code>, two activities (<code>.AndQuake</code> is the main one, and <code>.SatelliteMapping</code>), one service (<code>AndQuakeService</code>), one receiver (<code>AndQuakeAlarmReceiver</code>) with its own intent filter, the Google Maps library and the <code>INTERNET</code> permission.",
      "<b>How a library and a permission are written:</b><pre>&lt;uses-library android:name=\n \"com.google.android.maps\" /&gt;\n&lt;uses-permission android:name=\n \"android.permission.INTERNET\" /&gt;</pre>",
      "‡ The slide writes <code>&lt;uses-library&gt;</code> <b>after</b> <code>&lt;/application&gt;</code>. In real Android it must be <b>inside</b> <code>&lt;application&gt;</code>, while <code>&lt;uses-permission&gt;</code> stays outside it, directly under <code>&lt;manifest&gt;</code>."
     ],
     "code": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    package=\"com.tutlane.helloworld\" >\n  <application\n      android:allowBackup=\"true\"\n      android:icon=\"@mipmap/ic_launcher\"\n      android:label=\"@string/app_name\"\n      android:roundIcon=\"@mipmap/ic_launcher_round\"\n      android:supportsRtl=\"true\"\n      android:theme=\"@style/AppTheme\" >\n    <activity android:name=\".MainActivity\" >\n      <intent-filter>\n        <action android:name=\"android.intent.action.MAIN\" />\n        <category android:name=\"android.intent.category.LAUNCHER\" />\n      </intent-filter>\n    </activity>\n  </application>\n</manifest>",
     "fig": [
      "mo-1-manifest"
     ],
     "figAt": {
      "mo-1-manifest": 1
     },
     "figH": {
      "mo-1-manifest": "Remove a line from the manifest"
     }
    },
    {
     "h": "Gradle scripts and activity_main.xml",
     "pts": [
      "<b>Gradle</b> means <b>automated build system</b>. With it we define a build configuration that applies to all modules in our application. Its purpose in the sheet: <b>manage app builds and dependencies</b>.",
      "<b><code>build.gradle (Project)</code></b> holds configurations that apply to <b>all</b> app modules. <b><code>build.gradle (Module)</code></b> holds configurations specific to <b>one</b> app module.",
      "The other files under Gradle Scripts in the figure: <code>gradle-wrapper.properties</code>, <code>proguard-rules.pro</code>, <code>gradle.properties</code>, <code>settings.gradle</code>, <code>local.properties</code> (SDK location).",
      "<b><code>activity_main.xml</code></b> is the layout file where the <b>UI of the application is designed</b>. It is in the <b>layout folder</b> and has two modes: <b>Design</b> (drag and drop, you see the screen) and <b>Text</b> (you write the XML).",
      "<b>A label in it (book):</b><pre>&lt;TextView\n android:layout_width=\"wrap_content\"\n android:layout_height=\"wrap_content\"\n android:text=\"@string/hello_world\" /&gt;</pre>The text comes from <code>strings.xml</code>, not typed in the layout.",
      "<b>Three files, three jobs:</b> <code>MainActivity.java</code> = what the app does, <code>activity_main.xml</code> = how the screen looks, <code>AndroidManifest.xml</code> = what the system must know."
     ]
    },
    {
     "h": "Home screen, storage options and features of Android",
     "pts": [
      "<b>Home screen</b> (revision sheets; no slide says it): it consists of <b>app icons and widgets</b>.",
      "<b>Weather forecasts are displayed by widgets.</b> An icon only opens the app; a widget shows live information on the home screen itself. This was asked in the finals 2025/2026 and summer 2023/2024.",
      "<b>Older slides, \"Android System Overview\", 5 storage options.</b> (1) <b>Shared Preferences:</b> store data as <b>key-value pairs</b>. (2) <b>Internal Storage:</b> on the device memory; the data will <b>not</b> be accessed by other applications.",
      "(3) <b>External Storage:</b> store <b>public</b> data on the shared external storage; the data <b>will</b> be accessed by other applications. (4) <b>SQLite Databases:</b> store <b>structured</b> data in a private database. (5) <b>Network Connection:</b> store data on the web with your own network server.",
      "<b>Book, features of Android:</b> open-source; anyone can customize it; many applications to choose from; weather details, opening screen and live RSS feeds; support for messaging (SMS, MMS), web browser, storage (SQLite), connectivity (GSM, CDMA, Bluetooth, Wi-Fi), media, handset layout.",
      "More from the book's table: beautiful UI, multi-touch, multi-tasking, resizable widgets, multi-language, <b>GCM</b> (Google Cloud Messaging: short messages to users), <b>Wi-Fi Direct</b> (pair over a high-bandwidth peer-to-peer connection), <b>Android Beam</b> (share by touching two NFC phones).",
      "The book calls \"multi-tasking\" a feature, yet the exams answer <b>False</b> to \"the operating system on a mobile is a <b>true</b> multitasking operating system\". Lecture 2 explains why."
     ]
    }
   ],
   "cards": [
    [
     "Define mobile application development.",
     "The set of processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets."
    ],
    [
     "What is Android, and who develops it?",
     "A Linux-based, open-source, free operating system for mobile devices. It is developed by the Open Handset Alliance (more than 80 companies) and Google."
    ],
    [
     "What does Android take from Linux? (5)",
     "Security, memory management, process management, power management, hardware drivers."
    ],
    [
     "The 5 groups of Open Handset Alliance members",
     "Operators, software companies, commercialization companies, semiconductor companies, handset manufacturers."
    ],
    [
     "What is an API?",
     "Application Programming Interface: a mechanism that enables two software components to communicate with each other using a set of definitions and protocols."
    ],
    [
     "DVM, APK, SDK, AVD, IDE stand for",
     "Dalvik Virtual Machine, Android Package Kit, Software Development Kit, Android Virtual Device, Integrated Development Environment."
    ],
    [
     "Path of the code from source to phone",
     ".java, then javac gives .class, then the Dex compiler gives one .dex, then aapt packages the .apk. The Dalvik VM runs the .dex."
    ],
    [
     "4 phases and 8 steps of the development process",
     "Setup: development environment; AVDs and devices. Development: create the application. Debugging and testing: build and run; debug; test. Publishing: prepare for release; release."
    ],
    [
     "Android design philosophy (4)",
     "Fast; responsive (respond within 5 seconds); secure (declare permissions in the manifest); seamless (Android kills background processes as needed)."
    ],
    [
     "The layers of Android, top to bottom",
     "1. Applications. 2. Application Framework. 3. Libraries and Android Runtime. 4. Linux Kernel. Four layers, five sections."
    ],
    [
     "Which layer talks to the hardware, and why?",
     "The Linux kernel, the lowest layer: it contains the hardware drivers."
    ],
    [
     "What is in Android Runtime?",
     "Core Libraries and the Dalvik Virtual Machine. Each app runs in its own process with its own Dalvik instance."
    ],
    [
     "Purpose of the Application Framework",
     "To provide reusable components and services for the developer, such as Activity Manager, Resource Manager and Notification Manager."
    ],
    [
     "The 4 core components of an Android app",
     "Activity: a single visible screen. Service: long-running background part, no UI. Broadcast receiver: listens for system events and responds. Content provider: manages app data and access to it."
    ],
    [
     "Which components have no user interface?",
     "Service and broadcast receiver (the sheet's answer)."
    ],
    [
     "The 4 methods of a content provider in the figure",
     "query( ), insert( ), delete( ), update( )."
    ],
    [
     "The 4 folders inside res on the slide",
     "drawable: images. layout: XML screens. mipmap: launcher icons in several densities. values: strings, colors, styles, arrays."
    ],
    [
     "Which file contains the text values of the app?",
     "res/values/strings.xml. In XML: @string/name. In Java: R.string.name."
    ],
    [
     "The 7 jobs of AndroidManifest.xml",
     "Names the package (unique identifier); describes the components; names their classes and capabilities; permissions the app needs; permissions others need; linked libraries; required hardware features."
    ],
    [
     "Manifest tags of the 4 components",
     "<activity>, <service>, <receiver>, <provider>."
    ],
    [
     "MAIN and LAUNCHER in an intent filter",
     "MAIN: this activity is the entry point. LAUNCHER: the app can be launched from the launcher icon."
    ],
    [
     "What is Gradle?",
     "An automated build system that manages app builds and dependencies. build.gradle (Project) is for all modules, build.gradle (Module) for one."
    ],
    [
     "5 storage options (older slides)",
     "Shared Preferences, Internal Storage, External Storage, SQLite Databases, Network Connection."
    ]
   ],
   "qa": [
    [
     "Define mobile application development then state and describe the basic components of an Android mobile application.",
     "Mobile application development is the set of processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets.\n\nCore components:\n1. An activity: a single screen that is visible to the user.\n2. A service: a long-running background \"part\" of the app (not a separate process or thread), such as running music or downloading a file.\n3. A broadcast receiver: a component that listens for particular Android system \"events\", e.g. \"found wireless device\", and responds accordingly.\n4. A content provider: manages app data (usually stored in a database) and data access for queries.",
     "Revision sheet 2024/25 and 2023/24"
    ],
    [
     "What is an Android manifest.xml file? What is its importance?",
     "Every application must have an AndroidManifest.xml file (with precisely that name) in its root directory. It presents essential information about the application to the Android system.\n\nImportance:\na) It names the Java package, a unique identifier for the application.\nb) It describes the components: activities, services, broadcast receivers and content providers.\nc) It names the classes that implement the components and publishes their capabilities (for example, which intent messages they can handle).\nd) It declares which permissions the application must have to access protected parts of the API and interact with other applications.\ne) It declares the permissions that others are required to have to interact with the application's components.\nf) It lists the libraries that the application must be linked with, e.g. Google Maps library.\ng) It states the hardware features required, e.g. camera with autofocus.",
     "Revision sheet 2024/25 and 2023/24"
    ],
    [
     "Draw the Android architecture and name its layers.",
     "Four layers from top to bottom:\n+-----------------------------+\n| APPLICATIONS                |\n| Home, Contacts, Browser ... |\n+-----------------------------+\n| APPLICATION FRAMEWORK       |\n| Activity Manager, Resource  |\n| Manager, View System ...    |\n+----------------+------------+\n| LIBRARIES      | ANDROID    |\n| SQLite, SSL,   | RUNTIME    |\n| WebKit, Libc   | Core libs, |\n| ...            | Dalvik VM  |\n+----------------+------------+\n| LINUX KERNEL                |\n| drivers, power management   |\n+-----------------------------+\nThere are five sections but four layers, because Libraries and Android Runtime share one layer. The Linux kernel interacts with the hardware."
    ],
    [
     "Describe the development process of an Android app.",
     "Setup: (1) set up the development environment (Android SDK, development tools, platforms); (2) set up AVDs and devices for testing.\nDevelopment: (3) create the application (source code, resource files, manifest file).\nDebugging and testing: (4) build and run in debug mode; (5) debug using the debugging and logging tools; (6) test using the testing and instrumentation framework.\nPublishing: (7) prepare for release: configure, build and test in release mode; (8) release: publicize, sell and distribute the application to users."
    ],
    [
     "How does Java source code become a running Android app?",
     "1. The Java compiler (javac) compiles the .java files into .class files (Java byte code).\n2. The Dex compiler (dx) converts all the .class files into one .dex file (Dalvik byte code).\n3. The packaging tool (aapt) packages the .dex file and the resources into an .apk file.\n4. On the phone, the Dalvik Virtual Machine runs the .dex file.\nThe IDE handles this entire process."
    ],
    [
     "What does the res folder contain? Describe its subfolders.",
     "res contains all non-code resources: bitmap images, UI strings and XML layouts.\n- drawable: the images of the app, other than the launcher icons.\n- layout: the XML layout files that define the user interface.\n- mipmap: the app / launcher icons in several densities (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi).\n- values: XML files with strings, colors, styles and static arrays of strings or integers."
    ],
    [
     "State the Android design philosophy.",
     "Applications should be:\n1. Fast.\n2. Responsive: apps must respond to user actions within 5 seconds.\n3. Secure: apps declare permissions in the manifest.\n4. Seamless: Android kills processes in the background as needed."
    ],
    [
     "Compare the five storage options of Android.",
     "1. Shared Preferences: data as key-value pairs.\n2. Internal Storage: data on the device memory, not accessed by other applications.\n3. External Storage: public data on the shared external storage, accessed by other applications.\n4. SQLite Databases: structured data in a private database.\n5. Network Connection: data on the web with your own network server.",
     "Lecture: older slides"
    ]
   ],
   "quiz": [
    {
     "q": "Android is:",
     "o": [
      [
       "a web browser",
       "A browser is one of the native applications that run on Android. It is not the platform itself."
      ],
      [
       "an operating system",
       "Correct. Android is a Linux-based operating system for mobile devices."
      ],
      [
       "a web server",
       "A web server answers requests for web pages. Android manages the phone and runs its apps."
      ],
      [
       "none",
       "One of the choices is right: the first line of the slide calls Android an operating system."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Which of the following virtual machine is used by the Android operating system?",
     "o": [
      [
       "Simple virtual machine",
       "There is no machine with this name in the lecture. The Android Runtime box shows the Dalvik VM."
      ],
      [
       "Java virtual machine",
       "The JVM runs .class files on computers. Android runs .dex files, which are made for the Dalvik VM."
      ],
      [
       "Dalvik virtual machine",
       "Correct. The DVM is optimized for mobile devices (memory, battery, performance) and runs the .dex files."
      ],
      [
       "None",
       "The figure of the architecture has a Dalvik Virtual Machine box, so one choice is right."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Android is based on the following programming language",
     "o": [
      [
       "C",
       "Some system libraries are C/C++, but the apps of this course are written with the Java SDK."
      ],
      [
       "Java",
       "Correct. Android apps are built using Java and the SDK libraries, then compiled into Dalvik byte code."
      ],
      [
       "C++",
       "C++ is inside the libraries layer. It is not the language the slides give for building Android apps."
      ],
      [
       "All",
       "The sheet wants the one main language: Java. The book also says Java is the officially supported one."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "APK stands for:",
     "o": [
      [
       "Android Phone Kit",
       "The P is not for phone: the file is a package that can be installed on any Android device."
      ],
      [
       "Android Page Kit",
       "Pages have nothing to do with it. The file packs the .dex code with the resources."
      ],
      [
       "Android Package Kit",
       "Correct. The APK is the package of the app: compiled .dex code and resources in one installable file."
      ],
      [
       "None",
       "The right expansion is among the choices, so none cannot be the answer."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Which of the following converts Java byte code into Dalvik byte code?",
     "o": [
      [
       "Dalvik Converter",
       "This name is invented. The lecture calls the tool the dex translator or Dex compiler."
      ],
      [
       "virtual machine",
       "The Dalvik virtual machine runs the .dex file after the conversion. It does not produce it."
      ],
      [
       "Mobile Interpretive Compiler",
       "No tool with this name exists in the lecture or the book. It is only a distractor."
      ],
      [
       "Dex compiler",
       "Correct. It takes the .class files (Java byte code) and gives one .dex file (Dalvik byte code)."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "How many layers are present in the architecture of Android?",
     "o": [
      [
       "five",
       "Five is the number of sections in the book. Libraries and Android Runtime are two sections of one layer."
      ],
      [
       "four",
       "Correct. Applications, Application Framework, Libraries with Android Runtime, and Linux Kernel."
      ],
      [
       "six",
       "Even if you count Libraries and Android Runtime apart, you get five boxes and not six."
      ],
      [
       "two",
       "Two forgets the middle of the figure: the framework and the libraries with the runtime."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Which layer is the lowest layer of Android architecture?",
     "o": [
      [
       "system libraries",
       "The libraries sit on top of the kernel, in the third layer from the top."
      ],
      [
       "Linux kernel",
       "Correct. It is at the bottom, next to the hardware, and it contains the drivers."
      ],
      [
       "applications",
       "Applications is the opposite end: the highest layer, where the user's apps are."
      ],
      [
       "applications framework",
       "The framework is the second layer from the top, just under the applications."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "What is the purpose of the Application Framework layer in Android architecture?",
     "o": [
      [
       "provide reusable components & services for the developer",
       "Correct. It offers higher-level services as Java classes, such as Activity Manager and Resource Manager."
      ],
      [
       "manage the underlying linux kernel",
       "The kernel works by itself at the bottom. The framework uses what is under it and does not manage it."
      ],
      [
       "store app data",
       "Data is stored with SQLite, preferences or files. The framework only gives access to them."
      ],
      [
       "handle network requests",
       "Networking is handled by the Linux kernel and the libraries, not as the purpose of this layer."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Which of the following exists in the src folder",
     "o": [
      [
       "XML",
       "XML files are resources (layouts, strings) and are kept in the res folder."
      ],
      [
       "Manifest",
       "The manifest is in the root directory of the project, outside the src folder."
      ],
      [
       "Java source code",
       "Correct. src holds the .java files. In Android Studio the same files appear under the java folder."
      ],
      [
       "none",
       "The src folder is not empty: every project has at least the main activity file in it."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What is the purpose of the Gradle build system in Android Studio?",
     "o": [
      [
       "optimize device battery",
       "Battery use is helped by the Dalvik format and the kernel. Gradle works on your computer at build time."
      ],
      [
       "manage app builds & dependences",
       "Correct. Gradle is an automated build system; its files hold the build configuration of the project and modules."
      ],
      [
       "write app code",
       "You write the code in the java folder. Gradle only builds what you wrote."
      ],
      [
       "update Android",
       "Updating the system on the phone comes from Google and the phone maker, not from the build tool."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "……. file contains text values that can be used by a mobile application.",
     "o": [
      [
       "res/Text.xml",
       "No such file exists in a project. Text values are in the values folder, in strings.xml."
      ],
      [
       "res/values/strings.xml",
       "Correct. It contains all the text the app uses: names of buttons, labels, default text."
      ],
      [
       "AndroidManifest.xml",
       "The manifest has the configuration of the app. It only refers to strings, as in @string/app_name."
      ],
      [
       "res/layout/Main.xml",
       "A layout file describes the screen and refers to the texts by @string. The texts are stored elsewhere."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "The following file contains all strings used in the application",
     "o": [
      [
       "string.xml",
       "Correct. The sheet prints string.xml; the exact name in a project is strings.xml, in res/values. ‡"
      ],
      [
       "string.java",
       "Strings are resources, so they are kept in an XML file and not in Java code."
      ],
      [
       "text.xml",
       "There is no text.xml in the values folder of a project; the slide shows colors, strings and styles."
      ],
      [
       "none",
       "The first choice is the file meant, even though the sheet misses the final s of its name."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What does a home screen in Android consist of?",
     "o": [
      [
       "App icons only",
       "Icons are only half of it: a home screen can also show widgets such as a clock or the weather."
      ],
      [
       "Widgets only",
       "Widgets are only half of it: the icons that open the apps are on the home screen too."
      ],
      [
       "App icons and widgets (a and b)",
       "Correct. The home screen shows both the icons that open apps and widgets with live information."
      ],
      [
       "none",
       "Both of the listed things are on a home screen, so none is not possible."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "……. is a component of Android mobile app that runs in the background for an indefinite period of time and does not require GUI.",
     "o": [
      [
       "service",
       "Correct. These are the slide's own words for a service: background, indefinite time, no visual interface."
      ],
      [
       "activity",
       "An activity is the opposite: a single screen that the user sees and interacts with."
      ],
      [
       "content provider",
       "A content provider manages data and access to it. The slide does not describe it as running for an indefinite time."
      ],
      [
       "broadcast receiver",
       "A receiver has no GUI either, but it only wakes up when a matching message arrives."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "It offers methods to enable other applications to retrieve, delete, update, and insert data items",
     "o": [
      [
       "service",
       "A service does long work in the background, such as playing music. It has no set of data methods."
      ],
      [
       "activity",
       "An activity shows a screen. It may display data, but other apps do not read data through it."
      ],
      [
       "content provider",
       "Correct. It offers a standard set of database-like methods: query, insert, delete and update."
      ],
      [
       "broadcast receiver",
       "A receiver listens for messages and reacts to them. It does not manage any dataset."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Components of Android mobile app that do not require user interface",
     "o": [
      [
       "service only",
       "True for a service, but a broadcast receiver does not display a user interface either."
      ],
      [
       "broadcast receiver only",
       "True for a receiver, but a service has no visual user interface either."
      ],
      [
       "activity",
       "An activity is the component that shows the user interface, so it is the wrong direction."
      ],
      [
       "service and broadcast receiver (a and b)",
       "Correct. The slides say of both that they do not have or display a user interface."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "The following is a component of a mobile application in Android:",
     "o": [
      [
       "Activity",
       "It is a component, but the next two choices are components too, so this alone is incomplete."
      ],
      [
       "Service",
       "It is a component, but it is not the only one listed here."
      ],
      [
       "Broadcast Receiver",
       "It is a component, but activity and service are components as well."
      ],
      [
       "All the mentioned",
       "Correct. Activity, service and broadcast receiver are three of the four; the fourth is the content provider."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What does Manifest XML file in android contain?",
     "o": [
      [
       "Layout information",
       "Layout information is in the XML files of res/layout, not in the manifest."
      ],
      [
       "Activities information",
       "The activities are declared there, but this is only one part of what the manifest holds about the app."
      ],
      [
       "Application information",
       "Correct. The manifest presents essential information about the whole application, activities included."
      ],
      [
       "all the mentioned",
       "Not all: layout information is never in the manifest, so this choice falls."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "DVM stands for Dalvik Virtual Machine",
     "o": [
      [
       "True",
       "Correct. D is for Dalvik, the virtual machine that runs the .dex files of Android."
      ],
      [
       "False",
       "The expansion is exact. Do not mix it with JVM, the Java Virtual Machine of computers."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Android is developed by Google",
     "o": [
      [
       "True",
       "Google is only one side. The slide says the Open Handset Alliance and Google Inc. develop the system."
      ],
      [
       "False",
       "Correct. It is developed by the Open Handset Alliance, more than 80 companies, together with Google."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "The content provider offers a standard set of methods to enable other applications to retrieve, delete, update, and insert data items",
     "o": [
      [
       "True",
       "Correct. This is the sentence of the slide about the content provider class."
      ],
      [
       "False",
       "Nothing in it is changed: the four operations are query, delete, update and insert, as in the figure."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Which of these does Android take from Linux?",
     "o": [
      [
       "The Swing and AWT libraries",
       "These are Java GUI libraries of computers, and Android does not support them at all."
      ],
      [
       "The home screen widgets",
       "Widgets belong to the user interface of Android itself. They are not a service of the kernel."
      ],
      [
       "Memory and process management",
       "Correct. The slide lists security, memory, process and power management, and hardware drivers."
      ],
      [
       "The Dalvik byte code",
       "Dalvik byte code is made by the Dex compiler from your Java classes, not by Linux."
      ]
     ],
     "a": 2
    },
    {
     "q": "You add a new launcher icon in five densities. Which folder is it for?",
     "o": [
      [
       "res/mipmap",
       "Correct. mipmap holds the app / launcher icons in densities such as mdpi, hdpi and xhdpi."
      ],
      [
       "res/drawable",
       "drawable is for all the images other than the launcher icons, as the slide says."
      ],
      [
       "res/values",
       "values holds simple values in XML: strings, colors, styles and arrays."
      ],
      [
       "res/layout",
       "layout holds the XML files of the screens, which are not images."
      ]
     ],
     "a": 0
    },
    {
     "q": "An app reads the contacts of another app on the phone. Which component of the other app gives it the data?",
     "o": [
      [
       "Its main activity",
       "An activity shows a screen to the user. It is not a shared source of data."
      ],
      [
       "Its background service",
       "A service does long work without a screen. Datasets are shared through another component."
      ],
      [
       "Its broadcast receiver",
       "A receiver waits for messages and wakes up on a match. It holds no dataset."
      ],
      [
       "Its content provider",
       "Correct. Contacts are a common global dataset, and the provider makes it available to other applications."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the slide's figure, a receiver waits for ORANGE signals and a BLUE one arrives. What happens?",
     "o": [
      [
       "It opens the foreground activity",
       "The activity's method runs only after an ORANGE message, because that is the key of the filter."
      ],
      [
       "It ignores the signal",
       "Correct. The filter acts as a key: only a message that matches it activates the receiver."
      ],
      [
       "It changes its filter to BLUE",
       "The filter is set when the receiver registers. A signal does not change it."
      ],
      [
       "It sends the signal back to the service",
       "Receivers only listen and respond to a match. The figure shows no message going back."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which manifest lines make an activity the entry point that opens from the app's icon?",
     "o": [
      [
       "package and versionCode",
       "These name the application and its version. They say nothing about which screen opens first."
      ],
      [
       "uses-permission and uses-library",
       "These declare a permission and a linked library, not a starting screen."
      ],
      [
       "MAIN action and LAUNCHER category",
       "Correct. MAIN marks the entry point and LAUNCHER lets the app start from the launcher icon."
      ],
      [
       "icon and theme",
       "They only set the picture of the app and its look inside the application tag."
      ]
     ],
     "a": 2
    },
    {
     "q": "Android is not actually owned by Google. Who owns the Android platform?",
     "o": [
      [
       "Oracle",
       "Oracle is the company behind Java. It is not named as the owner of Android anywhere in the lecture."
      ],
      [
       "Open Handset Alliance",
       "Correct. Android was developed by the <b>Open Handset Alliance</b> (more than 80 companies) together with Google, so the platform belongs to the alliance and not to one company. (L1, What is Android?) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "Dalvik",
       "Dalvik is the virtual machine that runs .dex files inside Android, not a company or an owner."
      ],
      [
       "Apple",
       "Apple owns iOS, the competing platform. It has no part in the Open Handset Alliance."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The res folder contains the following:",
     "o": [
      [
       "Layouts",
       "Layouts are really there (res/layout), but strings and drawables are there too, so this choice is not complete."
      ],
      [
       "Strings",
       "Strings are really there (res/values/strings.xml), but layouts and drawables are there too, so this is not complete."
      ],
      [
       "Drawable",
       "Drawables are really there (res/drawable), but layouts and strings are there too, so this is not complete."
      ],
      [
       "All of the mentioned",
       "Correct. The <code>res</code> (resources) folder holds everything that is not code: <code>drawable</code> for images, <code>layout</code> for the XML screens, <code>mipmap</code> for launcher icons and <code>values</code> for strings, colors and styles. (L1, res Folder)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "What are used in displaying weather forecasts on Android?",
     "o": [
      [
       "App icons",
       "An app icon is a fixed picture that launches the app. It does not show the forecast itself."
      ],
      [
       "Widgets",
       "Correct. A home screen <b>widget</b> shows live information, such as the weather, without opening the app. An icon only opens the app. The revision sheet of the doctors has the same question with this answer. No slide says it, the sheet is the source."
      ],
      [
       "App icons and widgets (a and b)",
       "Only widgets show the forecast. The icon part of this choice is wrong, so the pair is wrong."
      ],
      [
       "None of the mentioned",
       "Widgets do exactly this job on the home screen, so 'none' cannot be right."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Android is an open source, Linux-based software.",
     "o": [
      [
       "True",
       "Correct. Android is a Linux-based operating system, open source and free, developed by the Open Handset Alliance and Google. (L1, What is Android?)"
      ],
      [
       "False",
       "Both parts are in the first slide about Android: the kernel is Linux and the code is open source."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "What is the file for application configuration?",
     "o": [
      [
       "Activity",
       "An activity is a Java class that implements one screen. It is a component, not a settings file."
      ],
      [
       "Manifest",
       "Correct. <code>AndroidManifest.xml</code> describes the application to the system: package name, components, permissions and required hardware. (L1, Android Manifest xml File)"
      ],
      [
       "Layout",
       "A layout file only describes how the views of one screen are arranged."
      ],
      [
       "Service",
       "A service is a component that does long-running work in the background, not a file of settings."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "In Android architecture, which layer directly interacts with hardware?",
     "o": [
      [
       "Application layer",
       "Applications are the top layer, next to the user, so they are the farthest from the hardware."
      ],
      [
       "Application framework",
       "The framework gives ready services to the applications. It does not contain the drivers."
      ],
      [
       "Libraries",
       "The native libraries sit above the kernel and reach the hardware only through it."
      ],
      [
       "Linux kernel",
       "Correct. The <b>Linux kernel</b> is the lowest layer. It holds the hardware drivers and provides security, memory, process and power management. (L1, Android Architecture)"
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "What is the top layer in the architecture of Android?",
     "o": [
      [
       "Linux kernel",
       "The Linux kernel is the lowest layer of all, directly above the hardware."
      ],
      [
       "Android runtime",
       "The Android runtime sits beside the libraries, in the layer under the application framework."
      ],
      [
       "Application framework",
       "Correct. Among these choices the highest layer is the <b>application framework</b>. In the figure the real top layer is Applications, but it is not offered. (L1, Android Architecture) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "Libraries",
       "The libraries are above the kernel and under the application framework, so they are not the top."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "What does the Manifest.xml contain?",
     "o": [
      [
       "Source code",
       "The source code is in the java folder, for example MainActivity.java."
      ],
      [
       "List of strings used in the app",
       "The strings are in res/values/strings.xml, not in the manifest."
      ],
      [
       "Permissions required by the app",
       "Correct. The manifest declares the <b>permissions</b> the app needs, together with its package, components, libraries and hardware features. (L1, Android Manifest xml File)"
      ],
      [
       "None of the mentioned",
       "Permissions are really written in the manifest, so 'none' is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "In Android, Java class is converted into dex File.",
     "o": [
      [
       "True",
       "Correct. The Java code is compiled into Dalvik byte code in <code>.dex</code> files, and the Dalvik virtual machine runs them. (L1, Android Apps)"
      ],
      [
       "False",
       "The Dalvik VM does not run .class files directly, so the conversion to .dex is really needed."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer"
    }
   ]
  },
  {
   "n": 2,
   "title": "Activities and the Activity Lifecycle",
   "notes": [
    {
     "h": "What is an activity?",
     "pts": [
      "An <b>activity</b> is an application component that provides a <b>screen</b> with which users can <b>interact in order to do something</b>, such as dial a number. An Android application <b>may contain a number of activities</b>.",
      "In the sheets: an activity is <b>a single screen in an application with supporting Java code</b>. <b>Generally, one activity implements one screen</b> in an app.",
      "It provides the <b>window in which the app draws its UI</b>. This window typically <b>fills the screen</b>, but may be <b>smaller than the screen and float</b> on top of other windows.",
      "It is the <b>key building block</b> of Android apps: your class <b>inherits from the <code>Activity</code> class</b> and usually overrides <code>onCreate( )</code>, <code>onPause( )</code>, <code>onResume( )</code>. The book: the default MainActivity extends <code>AppCompatActivity</code>, a specialized Activity that also gives the ActionBar (the toolbar with the app name).",
      "<b>No <code>main( )</code> method.</b> Unlike other programs, the Android system initiates code in an activity by <b>invoking specific callback methods</b> that correspond to specific stages of its <b>lifecycle</b>. The book adds: we never write <code>new MainActivity( )</code>; the operating system creates and manages activities.",
      "<b>One activity can use more than one layout</b>, so \"an Activity can have only one Layout\" is <b>False</b> in the sheet. Why: <code>setContentView</code> can be called with another layout, and alternative layouts can be given for other screens ‡.",
      "<b>Older slides:</b> activities need to be <b>responsive</b>, otherwise Android shows the user an <b>\"App Not Responsive\"</b> warning. (The limit in Lecture 1 is 5 seconds. The usual name of the warning is Application Not Responding, ANR ‡.)"
     ]
    },
    {
     "h": "Why does an activity have states?",
     "pts": [
      "Book 1.2.1: the <b>mobile operating system is not a true multitasking system</b>. On mobile devices only <b>one app can be active at a time</b>. \"The operating system on a mobile is a true multitasking operating system\" is <b>False</b>.",
      "Instead of multitasking, the operating system <b>places apps in different states</b> when the user switches among running apps. When another app starts or interrupts (a phone call), the running app is put <b>in the background</b>.",
      "If it stays in the background too long, or <b>available memory gets too low</b>, the operating system may <b>kill</b> it. This back-and-forth between states is the app's <b>life cycle</b>.",
      "<b>Both Android and iOS apps have a life cycle</b>, so \"Only Android devices have an application life cycle\" is <b>False</b>.",
      "<b>What the user sees (book):</b> the app is visible and usable = <b>Resumed or running</b>. A pop-up appears, or the screen fades = <b>Paused</b>. The screen goes black, or another app covers it = <b>Stopped</b>. After a reboot or many other apps, the stopped app can be <b>destroyed</b>.",
      "<b>Why the developer cares:</b> the switch must be handled so that users <b>do not lose data</b> and are not interrupted in their task."
     ]
    },
    {
     "h": "The 7 activity lifecycle methods",
     "pts": [
      "When an activity moves from one state to another, the OS notifies the application by calls to <b>protected transition methods</b>. There are <b>seven</b>. This table is an essay in the sheet and in the finals.",
      "<b><code>onCreate( )</code> is the first method</b> invoked, and the <b>only one that receives a parameter</b>: a <code>Bundle</code>. <code>onStart( )</code> takes none.",
      "<b>onCreate or onStart?</b> <code>onStart( )</code> can be called <b>more than once</b>: if you leave the activity (hiding it) and come back later, it is made visible again.",
      "<b>onStart or onResume?</b> <code>onStart( )</code> = becomes <b>visible</b>. <code>onResume( )</code> = <b>ready for interaction</b> (\"has focus\"). An activity can be visible but not interactive, for example when a modal pop-up partially hides it.",
      "<b><code>onPause( )</code> is the \"mirror\" of <code>onResume( )</code></b>. It gives you a chance to <b>commit unsaved data</b> and <b>stop work that may unnecessarily burden the system</b>. The next activity <b>waits until it completes</b>, so keep it short ‡. It is followed by <code>onResume( )</code> (back to the foreground) or <code>onStop( )</code> (becomes invisible).",
      "‡ Sheet 2023/24 describes onPause as \"called when activity is <b>not visible</b>\". That is wrong: a paused activity <b>stays visible</b>. The slides and sheet 2024/25 say \"about to start another activity (so about to lose focus)\". Write this one.",
      "<b>Older slides on <code>onCreate( )</code>:</b> most of your application's code is written here: define listeners' behavior, initialize data structures, wire up the UI view elements (buttons, text boxes, lists). It may receive a Bundle with the previous state, and it is followed by <code>onStart( )</code>."
     ],
     "table": [
      [
       "Method",
       "When it is called"
      ],
      [
       "onCreate(Bundle)",
       "When the activity is first created / instantiated. Initialize the UI here (the layout to use), similar to a constructor."
      ],
      [
       "onStart( )",
       "Just before the activity becomes visible to the user. Can be called more than once."
      ],
      [
       "onResume( )",
       "Just before user interaction starts: the activity is ready to be used, it \"has focus\"."
      ],
      [
       "onPause( )",
       "When the system is about to start another activity (about to lose focus). The activity stays visible."
      ],
      [
       "onStop( )",
       "When the activity is no longer visible, e.g. another activity took over, or it is being destroyed."
      ],
      [
       "onRestart( )",
       "When the activity is coming back from a stopped state, prior to start. Lets you run distinct code on a restart."
      ],
      [
       "onDestroy( )",
       "When the activity is about to be closed: the user ended the app, or the OS kills it to save memory."
      ]
     ]
    },
    {
     "h": "Figure: relation among the lifecycle methods",
     "pts": [
      "<b>Learn to draw it:</b> \"show by figure only the relation among methods of activity lifecycle\" was an 8-mark question with the killable state (final 2024/2025).<pre>onCreate( )\n    |\n[Created]\n    | onStart( )\n[Started] (visible)\n    | onResume( )\n[Resumed] (visible)\n    | onPause( )\n[Paused] (partially visible)\n    | onStop( )\n[Stopped] (hidden)\n    | onDestroy( )\n[Destroyed]</pre>",
      "<b>Two arrows go back.</b> (1) From <b>Paused</b> to Resumed by <code>onResume( )</code>. (2) From <b>Stopped</b> to Started by <code>onRestart( )</code> <b>then</b> <code>onStart( )</code>, and after it <code>onResume( )</code>.",
      "<b>Six states, seven methods.</b> The states are Created, Started, Resumed, Paused, Stopped, Destroyed. The seventh method, <code>onRestart( )</code>, has no state of its own.",
      "<b>What is visible:</b> Started and Resumed are visible, Paused is <b>partially visible</b>, Stopped is <b>hidden</b>."
     ],
     "fig": [
      "mo-2-relation"
     ],
     "figAt": {
      "mo-2-relation": 1
     },
     "figH": {
      "mo-2-relation": "The relation figure, one arrow at a time"
     }
    },
    {
     "h": "Killable states: definition, which ones, and why onPause",
     "pts": [
      "<b>Definition:</b> activities on <b>killable states</b> can be <b>terminated by the system when memory resources become critically low</b>.",
      "<b>Killable methods: <code>onPause( )</code>, <code>onStop( )</code> and <code>onDestroy( )</code></b>. All three, so in the choices the answer is \"all of the mentioned\".",
      "<code>onPause( )</code> and <code>onStop( )</code> <b>allow the activity to become alive again</b>, while <code>onDestroy( )</code> does <b>not</b>.",
      "<b><code>onPause( )</code> is the only state that is guaranteed to be given a chance to complete before the process is killed.</b> So you should use <code>onPause( )</code> to <b>write any pending persistent data</b>.",
      "<b>Model answer in 3 lines:</b> killable = can be terminated when memory is critically low. They are onPause, onStop, onDestroy. onPause is used to save, because it is the only one guaranteed to complete.",
      "‡ This is the rule of the slides and the exam. The course book also saves larger data in <code>onStop( )</code>, and on Android 3.0 and newer <code>onStop( )</code> is guaranteed to run too. In the exam write onPause."
     ],
     "fig": [
      "mo-2-killsave"
     ],
     "figAt": {
      "mo-2-killsave": 3
     },
     "figH": {
      "mo-2-killsave": "Where do you save, and when does the kill come?"
     }
    },
    {
     "h": "The Bundle and saving the state",
     "pts": [
      "A <b>Bundle</b> is an object that stores <b>key-value pairs</b> (like an Object in JavaScript, or a dictionary in Python). It can only hold <b>basic types</b> (numbers, Strings), so it is used for temporarily \"bundling\" <b>small amounts of information</b>.",
      "The Bundle parameter of <code>onCreate</code> stores information about the <b>activity's current state</b> (e.g. the text typed into a search box), so that if the app <b>gets killed</b> it can be <b>restarted in the same state</b> and the user will not notice that it was ever lost.",
      "The Bundle also stores <b>current layout information by default</b>: it calls an <b><code>onSaveInstanceState( )</code></b> callback for each View in the layout, and the provided Views tend to save important state (like entered text) already.",
      "<b>Traps:</b> the Bundle is a parameter of <code>onCreate( )</code> only, <b>not</b> of <code>onStart( )</code>. The usual parameter name is <code>savedInstanceState</code>; one slide prints it with an extra s ‡.",
      "<b>Dalvik VM can stop any activity without warning</b>, so saving state is important.",
      "<b>Rotating the phone (book):</b> the activity is <b>destroyed and then recreated</b> in the new orientation. If an app crashes whenever the screen is rotated, the cause is that <b>it is not handling the screen orientation changes correctly</b>."
     ],
     "fig": [
      "mo-2-bundle"
     ],
     "figAt": {
      "mo-2-bundle": 5
     },
     "figH": {
      "mo-2-bundle": "Rotate the phone, with and without the Bundle"
     }
    },
    {
     "h": "Code: overriding the callback methods",
     "pts": [
      "Every override calls the <b>parent version first</b>: <code>super.onCreate(savedInstanceState)</code>, <code>super.onStart( )</code> and so on. Then comes your own code.",
      "The slide marks two boxes on this class: at <code>onCreate</code> \"<b>Most of your code here</b>\", and at <code>onPause</code> \"<b>Save your important data</b>\".",
      "In the <b>default MainActivity</b> only <code>onCreate( )</code> is already overridden for us, since that is where the layout is specified by <code>setContentView(R.layout.activity_main)</code>.",
      "<code>onRestart( )</code> is not in this example of the slide. The book calls it the least commonly used callback.",
      "The comment lines are the short definitions of the slide: use them to remember when each method runs."
     ],
     "code": "public class ExampleActivity extends Activity {\n  @Override\n  public void onCreate(Bundle savedInstanceState) {\n    super.onCreate(savedInstanceState);\n    // The activity is being created.\n  }\n  @Override\n  protected void onStart() {\n    super.onStart();\n    // The activity is about to become visible.\n  }\n  @Override\n  protected void onResume() {\n    super.onResume();\n    // The activity has become visible (it is now \"resumed\").\n  }\n  @Override\n  protected void onPause() {\n    super.onPause();\n    // Another activity is taking focus\n    // (this activity is about to be \"paused\").\n  }\n  @Override\n  protected void onStop() {\n    super.onStop();\n    // The activity is no longer visible (it is now \"stopped\")\n  }\n  @Override\n  protected void onDestroy() {\n    super.onDestroy();\n    // The activity is about to be destroyed.\n  }\n}"
    },
    {
     "h": "The three essential states: running, paused, stopped",
     "pts": [
      "An activity has <b>essentially three states</b>: <b>active or running, paused, stopped</b>.",
      "<b>Active or running:</b> it is in the <b>foreground</b> of the screen (at the <b>top of the activity stack</b>). It has <b>\"focus\"</b> and its graphical interface is responsive to the user's interactions. There can be <b>only one running activity at a given time</b>.",
      "<b>Paused:</b> it has <b>lost focus but is still visible</b>. Another activity is on top of it that is <b>transparent</b> or <b>does not cover the full screen</b>. It is <b>alive</b> (keeps its state information and its attachment to the window manager), but can be killed when memory becomes <b>extremely low</b>.",
      "<b>Stopped:</b> it is <b>completely obscured</b> by another activity and <b>no longer visible</b>. It <b>retains all its state information</b>, but it could be terminated at any point if its resources are needed elsewhere.",
      "<b>Figure:</b> New Activity goes to Running by <code>onCreate</code>, <code>onStart</code>, <code>onResume</code>. Running goes to Paused by <code>onPause</code> and returns by <code>onResume</code>. Paused goes to Stopped by <code>onStop</code>. Stopped returns to Running by <code>onRestart</code>, <code>onStart</code>, <code>onResume</code>, or goes to Destroyed by <code>onDestroy</code>.",
      "The dashed <b>&lt;&lt;kill&gt;&gt;</b> arrows go from <b>Paused</b> and from <b>Stopped</b> straight to Destroyed: the system killed the activity for memory."
     ],
     "table": [
      [
       "State",
       "Focus?",
       "Visible?",
       "Can the system kill it?"
      ],
      [
       "Running",
       "Yes",
       "Yes",
       "No arrow in the figure"
      ],
      [
       "Paused",
       "No",
       "Yes, partially",
       "Yes, when memory is extremely low"
      ],
      [
       "Stopped",
       "No",
       "No",
       "Yes, at any point if resources are needed"
      ]
     ],
     "fig": [
      "mo-2-three"
     ],
     "figAt": {
      "mo-2-three": 3
     },
     "figH": {
      "mo-2-three": "Running, paused, stopped: what do you see?"
     }
    },
    {
     "h": "The full lifecycle figure and what each user action triggers",
     "pts": [
      "<b>Straight path down:</b> Activity launched, <code>onCreate</code>, <code>onStart</code>, <code>onResume</code>, <b>Activity running</b>, (another activity comes into the foreground) <code>onPause</code>, (the activity is no longer visible) <code>onStop</code>, (the activity is finishing or being destroyed by the system) <code>onDestroy</code>, Activity shut down.",
      "<b>Return path 1:</b> from <code>onPause</code>, the <b>user returns to the activity</b>: <code>onResume</code>. <b>Return path 2:</b> from <code>onStop</code>, the <b>user navigates to the activity</b>: <code>onRestart</code>, then <code>onStart</code>.",
      "<b>Kill path:</b> from <code>onPause</code> or <code>onStop</code>, <b>apps with higher priority need memory</b>: the app process is killed. If the user navigates to it again it starts from <b><code>onCreate</code></b>, not from onRestart.",
      "The table above follows the book's program, which writes a message in each callback with <code>Log.d</code>. We ran the same class with small stand-in classes and got the same order. The book's log does not print onRestart because its class does not override it; the method is still called ‡.",
      "<b>Dialog or full screen?</b> A small window on top gives only <code>onPause</code>. A screen that covers everything gives <code>onPause</code> <b>then</b> <code>onStop</code>."
     ],
     "table": [
      [
       "User action",
       "Callbacks, in order"
      ],
      [
       "Launch the app",
       "onCreate, onStart, onResume"
      ],
      [
       "Press Home (the app is hidden)",
       "onPause, onStop"
      ],
      [
       "Come back to it",
       "onRestart, onStart, onResume"
      ],
      [
       "Press Back (the app closes)",
       "onPause, onStop, onDestroy"
      ],
      [
       "A pop-up activity partly covers it, then closes",
       "onPause, then onResume"
      ]
     ],
     "fig": [
      "mo-2-sim"
     ],
     "figAt": {
      "mo-2-sim": 2
     },
     "figH": {
      "mo-2-sim": "Lifecycle simulator: press a button, read the callbacks"
     }
    },
    {
     "h": "Mandatory and recommended methods, and the 3 lifetimes",
     "pts": [
      "Applications <b>do not need to implement each</b> of the transition methods, but there are mandatory and recommended ones to consider.",
      "<b>Mandatory:</b> <b>all activities must implement <code>onCreate( )</code></b> to do the <b>initial setup</b>.",
      "<b>Highly recommended:</b> activities should implement <b><code>onPause( )</code></b> to <b>commit data changes</b> in anticipation to stop interacting with the user.",
      "<b>Older slides, lifetime of an application.</b> <b>Complete</b> lifetime: from <code>onCreate</code> to <code>onDestroy</code>. <b>Visible</b> lifetime: from <code>onStart</code> to <code>onStop</code>. <b>Foreground</b> lifetime: from <code>onResume</code> to <code>onPause</code>.",
      "An activity begins its lifecycle when entering <code>onCreate( )</code>. If not interrupted or dismissed, it performs its job and finally <b>terminates and releases its acquired resources</b> when reaching <code>onDestroy( )</code>."
     ],
     "formula": [
      "Complete:    onCreate  ->  onDestroy",
      "Visible:     onStart   ->  onStop",
      "Foreground:  onResume  ->  onPause"
     ],
     "fig": [
      "mo-2-lifetimes"
     ],
     "figAt": {
      "mo-2-lifetimes": 3
     },
     "figH": {
      "mo-2-lifetimes": "Three lifetimes in one run of the app"
     }
    },
    {
     "h": "Multiple activities and the manifest",
     "pts": [
      "<b>Create one:</b> in Android Studio, <b>File &gt; New &gt; Activity</b>. You could also add a new <code>.java</code> file with the Activity class, but Android Studio also gives you the <code>onCreate( )</code> stub and a <b>layout resource</b>. (Practice on the slide: an Empty Activity called <code>SecondActivity</code> that displays a message.)",
      "<b>Remark of the slide:</b> to use activities in your app, <b>you must register information about them in the app's manifest</b>, and you must manage activity lifecycles appropriately.",
      "For every activity we make, an entry gets added to <code>AndroidManifest.xml</code>. The file acts like the <b>\"table of contents\"</b> of the application: it tells the OS what activities it has, so that it can open them as needed.",
      "<b>Sheet question:</b> what could cause an activity to <b>not appear</b> when you try to start it? The activity is <b>not declared in AndroidManifest.xml</b>.",
      "The slide repeats four jobs of the manifest here: permissions the app must have; permissions that others are required to have; libraries to link with (Google Maps); hardware features (camera with autofocus). The full list of seven is in Lecture 1.",
      "<b>Closing an activity (sheet 2023/24):</b> \"how the activities are killed?\" = the <code>finish( )</code> method and <code>finishActivity(int)</code>. <code>finish( )</code> closes the activity itself; <code>finishActivity(int)</code> closes another one that you started for a result with that request number ‡.",
      "<b>Screen orientation</b> can be fixed for an <b>activity</b> in the manifest: <code>android:screenOrientation</code> is an attribute of <code>&lt;activity&gt;</code> ‡ (sheet 2023/24: Activity). Sheet 2024/25 has no Activity among its choices and answers <b>Layout</b>: there it means <code>android:orientation</code> of a layout."
     ],
     "code": "<application android:icon=\"@drawable/ic\" android:label=\"@string/app_name\">\n  <activity android:name=\".MainActivity\">\n    <intent-filter>\n      <action android:name=\"android.intent.action.MAIN\" />\n      <category android:name=\"android.intent.category.LAUNCHER\" />\n    </intent-filter>\n  </activity>\n  <activity android:name=\".SecondActivity\"></activity>\n</application>",
     "fig": [
      "mo-2-manifest"
     ],
     "figAt": {
      "mo-2-manifest": 3
     },
     "figH": {
      "mo-2-manifest": "Forget the manifest and nothing appears"
     }
    },
    {
     "h": "The activity stack, the Back button and tasks",
     "pts": [
      "Activities in the system are <b>scheduled using an activity stack</b>.",
      "When a <b>new activity is started</b>, it is placed <b>on top of the stack</b> to become the <b>running</b> activity.",
      "The <b>previous activity is pushed down one level</b>, and may come back to the foreground once the new activity finishes.",
      "If the user presses the <b>Back button</b>, the <b>current activity is terminated</b> and the <b>next activity on the stack moves up</b> to become active. On Android 12 and newer, Back on the <b>first</b> screen of an app usually moves it to the background instead of destroying it ‡; in the exam answer as the slides say.",
      "<b>Figure:</b> New Activity becomes the Running Activity; the last running one goes to the top of the stack (Activity n-1 ... Activity 1 are under it). An activity deep in the stack can be <b>removed to free resources</b>.",
      "<b>Worked example:</b> open A, then B, then C. The stack from top is C, B, A. Press Back: C is terminated and B is active. Open D: the stack is D, B, A. Press Back twice: A is active.",
      "<b>Tasks (book):</b> a <b>task</b> is a <b>collection of activities arranged in a stack</b>. Launching an app from the Home Screen starts a new task. There can be several tasks in the background, like browser tabs with their own history. Going to the Home Screen moves the task to the background.",
      "<b>Up navigation (book):</b> goes to the <b>parent</b> activity instead of the last one viewed. In the manifest add <code>android:parentActivityName</code> to the child activity, and in Java enable the home button of the ActionBar."
     ],
     "fig": [
      "mo-2-stack"
     ],
     "figAt": {
      "mo-2-stack": 5
     },
     "figH": {
      "mo-2-stack": "The activity stack: open and press Back"
     }
    },
    {
     "h": "The R.java file",
     "pts": [
      "<b><code>R.java</code></b> is an <b>automatically generated</b> Java file that acts as a <b>reference to the resources</b> of the project: layouts, strings, drawables, dimensions, colors, styles. It <b>makes the connection between the XML files and Java</b>.",
      "<b>The Android SDK goes over all the resources and stores their path in the R.java file.</b>",
      "<b>Do not edit it:</b> if you make changes directly in it, they will be <b>erased when you build</b> your project.",
      "Each resource gets a <b>unique resource ID</b>: a <b>constant integer</b>. On building, the Android plugin generates the file in the <b><code>gen</code></b> (generated) directory of the project.",
      "<b>How to use it, 3 steps:</b> (1) decide what kind of resource you want, (2) figure out the resource's name, (3) type <b><code>R.resourceType.resourceName</code></b>.",
      "<b>Example:</b> for <code>&lt;string name=\"hello_world\"&gt;Hello world!&lt;/string&gt;</code> in strings.xml, you type <code>R.string.hello_world</code>.",
      "<b>Book, an image and a text in code:</b><pre>ImageView imageView = (ImageView)\n findViewById(R.id.myimageview);\nimageView.setImageResource(\n R.drawable.myimage);\nmsgTextView.setText(R.string.hello);</pre>",
      "‡ One example of the book calls <code>setContentView(R.layout.main_activity)</code> for the file <code>activity_main.xml</code>. The name after R.layout must equal the file name: <code>R.layout.activity_main</code>."
     ],
     "formula": [
      "R.resourceType.resourceName",
      "strings.xml: hello_world        ->  R.string.hello_world",
      "res/layout/activity_main.xml    ->  R.layout.activity_main",
      "res/drawable/myimage.png        ->  R.drawable.myimage"
     ],
     "fig": [
      "mo-2-rjava"
     ],
     "figAt": {
      "mo-2-rjava": 5
     },
     "figH": {
      "mo-2-rjava": "From a resource to its name in Java"
     }
    },
    {
     "h": "Course book: Logcat, permissions and the iOS life cycle",
     "pts": [
      "<b>Logging:</b> an app has no terminal, so <code>System.out.println</code> is not used. The <code>Log</code> class writes to the device's log; you read it in the <b>Logcat</b> panel of Android Studio. Each method takes two Strings: a <b>tag</b> (usually the class name) and the <b>message</b>.",
      "<b>Levels from low to high priority:</b> <code>Log.v</code> verbose, <code>Log.d</code> debug, <code>Log.i</code> info, <code>Log.w</code> warning, <code>Log.e</code> error. They help you filter.",
      "<b>Permissions:</b> an app must request permission to access certain information or device capabilities, such as the camera. The user may <b>allow or deny</b> it, also later from Settings. If a <b>critical</b> permission is denied, explain why it is needed and offer a button to open Settings.",
      "When the <b>user's own action shows clear intent</b> (taking a picture, selecting a contact, starting a call or text message), no permission dialog is needed.",
      "<b>iOS:</b> it has a life cycle too, but <b>two</b> of them: one for the <b>app</b> and a separate one for each <b>view</b> (screen, called ViewController). Android's cycle belongs to the activity. The table above matches the methods by their job.",
      "Order of the iOS view methods: <code>viewDidLoad</code> (once while the view stays in memory), <code>viewWillAppear</code> (every time it reappears), <code>viewWillDisappear</code>, <code>viewDidUnload</code> (last chance to preserve data)."
     ],
     "table": [
      [
       "Moment",
       "Android",
       "iOS (app)"
      ],
      [
       "The app starts",
       "onCreate (one activity)",
       "application: didFinishLaunchingWithOptions: (the complete app)"
      ],
      [
       "The app is interrupted",
       "onPause",
       "applicationWillResignActive:"
      ],
      [
       "No longer visible",
       "onStop",
       "applicationDidEnterBackground:"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is an activity?",
     "An application component that provides a screen with which users can interact in order to do something. A single screen in an application with supporting Java code."
    ],
    [
     "Who starts the code of an activity if there is no main( )?",
     "The Android system: it invokes specific callback methods that correspond to stages of the lifecycle."
    ],
    [
     "The 7 lifecycle methods",
     "onCreate, onStart, onResume, onPause, onStop, onRestart, onDestroy."
    ],
    [
     "onCreate( )",
     "Called when the activity is first created. Initialize the UI here, like a constructor. The first callback, mandatory, and the only one with a parameter (Bundle)."
    ],
    [
     "onStart( ) vs onResume( )",
     "onStart: just before the activity becomes visible. onResume: just before user interaction starts, the activity has focus."
    ],
    [
     "onPause( )",
     "Called when the system is about to start another activity (about to lose focus). The activity stays visible. Commit unsaved data here. Mirror of onResume."
    ],
    [
     "onStop( ) and onDestroy( )",
     "onStop: the activity is no longer visible. onDestroy: the activity is about to be closed, by the user or because the OS needs memory."
    ],
    [
     "onRestart( )",
     "Called when the activity comes back from a stopped state, prior to onStart. Lets you run distinct code on a restart."
    ],
    [
     "The 6 states in the relation figure",
     "Created, Started (visible), Resumed (visible), Paused (partially visible), Stopped (hidden), Destroyed."
    ],
    [
     "Killable state: definition",
     "A state in which the activity can be terminated by the system when memory resources become critically low."
    ],
    [
     "Killable methods, and the one used to save data",
     "onPause, onStop, onDestroy. Save in onPause: it is the only one guaranteed to complete before the process is killed."
    ],
    [
     "What is a Bundle?",
     "An object that stores key-value pairs of basic types. It keeps the current state of the activity so it can be restarted in the same state."
    ],
    [
     "Which callback saves the state of each View?",
     "onSaveInstanceState( ). The Bundle comes back as the parameter of onCreate."
    ],
    [
     "The 3 essential states of an activity",
     "Active or running (foreground, focus). Paused (lost focus, still visible). Stopped (completely obscured, not visible)."
    ],
    [
     "Mandatory and highly recommended methods",
     "Mandatory: onCreate, for the initial setup. Highly recommended: onPause, to commit data changes."
    ],
    [
     "Complete, visible and foreground lifetime (older slides)",
     "Complete: onCreate to onDestroy. Visible: onStart to onStop. Foreground: onResume to onPause."
    ],
    [
     "Callbacks when the user presses Home, then returns",
     "Home: onPause, onStop. Return: onRestart, onStart, onResume."
    ],
    [
     "How does the activity stack work?",
     "A new activity goes on top and becomes running. The previous one is pushed down one level. Back terminates the top one and the next moves up."
    ],
    [
     "An activity does not appear when started. Likely cause?",
     "It is not declared in AndroidManifest.xml."
    ],
    [
     "What is R.java and who writes it?",
     "A generated file that connects the XML resources with Java. The Android SDK goes over the resources and stores their path in it. Do not edit it."
    ],
    [
     "How do you reach a resource from Java?",
     "R.resourceType.resourceName, for example R.string.hello_world or R.layout.activity_main."
    ],
    [
     "Why does a mobile OS place apps in states?",
     "It is not a true multitasking system: only one app is active at a time, the others wait in the background and may be killed."
    ]
   ],
   "qa": [
    [
     "Describe and show by figure the states (methods) of an activity in Android.",
     "onCreate: called when the activity is first created. The UI (layout, buttons, ...) is initialized here.\nonStart: called just before the activity becomes visible to the user.\nonResume: called when the activity is ready for interaction and will start interacting with the user.\nonPause: called when the system is about to start another activity (so about to lose focus).\nonStop: called when the activity is no longer visible to the user (another activity took over, or it is being destroyed).\nonRestart: called after the activity is stopped, prior to start. It lets you run distinct code when the app is restarted.\nonDestroy: called before the activity is destroyed, because the user ended the application or the OS is trying to save memory.\n\nFigure:\nonCreate > [Created] > onStart > [Started] > onResume > [Resumed]\n[Resumed] > onPause > [Paused] > onStop > [Stopped] > onDestroy > [Destroyed]\nBack arrows: [Paused] > onResume > [Resumed]\n[Stopped] > onRestart > onStart > [Started]",
     "Revision sheet 2024/25 and 2023/24"
    ],
    [
     "What is a killable state? What are the killable states of the activity lifecycle on Android? Which one is used to save all before being killed, and why?",
     "A killable state is a state that can be terminated by the system when memory resources become critically low.\nThe killable states of an activity are onPause, onStop and onDestroy.\nonPause is used to save any pending data, because it is the only state that is guaranteed to be given a chance to complete before the process is killed.",
     "Revision sheet 2024/25 and 2023/24"
    ],
    [
     "Describe the three essential states of an activity.",
     "1. Active or running: in the foreground of the screen, at the top of the activity stack. It has focus and responds to the user.\n2. Paused: it lost focus but is still visible, because the activity on top is transparent or does not cover the full screen. It is alive and keeps its state information, but it can be killed when memory is extremely low.\n3. Stopped: completely obscured by another activity. It retains its state information but is no longer visible, and it could be terminated at any point if its resources are needed."
    ],
    [
     "What is a Bundle? Why does onCreate( ) receive one?",
     "A Bundle is an object that stores key-value pairs. It holds only basic types (numbers, Strings), so it carries small amounts of information.\nonCreate receives it because it stores information about the activity's current state, such as the text typed in a search box. If the app gets killed, it can be restarted in the same state and the user will not notice that it was lost. By default it also stores current layout information through the onSaveInstanceState( ) callback of each View."
    ],
    [
     "Explain how the activity stack and the Back button work.",
     "Activities in the system are scheduled using an activity stack.\n1. A new activity is placed on top of the stack and becomes the running activity.\n2. The previous activity is pushed down one level and may come back to the foreground once the new one finishes.\n3. When the user presses the Back button, the current activity is terminated and the next activity on the stack moves up to become active.\nExample: open A, B, C. Back terminates C, and B becomes active."
    ],
    [
     "What is the R.java file? How do you use it?",
     "R.java is an automatically generated file that connects the XML resources (layouts, strings, drawables, ...) with Java. The Android SDK goes over all the resources and stores their path in it. Every resource has a unique ID, a constant integer. Changes made directly in the file are erased when the project is built.\nUse: (1) decide the kind of resource, (2) figure out its name, (3) type R.resourceType.resourceName, for example R.string.hello_world."
    ],
    [
     "Which methods are called when an app is launched, hidden with Home, opened again, then closed with Back?",
     "Launch: onCreate, onStart, onResume.\nHome: onPause, onStop.\nOpen again: onRestart, onStart, onResume.\nBack: onPause, onStop, onDestroy."
    ]
   ],
   "quiz": [
    {
     "q": "Instead of multitasking, a mobile operating system places apps in different … when the user switches among running apps.",
     "o": [
      [
       "web sites",
       "Web sites are opened in a browser. The question is about how the system treats running apps."
      ],
      [
       "services",
       "A service is a component inside one app. It is not where the system puts apps."
      ],
      [
       "states",
       "Correct. The app moves between states such as resumed, paused and stopped, and this is its life cycle."
      ],
      [
       "memory locations",
       "Every program has its own place in memory anyway. What changes on a switch is the state."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "What could cause an Activity to not appear when you try to start it?",
     "o": [
      [
       "device battery is low",
       "A low battery does not prevent one screen of an app from opening while the others open."
      ],
      [
       "layout file is missing",
       "A missing layout file is found when the project is built, since R.layout has no entry for it. ‡"
      ],
      [
       "no internet access",
       "Opening an activity is a local action. It needs no connection."
      ],
      [
       "activity is not declared in AndroidManifest.xml",
       "Correct. Every activity must be registered in the manifest, or the system does not know it."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "In Android studio, which of the following callback is called when an activity starts interacting with the user?",
     "o": [
      [
       "onDestroy( )",
       "It is called when the activity is about to be closed, the end of its life."
      ],
      [
       "onCreate( )",
       "It is called first, to set up the UI. The user cannot see or touch the activity yet."
      ],
      [
       "onResume( )",
       "Correct. It is called just before user interaction starts, when the activity has focus."
      ],
      [
       "onStop( )",
       "It is called when the activity is no longer visible, so no interaction is possible."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Which of the following is killable by Android?",
     "o": [
      [
       "onPause( ) only",
       "It is killable, but onStop and onDestroy are on the slide's list as well."
      ],
      [
       "onStop( ) only",
       "It is killable, but it is not the only one on the slide's list."
      ],
      [
       "onDestroy( ) only",
       "It is killable too, with onPause and onStop before it."
      ],
      [
       "all of the mentioned",
       "Correct. The slide says onPause( ), onStop( ) and onDestroy( ) are killable."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "An object of type ….. is used as a parameter to store current layout info of an activity",
     "o": [
      [
       "String",
       "A String is one text value. It can be stored inside the object, but it is not the parameter."
      ],
      [
       "Bundle",
       "Correct. onCreate(Bundle savedInstanceState) receives it; it stores the state and the layout information."
      ],
      [
       "Widget",
       "A widget is an element of the interface, such as a button. It does not carry the saved state."
      ],
      [
       "View",
       "A View is drawn on the screen. Its state is saved into the object asked about."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "………….goes over all the resources and stores their path in the R.java file",
     "o": [
      [
       "Android SDK",
       "Correct. The slide says the Android SDK does it when the project is built."
      ],
      [
       "Java VM",
       "The JVM runs byte code on computers. It has no part in listing Android resources."
      ],
      [
       "Dalvik VM",
       "Dalvik runs the .dex file on the phone, after the R file is already compiled."
      ],
      [
       "none",
       "The tool is among the choices, and the slide names it in the same sentence."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "What is the cause that an application crashes whenever the device screen is rotated?",
     "o": [
      [
       "no internet access",
       "Rotation has no relation to the connection, so this cannot explain a crash at every rotation."
      ],
      [
       "the app is not handling the screen orientation changes correctly",
       "Correct. On rotation the activity is destroyed and recreated, and the app must handle this change."
      ],
      [
       "the app uses too much memory",
       "That can get an app killed at any time. It is not tied to the moment of rotation."
      ],
      [
       "the battery of the device is low",
       "A low battery does not crash one app each time the screen turns."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "What is an activity in android?",
     "o": [
      [
       "android file",
       "An app has many files. An activity is a component that shows a screen, not a file type."
      ],
      [
       "android package",
       "The package is the whole app (APK) or its unique name in the manifest."
      ],
      [
       "a single screen in an application with supporting Java code",
       "Correct. One activity generally implements one screen, and its class is written in Java."
      ],
      [
       "none",
       "The definition of the sheets is among the choices, so none is not right."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Which of the following is the first method invoked by the system during an activity lifecycle?",
     "o": [
      [
       "onClick ( )",
       "The sheet underlines this one by mistake. onClick is called when a view is clicked, and it is not a lifecycle method. ‡"
      ],
      [
       "onCreate( )",
       "Correct. It is called when the activity is first created. Another question of the same sheet answers onCreate( )."
      ],
      [
       "onStart( )",
       "It comes second, just before the activity becomes visible."
      ],
      [
       "onRestart( )",
       "It is called only when a stopped activity comes back, so never at the beginning."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "How the activities in the Android are killed?",
     "o": [
      [
       "finish( ) method only",
       "It closes the current activity, but the sheet wants the second method with it."
      ],
      [
       "finishActivity(int) only",
       "It closes an activity that was started with a request number, but finish( ) works too."
      ],
      [
       "finish( ) and finishActivity(int) (a and b)",
       "Correct. Both close an activity from the code: the first itself, the second one that it started. ‡"
      ],
      [
       "close( )",
       "The Activity class has no close( ) method for this; close is used with things like files and cursors. ‡"
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Which of the following is not an activity lifecycle callback method? (The sheet prints onClick and onBackPressed as two separate choices; both are right.)",
     "o": [
      [
       "onCreate( )",
       "It is the first lifecycle method, where the UI is initialized."
      ],
      [
       "onStart( )",
       "It is a lifecycle method, called just before the activity becomes visible."
      ],
      [
       "onClick( ) and onBackPressed( )",
       "Correct. Neither is among the seven. The sheet underlines only onBackPressed( ), but onClick( ) is not one either. ‡"
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Screen orientation is an attribute of ……. element.",
     "o": [
      [
       "Activity",
       "Correct. android:screenOrientation is written in the activity tag of the manifest. ‡"
      ],
      [
       "Layout",
       "This is the key of the 2024/25 sheet, whose choices have no Activity. It means android:orientation of a layout."
      ],
      [
       "Service",
       "A service has no user interface, so it has no screen to orient."
      ],
      [
       "none",
       "One of the choices has it, so none is wrong when Activity is offered."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "There can be only one running activity at a given time",
     "o": [
      [
       "True",
       "Correct. The running activity is the one at the top of the stack with the focus, and only one has it."
      ],
      [
       "False",
       "Others may exist, but they are paused or stopped. Only the top one is running."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "An Activity can have only one Layout",
     "o": [
      [
       "True",
       "It usually shows one at a time, but it is not limited to one: setContentView can load another. ‡"
      ],
      [
       "False",
       "Correct. An activity can use more than one layout, for example a different one for another orientation. ‡"
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Only Android devices have an application life cycle",
     "o": [
      [
       "True",
       "The word Only makes it wrong: the book describes the iOS life cycle too."
      ],
      [
       "False",
       "Correct. Both Android and iOS apps have a life cycle, and iOS has a separate one for views."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "An Android mobile application can contain more than one activity",
     "o": [
      [
       "True",
       "Correct. The slide says an application may contain a number of activities, one of them is main."
      ],
      [
       "False",
       "The Weather Channel example has three activities in one application."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "An activity usually shows a single visual user interface",
     "o": [
      [
       "True",
       "Correct. This is the slide's sentence: an activity usually shows a single visual user interface (GUI)."
      ],
      [
       "False",
       "Nothing is wrong in it: one activity generally implements one screen."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "onCreate( ) is the only method that receives a parameter in activity lifecycle",
     "o": [
      [
       "True",
       "Correct. It takes a Bundle; the other six lifecycle methods are written with empty brackets."
      ],
      [
       "False",
       "Look at the slide's class: onStart, onResume, onPause, onStop and onDestroy take nothing."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "The object of type Bundle is necessary as a parameter to methods onCreate( ) and onStart( )",
     "o": [
      [
       "True",
       "Half of it is right: onCreate takes a Bundle, but onStart takes no parameter."
      ],
      [
       "False",
       "Correct. Only onCreate( ) receives the Bundle. onStart( ) has empty brackets."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "All activities must implement onCreate( ) to do the initial setup",
     "o": [
      [
       "True",
       "Correct. onCreate( ) is the mandatory method on the slide."
      ],
      [
       "False",
       "The other methods are optional, but the slide marks this one as mandatory."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Activities should implement onPause( ) to commit data changes",
     "o": [
      [
       "True",
       "Correct. It is highly recommended, because onPause is guaranteed to complete before a kill."
      ],
      [
       "False",
       "The slide recommends exactly this, in anticipation to stop interacting with the user."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "An Activity is a single screen in an application with supporting Java code",
     "o": [
      [
       "True",
       "Correct. This is the definition used in both revision sheets."
      ],
      [
       "False",
       "No word is changed from the definition: a screen, with its Java class behind it."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "An app is running and the user presses Home. Which callbacks run, in order?",
     "o": [
      [
       "onStop, onPause",
       "The order is reversed. The activity loses focus first and becomes hidden after that."
      ],
      [
       "onPause, onStop",
       "Correct. It loses focus, then it is no longer visible. It is not destroyed."
      ],
      [
       "onPause, onStop, onDestroy",
       "This is the order for the Back button, which closes the activity."
      ],
      [
       "onPause only",
       "That happens when something covers it partly. Home hides it completely."
      ]
     ],
     "a": 1
    },
    {
     "q": "A small dialog-style activity opens on top and part of the old one is still seen. In which state is the old activity?",
     "o": [
      [
       "Paused",
       "Correct. It lost focus but is still visible, since the new one does not cover the full screen."
      ],
      [
       "Stopped",
       "Stopped means completely obscured. Here part of it can still be seen."
      ],
      [
       "Running",
       "The running activity has focus. The new one on top has it now."
      ],
      [
       "Destroyed",
       "Nothing closed it. It is alive and keeps its state information."
      ]
     ],
     "a": 0
    },
    {
     "q": "The user opens A, then B, then C, presses Back, then opens D. What is the stack from top to bottom?",
     "o": [
      [
       "D, C, B, A",
       "Back terminated C, so it is not in the stack anymore."
      ],
      [
       "A, B, D",
       "This is the right content upside down: the newest activity is on top."
      ],
      [
       "D, A",
       "One Back removes one activity only, so B is still there."
      ],
      [
       "D, B, A",
       "Correct. Back removes C, then D is placed on top of B and A."
      ]
     ],
     "a": 3
    },
    {
     "q": "A stopped activity comes back to the user (its process was not killed). Which callback runs first?",
     "o": [
      [
       "onCreate( )",
       "It would run first only if the process had been killed and the activity made again."
      ],
      [
       "onResume( )",
       "It runs last on this path, after the activity is visible again."
      ],
      [
       "onRestart( )",
       "Correct. The path is onRestart, then onStart, then onResume."
      ],
      [
       "onStart( )",
       "It runs second, just after the restart callback."
      ]
     ],
     "a": 2
    },
    {
     "q": "….. is the first callback method invoked by the system during an Activity life-cycle",
     "o": [
      [
       "onStart( )",
       "It is the second one, called just before the activity becomes visible to the user."
      ],
      [
       "onStop( )",
       "It is called near the end, when the activity is no longer visible, so it can never be first."
      ],
      [
       "onCreate( )",
       "Correct. It is called when the activity is first created, and the sheet underlines it here."
      ],
      [
       "none of the mentioned",
       "onCreate( ) is among the choices and it is always the first, so this choice is wrong."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Object of type Bundle is used to store information about the current state of an activity.",
     "o": [
      [
       "True",
       "Correct. A <b>Bundle</b> keeps key-value pairs. The state is saved in it with <code>onSaveInstanceState( )</code> and comes back as the parameter of <code>onCreate(Bundle)</code>. (L2, Overriding the Callback Methods)"
      ],
      [
       "False",
       "This is exactly why onCreate receives a parameter called savedInstanceState of type Bundle."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "When you create an activity, the method OnStart( ) is the first method to call.",
     "o": [
      [
       "True",
       "onStart( ) is the second one. The order is onCreate, then onStart, then onResume."
      ],
      [
       "False",
       "Correct. The first method is <code>onCreate( )</code>, which prepares the user interface. <code>onStart( )</code> comes second, just before the activity becomes visible. (L2, Activity Lifecycle Methods)"
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The operating system on a mobile is a true multitasking operating system.",
     "o": [
      [
       "True",
       "The lifecycle methods exist because the system may pause and kill apps that are not in front."
      ],
      [
       "False",
       "Correct. The course book says that a mobile operating system is <b>not</b> a true multitasking system. One app is in front, and the system moves the others to states where it may stop them to save memory and battery. (L2, book section 1.2.1)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "In which state the activity is not in focus but still visible on the screen?",
     "o": [
      [
       "Stopped state",
       "A stopped activity is completely hidden by another activity, so it is not visible."
      ],
      [
       "Paused state",
       "Correct. An activity is <b>paused</b> if it lost focus but is still visible: another activity is on top that is transparent or does not cover the full screen. (L2, Activity Lifecycle States)"
      ],
      [
       "Destroyed state",
       "A destroyed activity is closed and removed. There is nothing to see on the screen."
      ],
      [
       "Running state",
       "A running activity is at the top of the stack and it has the focus."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Summer"
    }
   ]
  },
  {
   "n": 3,
   "title": "GUI in Android 1: MVC, Views and Layouts",
   "notes": [
    {
     "h": "What is MVC?",
     "pts": [
      "<b>MVC (Model-View-Controller)</b> is an important <b>software design pattern</b> whose main goal is to separate the (1) <b>user interface</b>, (2) <b>business</b>, and (3) <b>input logic</b>. This sentence is a True statement in the exams.",
      "The pattern suggests <b>splitting the code into 3 components</b>. While creating a class or file of the application, the developer must put it into one of three layers: Model, View or Controller.",
      "<b>Model</b>: stores the <b>application data</b>. It has <b>no knowledge about the interface</b>. It handles the <b>domain logic</b> (real-world business rules) and the communication with the <b>database and network layers</b>. It consists of the code and objects used to manage the behavior and data of the application.",
      "<b>View</b>: the <b>UI (User Interface) layer</b> that holds the components that are <b>visible on the screen</b>. It provides the visualization of the data stored in the Model and offers interaction to the user.",
      "<b>Controller</b>: establishes the <b>relationship between the View and the Model</b>. It contains the <b>core application logic</b>, gets informed of the user's behavior and <b>updates the Model</b> as needed.",
      "More about the Controller: it is implemented through the Android OS and is responsible for the interpretation of the user and system inputs. Input may come from the <b>keyboard, touchscreen, GPS chip, background services</b>, etc. (the older slides add the trackball). It then tells the Model and/or the View to change, usually through <b>callbacks and registered listeners</b>."
     ]
    },
    {
     "h": "The MVC figure, and MVC in an Android app",
     "pts": [
      "<b>The figure of the slide</b> is a triangle: <b>Model</b> on top, <b>View</b> at the bottom left, <b>Controller</b> at the bottom right. No arrow leaves the Model, which matches \"it has no knowledge about the interface\". Draw it with the essay \"What is MVC?\".",
      "The three arrows: View to Model is <b>Get Data</b>, Controller to Model is <b>Update Data</b>, Controller to View is <b>Update Presentation</b>.",
      "<b>Example</b> (a login screen): the XML layout with its text box and button is the View; the activity with its click listener plays the Controller; a class that keeps the user names and checks them is the Model ‡.",
      "<b>Why bother?</b> Each part can change alone: a new design touches only the View, a new database touches only the Model ‡."
     ],
     "table": [
      [
       "Arrow in the figure",
       "Label",
       "Meaning"
      ],
      [
       "View to Model",
       "Get Data",
       "the View reads the data it has to show"
      ],
      [
       "Controller to Model",
       "Update Data",
       "the user did something, so the data changes"
      ],
      [
       "Controller to View",
       "Update Presentation",
       "the screen is told to show the new state"
      ]
     ],
     "fig": [
      "mo-3-mvc"
     ],
     "figAt": {
      "mo-3-mvc": 1
     },
     "figH": {
      "mo-3-mvc": "One tap on Login travels through MVC"
     }
    },
    {
     "h": "The View class",
     "pts": [
      "The <b>View</b> class represents the <b>basic building block for user interface components</b>.",
      "Learn this line: <b>a View occupies a rectangular area on the screen and is responsible for drawing and event handling</b>. Both revision sheets ask it.",
      "<b>View is the base class (superclass, parent class) for widgets</b>, which are used to create interactive UI components: buttons, text fields, etc. All UI components have View as their superclass.",
      "You can also <b>design your own views</b>. These views are called <b>widgets</b> or <b>UI components</b> in an Android application.",
      "<b>What responds to the inputs of a user?</b> Views do, because event handling is their job (the sheets ask it; Lecture 4 comes back to it with listeners).",
      "The book: because every element is a View, the program can treat all of them the same way (<b>polymorphism</b>): lay them out, draw them, click on them, move them. Subclasses may add extra features."
     ]
    },
    {
     "h": "The ViewGroup class and the view tree",
     "pts": [
      "A <b>ViewGroup</b> is <b>multiple views combined together</b>. The sheet answers \"What is android view group?\" with \"collection of views and other child views\".",
      "<b>The ViewGroup is the base (parent) class for layouts</b>, which are <b>invisible containers</b> that hold other Views (or other ViewGroups) and define their layout properties. So all layout classes are subclasses of <code>android.view.ViewGroup</code>.",
      "Older slides: a ViewGroup has one parent view and other child views in it.",
      "<b>Do not mix the two parents:</b> the parent of all <b>widgets</b> is View; the parent of all <b>layouts</b> is ViewGroup. ViewGroup is itself a subclass of View (book).",
      "Because a ViewGroup is also a View, it can contain more ViewGroups. The screen therefore becomes a <b>tree</b>, the <b>view hierarchy</b>: ViewGroups are the branches, widgets are the leaves (book).",
      "The tree above shows the classes of Lectures 3 and 4 by inheritance (simplified: in the real library TableLayout extends LinearLayout ‡)."
     ],
     "code": "View\n |-- TextView\n |     |-- EditText\n |     '-- Button\n |-- ImageView\n |     '-- ImageButton\n '-- ViewGroup\n       |-- LinearLayout\n       |-- RelativeLayout\n       '-- TableLayout",
     "fig": [
      "mo-3-tree"
     ],
     "figAt": {
      "mo-3-tree": 4
     },
     "figH": {
      "mo-3-tree": "A screen is a tree: tap a branch or a leaf"
     }
    },
    {
     "h": "Layout managers: the problem and the solution",
     "pts": [
      "<b>The problem:</b> there are various types of mobile phones with <b>different dimensions</b>: small screens, larger wider screens and middle size screens. It is <b>challenging to design one screen which has the same views and placement of components for all the different dimensions</b>.",
      "The figure on this slide shows six iPhones from 3.5 inch (320 x 480 pixels) to 5.5 inch (1080 x 1920 pixels) to make the point.",
      "<b>The solution:</b> Android Studio solved the problem by providing <b>different layout managers</b>. A layout is like a ViewGroup that <b>binds different views and controls their locations on the screen</b>, so the user sees the same view location on every screen.",
      "<b>Definition for the essay</b> (revision sheets): a layout manager is a class that is used by programmers in order to <b>bind different views of the user interface and control the locations of these views on the screen</b>.",
      "The essay of the final 2025/26 has three parts: the definition, the problem that was solved, and <b>two types with a description</b>. The next section gives the types.",
      "The picture on the slide also shows names such as StackLayout and FlexLayout. They come from another toolkit, not from the Android classes of this course ‡: do not list them in the exam."
     ],
     "fig": [
      "mo-3-screens"
     ],
     "figAt": {
      "mo-3-screens": 2
     },
     "figH": {
      "mo-3-screens": "One design on three screens"
     }
    },
    {
     "h": "The common layouts: linear, relative, table",
     "pts": [
      "<b>Linear</b>: the inner views are placed either in <b>horizontal or vertical</b> disposition. It aligns all children in one direction. The slide draws it twice: boxes under each other (vertical) and boxes beside each other (horizontal).",
      "<b>Relative</b>: a ViewGroup that allows you to position elements <b>relative to each other</b> (or to the parent). The trap \"a linear layout ... relative to each other\" is False.",
      "<b>Table</b>: a ViewGroup that places elements using a <b>row and column</b> disposition.",
      "<b>XML is not a type of layout</b>. It is the language of the layout file. This question came in two finals.",
      "The slide says that the linear layout creates a scrollbar when required: write it that way in the exam. In a real app the scrolling comes from putting the layout inside a <code>ScrollView</code> ‡."
     ],
     "table": [
      [
       "Layout",
       "Description",
       "Scenario (use it when)"
      ],
      [
       "Linear layout",
       "Organizes its children into a single horizontal or vertical row and creates a scrollbar when required.",
       "Widget positions flow horizontally or vertically."
      ],
      [
       "Relative layout",
       "Organizes child objects relative to each other or to the parent.",
       "Positions are best described in relationship to another widget (to the left of) or to the boundary area of the parent (right side, centered)."
      ],
      [
       "Table layout",
       "Organizes its children into rows and columns.",
       "Positions naturally fit into rows and columns. Great when multiple columns of entry and labels are needed."
      ]
     ],
     "fig": [
      "mo-3-three"
     ],
     "figAt": {
      "mo-3-three": 2
     },
     "figH": {
      "mo-3-three": "Linear, relative and table, and how each one places its children"
     }
    },
    {
     "h": "More layouts from the book",
     "pts": [
      "The book lists <b>seven</b>: linear, relative, table, absolute, frame, list view and grid view.",
      "<b>FrameLayout</b> should hold a <b>single child view</b>. With several children they can overlap; you control their position with <code>android:layout_gravity</code> on each child.",
      "The book example of a frame: an ImageView with the text \"Frame Demo\" drawn over it.",
      "Absolute positions do not adapt to other screen sizes, which is exactly the problem layout managers should solve, so AbsoluteLayout is deprecated ‡."
     ],
     "table": [
      [
       "Layout",
       "What it does"
      ],
      [
       "Absolute layout",
       "lets you specify the exact location of its children"
      ],
      [
       "Frame layout",
       "a placeholder on the screen used to display a single view"
      ],
      [
       "List view",
       "a view group that displays a list of scrollable items"
      ],
      [
       "Grid view",
       "a ViewGroup that displays items in a two-dimensional, scrollable grid"
      ]
     ]
    },
    {
     "h": "The XML of a layout",
     "pts": [
      "An Android XML view file consists of <b>a layout holding a hierarchical arrangement of its contained elements</b>. The inner elements can be simple widgets or <b>nested layouts</b>.",
      "The name of an XML element is the name of its class: <code>&lt;TextView&gt;</code> creates a TextView, <code>&lt;LinearLayout&gt;</code> creates a LinearLayout (book).",
      "<b>Two ways to declare a layout</b> (book): (1) declare the UI elements in <b>XML</b>; (2) <b>instantiate the elements at runtime</b> in Java. You may use both: defaults in XML, changes in code.",
      "<b>Advantage of XML</b> (book): it separates the presentation of the application from the code that controls its behavior. You can change the UI, or add layouts for other orientations, screen sizes and languages, without changing and recompiling the source code. It is also easier to see the structure and debug.",
      "Attributes that start with <code>layout_</code> (layout_width, layout_margin, layout_gravity) are <b>instructions for the parent</b> about this view. Attributes without it (padding, gravity, text) concern the view itself.",
      "Older slides: an activity shows the file with <code>setContentView(R.layout.xmlfilename)</code> (Lecture 4 explains it)."
     ],
     "code": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<LinearLayout\n  xmlns:android=\n  \"http://schemas.android.com/apk/res/android\"\n  android:layout_width=\"fill_parent\"\n  android:layout_height=\"fill_parent\"\n  android:orientation=\"horizontal\" >\n\n    Widgets and other nested layouts\n\n</LinearLayout>"
    },
    {
     "h": "Working with widgets: four operations",
     "pts": [
      "Dealing with widgets and layouts typically involves four operations: <b>set properties, set up listeners, set focus, set visibility</b>.",
      "To put the focus on a specific view call the method <code>requestFocus( )</code> or use the XML tag <code>&lt;requestFocus /&gt;</code>.",
      "To hide or show a view use <code>setVisibility( )</code>. Its values are <code>View.VISIBLE</code>, <code>View.INVISIBLE</code> (hidden, keeps its place) and <code>View.GONE</code> (hidden, takes no place) ‡."
     ],
     "table": [
      [
       "Operation",
       "How",
       "Example"
      ],
      [
       "Set properties",
       "XML attributes or Java setters",
       "background color, text, font and size of a TextView"
      ],
      [
       "Set up listeners",
       "register code for an event",
       "an image responds to click, long-tap, mouse-over"
      ],
      [
       "Set focus",
       "requestFocus( ) or the XML tag &lt;requestFocus /&gt;",
       "the cursor starts in this text box"
      ],
      [
       "Set visibility",
       "setVisibility(...)",
       "hide or show a view"
      ]
     ]
    },
    {
     "h": "LinearLayout: attributes and orientation",
     "pts": [
      "The widgets or inner containers held in a LinearLayout are collocated <b>one next to the other in either a column or a row</b>.",
      "Attributes to set (2025 slides): <b>orientation, fill model, gravity, margin</b>. The older slides list six: orientation, fill model, <b>weight</b>, gravity, <b>padding</b>, margin.",
      "<code>android:orientation</code> takes two values only: <b>horizontal</b> for rows or <b>vertical</b> for columns. There is no diagonal. If you do not write it, the default is <b>horizontal</b> (revision sheet).",
      "The orientation can be modified <b>at runtime</b> by invoking <code>setOrientation( )</code>.",
      "<b>What the code draws:</b> a blue screen with \"User Name\" (pink label), the text box and the Go button beside each other on one line. Change the orientation to vertical and the same three widgets stand under each other. On a real phone a horizontal row also lines up the <b>text baselines</b> of the children, so a widget with bigger text or margin can push its neighbours down a little; <code>android:baselineAligned=\"false\"</code> turns this off ‡.",
      "<b>Screen orientation is another thing.</b> Turning the phone (portrait or landscape) is <code>android:screenOrientation</code>, an attribute of the <b>activity</b> element in the manifest ‡. Sheet question \"Screen orientation is an attribute of ... element\": the 2023/24 sheet offers Activity and underlines it; the 2024/25 sheet has no Activity choice and underlines <b>Layout</b> (it means <code>android:orientation</code>). Look at the options before answering."
     ],
     "code": "<LinearLayout\n  android:id=\"@+id/myLinearLayout\"\n  android:layout_width=\"fill_parent\"\n  android:layout_height=\"fill_parent\"\n  android:background=\"#ff0033cc\"\n  android:padding=\"4dip\"\n  android:orientation=\"horizontal\" ... >\n\n  <TextView\n    android:id=\"@+id/labelUserName\"\n    android:layout_width=\"wrap_content\"\n    android:layout_height=\"wrap_content\"\n    android:background=\"#ffff0066\"\n    android:text=\"User Name\"\n    android:textSize=\"16sp\"\n    android:textStyle=\"bold\"\n    android:textColor=\"#ff000000\" />\n\n  <EditText\n    android:id=\"@+id/ediName\"\n    android:layout_width=\"wrap_content\"\n    android:layout_height=\"wrap_content\"\n    android:textSize=\"18sp\" />\n\n  <Button\n    android:id=\"@+id/btnGo\"\n    android:layout_width=\"wrap_content\"\n    android:layout_height=\"wrap_content\"\n    android:text=\"Go\"\n    android:textStyle=\"bold\" />\n</LinearLayout>",
     "fig": [
      "mo-3-play"
     ],
     "figAt": {
      "mo-3-play": 4
     },
     "figH": {
      "mo-3-play": "Layout playground: change the XML, watch the phone"
     }
    },
    {
     "h": "LinearLayout: the fill model (width and height)",
     "pts": [
      "Widgets have a <b>\"natural\" size</b> based on their included text. An empty text box is therefore tiny, and you may want to give it a size yourself.",
      "<b>All widgets inside a LinearLayout must include width and height attributes</b>: <code>android:layout_width</code> and <code>android:layout_height</code>.",
      "<b>wrap_content</b>: the widget should just fill up its natural space, large enough to fit its contents. If it is too big, other options such as word-wrap could be used to make it fit.",
      "<b>match_parent</b>: the widget wants to be as big as the enclosing parent. It is the same as <b>fill_parent</b>, the previous (deprecated) name.",
      "Book: wrap_content = the content <b>plus</b> its padding; match_parent = the parent <b>minus</b> the padding of the parent.",
      "<b>Worked number:</b> the slide screen is 320 wide and the LinearLayout has <code>padding=\"4dip\"</code>. A match_parent child gets 320 - 4 - 4 = <b>312</b> on a medium (160 dpi) screen.",
      "Slide slips: \"320 x 480 dpi\" should be <b>320 x 480 pixels</b>, dpi is a density ‡. The XML of that slide also has a misplaced <code>&gt;</code> before <code>xmlns:android</code>; the <code>&gt;</code> must come after the last attribute ‡."
     ],
     "table": [
      [
       "Value",
       "Meaning",
       "In the slide example (vertical)"
      ],
      [
       "125dip",
       "a specific dimension (dip = dp, device independent pixels)",
       "the Go button: exactly 125dip wide"
      ],
      [
       "wrap_content",
       "just fill up the natural space of the widget",
       "the height of the label, the box and the button"
      ],
      [
       "match_parent (old name fill_parent)",
       "as big as the enclosing parent",
       "the label and the text box use all the row"
      ]
     ],
     "fig": [
      "mo-3-fill"
     ],
     "figAt": {
      "mo-3-fill": 5
     },
     "figH": {
      "mo-3-fill": "The three widths, with numbers"
     }
    },
    {
     "h": "Units and view properties (book)",
     "pts": [
      "Use <b>dp</b> for sizes because it works independent of the density of the hardware, and <b>sp</b> for text because it respects the font size the user chose (accessibility).",
      "On a screen of higher dpi one dp covers more pixels: 125dp is 125 px at 160 dpi, and 250 px at 320 dpi (formula ‡).",
      "<code>android:id=\"@+id/btnGo\"</code> gives the view a <b>unique identifier</b>. It must be a legal Java variable name, because it becomes a variable in the <code>R</code> class. A good style is a type prefix: btn, txt, edt.",
      "Other properties: <code>textSize</code>, <code>textColor</code>, <code>textStyle</code>, <code>background</code>. Set them in XML, and in Java (<code>setText( )</code>, <code>setPadding( )</code>) only when they change while running.",
      "Unlike CSS: margins between elements do not collapse, and a property set on a layout is <b>not inherited</b> by its children."
     ],
     "table": [
      [
       "Unit",
       "Meaning",
       "Use"
      ],
      [
       "dp (dip)",
       "density-independent pixel; on a 160-dpi screen 1dp = 1px",
       "sizes and margins"
      ],
      [
       "sp",
       "scale-independent pixel: like dp, but also scaled by the font size the user chose",
       "text sizes, always"
      ],
      [
       "px",
       "an actual screen pixel",
       "avoid: depends on the hardware"
      ],
      [
       "pt",
       "1/72 of an inch of the physical screen (mm and in also exist)",
       "not recommended"
      ]
     ],
     "formula": [
      "px = dp x (dpi / 160)",
      "125dp at 160 dpi = 125 px",
      "125dp at 320 dpi = 250 px"
     ]
    },
    {
     "h": "LinearLayout: weight (older slides)",
     "pts": [
      "<b>Weight</b> indicates how much of the <b>extra space</b> in the LinearLayout will be allocated to the view: <code>android:layout_weight</code>. The bigger the weight, the larger the extra space given to that widget.",
      "<b>The default value is 0</b>: use 0 if the view should not be stretched. The 2023/24 sheet asks for \"an attribute of linear layout with a default value = 0\".",
      "<b>Slide example:</b> TextView and Button have weight 1, EditText has weight 2. The box takes 2 / (1+1+2) = <b>half</b> of the space, the label and the button a <b>quarter</b> each.",
      "<b>With numbers:</b> free space 600 px and weights 1, 2, 3: the sum is 6, so the views get 100, 200 and 300 px extra.",
      "The slide says \"of the screen space\". Exactly, weight divides only what is <b>left</b> after the natural sizes. To divide the whole space by weight, give the views a size of 0dp in that direction ‡ (the book example uses <code>layout_width=\"0px\"</code> with weight 1 for two equal halves)."
     ],
     "formula": [
      "share = extra space x weight / (sum of all weights)",
      "TextView 1, EditText 2, Button 1",
      "EditText gets 2 / (1 + 1 + 2) = 1/2"
     ],
     "fig": [
      "mo-3-weight"
     ],
     "figAt": {
      "mo-3-weight": 3
     },
     "figH": {
      "mo-3-weight": "Weight shares the extra space"
     }
    },
    {
     "h": "Gravity against layout_gravity",
     "pts": [
      "<b>Gravity is used to indicate how a control will align on the screen</b> (a True statement in both sheets).",
      "<b>By default widgets are left- and top-aligned.</b> The sentence \"right and top aligned\" in the 2023/24 sheet is False.",
      "Other arrangements are set with <code>android:layout_gravity</code>: left, center, right, top, bottom, etc. In the slide the Go button moves to the right with <code>layout_gravity=\"right\"</code>.",
      "<b>CAUTION, asked in two finals:</b> <code>android:gravity</code> is <b>not</b> the same as <code>android:layout_gravity</code>. Gravity moves the <b>text inside</b> the view; layout_gravity moves the <b>view inside its parent</b>.",
      "<b>Memory hook:</b> the word <code>layout_</code> means \"my parent, please place me\".",
      "Limit: in a <b>vertical</b> LinearLayout only the horizontal part of layout_gravity (left, center, right) has an effect, and the opposite in a horizontal one ‡."
     ],
     "table": [
      [
       "",
       "android:gravity",
       "android:layout_gravity"
      ],
      [
       "Places",
       "the content inside the widget",
       "the widget itself inside its parent"
      ],
      [
       "Slide wording",
       "how to place an object within a container",
       "positions the view with respect to its parent"
      ],
      [
       "With \"center\"",
       "the text is centered in its box",
       "the box is centered in the screen, the text stays at its left"
      ]
     ],
     "fig": [
      "mo-3-gravity"
     ],
     "figAt": {
      "mo-3-gravity": 3
     },
     "figH": {
      "mo-3-gravity": "gravity moves the text, layout_gravity moves the button"
     }
    },
    {
     "h": "Margin and padding",
     "pts": [
      "<b>Margin:</b> widgets are by default <b>tightly packed</b> next to each other. To increase the space <b>between</b> them use <code>android:layout_margin</code>. Slide example: the EditText gets <code>6dip</code> and moves away from the label and the button.",
      "<b>Padding</b> specifies how much extra space there is between the <b>boundaries of the widget's cell and the actual widget contents</b>. Use <code>android:padding</code> or the method <code>setPadding( )</code> at runtime.",
      "Slide example: an EditText with <code>padding=\"30dip\"</code> becomes much taller, with 30dip of space all around the text.",
      "The figure draws three boxes inside each other: the displayed widget in the middle, the <b>padding</b> between it and the widget's original frame, and the <b>margin</b> between that frame and the other widgets.",
      "One side only: <code>layout_marginTop</code>, <code>layout_marginStart</code>, <code>paddingLeft</code> and so on.",
      "<b>Worked number:</b> content 20dp high with padding 30dp has a height of 30 + 20 + 30 = <b>80dp</b>. A margin of 6dp would add space outside, not to this height."
     ],
     "table": [
      [
       "",
       "Margin",
       "Padding (older slides)"
      ],
      [
       "Where",
       "outside the widget, between widgets",
       "inside the widget, between its boundary and its contents"
      ],
      [
       "Other name",
       "external margin",
       "internal margin"
      ],
      [
       "XML",
       "android:layout_margin=\"6dip\"",
       "android:padding=\"30dip\""
      ],
      [
       "At runtime",
       "layout parameters ‡",
       "setPadding( )"
      ]
     ],
     "fig": [
      "mo-3-box"
     ],
     "figAt": {
      "mo-3-box": 3
     },
     "figH": {
      "mo-3-box": "Margin outside, padding inside"
     }
    }
   ],
   "cards": [
    [
     "What is MVC?",
     "Model-View-Controller: an important software design pattern whose main goal is to separate the user interface, business, and input logic."
    ],
    [
     "MVC: the Model",
     "Stores the application data. Has no knowledge about the interface. Handles the domain logic (real-world business rules) and the communication with the database and network layers."
    ],
    [
     "MVC: the View",
     "The UI layer: holds the components visible on the screen, visualizes the data stored in the Model and offers interaction to the user."
    ],
    [
     "MVC: the Controller",
     "Establishes the relationship between the View and the Model. Contains the core application logic, is informed of the user's behavior and updates the Model."
    ],
    [
     "The three arrows of the MVC figure",
     "View to Model: Get Data\nController to Model: Update Data\nController to View: Update Presentation"
    ],
    [
     "What is a View?",
     "The basic building block for UI components. It occupies a rectangular area on the screen and is responsible for drawing and event handling."
    ],
    [
     "Parent of all widgets? Parent of all layouts?",
     "Widgets: View (android.view.View)\nLayouts: ViewGroup (android.view.ViewGroup)"
    ],
    [
     "What is a ViewGroup?",
     "Multiple views combined together. The base class for layouts, which are invisible containers that hold other Views or ViewGroups and define their layout properties."
    ],
    [
     "What is a layout manager, and which problem does it solve?",
     "A class used to bind different views of the user interface and control their locations on the screen. It solves the problem of placing views correctly on screens of different dimensions."
    ],
    [
     "Linear, relative, table layout",
     "Linear: children in a single horizontal or vertical row.\nRelative: children relative to each other or to the parent.\nTable: children in rows and columns."
    ],
    [
     "Four operations on widgets",
     "1. Set properties\n2. Set up listeners\n3. Set focus: requestFocus( )\n4. Set visibility: setVisibility( )"
    ],
    [
     "Attributes of a LinearLayout",
     "Orientation, fill model, gravity, margin (older slides add weight and padding)."
    ],
    [
     "android:orientation: values, default, method",
     "horizontal (rows) or vertical (columns). Default: horizontal. At runtime: setOrientation( )."
    ],
    [
     "wrap_content against match_parent",
     "wrap_content: just fill up the natural space, enough for the contents.\nmatch_parent (old name fill_parent): as big as the enclosing parent."
    ],
    [
     "android:gravity against android:layout_gravity",
     "gravity: places the content inside the widget.\nlayout_gravity: places the widget inside its parent."
    ],
    [
     "Default alignment of widgets in a LinearLayout",
     "Left- and top-aligned."
    ],
    [
     "android:layout_weight",
     "How much of the extra space goes to the view. Default 0 (not stretched). Share = extra space x weight / sum of weights."
    ],
    [
     "Margin against padding",
     "Margin: space outside, between widgets (layout_margin).\nPadding: space inside, between the boundary and the contents (padding, setPadding( ))."
    ],
    [
     "dp, sp, px, pt",
     "dp: density-independent pixel, for sizes.\nsp: scale-independent pixel, for text.\npx: actual screen pixel.\npt: 1/72 of an inch."
    ]
   ],
   "qa": [
    [
     "What is MVC? Describe its components.",
     "MVC (Model-View-Controller) is an important software design pattern whose main goal is to separate the user interface, business, and input logic.\n1. Model: stores the application data and has no knowledge about the interface. It handles the domain logic (real-world business rules) and communication with the database and network layers.\n2. View: the UI layer that holds the components visible on the screen. It visualizes the data stored in the Model and offers interaction to the user.\n3. Controller: establishes the relationship between the View and the Model. It contains the core application logic, gets informed of the user's behavior and updates the Model. It interprets user and system inputs (keyboard, touchscreen, GPS chip, background services) and tells the Model and/or the View to change, usually through callbacks and registered listeners.\nFigure: View to Model \"Get Data\", Controller to Model \"Update Data\", Controller to View \"Update Presentation\".",
     "Revision sheet 2024/25 and 2023/24"
    ],
    [
     "What is a layout manager in Android? What is the problem that layout managers solved? State and describe two types of layout managers.",
     "Definition: a class that is used by programmers to bind different views of the user interface and control the locations of these views on the screen.\nProblem: mobile phones have screens of different dimensions, so it is challenging to design one screen with the same views and placement for all of them. Layout managers place the views and components correctly on all screens.\nTypes (two are enough):\n- Linear layout: organizes its children into a single horizontal or vertical row and creates a scrollbar when required.\n- Relative layout: organizes child objects relative to each other or to the parent.\n- Table layout: organizes its children into rows and columns.",
     "Revision sheet 2024/25 and 2023/24"
    ],
    [
     "Compare between linear, relative and table layouts, and say when to use each one.",
     "Linear: one horizontal or vertical row; use it when widget positions flow horizontally or vertically.\nRelative: children placed relative to each other or to the parent; use it when a position is best described in relationship to another widget (to the left of) or to the boundary of the parent (right side, centered).\nTable: rows and columns; use it when positions naturally fit into rows and columns, for example multiple columns of entry and labels."
    ],
    [
     "Explain the difference between android:gravity and android:layout_gravity with an example.",
     "android:gravity indicates how to place the content inside the widget. Example: a wide TextView with gravity=\"center\" shows its text in the middle of its own box.\nandroid:layout_gravity positions the widget itself with respect to its parent. Example: a Button with layout_gravity=\"right\" moves to the right side of the screen while its text is unchanged.\nBy default widgets are left- and top-aligned."
    ],
    [
     "Explain the fill model of a LinearLayout.",
     "All widgets inside a LinearLayout must include android:layout_width and android:layout_height. The values can be:\n1. A specific dimension such as 125dip (device independent pixels, or dp).\n2. wrap_content: the widget should just fill up its natural space.\n3. match_parent (previously fill_parent): the widget wants to be as big as the enclosing parent."
    ],
    [
     "Compare between View and ViewGroup.",
     "View: the basic building block of the UI and the base class for widgets (TextView, EditText, Button). It occupies a rectangular area and is responsible for drawing and event handling. It is visible to the user.\nViewGroup: multiple views combined together and the base class for layouts (linear, relative, table). It is an invisible container that holds Views or other ViewGroups and defines their layout properties. It is itself a subclass of View."
    ],
    [
     "Compare between margin and padding (older slides).",
     "Margin is the external space between a widget and the other widgets: android:layout_margin. Widgets are tightly packed by default.\nPadding is the internal space between the boundaries of the widget and its contents: android:padding, or setPadding( ) at runtime.\nExample: an EditText with padding 30dip becomes taller; with margin 6dip it keeps its size and moves away from its neighbours."
    ],
    [
     "A vertical LinearLayout has 480 px of height. Its three widgets are each 40 px high (natural size) and have weights 1, 2 and 1. What is the final height of each one?",
     "Used space: 3 x 40 = 120 px. Extra space: 480 - 120 = 360 px. Sum of weights: 1 + 2 + 1 = 4.\nFirst: 40 + 360 x 1/4 = 130 px.\nSecond: 40 + 360 x 2/4 = 220 px.\nThird: 40 + 360 x 1/4 = 130 px.\nCheck: 130 + 220 + 130 = 480."
    ]
   ],
   "quiz": [
    {
     "q": "It occupies a rectangular area on screen and responsible for drawing and event handling",
     "o": [
      [
       "a service",
       "A service runs in the background without a user interface, so it occupies no area of the screen."
      ],
      [
       "a view",
       "Correct. This is the slide definition of the View class, the base of all widgets."
      ],
      [
       "Activity_Main.xml",
       "This is a layout file, a text description of the screen. It draws nothing and handles no event by itself."
      ],
      [
       "an intent",
       "An intent is a message passed between components and never appears on the screen."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "In MVC the ...... part is responsible of storing the application data",
     "o": [
      [
       "view",
       "The View shows the data to the user. It only reads it from the Model and does not store it."
      ],
      [
       "controller",
       "The Controller connects the other two and updates the data, but the data is kept in the Model."
      ],
      [
       "model",
       "Correct. The Model stores the application data and has no knowledge about the interface."
      ],
      [
       "none of the mentioned",
       "The Model is among the choices and does exactly this job, so this choice is wrong."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "When you design your own view, it can be called.......",
     "o": [
      [
       "an activity",
       "An activity is a whole screen component. It hosts views but is not a view itself."
      ],
      [
       "an intent",
       "An intent is a message between components, it has nothing to do with drawing."
      ],
      [
       "a widget",
       "Correct. The slide: you can also design your views, these views are called widgets or UI components."
      ],
      [
       "a layout",
       "A layout is an invisible container that arranges views. A single view you design is not a container."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "What is the purpose of the 'wrap_content' attribute in Android layouts?",
     "o": [
      [
       "match parent dimensions",
       "Matching the parent is the job of match_parent, whose old name is fill_parent."
      ],
      [
       "make view large enough to fit its contents",
       "Correct. The widget just fills up its natural space, no more."
      ],
      [
       "make view as large as its parent",
       "This is another way to describe match_parent, not wrap_content."
      ],
      [
       "hide the view",
       "Hiding is done with setVisibility( ). A width or height value does not hide a view."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Which of the following layout in android aligns all children either vertically or horizontally?",
     "o": [
      [
       "TableLayout",
       "A table uses rows and columns together, not one single direction."
      ],
      [
       "RelativeLayout",
       "Relative places each child with respect to another child or to the parent."
      ],
      [
       "LinearLayout",
       "Correct. A linear layout puts its children in a single horizontal or vertical row."
      ],
      [
       "none of the mentioned",
       "LinearLayout fits the description exactly, so there is a right choice."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Screen orientation is an attribute of ....... element. (choices of the 2024/25 sheet)",
     "o": [
      [
       "Java",
       "Java is the programming language. It is not an XML element that could have attributes."
      ],
      [
       "Layout",
       "Correct. The sheet underlines Layout: android:orientation is an attribute of the layout element. Rotation of the whole screen belongs to the activity element, but Activity is not offered here."
      ],
      [
       "Service",
       "A service has no user interface, so it has no orientation of any kind."
      ],
      [
       "none of the mentioned",
       "The sheet accepts Layout because android:orientation is one of its attributes."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Screen orientation is an attribute of ....... element. (choices of the 2023/24 sheet)",
     "o": [
      [
       "Activity",
       "Correct. The sheet underlines Activity: android:screenOrientation is written in the activity tag of the manifest ‡. When Activity is offered, choose it."
      ],
      [
       "Layout",
       "A layout has android:orientation, the direction of its children. That is not the orientation of the screen."
      ],
      [
       "Service",
       "A service has no user interface, so the direction of the screen does not concern it."
      ],
      [
       "none of the mentioned",
       "The activity element really has this attribute, so there is a right choice."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What is android view group?",
     "o": [
      [
       "layouts",
       "Layouts are subclasses of ViewGroup, so this names its children and does not say what it is. The sheet does not accept it."
      ],
      [
       "intents",
       "Intents are messages between components and are not part of the view tree."
      ],
      [
       "layouts and intents",
       "Intents have no relation to ViewGroup, so a choice that contains them is wrong."
      ],
      [
       "collection of views and other child views",
       "Correct. The slide: a ViewGroup is multiple views combined together, and it may hold other ViewGroups."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Identify the layout in which Android arranges its children into rows and columns",
     "o": [
      [
       "FrameLayout",
       "A frame is a placeholder made to display a single view."
      ],
      [
       "LinearLayout",
       "Linear has one direction only: a single row or a single column."
      ],
      [
       "TableLayout",
       "Correct. A table layout organizes its children into rows and columns."
      ],
      [
       "none of the mentioned",
       "TableLayout does exactly this, so there is a right choice."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What is the default value of the orientation attribute in LinearLayout?",
     "o": [
      [
       "horizontal",
       "Correct. If android:orientation is not written, the children are placed in a row."
      ],
      [
       "vertical",
       "Vertical must be written explicitly. Without it three wide widgets may leave the screen to the right."
      ],
      [
       "there is no default value of orientation attribute in LinearLayout",
       "There is one: the attribute can be left out and the layout still works, as a row."
      ],
      [
       "none of the mentioned",
       "Horizontal is the default and it is listed, so this choice is wrong."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "An attribute of linear layout with a default value = 0 and indicates the extra space allocated to the view",
     "o": [
      [
       "orientation",
       "Orientation is the direction of the children and its default is horizontal, not 0."
      ],
      [
       "weight",
       "Correct. android:layout_weight shares the extra space, and 0 means the view is not stretched."
      ],
      [
       "height",
       "Height must always be written and has no default. It gives the size, not a share of the extra space."
      ],
      [
       "width",
       "Width must always be written and has no default. It gives the size, not a share of the extra space."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Orientation of linear layout can be horizontal, vertical or diagonal",
     "o": [
      [
       "True",
       "There is no diagonal value. The property accepts only horizontal and vertical."
      ],
      [
       "False",
       "Correct. Only horizontal (rows) and vertical (columns) exist."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "All widgets inside a linear layout must include width and height attributes",
     "o": [
      [
       "True",
       "Correct. The slide says must: android:layout_width and android:layout_height for every widget."
      ],
      [
       "False",
       "Both attributes are required, even for a widget with no text such as an empty text box."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "match_parent is same as fill_parent indicating the widget will be as big as the enclosing parent",
     "o": [
      [
       "True",
       "Correct. fill_parent is the previous name of match_parent, and the meaning is the same."
      ],
      [
       "False",
       "Only the name changed. Both make the widget as big as its parent."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Gravity attribute in linear layout is used to indicate how a control will align on the screen",
     "o": [
      [
       "True",
       "Correct. This is the first sentence of the gravity slide."
      ],
      [
       "False",
       "The sentence is the slide text. The trap is another one: gravity is not the same as layout_gravity."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "The default value of gravity attribute in linear layout for a widget is right and top aligned",
     "o": [
      [
       "True",
       "Top is right but the side is wrong: the default side is left, not right."
      ],
      [
       "False",
       "Correct. By default widgets are left- and top-aligned."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "In the MVC figure, which arrow has the label \"Update Presentation\"?",
     "o": [
      [
       "from the View to the Model",
       "This arrow is labelled Get Data: the View reads what it has to show."
      ],
      [
       "from the Controller to the Model",
       "This arrow is labelled Update Data: the user did something and the data changes."
      ],
      [
       "from the Model to the Controller",
       "No arrow leaves the Model in the figure, because it knows nothing about the interface."
      ],
      [
       "from the Controller to the View",
       "Correct. The Controller tells the View to show the new state."
      ]
     ],
     "a": 3
    },
    {
     "q": "A TextView is wide, and its text must appear in the middle of its own box. Which attribute do you write?",
     "o": [
      [
       "android:gravity=\"center\"",
       "Correct. Gravity places the content inside the widget."
      ],
      [
       "android:layout_gravity=\"center\"",
       "This moves the whole box to the middle of the parent and leaves the text at the left of the box."
      ],
      [
       "android:layout_margin=\"center\"",
       "Margin takes a size such as 6dip, not a position, and it adds space outside the widget."
      ],
      [
       "android:orientation=\"center\"",
       "Orientation belongs to the layout and accepts only horizontal or vertical."
      ]
     ],
     "a": 0
    },
    {
     "q": "A vertical LinearLayout has 800 px of extra space. Its three children have weights 1, 1 and 2. How much extra space goes to the third child?",
     "o": [
      [
       "200 px",
       "This is the share of a child with weight 1: 800 x 1/4."
      ],
      [
       "267 px",
       "This divides 800 by three children and ignores the weights."
      ],
      [
       "400 px",
       "Correct. The share is 800 x 2 / (1 + 1 + 2) = 400."
      ],
      [
       "800 px",
       "This would happen only if the other two children had weight 0."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which unit does the book recommend for text sizes?",
     "o": [
      [
       "dp",
       "dp is right for widths, heights and margins, but it ignores the font size chosen by the user."
      ],
      [
       "sp",
       "Correct. sp is scaled by the font preference of the user, which supports accessibility."
      ],
      [
       "px",
       "px is an actual screen pixel, so the text would look different on every density."
      ],
      [
       "pt",
       "pt is 1/72 of an inch of the physical screen, and the book says it is not recommended."
      ]
     ],
     "a": 1
    },
    {
     "q": "The ....... class is the parent class of layouts in Android",
     "o": [
      [
       "Component",
       "Component is a general word for the parts of an app such as activities. It is not the class that layouts extend."
      ],
      [
       "View",
       "View is the parent class of the widgets. Layouts reach it only indirectly, because ViewGroup extends View."
      ],
      [
       "ViewGroup",
       "Correct. The slide: the ViewGroup is the base (parent) class for layouts, which are invisible containers."
      ],
      [
       "Widget",
       "Widgets such as Button and TextView are placed inside a layout. A layout does not inherit from them."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "All layout classes are subclasses of:",
     "o": [
      [
       "android.view.ViewGroup",
       "Correct. <code>ViewGroup</code> is the base class of all layouts: an invisible container that holds other views. (L3, The ViewGroup Class) The revision sheet of the doctors has the same question with this answer. ViewGroup itself extends View, so the direct and expected parent is ViewGroup."
      ],
      [
       "android.view.View",
       "View is the base class of widgets such as Button and TextView. Layouts reach it only indirectly, through ViewGroup."
      ],
      [
       "android.widget",
       "android.widget is a package that contains classes, it is not a class, so nothing can be its subclass."
      ],
      [
       "None of the mentioned",
       "The first choice is exactly what the slide says about layouts, so 'none' is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "wrap_content indicates the widget should just fill up its natural space.",
     "o": [
      [
       "True",
       "Correct. <code>wrap_content</code> makes the widget just as big as its content needs. <code>match_parent</code> takes all the space of the parent. (L3, Fill Model)"
      ],
      [
       "False",
       "Filling the whole parent is match_parent (old name fill_parent), not wrap_content."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": ".... is the parent class of all widgets.",
     "o": [
      [
       "Layout",
       "Layouts are containers and are built on ViewGroup. Widgets do not inherit from them."
      ],
      [
       "Activity",
       "An activity is a component that shows a screen. Widgets are placed in it, they do not inherit from it."
      ],
      [
       "View",
       "Correct. <code>View</code> is the base class for widgets such as TextView, EditText and Button. It occupies a rectangular area and is responsible for drawing and event handling. (L3, The View Class)"
      ],
      [
       "None of the mentioned",
       "View is exactly the base class named in the slide, so 'none' is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "The following is not a type of Layout:",
     "o": [
      [
       "Linear",
       "LinearLayout is a real layout: it puts its children in one horizontal or vertical row."
      ],
      [
       "Table",
       "TableLayout is a real layout: it organizes its children into rows and columns."
      ],
      [
       "XML",
       "Correct. XML is the <b>language</b> used to write the layout file. Linear, Relative and Table are the common layouts. (L3, Common Layouts) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "None of the mentioned",
       "XML is clearly not a layout type, so there is a correct choice and 'none' is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "android:gravity is same as android:layout_gravity.",
     "o": [
      [
       "True",
       "They work on two different things: the text inside the button and the position of the button."
      ],
      [
       "False",
       "Correct. <code>android:gravity</code> aligns the content <b>inside</b> the widget. <code>android:layout_gravity</code> places the widget itself <b>inside its parent</b>. (L3, Linear Layout: Gravity) The revision sheet of the doctors has the same question with this answer."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The MVC is a software design pattern whose goal is to separate user interface, business & input logic.",
     "o": [
      [
       "True",
       "Correct. This is the definition in the slide: Model for the data, View for the interface and Controller between them. (L3, What is MVC?)"
      ],
      [
       "False",
       "The sentence is the slide definition in a shorter form, so nothing in it is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "A linear layout is a ViewGroup that allows you to position elements relative to each other.",
     "o": [
      [
       "True",
       "The words 'relative to each other' describe RelativeLayout, not LinearLayout."
      ],
      [
       "False",
       "Correct. That is the <b>relative</b> layout. A linear layout puts its children in one horizontal or vertical row. (L3, Common Layouts)"
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Summer"
    }
   ]
  },
  {
   "n": 4,
   "title": "GUI in Android 2: Widgets, Listeners and Fragments",
   "notes": [
    {
     "h": "The UI components of Android",
     "pts": [
      "A <b>View is a superclass for all the UI components</b>. The slide lists the twelve components of the table.",
      "<b>CheckBox or RadioButton?</b> CheckBox: <b>several</b> options may be selected. RadioButtons inside a RadioGroup: <b>only one</b>.",
      "<b>A radio button cannot be unchecked once it is checked by the user</b> (True in both sheets). Clicking it again does nothing; it is cleared only when another button of the same group is selected.",
      "<b>Spinner</b> also selects one option, but as a drop-down list, so it saves space. <b>Switch</b> has two states, on and off."
     ],
     "table": [
      [
       "Component",
       "What it is for"
      ],
      [
       "TextView",
       "to add some text in the application"
      ],
      [
       "EditText",
       "to take some input from the users"
      ],
      [
       "ImageView",
       "to add some image in the application"
      ],
      [
       "ProgressBar",
       "to show the progress of something, e.g. the loading screen"
      ],
      [
       "Button",
       "to trigger some action on the click: start a new activity or something else"
      ],
      [
       "ImageButton",
       "to make a clickable image"
      ],
      [
       "CheckBox",
       "to select some options out of many available options"
      ],
      [
       "DatePicker",
       "to select some particular date"
      ],
      [
       "RadioGroup",
       "holds RadioButton elements for selecting one option"
      ],
      [
       "RatingBar",
       "to get the rating from the user"
      ],
      [
       "Switch",
       "to turn an option on or off"
      ],
      [
       "Spinner",
       "a drop-down menu for selecting one option"
      ]
     ],
     "fig": [
      "mo-4-choose"
     ],
     "figAt": {
      "mo-4-choose": 3
     },
     "figH": {
      "mo-4-choose": "Four ways to choose: try to uncheck the radio button"
     }
    },
    {
     "h": "TextView and EditText",
     "pts": [
      "<b>A label is called in Android a TextView.</b> TextViews are typically used for output, to display a caption.",
      "TextViews are <b>not editable</b>, therefore they take <b>no input</b>.",
      "The <b>EditText</b> (or <b>textBox</b>) widget is an <b>extension of TextView that allows updates</b>. The control configures itself to be <b>editable</b>, so \"EditText is non-editable by default\" is False.",
      "Important Java methods: <code>txtBox.setText(\"someValue\")</code> writes, <code>txtBox.getText().toString()</code> reads. <code>getText( )</code> alone does not return a String, that is why <code>toString( )</code> follows it ‡.",
      "The user types a <b>number as text</b> too. Convert it with <code>Integer.parseInt(s)</code> or <code>Double.parseDouble(s)</code> before calculating.",
      "Useful attributes (older slides): <code>android:hint</code> shows a grey hint in the empty box; <code>android:inputType=\"textCapWords|textAutoCorrect\"</code> gives capitals and spelling correction."
     ],
     "code": "txtBox.setText(\"someValue\");\n\nString s = txtBox.getText().toString();"
    },
    {
     "h": "Button",
     "pts": [
      "A <b>Button</b> widget allows the <b>simulation of a clicking action on a GUI</b>.",
      "<b>Button is a subclass of TextView.</b> Therefore formatting the face of a button is similar to the setting of a TextView: text, textColor, textSize, textStyle.",
      "<b>What the code draws:</b> a button 140dp wide in the middle of the screen (layout_gravity), its red bold text at the right side of the button (gravity), 20dp of space above it and 5dp of padding inside.",
      "<code>@string/button1_caption</code> is a reference to a text in <code>res/values/strings.xml</code>. In the colour <code>#ffff0000</code> the first two digits are the opacity, then red, green, blue ‡.",
      "Book: RadioButton and ToggleButton are button types too; CompoundButton is the subclass of Button they are built on."
     ],
     "code": "<Button\n  android:id=\"@+id/button1\"\n  android:layout_width=\"140dp\"\n  android:layout_height=\"wrap_content\"\n  android:layout_gravity=\"center\"\n  android:gravity=\"right\"\n  android:layout_marginTop=\"20dp\"\n  android:padding=\"5dp\"\n  android:text=\"@string/button1_caption\"\n  android:textColor=\"#ffff0000\"\n  android:textSize=\"20sp\"\n  android:textStyle=\"bold\" />"
    },
    {
     "h": "ImageView, ImageButton and icons",
     "pts": [
      "<b>ImageView</b> and <b>ImageButton</b> are two widgets that allow <b>embedding of images</b>. They are the image versions of TextView and Button, respectively.",
      "Each one takes an <code>android:src</code> or <code>android:background</code> attribute to specify the picture. The picture is usually a reference to a <b>drawable resource</b>: a jpg, gif, png, ... file in the drawable folder.",
      "<b>ImageButton is a subclass of ImageView.</b> It adds the standard Button behavior for responding to <b>click events</b>.",
      "<b>Sheet question:</b> \"What is Image view used to display?\" The answer is <b>image resource</b>. A clickable image is the ImageButton.",
      "The figure of the slide is a chain: Activity, then Layout, then ImageView, then image resource. The activity shows the layout, the layout holds the ImageView, the ImageView points to the resource.",
      "<code>scaleType=\"fitXY\"</code> stretches the picture to fill the given width and height, even if its proportions change ‡.",
      "<b>Icons</b> (older slides) are small images that represent your application or parts of it. They may appear in the home screen, launcher window, options menu, action bar, status bar, multi-tab interface, pop-up dialog boxes and list view."
     ],
     "code": "<ImageButton\n  android:id=\"@+id/myImageBtn1\"\n  android:layout_width=\"wrap_content\"\n  android:layout_height=\"wrap_content\"\n  android:src=\"@drawable/ic_launcher\" >\n</ImageButton>\n<ImageView\n  android:id=\"@+id/myImageView1\"\n  android:layout_width=\"150dp\"\n  android:layout_height=\"120dp\"\n  android:scaleType=\"fitXY\"\n  android:src=\"@drawable/flower1\" >\n</ImageView>"
    },
    {
     "h": "Attaching the layout to the Java code (older slides)",
     "pts": [
      "<b>\"Plumbing\":</b> you must connect the XML elements with equivalent <b>objects in your Java activity</b>. Then you can manipulate the UI with code.",
      "<b>Step 1:</b> <code>setContentView(R.layout.main)</code> loads the layout file <code>res/layout/main.xml</code>. It is written in <b>MainActivity.java</b>, inside <code>onCreate( )</code>.",
      "The sheets disagree here: the 2023/24 final revision sheet underlines <b>main.xml</b> for \"it is written in\", the midterm sheet of the same year underlines <b>MainActivity.java</b>. The second is right: it is a Java statement; main.xml is the file it loads.",
      "<b>Step 2:</b> <code>findViewById(R.id.myButton)</code> returns the widget with this id. The cast <code>(Button)</code> tells Java its type.",
      "<b>R</b> is a class automatically generated to keep track of the resources available to the application. <code>R.id</code> is the collection of widgets defined in the XML layout, <code>R.layout</code> the collection of layouts.",
      "Order matters: call <code>setContentView</code> <b>before</b> <code>findViewById</code>, otherwise there is no widget to find and the result is null ‡. The slide text also spells it findViewByID once; the real name ends in <b>Id</b> ‡."
     ],
     "code": "setContentView(R.layout.main);\n\nButton btn =\n    (Button) findViewById(R.id.myButton);",
     "fig": [
      "mo-4-plumb"
     ],
     "figAt": {
      "mo-4-plumb": 5
     },
     "figH": {
      "mo-4-plumb": "setContentView first, then findViewById"
     }
    },
    {
     "h": "Listeners: reacting to a click (older slides)",
     "pts": [
      "An <b>event listener</b> is an object that waits for an event on a view. The button gets it with <code>setOnClickListener( )</code>; when the user clicks, Android calls its method <code>onClick(View v)</code>.",
      "<b>Way 1, an anonymous class:</b> <code>new OnClickListener() { ... }</code> written in place. In the slide example each click writes the current date and time on the button.",
      "<b>Way 2, one listener for multiple buttons:</b> the activity <code>implements OnClickListener</code>, every button registers <code>this</code>, and <code>v.getId( )</code> tells which button was clicked.",
      "The slide of way 2 passes the number <code>1</code> as the duration. It is the value of <code>Toast.LENGTH_LONG</code>; the constant is clearer ‡.",
      "<b>Way 3, in XML:</b> <code>android:onClick=\"selectFragment\"</code> names a public method of the activity with one View parameter. The fragment example above uses it.",
      "<b>Exact names:</b> <code>OnClickListener</code> is the interface (inside the class View, so <code>View.OnClickListener</code>), <code>onClick( )</code> is the callback method. The summer 2023/24 final asks for the \"callback method invoked when a view is clicked\" and offers only <b>onClickListener</b>: choose it.",
      "<b>Views respond to the inputs of a user</b> (both sheets): the listener is attached to a view."
     ],
     "code": "// way 1: an anonymous class\nbtn.setOnClickListener(new OnClickListener() {\n  @Override\n  public void onClick(View v) {\n    updateTime();\n  }\n});\n\nprivate void updateTime() {\n  btn.setText(new Date().toString());\n}\n\n// way 2: the activity is the listener\npublic class MainActivity extends Activity\n    implements OnClickListener {\n  // in onCreate:\n  //   btnBegin.setOnClickListener(this);\n  //   btnExit.setOnClickListener(this);\n  @Override\n  public void onClick(View v) {\n    if (v.getId() == btnBegin.getId())\n      Toast.makeText(getApplicationContext(),\n        \"1-Begin\", Toast.LENGTH_LONG).show();\n    if (v.getId() == btnExit.getId())\n      Toast.makeText(getApplicationContext(),\n        \"2-Exit\", Toast.LENGTH_LONG).show();\n  }\n}",
     "fig": [
      "mo-4-listener"
     ],
     "figAt": {
      "mo-4-listener": 2
     },
     "figH": {
      "mo-4-listener": "One listener for two buttons: follow the click"
     }
    },
    {
     "h": "Toast: a short message",
     "pts": [
      "A <b>Toast</b> is a <b>class</b> that displays a message for a <b>short period of time</b>; the message then disappears by itself. The book: a tiny little text box that pops up at the bottom of the screen.",
      "<code>Toast.makeText( )</code> needs three parameters: <b>Context, Text, Duration</b>. The duration is <code>Toast.LENGTH_SHORT</code> or <code>Toast.LENGTH_LONG</code>.",
      "<b>Wrong key in the 2023/24 sheet:</b> it underlines \"Context, Activity, Duration\". The slides (login example) and the book both pass Context, <b>Text</b>, Duration.",
      "<code>makeText( )</code> only builds the toast. <b><code>show( )</code> displays it.</b> Forgetting <code>.show()</code> is the classic mistake: nothing appears.",
      "It does not stop the user and needs no \"OK\", unlike a dialog (book)."
     ],
     "code": "Toast.makeText(getApplicationContext(),\n    \"Hello toast!\",\n    Toast.LENGTH_SHORT).show();",
     "fig": [
      "mo-4-toast"
     ],
     "figAt": {
      "mo-4-toast": 3
     },
     "figH": {
      "mo-4-toast": "makeText builds, show displays"
     }
    },
    {
     "h": "Full example: the login screen (older slides)",
     "pts": [
      "A simple login screen holds a <b>label (TextView), a textBox (EditText) and a Button</b>.",
      "The Java part follows <b>five steps</b>: (1) declare the widget variables, (2) <code>setContentView</code>, (3) bind each variable with <code>findViewById</code>, (4) attach the listener, (5) in <code>onClick</code> read the text and react.",
      "<b>Trace, the user types Omar:</b> the condition is false, the label stays the same, one toast \"Bienvenido Omar\" (welcome) appears.",
      "<b>Trace, the user types Maria Macarena:</b> <code>compareTo</code> gives 0, the label becomes \"OK, please wait...\" and the toast is shown <b>twice</b>, because the second <code>makeText</code> stands after the if and not in an else ‡.",
      "<code>compareTo(...) == 0</code> means \"the two strings are equal\", exactly like <code>equals( )</code>. Never compare strings with <code>==</code>."
     ],
     "code": "<LinearLayout ...\n  android:orientation=\"vertical\" >\n  <TextView\n    android:id=\"@+id/textView1\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"wrap_content\"\n    android:text=\" ACME Corporation-Login \" />\n  <EditText\n    android:id=\"@+id/txtUserName\"\n    android:layout_width=\"fill_parent\"\n    android:layout_height=\"wrap_content\"\n    android:inputType=\n      \"textCapWords|textAutoCorrect\"\n    android:hint=\n      \"Enter your First and Last name\"\n    android:textSize=\"18sp\" >\n    <requestFocus />\n  </EditText>\n  <Button\n    android:id=\"@+id/button1\"\n    android:layout_width=\"82dp\"\n    android:layout_height=\"wrap_content\"\n    android:text=\"Login\" />\n</LinearLayout>\n\n// MainActivity.java\npublic class MainActivity extends Activity {\n  TextView labelUserName;\n  EditText txtUserName;\n  Button btnBegin;\n\n  @Override\n  public void onCreate(Bundle state) {\n    super.onCreate(state);\n    setContentView(R.layout.main);\n    labelUserName =\n      (TextView) findViewById(R.id.textView1);\n    txtUserName =\n      (EditText) findViewById(R.id.txtUserName);\n    btnBegin =\n      (Button) findViewById(R.id.button1);\n    btnBegin.setOnClickListener(\n        new OnClickListener() {\n      @Override\n      public void onClick(View v) {\n        String userName =\n          txtUserName.getText().toString();\n        if (userName.compareTo(\n              \"Maria Macarena\") == 0) {\n          labelUserName.setText(\n            \"OK, please wait...\");\n          Toast.makeText(\n            getApplicationContext(),\n            \"Bienvenido \" + userName,\n            Toast.LENGTH_SHORT).show();\n        }\n        Toast.makeText(\n          getApplicationContext(),\n          \"Bienvenido \" + userName,\n          Toast.LENGTH_SHORT).show();\n      }\n    });\n  }\n}",
     "fig": [
      "mo-4-login"
     ],
     "figAt": {
      "mo-4-login": 3
     },
     "figH": {
      "mo-4-login": "The login example, line by line"
     }
    },
    {
     "h": "\"Your turn\" solved: converter, calculator, sum",
     "pts": [
      "The older slides ask you to build (1) a <b>converter</b> (cm into inches, kilometers into miles, ...) and (2) a <b>simple calculator</b> with text boxes and buttons. They give no solution; this one is ours.",
      "<b>Converter:</b> 1 inch = 2.54 cm, so divide by 2.54. Input 25.4 gives \"10.0 in\". For kilometers into miles divide by 1.609 ‡.",
      "<b>Calculator:</b> the four buttons share one listener. With 12 and 5 the results are 17.0, 7.0, 60.0 and 2.4.",
      "<b>Sum of two numbers</b> (book): two EditTexts and one Button in a RelativeLayout; the click shows the sum in a <b>Toast</b>. <code>String.valueOf(sum)</code> is needed because the toast text must be text, not an int.",
      "The pattern is always the same: <b>read the text, convert it, calculate, show the result</b>. An empty or non-numeric box makes <code>parseInt</code> throw a NumberFormatException ‡."
     ],
     "code": "// 1. Converter: cm into inches\npublic void onClick(View v) {\n  String s = edtCm.getText().toString();\n  double cm = Double.parseDouble(s);\n  double inches = cm / 2.54;\n  txtResult.setText(inches + \" in\");\n}\n\n// 2. Simple calculator, one listener\npublic void onClick(View v) {\n  double a = Double.parseDouble(\n      edt1.getText().toString());\n  double b = Double.parseDouble(\n      edt2.getText().toString());\n  double r = 0;\n  if (v.getId() == R.id.btnAdd) r = a + b;\n  if (v.getId() == R.id.btnSub) r = a - b;\n  if (v.getId() == R.id.btnMul) r = a * b;\n  if (v.getId() == R.id.btnDiv) r = a / b;\n  txtResult.setText(\"Result = \" + r);\n}\n\n// 3. Book: sum of two numbers in a Toast\npublic void onClick(View view) {\n  String v1 = edittext1.getText().toString();\n  String v2 = edittext2.getText().toString();\n  int a = Integer.parseInt(v1);\n  int b = Integer.parseInt(v2);\n  int sum = a + b;\n  Toast.makeText(getApplicationContext(),\n      String.valueOf(sum),\n      Toast.LENGTH_LONG).show();\n}",
     "fig": [
      "mo-4-calc"
     ],
     "figAt": {
      "mo-4-calc": 4
     },
     "figH": {
      "mo-4-calc": "Read, convert, calculate, show"
     }
    },
    {
     "h": "Action bar, menus, dialogs, notifications (book)",
     "pts": [
      "<b>Which message should I use?</b> Toast: quick feedback. Dialog: the user must answer. Notification: the user may be outside the app.",
      "An options menu is inflated in <code>onCreateOptionsMenu( )</code>; the selected item arrives in <code>onOptionsItemSelected( )</code>, usually a <code>switch</code> on <code>item.getItemId( )</code>, which returns true when the event was handled.",
      "A <b>DialogFragment</b> is a fragment that displays as a modal dialog above the activity. It has its own lifecycle, so the dialog is not lost when the phone is rotated.",
      "When a notification is clicked it sends a <b>PendingIntent</b>, which usually opens the application."
     ],
     "table": [
      [
       "Element",
       "What it is",
       "Key names"
      ],
      [
       "Action bar (app bar)",
       "the \"header\" of the app: a dedicated space for navigation and interaction",
       "getSupportActionBar( )"
      ],
      [
       "Options menu",
       "a set of items that appear in the action bar; defined as an XML menu resource with item elements",
       "onCreateOptionsMenu( ), onOptionsItemSelected( )"
      ],
      [
       "Context menu",
       "pops up when the user long-presses an element",
       "registerForContextMenu( ), onCreateContextMenu( )"
      ],
      [
       "Dialog",
       "a pop-up modal that asks for a decision or gives information; it does not fill the screen",
       "AlertDialog.Builder: setTitle, setMessage, setPositiveButton, create, show"
      ],
      [
       "Toast",
       "a small pop-up message that needs no answer",
       "Toast.makeText(...).show( )"
      ],
      [
       "Notification",
       "a view in the notification area, seen even when outside the app",
       "NotificationCompat.Builder, NotificationManager, notify( )"
      ]
     ]
    },
    {
     "h": "Fragments: definition",
     "pts": [
      "A <b>fragment</b>, also known as <b>mini activity</b>, represents a <b>reusable portion of your app's UI</b>.",
      "A fragment <b>defines and manages its own layout, has its own lifecycle, and can handle its own input events</b>. This sentence came in the finals.",
      "Fragments <b>can't live on their own</b>. They must be <b>hosted by an activity or another fragment</b>. The fragment's view hierarchy becomes part of, or attaches to, the host's view hierarchy.",
      "Fragments introduce <b>modularity and reusability</b> into the UI of an activity by letting you divide it into <b>discrete chunks</b>.",
      "<b>Activity or fragment?</b> Activities are an ideal place for <b>global elements</b> around the user interface, such as a navigation drawer. Fragments are better suited to define and manage the UI of <b>a single screen or portion of a screen</b>.",
      "You can use <b>multiple instances of the same fragment class</b> within the same activity, in multiple activities, or even as a child of another fragment."
     ]
    },
    {
     "h": "Fragments: screen sizes, runtime changes, lifecycle",
     "pts": [
      "Managing these variations in the activity is unwieldy, so they are separated: <b>the activity displays the correct navigation UI, the fragment displays the list with the proper layout</b>.",
      "<b>The figure:</b> on a tablet the two fragments stand beside each other in one activity. On a handset there is no room, so each one gets its own activity. The same two fragment classes are reused.",
      "<b>Runtime:</b> while the activity is in the <b>STARTED</b> lifecycle state or higher, fragments can be <b>added, replaced, or removed</b>.",
      "A record of these changes can be kept in a <b>back stack that is managed by the activity</b>, so that the changes can be reversed.",
      "<b>Lifecycle:</b> it is closely related to the life cycle of the host activity. The slide and the sheet: \"when the activity is paused, all the fragments available in the activity will also be stopped\". The book is more exact: activity <b>paused</b>, fragment paused; activity <b>destroyed</b>, fragment destroyed ‡."
     ],
     "table": [
      [
       "",
       "Larger screen (tablet)",
       "Smaller screen (handset)"
      ],
      [
       "Navigation",
       "static navigation drawer",
       "bottom navigation bar"
      ],
      [
       "List",
       "grid layout",
       "linear layout"
      ],
      [
       "Figure of the slide",
       "Activity A contains Fragment A and Fragment B; selecting an item updates Fragment B",
       "Activity A contains Fragment A; selecting an item starts Activity B, which contains Fragment B"
      ]
     ],
     "fig": [
      "mo-4-screens"
     ],
     "figAt": {
      "mo-4-screens": 1
     },
     "figH": {
      "mo-4-screens": "The same two fragments on a tablet and a handset"
     }
    },
    {
     "h": "Fragment callbacks and types (book)",
     "pts": [
      "The lifecycle is very similar to the lifecycle of the activity, with a few <b>additional steps</b>: <code>onAttach</code>, <code>onCreateView</code>, <code>onDestroyView</code>, <code>onDetach</code>.",
      "They come in <b>mirrored pairs</b>: onAttach with onDetach, onCreateView with onDestroyView.",
      "<b>Three types of fragments:</b> (1) <b>single frame</b> fragments: hand-held devices, only one fragment is shown as a view; (2) <b>list</b> fragments: have a special list view; (3) <b>fragments transaction</b>: move from one fragment to another."
     ],
     "table": [
      [
       "Callback",
       "When it is called"
      ],
      [
       "onAttach( )",
       "the fragment is first associated with (added to) an activity"
      ],
      [
       "onCreate( )",
       "initialize data that must be kept, not the views"
      ],
      [
       "onCreateView( )",
       "the user interface of the fragment is about to be drawn; it returns the view"
      ],
      [
       "onStart( )",
       "the fragment gets visible"
      ],
      [
       "onResume( )",
       "the fragment becomes active"
      ],
      [
       "onPause( )",
       "first indication that the user is leaving; commit changes here"
      ],
      [
       "onStop( )",
       "the fragment is going to be stopped"
      ],
      [
       "onDestroyView( )",
       "the view of the fragment is being removed"
      ],
      [
       "onDestroy( )",
       "final clean up; not guaranteed to be called"
      ],
      [
       "onDetach( )",
       "the fragment is removed from the activity"
      ]
     ]
    },
    {
     "h": "Adding fragments: static or dynamic",
     "pts": [
      "There are <b>two ways</b> to add fragments to an app: <b>statically and dynamically</b>.",
      "<b>Static:</b> explicitly mention the fragment in the XML file of the activity. <b>This type cannot be replaced during the run time</b> (asked in the finals 2025/26 and 2024/25).",
      "<b>Dynamic:</b> the class <code>FragmentManager</code> embeds fragments with activities and enables the <b>addition, deletion, or replacement</b> of fragments at run time.",
      "Almost all Android apps use the dynamic addition, because it improves the <b>user experience</b>."
     ],
     "table": [
      [
       "",
       "Statically",
       "Dynamically"
      ],
      [
       "Where",
       "mentioned explicitly in the XML file of the activity (the fragment element)",
       "in Java, with the class FragmentManager"
      ],
      [
       "At run time",
       "cannot be replaced",
       "can be added, deleted or replaced"
      ],
      [
       "Used by",
       "fixed parts of a screen",
       "almost all Android apps, as it improves the user experience"
      ]
     ]
    },
    {
     "h": "How to create two fragments in Android Studio: 5 steps",
     "pts": [
      "<b>The idea before the steps:</b> decide how many fragments you want, write a class that <b>extends Fragment</b> for each one, create a <b>layout file</b> for each one, then modify the <b>activity</b> to define the logic of replacing them.",
      "<b>Step 1: create a new project.</b> File, New, New Project; choose Empty activity; language Java; select the minimum SDK.",
      "<b>Step 2: activity_main.xml.</b> A heading (TextView), <b>two buttons</b> to switch between the fragments, and the <code>&lt;fragment&gt;</code> element: the area in which the fragments are displayed. Its <code>android:name</code> is the class shown first (FragmentOne).",
      "<b>Step 3: the two fragment classes.</b> They contain only <code>onCreateView( )</code>, which <b>inflates the UI of the fragment and returns the root of the fragment layout</b>. If the fragment does not have any UI, it returns <b>null</b>.",
      "<b>Step 4: a layout for each fragment.</b> Two Layout Resource Files; each displays a text and has a different background color (#5C52CC57 green, #5C3473A6 blue) to differentiate their area.",
      "<b>Step 5: MainActivity.java.</b> <code>selectFragment( )</code> creates the right fragment object, then <b>FragmentManager, beginTransaction( ), replace( ), commit( )</b>. Without <code>commit( )</code> the change is not effective.",
      "<b>Trace:</b> click button2: the view is not button1, so <code>fr</code> is a FragmentTwo and it replaces the content of <code>fragment_section</code>. Click button1: FragmentOne comes back.",
      "Do not be confused: this example writes a <code>&lt;fragment&gt;</code> in XML <b>and</b> replaces by code, although the lecture says a static fragment cannot be replaced. For the exam keep the rule: <b>static = cannot be replaced</b>. In new apps the replaceable area is an empty container such as FrameLayout or FragmentContainerView, with the androidx Fragment classes ‡."
     ],
     "code": "<!-- activity_main.xml, after two buttons with\n     android:onClick=\"selectFragment\" -->\n<fragment\n  android:id=\"@+id/fragment_section\"\n  android:name=\n    \"com.example.fragments_backup.FragmentOne\"\n  android:layout_width=\"match_parent\"\n  android:layout_height=\"match_parent\"\n  tools:layout=\"@layout/fragment_one\" />\n\n// FragmentOne.java (FragmentTwo is the same\n// with R.layout.fragment_two)\npublic class FragmentOne extends Fragment {\n  @Override\n  public View onCreateView(\n      LayoutInflater inflater,\n      ViewGroup container,\n      Bundle savedInstanceState) {\n    return inflater.inflate(\n      R.layout.fragment_one, container, false);\n  }\n}\n\n// MainActivity.java\npublic void selectFragment(View view) {\n  Fragment fr;\n  if (view == findViewById(R.id.button1)) {\n    fr = new FragmentOne();\n  } else {\n    fr = new FragmentTwo();\n  }\n  FragmentManager fm = getFragmentManager();\n  FragmentTransaction fragmentTransaction =\n      fm.beginTransaction();\n  fragmentTransaction.replace(\n      R.id.fragment_section, fr);\n  fragmentTransaction.commit();\n}",
     "fig": [
      "mo-4-swap"
     ],
     "figAt": {
      "mo-4-swap": 6
     },
     "figH": {
      "mo-4-swap": "The transaction, with and without commit"
     }
    },
    {
     "h": "Event listener against broadcast receiver",
     "pts": [
      "The final 2025/26 asked this comparison (6 marks). No slide has the table ready; it is built from the listener slides here and from Lecture 7, which has the details of receivers.",
      "<b>Common point:</b> both wait for an event and then run a <b>callback method</b>.",
      "<b>Main difference in one line:</b> a listener hears the <b>user on one view</b>; a receiver hears <b>the system and other apps</b>."
     ],
     "table": [
      [
       "",
       "Event listener",
       "Broadcast receiver"
      ],
      [
       "What it is",
       "an interface attached to a view, e.g. View.OnClickListener",
       "a core component, a class that extends BroadcastReceiver"
      ],
      [
       "Waits for",
       "an action of the user on one widget (a click)",
       "system or app broadcasts (intents): low battery, boot completed"
      ],
      [
       "Method called",
       "onClick(View v)",
       "onReceive(Context, Intent)"
      ],
      [
       "Registration",
       "in code: setOnClickListener( )",
       "in the manifest (static) or registerReceiver( ) (dynamic)"
      ],
      [
       "Scope",
       "inside the activity that shows the view ‡",
       "messages from the system and from other applications"
      ],
      [
       "App closed",
       "does not work, the view does not exist ‡",
       "the static type still works"
      ],
      [
       "User interface",
       "belongs to a view on the screen",
       "has none"
      ]
     ],
     "fig": [
      "mo-4-hear"
     ],
     "figAt": {
      "mo-4-hear": 2
     },
     "figH": {
      "mo-4-hear": "Who hears it: the listener or the receiver?"
     }
    }
   ],
   "cards": [
    [
     "TextView and EditText",
     "TextView: a label. Displays a caption, not editable, takes no input.\nEditText (textBox): an extension of TextView that allows updates, editable by default."
    ],
    [
     "Read and write a text box in Java",
     "txtBox.setText(\"someValue\")\ntxtBox.getText().toString()"
    ],
    [
     "Button: parent class and purpose",
     "A subclass of TextView. It allows the simulation of a clicking action on a GUI."
    ],
    [
     "ImageView against ImageButton",
     "ImageView displays an image resource (android:src, drawable).\nImageButton is a subclass of ImageView that also responds to click events."
    ],
    [
     "CheckBox, RadioGroup, Spinner, Switch",
     "CheckBox: several options out of many.\nRadioGroup of RadioButtons: one option.\nSpinner: drop-down menu, one option.\nSwitch: turn an option on or off."
    ],
    [
     "Can the user uncheck a radio button by clicking it again?",
     "No. It is cleared only when another button of the same RadioGroup is selected."
    ],
    [
     "setContentView(R.layout.main): what and where?",
     "Loads the layout file res/layout/main.xml. It is written in MainActivity.java, inside onCreate( )."
    ],
    [
     "findViewById and R",
     "findViewById(R.id.x) returns the widget with the id x. R is a class generated automatically to keep track of the resources."
    ],
    [
     "How do you attach a click listener?",
     "btn.setOnClickListener(new OnClickListener() { public void onClick(View v) { ... } });"
    ],
    [
     "One listener for several buttons",
     "The activity implements OnClickListener, each button registers this, and onClick uses v.getId( ) to know which one was clicked."
    ],
    [
     "What is a Toast?",
     "A class that displays a message for a short period of time, then the message disappears by itself."
    ],
    [
     "Toast.makeText: parameters, and the method that displays it",
     "Context, Text, Duration (Toast.LENGTH_SHORT or Toast.LENGTH_LONG). Then show( )."
    ],
    [
     "What is a fragment?",
     "Also known as mini activity: a reusable portion of the app's UI. It defines and manages its own layout, has its own lifecycle, and can handle its own input events."
    ],
    [
     "Who can host a fragment?",
     "An activity or another fragment. A fragment can't live on its own."
    ],
    [
     "Two ways to add a fragment",
     "Statically: mentioned in the XML file of the activity, cannot be replaced at run time.\nDynamically: with FragmentManager, can be added, deleted or replaced at run time."
    ],
    [
     "Fragment and activity lifecycle",
     "Closely related: when the activity is paused, all its fragments are stopped too (slide wording)."
    ],
    [
     "What does onCreateView( ) of a fragment do?",
     "It inflates the UI of the fragment and returns the root of the fragment layout. Without a UI it returns null."
    ],
    [
     "Replace a fragment: the four calls",
     "1. getFragmentManager( )\n2. beginTransaction( )\n3. replace(containerId, fragment)\n4. commit( )"
    ],
    [
     "Extra fragment callbacks (book)",
     "onAttach and onDetach, onCreateView and onDestroyView."
    ],
    [
     "Listener against receiver",
     "Listener: attached to a view, waits for the user, onClick( ).\nReceiver: a component, waits for system or app broadcasts, onReceive( )."
    ]
   ],
   "qa": [
    [
     "What is a fragment in Android? Describe the way it works.",
     "A fragment, also known as mini activity, represents a reusable portion of the app's UI. It defines and manages its own layout, has its own lifecycle, and can handle its own input events.\nHow it works:\n- It can't live on its own. It must be hosted by an activity or another fragment, and its view hierarchy becomes part of the host's view hierarchy.\n- It introduces modularity and reusability by dividing the UI into discrete chunks. Activities hold global elements such as a navigation drawer; fragments define the UI of a single screen or portion of a screen.\n- Its life cycle is closely related to the host activity: when the activity is paused, all its fragments will also be stopped.\n- Multiple instances of the same fragment class can be used in the same activity, in multiple activities, or as a child of another fragment.",
     "Revision sheet 2024/25"
    ],
    [
     "Compare between static and dynamic fragments.",
     "Static: explicitly mentioned in the XML file of the activity. It cannot be replaced during the run time.\nDynamic: added from Java with the class FragmentManager, which enables the addition, deletion or replacement of fragments at run time.\nAlmost all Android apps use the dynamic way because it improves the user experience."
    ],
    [
     "State the steps to create two fragments in Android Studio.",
     "1. Create a new project: Empty activity, language Java, minimum SDK.\n2. activity_main.xml: add two buttons to switch between the fragments, and the fragment element, the area where they are displayed.\n3. Create two classes that extend Fragment. Each overrides onCreateView( ), which inflates the UI and returns the root of the layout.\n4. Create a layout resource file for each fragment, with a text and a different background color.\n5. MainActivity.java: define the click method. Create the right fragment, then FragmentManager, beginTransaction( ), replace( ), commit( )."
    ],
    [
     "How do you connect a button of the layout with Java code and make it respond to a click? Write the code.",
     "1. Show the layout: setContentView(R.layout.main);\n2. Get the button: Button btn = (Button) findViewById(R.id.myButton);\n3. Attach a listener:\nbtn.setOnClickListener(new OnClickListener() {\n  @Override\n  public void onClick(View v) {\n    // respond to the click\n  }\n});\nR is a class generated automatically that keeps track of the resources. onClick is the callback method that runs when the view is clicked."
    ],
    [
     "What is a Toast? Write a statement that displays one and explain its parameters.",
     "A Toast is a class that displays a message for a short period of time and then disappears.\nToast.makeText(getApplicationContext(), \"Hello toast!\", Toast.LENGTH_SHORT).show();\n1. Context: the application context.\n2. Text: the message.\n3. Duration: Toast.LENGTH_SHORT or Toast.LENGTH_LONG.\nshow( ) displays it on the screen; without it nothing appears."
    ],
    [
     "Compare between TextView, EditText and Button.",
     "TextView: a label for output; it displays a caption, is not editable and takes no input.\nEditText (textBox): an extension of TextView that allows updates; used for input; main methods setText( ) and getText( ).toString( ).\nButton: a subclass of TextView; it simulates a clicking action and triggers code through a click listener."
    ],
    [
     "Explain with the tablet and handset example why fragments are useful.",
     "Tablet: Activity A contains Fragment A (the list) and Fragment B (the details). Selecting an item updates Fragment B.\nHandset: Activity A contains only Fragment A. Selecting an item starts Activity B, which contains Fragment B.\nThe same two fragments are reused on both devices. The activity is responsible for the correct navigation UI, and the fragment displays the content with the proper layout. Managing all these variations inside one activity would be unwieldy."
    ],
    [
     "Your turn: implement a converter from cm into inches (the click method).",
     "public void onClick(View v) {\n  String s = edtCm.getText().toString();\n  double cm = Double.parseDouble(s);\n  double inches = cm / 2.54;\n  txtResult.setText(inches + \" in\");\n}\nExample: 25.4 gives 10.0 in.\nThe four steps: read the text, convert it to a number, calculate, show the result.",
     "Lecture example"
    ]
   ],
   "quiz": [
    {
     "q": "What responds to the inputs of a user?",
     "o": [
      [
       "fragments",
       "A fragment can hold views that receive input, but the slide gives drawing and event handling to the View class. The sheets accept only views."
      ],
      [
       "views",
       "Correct. A View is responsible for drawing and event handling, and listeners are attached to views."
      ],
      [
       "layouts",
       "A layout is an invisible container that arranges the views; the user interacts with what is inside it."
      ],
      [
       "intents",
       "An intent is a message between components. The user does not touch it."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "Where a user can insert input?",
     "o": [
      [
       "Text view",
       "A TextView is a label for output. It is not editable and takes no input."
      ],
      [
       "button",
       "A button is clicked to trigger an action, nothing can be typed in it."
      ],
      [
       "image view",
       "An ImageView only displays a picture from the drawable resources."
      ],
      [
       "edit text",
       "Correct. EditText is the text box that takes input from the users."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "What is Image view used to display?",
     "o": [
      [
       "text label",
       "A text label is displayed by a TextView."
      ],
      [
       "image resource",
       "Correct. ImageView shows a drawable resource that is given in android:src."
      ],
      [
       "clickable image",
       "A clickable image is the job of ImageButton, the subclass of ImageView."
      ],
      [
       "performs action",
       "Performing an action on a click is the job of a Button or ImageButton, and it is not something to display."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "A component that introduces modularity and reusability into UI of an activity",
     "o": [
      [
       "intent",
       "An intent carries messages between components and does not divide the UI."
      ],
      [
       "broadcast receiver",
       "A receiver responds to broadcast messages and has no user interface."
      ],
      [
       "fragment",
       "Correct. Fragments divide the UI into discrete chunks that can be reused."
      ],
      [
       "service",
       "A service works in the background without a user interface."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Which of the following class in android displays information for a short period of time and disappears after some time?",
     "o": [
      [
       "log class",
       "Log writes messages for the developer in Logcat; the user never sees them."
      ],
      [
       "toast class",
       "Correct. A Toast pops up for a short time and disappears by itself."
      ],
      [
       "makeTest class",
       "No such class exists. The name imitates makeText, which is a method of Toast."
      ],
      [
       "none of the mentioned",
       "The Toast class does exactly this, so there is a right choice."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Which of the following listener can be used to perform onClick event of a button?",
     "o": [
      [
       "Button.onClickListener",
       "The interface is declared inside the class View, so its name is written with View and not with Button."
      ],
      [
       "View.clickListener",
       "The word on is missing. No listener has this name."
      ],
      [
       "Button.clickListener",
       "Both parts are wrong: it belongs to View and its name starts with on."
      ],
      [
       "View.onClickListener",
       "Correct. In Java it is written View.OnClickListener with a capital O, and its method is onClick(View v)."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "We can use a Toast for the following purpose:",
     "o": [
      [
       "display a message on top of the screen",
       "The book says the toast pops up at the bottom of the screen, and its purpose is the short time, not the place."
      ],
      [
       "display a message for a short period of time",
       "Correct. The message appears for a moment and disappears without any action of the user."
      ],
      [
       "display a notification on the lock screen",
       "That is a notification, which is created with a notification builder and the NotificationManager."
      ],
      [
       "None of the mentioned",
       "The short message is exactly the purpose of a toast, so there is a right choice."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "<code>setContentView(R.layout.main)</code> is the statement to call the layout by an application, it is written in:",
     "o": [
      [
       "manifest.xml",
       "The manifest describes the components and permissions of the app and contains no Java statements."
      ],
      [
       "mainActivity.java",
       "Correct. It is a Java statement inside onCreate( ) of the activity. The final revision sheet underlines main.xml, but the midterm sheet of the same year underlines mainActivity.java, and that is right."
      ],
      [
       "main.xml",
       "This is the file that the statement loads (R.layout.main). XML cannot contain a Java call. The 2023/24 final sheet underlines it by mistake."
      ],
      [
       "service.java",
       "A service has no user interface, so it never sets a content view."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Toast is:",
     "o": [
      [
       "a class",
       "Correct. Toast is a class of the package android.widget; makeText and show are its methods."
      ],
      [
       "an Activity",
       "An activity is a full screen component declared in the manifest. A toast is only a small message."
      ],
      [
       "a method",
       "The methods are makeText( ) and show( ). They belong to the class Toast."
      ],
      [
       "a Layout",
       "A layout is a ViewGroup that arranges other views, a toast does not."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "The following method is used to display a Toast on the screen:",
     "o": [
      [
       "displayText( )",
       "The class Toast has no method with this name."
      ],
      [
       "show( )",
       "Correct. makeText( ) builds the toast, show( ) displays it."
      ],
      [
       "showText( )",
       "An invented name that mixes show( ) and makeText( )."
      ],
      [
       "showMessage( )",
       "The class Toast has no such method; the message is given to makeText( )."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What are the essential parameters for Toast.makeText method?",
     "o": [
      [
       "Context, Activity, Duration",
       "The 2023/24 sheet underlines this one, but it is a slip: there is no text to display, and an activity already is a context."
      ],
      [
       "View, Activity, Duration",
       "The first parameter is a Context, and again the text is missing."
      ],
      [
       "Context, Text, Duration",
       "Correct. The slides write makeText(getApplicationContext(), \"Bienvenido \" + userName, Toast.LENGTH_SHORT), and the book makeText(context, text, duration)."
      ],
      [
       "Context, Activity, Resource",
       "Text and duration are both missing, so nothing could be displayed for any time."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Radio button cannot be unchecked once it is checked by the user",
     "o": [
      [
       "True",
       "Correct. Clicking it again does not clear it. Only selecting another button of the group does."
      ],
      [
       "False",
       "Unchecking by a second click is the behavior of a CheckBox, not of a RadioButton."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "A label in Android is called a TextView",
     "o": [
      [
       "True",
       "Correct. It displays a caption and is not editable."
      ],
      [
       "False",
       "The slide says it word for word. The editable box is EditText."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "textBox in Android is known as EditText",
     "o": [
      [
       "True",
       "Correct. The slide writes: the EditText (or textBox) widget."
      ],
      [
       "False",
       "The two names mean the same widget: the box where the user types."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "EditText is non-editable by default",
     "o": [
      [
       "True",
       "The non-editable one is TextView. EditText configures itself to be editable."
      ],
      [
       "False",
       "Correct. The control configures itself to be editable."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "A fragment has its own layout, lifecycle and input events, yet it must be hosted by an activity or another fragment",
     "o": [
      [
       "True",
       "Correct. It has all three of its own, but it can't live without a host."
      ],
      [
       "False",
       "Both halves of the sentence are in the slide: its own layout, lifecycle and events, and a host."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "There are two ways to create fragments in Android, statically and dynamically",
     "o": [
      [
       "True",
       "Correct. Statically in the XML of the activity, dynamically with FragmentManager."
      ],
      [
       "False",
       "The slide names exactly these two ways and no third one."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "Multiple instances of the same fragment class can be used in multiple activities",
     "o": [
      [
       "True",
       "Correct. They can also be used in the same activity, or as a child of another fragment."
      ],
      [
       "False",
       "A fragment class is reusable. It is not tied to one activity."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "A click calls the code below. What appears on the screen?<pre>Toast.makeText(\n  getApplicationContext(),\n  \"Saved\", Toast.LENGTH_LONG);</pre>",
     "o": [
      [
       "\"Saved\" for a long time",
       "This would need .show( ) at the end. The duration only says how long it would stay."
      ],
      [
       "\"Saved\" until the user clicks OK",
       "A toast never waits for an answer; that is the behavior of a dialog."
      ],
      [
       "The number 1, the value of LENGTH_LONG",
       "The duration is never displayed. The second parameter is the text."
      ],
      [
       "Nothing appears",
       "Correct. makeText( ) only builds the toast. Without show( ) it is never displayed."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which type of fragment does the class <code>FragmentManager</code> serve, and what does it allow?",
     "o": [
      [
       "Dynamic: add, delete or replace at run time",
       "Correct. It embeds fragments with activities while the app is running."
      ],
      [
       "Static: change the XML file at run time",
       "The XML file is fixed after the build, and a static fragment cannot be replaced."
      ],
      [
       "Static: give the fragment its own manifest",
       "A fragment has no manifest. It is hosted by an activity, which is declared there."
      ],
      [
       "Dynamic: run the fragment without a host",
       "No fragment can live on its own. It always needs an activity or another fragment."
      ]
     ],
     "a": 0
    },
    {
     "q": "The following Android component displays a part of an activity on the screen:",
     "o": [
      [
       "View",
       "A view is one drawn element such as a button. It has no lifecycle and is not called a part of an activity in the slides."
      ],
      [
       "Manifest",
       "The manifest is a configuration file that describes the app. It never appears on the screen."
      ],
      [
       "Intent",
       "An intent is a message between components. It draws nothing on the screen."
      ],
      [
       "Fragment",
       "Correct. A <b>fragment</b> (mini activity) is a reusable portion of the user interface. It is hosted by an activity and shows a part of its screen, with its own layout and lifecycle. (L4, Fragments)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "When you create a .... fragment, this type cannot be replaced during runtime:",
     "o": [
      [
       "Dynamic",
       "A dynamic fragment is added from Java with the FragmentManager, and it can be replaced while the app runs."
      ],
      [
       "Static",
       "Correct. A <b>static</b> fragment is written in the activity layout XML with the <code>&lt;fragment&gt;</code> tag, so it cannot be replaced at run time. (L4, Adding Fragments to Android App)"
      ],
      [
       "Dynamic or static (a or b is correct)",
       "The dynamic type can be replaced, so the two types are not equal and this choice is wrong."
      ],
      [
       "None of the mentioned",
       "The static type has exactly this limit in the slide, so 'none' is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "It defines and manages its own layout, lifecycle and can handle its own input events:",
     "o": [
      [
       "Service",
       "A service has its own lifecycle but no user interface, so it has no layout and no input events."
      ],
      [
       "Fragment",
       "Correct. This is the slide definition of a <b>fragment</b>: a reusable portion of the user interface with its own layout, its own lifecycle and its own input events. (L4, Fragments)"
      ],
      [
       "Intent",
       "An intent is a message object. It has neither a layout nor a lifecycle."
      ],
      [
       "View",
       "A view handles events, but it does not manage a layout and a lifecycle of its own."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "When you create a static fragment, it cannot be replaced at runtime.",
     "o": [
      [
       "True",
       "Correct. A static fragment is written in the activity layout file, so it stays for the whole run. To replace fragments you add them dynamically with the FragmentManager. (L4, Adding Fragments to Android App)"
      ],
      [
       "False",
       "Only dynamic fragments can be replaced while the app runs, and the sentence speaks about the static type."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which is the Java callback method invoked when a view is clicked?",
     "o": [
      [
       "onClickListener",
       "Correct. The view is given an <b>OnClickListener</b> and its <code>onClick(View v)</code> runs on the click. Exactly, onClick is the method and OnClickListener is the interface that holds it, but only the listener is offered. (L4, listeners) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "onClickDetector",
       "Android has no class or method with the name onClickDetector. It is an invented name."
      ],
      [
       "onTapListener",
       "Android has no onTapListener. A tap on a view is reported as a click."
      ],
      [
       "detector",
       "The word detector alone names nothing that can be attached to a view."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "A formatted label of text is displayed by ....",
     "o": [
      [
       "Button",
       "A button can carry text, but its purpose is to be clicked to run an action."
      ],
      [
       "Image view",
       "An ImageView shows a picture from the drawable folder, not text."
      ],
      [
       "Text view",
       "Correct. A <b>TextView</b> is a label: it shows text that the user cannot edit. (L4, Basic Widgets: Labels) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "Edit text",
       "An EditText is a box where the user types, so it is an input and not a label."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Summer"
    }
   ]
  },
  {
   "n": 5,
   "title": "Intents and Intent Filters",
   "notes": [
    {
     "h": "Activities work together: the main activity",
     "pts": [
      "An Android application could include <b>any number of activities</b>.",
      "Activities are <b>independent</b> of each other; however they usually <b>cooperate</b>, exchanging data and actions.",
      "Typically, one of the activities is designated as the <b>first one (main)</b>, presented to the user when the application is launched.",
      "From the older slides: an activity uses <code>setContentView(...)</code> to expose (usually) a <b>single UI</b>, from which a number of actions could be performed.",
      "So we need something that carries the request and the data from one component to another. That thing is the <b>intent</b>."
     ]
    },
    {
     "h": "What is an intent?",
     "pts": [
      "An <b>Android intent</b> is the <b>message that is passed between components</b> such as activities, content providers, broadcast receivers, services etc.",
      "It is generally used with the <code>startActivity( )</code> method to invoke an activity. (The slide adds \"broadcast receivers etc.\" to the same sentence; a receiver is reached with <code>sendBroadcast( )</code>, as the next slide says ‡.)",
      "<b>Moving from one activity to another</b> is accomplished by asking the current activity to <b>execute an intent</b>.",
      "From the book: we never create an activity ourselves with <code>new</code>. We send the operating system a message asking for the activity, and the system starts it. Intents are called the <b>interprocess communication protocol among activities</b> in the revision sheet."
     ]
    },
    {
     "h": "The three uses of intents",
     "pts": [
      "Learn the three uses with their three methods: this is the \"purpose of intents\" part of the essay. The slide writes <code>content.startActivity()</code>; the object is a <b>Context</b>, and inside an activity you just write <code>startActivity(intent)</code> ‡.",
      "With <code>startActivity( )</code> the system starts <b>a new activity or an existing one</b>. With <code>startService( )</code> we can also send a request to a service that already exists.",
      "The slide gives \"email or web browser opening\" as examples under the service point. Opening the email app or the browser shows a screen, so it is really done with <code>startActivity( )</code> ‡. A clear service example is downloading a file or playing music."
     ],
     "table": [
      [
       "Use",
       "Method that takes the intent",
       "Example"
      ],
      [
       "1. Starting an activity",
       "<code>startActivity( )</code>",
       "move from the first screen to the second"
      ],
      [
       "2. Starting a service",
       "<code>startService( )</code>",
       "start a file download in the background"
      ],
      [
       "3. Delivering a broadcast",
       "<code>sendBroadcast( )</code>",
       "the phone battery is low: Android passes a message to all applications"
      ]
     ],
     "fig": [
      "mo-5-uses"
     ],
     "figAt": {
      "mo-5-uses": 1
     },
     "figH": {
      "mo-5-uses": "Which method takes this intent?"
     }
    },
    {
     "h": "Figure: Android applications and activities",
     "pts": [
      "The figure shows several Android applications as stacked sheets. The front application holds a <b>Main Activity</b> and sub-activities: <b>Sub-Activity-1 ... Sub-Activity-n</b>.",
      "<b>intents</b>: arrows from the Main Activity down to the sub-activities. The main activity asks each of them to start.",
      "<b>results</b>: an arrow going back up from Sub-Activity-1 to the Main Activity. A sub-activity can return a result.",
      "<b>extras</b>: a box of things carried with the intent. This is the extra data that travels with the message. A two-way arrow also joins the sub-activities: they can call each other."
     ],
     "code": "        +-----------------+\n        |  Main Activity  |\n        +-----------------+\n   results ^    | intents    | intents\n           |    v            | + extras\n     +----------------+      |\n     | Sub-Activity-1 |      |\n     +----------------+      |\n            ^                |\n            v                v\n        +-----------------+\n        | Sub-Activity-n  |\n        +-----------------+",
     "fig": [
      "mo-5-figure"
     ],
     "figAt": {
      "mo-5-figure": 3
     },
     "figH": {
      "mo-5-figure": "The figure, arrow by arrow"
     }
    },
    {
     "h": "Type 1: explicit intents",
     "pts": [
      "An <b>explicit intent specifies the component</b>. In such case, the intent provides the <b>external class to be invoked</b>.",
      "You will typically use an explicit intent to start a component <b>in your own app</b>, because you <b>know the class name</b> of the activity or service you want to start.",
      "Examples: start a new activity within your app in response to a user action, or start a service to download a file in the background.",
      "The code above has two steps: (1) build the intent with <b>two arguments</b>, the current context (<code>this</code>) and the class to open; (2) pass it to <code>startActivity( )</code>. Building the intent alone opens nothing.",
      "The older slides write the same thing with <code>getApplicationContext()</code> as the first argument: <pre>Intent i = new Intent(\n    getApplicationContext(),\n    ActivityTwo.class);\nstartActivity(i);</pre>"
     ],
     "code": "Intent i = new Intent(this,\n    SecondActivity.class);\nstartActivity(i);",
     "fig": [
      "mo-5-open"
     ],
     "figAt": {
      "mo-5-open": 3
     },
     "figH": {
      "mo-5-open": "Does the second screen open?"
     }
    },
    {
     "h": "Full explicit example 1: the two XML layouts",
     "pts": [
      "The app has <b>four files</b>: two layouts (<code>activity_main.xml</code>, <code>activity_2.xml</code>) and two classes (<code>MainActivity.java</code>, <code>Activity2.java</code>). Above is the first layout.",
      "The layout is a <b>RelativeLayout</b> with a TextView in the centre (<code>layout_centerHorizontal</code> and <code>layout_centerVertical</code>) and a Button placed <b>below</b> it with <code>layout_below=\"@id/textView\"</code>.",
      "<code>activity_2.xml</code> is the same with three changes: <code>tools:context</code> ends with <code>Activity2</code>, the text is \"This is Second Activity\", and the button text is \"open activity 2\".",
      "The names on the buttons in the XML slides do not match the output picture, which shows \"Go To Second Activity\" and \"Go To Home Activity\". The picture has the better names: the button of the second screen goes <b>back</b> to the first ‡.",
      "Both activities must also be declared in <code>AndroidManifest.xml</code>. If the second one is not declared, it does not appear when you try to start it (Lecture 1)."
     ],
     "code": "<!-- activity_main.xml -->\n<RelativeLayout\n  xmlns:android=\"http://schemas.android.com/apk/res/android\"\n  xmlns:tools=\"http://schemas.android.com/tools\"\n  android:layout_width=\"match_parent\"\n  android:layout_height=\"match_parent\"\n  tools:context=\n    \"com.example.application.myapplication.MainActivity\">\n\n  <TextView\n    android:id=\"@+id/textView\"\n    android:layout_width=\"wrap_content\"\n    android:layout_height=\"wrap_content\"\n    android:layout_centerHorizontal=\"true\"\n    android:layout_centerVertical=\"true\"\n    android:text=\"This is First Activity\" />\n\n  <Button\n    android:id=\"@+id/button\"\n    android:layout_width=\"wrap_content\"\n    android:layout_height=\"wrap_content\"\n    android:layout_below=\"@id/textView\"\n    android:layout_centerHorizontal=\"true\"\n    android:text=\"GO TO OTHER ACTIVITY\" />\n</RelativeLayout>"
    },
    {
     "h": "Full explicit example 2: the two Java classes",
     "pts": [
      "<code>MainActivity</code> (above): <code>onCreate</code> shows the layout, finds the button by its id and gives it a listener. The click calls <code>openActivity2()</code>, which builds the explicit intent for <code>Activity2.class</code> and starts it.",
      "<code>Activity2</code> is the mirror image: <pre>setContentView(R.layout.activity_2);\n// the click calls openActivity1()\npublic void openActivity1() {\n  Intent intent = new Intent(this,\n      MainActivity.class);\n  startActivity(intent);\n}</pre>",
      "<b>Output:</b> the first screen says \"This is First Activity\". Press its button and \"This is Second Activity\" appears. Press the button there and the first screen appears again.",
      "The slide of <code>Activity2.java</code> imports only AppCompatActivity and Bundle. It also needs <code>android.content.Intent</code>, <code>android.view.View</code> and <code>android.widget.Button</code>, like MainActivity, or it does not compile ‡.",
      "Why a separate method <code>openActivity2()</code>? Inside the listener, <code>this</code> means the listener and not the activity. There you must write <code>MainActivity.this</code>, as the book does, or call a method of the activity, as the slide does ‡."
     ],
     "code": "public class MainActivity\n    extends AppCompatActivity {\n  private Button button;\n\n  @Override\n  protected void onCreate(\n      Bundle savedInstanceState) {\n    super.onCreate(savedInstanceState);\n    setContentView(R.layout.activity_main);\n\n    button = (Button)\n        findViewById(R.id.button);\n    button.setOnClickListener(\n        new View.OnClickListener() {\n      @Override\n      public void onClick(View v) {\n        openActivity2();\n      }\n    });\n  }\n\n  public void openActivity2() {\n    // Explicit Intent\n    Intent intent = new Intent(this,\n        Activity2.class);\n    startActivity(intent);\n  }\n}",
     "fig": [
      "mo-5-twoscreens"
     ],
     "figAt": {
      "mo-5-twoscreens": 2
     },
     "figH": {
      "mo-5-twoscreens": "One tap, from the listener to the second screen and back"
     }
    },
    {
     "h": "Type 2: implicit intents",
     "pts": [
      "An <b>implicit intent does not specify the component</b>. The intent provides information of the <b>available components provided by the system</b> that is to be invoked.",
      "It communicates between two activities of <b>different applications</b>.",
      "Examples: show the user online info of a store by asking another capable app to show it (2025 slides); show a location on a map by asking a map app (older slides and revision sheet).",
      "The code above opens a web page. It gives the <b>action</b> <code>ACTION_VIEW</code> and the <b>data</b> (a URI made by <code>Uri.parse</code>). There is <b>no class name</b> anywhere in it.",
      "The book writes it in one line, with the address that the user typed in an EditText: <pre>String url =\n  editText1.getText().toString();\nIntent intent = new Intent(\n  Intent.ACTION_VIEW, Uri.parse(url));\nstartActivity(intent);</pre>The user types the address and presses <b>Visit</b>, and the browser opens the page."
     ],
     "code": "Intent intent =\n    new Intent(Intent.ACTION_VIEW);\nintent.setData(Uri.parse(\n    \"http://www.storename.com\"));\nstartActivity(intent);"
    },
    {
     "h": "How the system delivers an implicit intent",
     "pts": [
      "The system finds the appropriate component by <b>comparing the contents of the intent to the intent filters</b> declared in the <b>manifest file</b> of other apps on the device.",
      "If the intent <b>matches</b> an intent filter, the system starts that component and delivers it the Intent object.",
      "If <b>multiple</b> intent filters are compatible, the system <b>displays a dialog</b> so the user can pick which app to use.",
      "<b>Figure, step 1:</b> Activity A creates an Intent with an action description and passes it to <code>startActivity()</code>.",
      "<b>Figure, step 2:</b> the Android System searches all apps for an intent filter that matches the intent.",
      "<b>Figure, step 3:</b> when a match is found, the system starts the matching activity (Activity B) by invoking its <code>onCreate()</code> method and passing it the Intent."
     ],
     "code": "Activity A\n   |  Intent, startActivity()     [1]\n   v\nAndroid System\n   |  search the intent filters   [2]\n   |  Intent, onCreate()          [3]\n   v\nActivity B",
     "fig": [
      "mo-5-deliver"
     ],
     "figAt": {
      "mo-5-deliver": 5
     },
     "figH": {
      "mo-5-deliver": "Activity A, the Android System, Activity B"
     }
    },
    {
     "h": "Explicit vs implicit",
     "pts": [
      "The table above is the answer to \"Describe types of intents\". Keyword of explicit: <b>class name</b>. Keyword of implicit: <b>intent filters</b>.",
      "Quick test: look for <code>Something.class</code> in the line that builds the intent. If it is there, the intent is explicit."
     ],
     "table": [
      [
       "Point",
       "Explicit intent",
       "Implicit intent"
      ],
      [
       "Component",
       "specified by its class name",
       "not specified"
      ],
      [
       "What you give",
       "context and the class",
       "action and data"
      ],
      [
       "Usual place",
       "inside your own app",
       "between activities of different applications"
      ],
      [
       "Who finds the target",
       "you name it",
       "the system, by comparing with the intent filters"
      ],
      [
       "More than one match",
       "not possible, one class is named",
       "a dialog lets the user pick the app"
      ],
      [
       "Code",
       "<code>new Intent(this, SecondActivity.class)</code>",
       "<code>new Intent(Intent.ACTION_VIEW)</code> + <code>setData(...)</code>"
      ]
     ],
     "fig": [
      "mo-5-which"
     ],
     "figAt": {
      "mo-5-which": 1
     },
     "figH": {
      "mo-5-which": "Explicit or implicit? Look for the class name"
     }
    },
    {
     "h": "Older slides: the Intent object, component name and action",
     "pts": [
      "An <b>Intent object</b> carries information that the Android system uses to determine <b>which component to start</b>, plus information that the <b>recipient component</b> uses to perform the action properly.",
      "It contains six things: <b>Component Name, Action, Data, Category, Extras, Flag</b>.",
      "<b>1. Component name:</b> the name of the component that should get the intent. Set it with one of three methods: <code>setComponent()</code>, <code>setClass()</code>, <code>setClassName()</code>. Read it with <code>getComponent()</code>.",
      "<b>2. Action:</b> the general task that is to be performed. Set it with <code>setAction()</code>, read it with <code>getAction()</code>. The table above lists the actions of the slide.",
      "Two slips of the slide: the constant is <code>ACTION_SCREEN_ON</code> (printed ACTION_SCREENON), and it does not turn the screen on. The system broadcasts it <b>after</b> the screen turns on ‡."
     ],
     "table": [
      [
       "Action",
       "What the slide says"
      ],
      [
       "<code>ACTION_CALL</code>",
       "initiate calls from the user's device"
      ],
      [
       "<code>ACTION_EDIT</code>",
       "edit and make changes in the data that is visible to the users"
      ],
      [
       "<code>ACTION_MAIN</code>",
       "initial activity of a task; it takes no input and returns no output"
      ],
      [
       "<code>ACTION_DIAL</code>",
       "display a dialer to the users"
      ],
      [
       "<code>ACTION_HEADSET_PLUG</code>",
       "a headset is plugged in or taken out"
      ],
      [
       "<code>ACTION_SCREEN_ON</code>",
       "printed: \"for turning on the screen\" (corrected in the points ‡)"
      ],
      [
       "<code>ACTION_BATTERY_LOW</code>",
       "a warning for a low running battery"
      ],
      [
       "<code>ACTION_VIEW</code>",
       "display the data to the users on the screens of their devices"
      ]
     ],
     "fig": [
      "mo-5-six"
     ],
     "figAt": {
      "mo-5-six": 3
     },
     "figH": {
      "mo-5-six": "The six things inside an Intent object"
     }
    },
    {
     "h": "Older slides: data, category, extras and flag",
     "pts": [
      "<b>3. Data:</b> the <b>URI</b> (Uniform Resource Identifier) of the data, and it is often important to give its <b>type</b> (MIME type) too. An activity that displays images probably cannot play an audio file, even though the URI formats could be similar. The type helps the system find the best component.",
      "The type of data is generally dictated by the action. If the action is <code>ACTION_EDIT</code>, the data should contain the URI of the document to edit.",
      "The slide example is written in Kotlin ‡. In Java it is: <pre>Uri imageUri = Uri.parse(\n  \"file:///storage/emulated/0/\"\n  + \"Pictures/profile.jpg\");</pre>",
      "<b>4. Category:</b> additional information about the kind of component that should handle the intent. It is <b>optional</b>, and an intent can hold <b>any number</b> of categories: <b>BROWSABLE</b> (the target can be invoked in browsers to display data or a message), <b>GADGET</b> (the activity can be added inside components that host gadgets), <b>HOME</b> (displays the home page of the device).",
      "Category methods: <code>addCategory()</code> to add. The slide prints deleteCatergory() and getCategory(); the real names are <code>removeCategory()</code> to delete and <code>getCategories()</code> to get them all ‡.",
      "<b>5. Extras</b> and <b>6. Flag</b> are only named in the list. Extras are key-value pairs added with <code>putExtra()</code> (book example in the last section). Flags are added with <code>addFlags()</code> and tell the system how to treat the intent; the book uses <code>FLAG_INCLUDE_STOPPED_PACKAGES</code> to let a broadcast reach a stopped app."
     ]
    },
    {
     "h": "Older slides: intent filters in the manifest",
     "pts": [
      "<b>Intent filters</b> are expressions in the <b>manifest file</b> of an Android application. They can be nested inside the application components, and they say which intents the component accepts.",
      "They are defined using <b>three elements</b>, action, data and category (table above). The slide prints the first tag as &lt;actions&gt;; the real tag is <code>&lt;action&gt;</code>, as in its own example ‡.",
      "The value must be the <b>literal string</b>, not the class constant: write <code>\"android.intent.action.SEND\"</code> and not <code>Intent.ACTION_SEND</code>.",
      "Reading the example above: <b>SendActivity</b> accepts the action <b>SEND</b>, with category <b>DEFAULT</b>, for data of type <b>text/plain</b>. An intent that shares a picture does not match.",
      "The example has <code>android:exported=\"false\"</code>, which means only the same app can start this activity. To receive intents from other apps it must be <code>\"true\"</code> ‡. An activity also needs the DEFAULT category to receive implicit intents from <code>startActivity( )</code> ‡.",
      "The book adds: filters can be linked with an <b>activity, service or broadcast receiver</b>. Its example accepts <code>VIEW</code> with <code>&lt;data android:scheme=\"http\"/&gt;</code>, so it can answer a request to show a web page."
     ],
     "code": "<activity\n  android:name=\n    \"com.ivangarzab.examples.SendActivity\"\n  android:exported=\"false\">\n  <intent-filter>\n    <action android:name=\n      \"android.intent.action.SEND\"/>\n    <category android:name=\n      \"android.intent.category.DEFAULT\"/>\n    <data android:mimeType=\"text/plain\"/>\n  </intent-filter>\n</activity>",
     "table": [
      [
       "Element",
       "What it defines"
      ],
      [
       "<code>&lt;action&gt;</code>",
       "the intent action that it accepts"
      ],
      [
       "<code>&lt;data&gt;</code>",
       "the data that is acceptable: parts of the URI (scheme, host, port, path) and the MIME type"
      ],
      [
       "<code>&lt;category&gt;</code>",
       "the intent category that is acceptable"
      ]
     ],
     "fig": [
      "mo-5-filter"
     ],
     "figAt": {
      "mo-5-filter": 4
     },
     "figH": {
      "mo-5-filter": "Does the intent pass this filter?"
     }
    },
    {
     "h": "From the book: Context, extras and results",
     "pts": [
      "The first argument of <code>new Intent(...)</code> is a <b>Context</b>: an abstract class, and a superclass of Activity, that refers to information about the current running environment. The second is the class that should get the message, like the <b>address on the envelope</b>.",
      "An <b>Activity context</b> is available as long as the activity exists (it goes after <code>onDestroy()</code>). An <b>Application context</b> survives as long as the application does.",
      "<b>Sending data</b> (code above): <code>putExtra(key, value)</code> puts key-value pairs in the intent before <code>startActivity(i)</code>. In the printed book this last call was swallowed by a comment line; without it nothing opens ‡.",
      "<b>Receiving data</b> in ActivityTwo: <pre>Bundle extras =\n    getIntent().getExtras();\nString value1 =\n    extras.getString(\"Value1\");\nString value2 =\n    extras.getString(\"Value2\");\nToast.makeText(getApplicationContext(),\n    \"Values are:\\n First value: \"\n    + value1 + \"\\n Second Value: \"\n    + value2, Toast.LENGTH_LONG).show();</pre>The Toast shows: <pre>Values are:\n First value: Android By Javatpoint\n Second Value: Simple Tutorial</pre>",
      "<b>Getting a result back:</b> start the activity with <code>startActivityForResult()</code>. When it completes, the result arrives at the <code>onActivityResult()</code> callback of the first activity. This is the \"results\" arrow of the figure."
     ],
     "code": "Intent i = new Intent(\n    getApplicationContext(),\n    ActivityTwo.class);\ni.putExtra(\"Value1\",\n    \"Android By Javatpoint\");\ni.putExtra(\"Value2\",\n    \"Simple Tutorial\");\nstartActivity(i);",
     "fig": [
      "mo-5-extras"
     ],
     "figAt": {
      "mo-5-extras": 3
     },
     "figH": {
      "mo-5-extras": "Extras: two values travel by key"
     }
    }
   ],
   "cards": [
    [
     "Android intent",
     "The message that is passed between components such as activities, content providers, broadcast receivers and services."
    ],
    [
     "Three uses of intents",
     "1. Starting an activity. 2. Starting a service. 3. Delivering a broadcast."
    ],
    [
     "Methods that take an intent (three uses)",
     "startActivity( ), startService( ), sendBroadcast( )"
    ],
    [
     "How do we move from one activity to another?",
     "By asking the current activity to execute an intent."
    ],
    [
     "Explicit intent",
     "Specifies the component: it provides the class to be invoked. Used to start a component in your own app, because you know its class name."
    ],
    [
     "Implicit intent",
     "Does not specify the component. It gives an action and data, and the system finds a capable component, usually in another app."
    ],
    [
     "Code of an explicit intent",
     "Intent i = new Intent(this, SecondActivity.class); startActivity(i);"
    ],
    [
     "Code of an implicit intent (web page)",
     "Intent intent = new Intent(Intent.ACTION_VIEW); intent.setData(Uri.parse(\"http://www.storename.com\")); startActivity(intent);"
    ],
    [
     "How does Android find the target of an implicit intent?",
     "It compares the contents of the intent to the intent filters declared in the manifest files of the apps on the device."
    ],
    [
     "What if multiple intent filters are compatible?",
     "The system displays a dialog so the user can pick which app to use."
    ],
    [
     "Three steps of implicit delivery (figure)",
     "1. Activity A passes the intent to startActivity(). 2. The Android System searches all apps for a matching filter. 3. It starts Activity B by invoking onCreate() and passing it the intent."
    ],
    [
     "Six parts of an Intent object (older slides)",
     "Component name, action, data, category, extras, flag"
    ],
    [
     "Set and read the component name (older slides)",
     "Set: setComponent(), setClass() or setClassName(). Read: getComponent()."
    ],
    [
     "ACTION_VIEW, ACTION_DIAL, ACTION_CALL (older slides)",
     "VIEW displays data to the user. DIAL displays a dialer. CALL initiates a call from the device."
    ],
    [
     "Categories BROWSABLE, GADGET, HOME (older slides)",
     "BROWSABLE: can be invoked in browsers. GADGET: can be added inside components that host gadgets. HOME: displays the home page of the device."
    ],
    [
     "Intent filter and its three elements (older slides)",
     "An expression in the manifest that says which intents a component accepts. Elements: action, data, category."
    ],
    [
     "Extras",
     "Key-value pairs carried by the intent: putExtra(key, value) to send, getIntent().getExtras() to receive."
    ]
   ],
   "qa": [
    [
     "What is intent? What is the purpose of using intents? Describe types of intents.",
     "Intent: the message that is passed between components such as activities, content providers, broadcast receivers and services. Moving from one activity to another is accomplished by asking the current activity to execute an intent.\nPurpose: (1) start an activity with startActivity( ); (2) start a service with startService( ); (3) deliver a broadcast with sendBroadcast( ), for example the battery is low.\nTypes: (a) Implicit: does not specify the component. It provides information of available components provided by the system that is to be invoked. Example: to show a location on a map, request that another capable app shows it. (b) Explicit: specifies the component; it provides the external class to be invoked. Typically used to start a component in your own app, because you know the class name. Example: start a new activity in response to a user action, or start a service to download a file in the background.",
     "Revision sheet 2023/24, Essay 7"
    ],
    [
     "Compare between explicit and implicit intents.",
     "Component: explicit specifies it by class name; implicit does not specify it.\nContent: explicit gives the context and the class; implicit gives an action and data.\nUse: explicit starts a component in your own app; implicit communicates between activities of different applications.\nFinding the target: explicit goes directly to the named class; for implicit the system compares the intent with the intent filters in the manifest files, and shows a dialog if several match.\nCode: new Intent(this, SecondActivity.class) against new Intent(Intent.ACTION_VIEW) with setData(...)."
    ],
    [
     "Explain with a figure how an implicit intent starts an activity in another app.",
     "Draw: Activity A -> Android System -> Activity B.\n[1] Activity A creates an Intent with an action description and passes it to startActivity().\n[2] The Android System searches all apps for an intent filter that matches the intent.\n[3] When a match is found, the system starts the matching activity (Activity B) by invoking its onCreate() method and passing it the Intent.\nIf several filters match, a dialog lets the user pick the app."
    ],
    [
     "Write the code that opens Activity2 when the user presses a button in MainActivity, and explain it.",
     "button.setOnClickListener(new View.OnClickListener() {\n  public void onClick(View v) { openActivity2(); }\n});\npublic void openActivity2() {\n  Intent intent = new Intent(this, Activity2.class);\n  startActivity(intent);\n}\nThe click calls openActivity2(). It builds an explicit intent, because the class name is given, and startActivity() asks the system to open it. Activity2 must be declared in the manifest."
    ],
    [
     "What does an Intent object contain? (older slides)",
     "1. Component name: which component gets it. 2. Action: the general task, such as ACTION_VIEW. 3. Data: the URI and type of the data. 4. Category: optional information about the kind of component, such as BROWSABLE. 5. Extras: key-value pairs. 6. Flag: how the system treats the intent."
    ],
    [
     "What is an intent filter? Describe its elements. (older slides)",
     "An expression in the manifest file, nested inside a component, that decides which intents the component accepts. Elements: action is the intent action that it accepts; data is the acceptable data (scheme, host, port, path and MIME type); category is the acceptable category. Values are literal strings, for example \"android.intent.action.SEND\"."
    ],
    [
     "How do you send two values from ActivityOne to ActivityTwo and read them?",
     "In ActivityOne: i.putExtra(\"Value1\", \"...\"); i.putExtra(\"Value2\", \"...\"); startActivity(i);\nIn ActivityTwo: Bundle extras = getIntent().getExtras(); String value1 = extras.getString(\"Value1\"); String value2 = extras.getString(\"Value2\");\nThe keys must be the same on both sides."
    ]
   ],
   "quiz": [
    {
     "q": "What is used to allow components to communicate?",
     "o": [
      [
       "fragments",
       "A fragment is a reusable part of the user interface inside an activity. It carries no message to another component."
      ],
      [
       "views",
       "Views draw on the screen and handle the touches of the user. They do not connect components together."
      ],
      [
       "layouts",
       "A layout only arranges the views on the screen, it has nothing to do with sending requests."
      ],
      [
       "intents",
       "Correct. An intent is the message that is passed between components such as activities, services and broadcast receivers."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26 · Revision sheet 2024/25 and 2023/24"
    },
    {
     "q": "How to send messages between activities in Android?",
     "o": [
      [
       "Content Provider",
       "A content provider shares stored data with other applications. It is not the message that opens an activity."
      ],
      [
       "Intent",
       "Correct. Activities cooperate by passing intents, and the extras of the intent carry the data."
      ],
      [
       "Broadcast Receiver",
       "A receiver listens for broadcasts such as battery low. It is a component that receives, not the message itself."
      ],
      [
       "none",
       "One of the options is right: the definition of the intent is exactly \"the message passed between components\"."
      ]
     ],
     "a": 1,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Interprocess communication protocol among activities is called intents.",
     "o": [
      [
       "True",
       "Correct. The revision sheet marks it true: activities talk to each other, even across applications, by passing intents."
      ],
      [
       "False",
       "No other mechanism in the lecture carries requests from one activity to another; the intent is that message."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "The battery of the phone becomes low and Android tells all applications about it. Which use of intents is this?",
     "o": [
      [
       "starting an activity",
       "Starting an activity opens one screen. Here a message goes to all the applications and no screen is requested."
      ],
      [
       "starting a service",
       "A service does long work in the background. The system here only announces an event, it does not start work."
      ],
      [
       "delivering a broadcast",
       "Correct. This is the example of the slide for the third use: the intent is passed to sendBroadcast( ) and receivers get it."
      ],
      [
       "setting a component name",
       "A component name aims the intent at one exact component. A battery message is for every interested application."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which statement builds an explicit intent that opens <code>Activity2</code> from inside a method of <code>MainActivity</code>?",
     "o": [
      [
       "<code>new Intent(this, Activity2.class)</code>",
       "Correct. The two arguments are the current context and the class to be invoked, so the component is specified."
      ],
      [
       "<code>new Intent(Intent.ACTION_VIEW)</code>",
       "It gives an action only and no class, so it is an implicit intent and the system would search for a target."
      ],
      [
       "<code>new Intent(this, \"Activity2\")</code>",
       "A string is not a class. There is no constructor with a context and a string, so this does not compile."
      ],
      [
       "<code>new Activity2()</code>",
       "We never create an activity with new. We send an intent and the system creates the activity."
      ]
     ],
     "a": 0
    },
    {
     "q": "You will typically use an explicit intent to start a component in your own app because:",
     "o": [
      [
       "the system shows a dialog for it",
       "The dialog belongs to implicit intents, when several intent filters are compatible with the intent."
      ],
      [
       "you know the class name of the component",
       "Correct. This is the reason written in the slide: you know the class name of the activity or service you want to start."
      ],
      [
       "it needs no call to <code>startActivity( )</code>",
       "Every activity request needs the call. Building the intent alone does not open any screen."
      ],
      [
       "it works only for services",
       "An explicit intent can start an activity too. The full example of the lecture opens Activity2 with it."
      ]
     ],
     "a": 1
    },
    {
     "q": "An app sends an intent with <code>ACTION_VIEW</code> and a web address. Three browsers on the phone have a compatible intent filter and none is the default. What happens?",
     "o": [
      [
       "The first installed browser always opens",
       "The installation order is not a rule in the lecture. The choice is given to the user when several filters match."
      ],
      [
       "The app crashes because no class is named",
       "Not naming a class is normal for implicit intents. The system does the search with the intent filters."
      ],
      [
       "All three browsers open together",
       "The system delivers the intent to one activity only, the one that the user picks from the list."
      ],
      [
       "A dialog lets the user pick the app",
       "Correct. If multiple intent filters are compatible, the system displays a dialog so the user can pick which app to use."
      ]
     ],
     "a": 3
    },
    {
     "q": "Where are intent filters declared?",
     "o": [
      [
       "in the layout XML file",
       "The layout file describes the views of a screen. It says nothing about which intents a component accepts."
      ],
      [
       "in <code>res/values/strings.xml</code>",
       "strings.xml holds text values of the app. The system does not search it for matching components."
      ],
      [
       "in the manifest file of the app",
       "Correct. The system compares the intent to the intent filters declared in the manifest file of the apps on the device."
      ],
      [
       "inside <code>onCreate( )</code> of the activity",
       "onCreate runs after the activity is started. The system needs the filter before that, to decide what to start."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the figure of implicit intents, which part searches all apps for a matching intent filter?",
     "o": [
      [
       "Activity A",
       "Activity A only creates the intent with an action and passes it to startActivity(). It does not know who will answer."
      ],
      [
       "the Android System",
       "Correct. Step 2 of the figure: the Android System searches all apps for an intent filter that matches the intent."
      ],
      [
       "Activity B",
       "Activity B is the target. It is started in step 3 when its onCreate() method is invoked with the intent."
      ],
      [
       "the content provider",
       "There is no content provider in this figure. It manages shared data and plays no part in the matching."
      ]
     ],
     "a": 1
    },
    {
     "q": "An implicit intent contains the class name of the activity to open.",
     "o": [
      [
       "True",
       "A class name makes the intent explicit. The implicit one gives an action and data and leaves the choice to the system."
      ],
      [
       "False",
       "Correct. An implicit intent does not specify the component; the system finds one through the intent filters."
      ]
     ],
     "a": 1
    },
    {
     "q": "Passing an intent to <code>startActivity( )</code> can start a new activity or an existing one.",
     "o": [
      [
       "True",
       "Correct. The slide says that when an intent object is passed to startActivity(), it starts a new activity or an existing one."
      ],
      [
       "False",
       "The slide mentions both cases in the same sentence, so limiting it to one of them is wrong."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the lecture example, a user opens the app, presses the button on the first screen, then presses the button on the second screen. What text is on the screen now?",
     "o": [
      [
       "This is First Activity",
       "Correct. The second button calls openActivity1(), whose intent names MainActivity.class, so the first screen is shown."
      ],
      [
       "This is Second Activity",
       "This was the text after the first press. The second press starts MainActivity over it."
      ],
      [
       "open activity 2",
       "This is the text of a button in activity_2.xml. It belongs to the second screen, not to the final one."
      ],
      [
       "nothing, because the app closes",
       "No line in the code finishes the app. Both listeners only start another activity."
      ]
     ],
     "a": 0
    },
    {
     "q": "(Older slides) Which method does <b>not</b> set the component name of an intent?",
     "o": [
      [
       "<code>setComponent()</code>",
       "It is the first of the three methods listed in the slide for setting the component name."
      ],
      [
       "<code>setClass()</code>",
       "It sets the component from a class, and it is the second method in the list of the slide."
      ],
      [
       "<code>setClassName()</code>",
       "It sets the component from the name written as text, and it is the third method in the list."
      ],
      [
       "<code>setAction()</code>",
       "Correct. It sets the action, the general task to perform, and names no component."
      ]
     ],
     "a": 3
    },
    {
     "q": "(Older slides) Which of these is <b>not</b> one of the three elements of an intent filter?",
     "o": [
      [
       "action",
       "The action element says which intent action the component accepts, such as android.intent.action.SEND."
      ],
      [
       "data",
       "The data element gives the acceptable URI parts and MIME type, such as text/plain in the example."
      ],
      [
       "extras",
       "Correct. Extras are values carried by the Intent object itself. The filter elements are action, data and category."
      ],
      [
       "category",
       "The category element is the third one. The example of the slide uses android.intent.category.DEFAULT."
      ]
     ],
     "a": 2
    },
    {
     "q": "(Older slides) An app wants the phone to display the dialer to the user. Which action fits?",
     "o": [
      [
       "<code>ACTION_DIAL</code>",
       "Correct. The slide says that it is used to display a dialer to the users."
      ],
      [
       "<code>ACTION_CALL</code>",
       "This one initiates the call itself from the device. Showing the dialer is a different task."
      ],
      [
       "<code>ACTION_MAIN</code>",
       "This marks the initial activity of a task. It takes no input and returns no output."
      ],
      [
       "<code>ACTION_EDIT</code>",
       "This is for editing data that is visible to the users, such as a document given by its URI."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 6,
   "title": "Services and Threads",
   "notes": [
    {
     "h": "What is a service?",
     "pts": [
      "A <b>service</b> in Android is a special component that facilitates an application to <b>run in the background</b> in order to perform <b>long-running operation tasks</b>, such as <b>playing music</b> in the background, <b>downloading files</b> and <b>handling database operations</b>.",
      "The <b>prime aim</b> of a service is to ensure that the application remains active in the background so that the user can operate <b>multiple applications at the same time</b>.",
      "A <b>user interface is not desirable</b> for services, as they are designed to operate long-running processes <b>without any user intervention</b>.",
      "A service has its <b>own lifecycle</b>, independent of the activity or fragment that created it, so it can run continuously in the background even if the application is closed or the user switches to another application.",
      "The revision sheet calls services \"a special type of activity that do not have a visual user interface\" and marks it <b>True</b>. Learn it for the exam, but know that a service is a separate component with its own class and lifecycle, not a kind of the Activity class ‡."
     ]
    },
    {
     "h": "Types of services 1: foreground services",
     "pts": [
      "The figure shows <b>Android Services</b> with three arrows to <b>three types</b>: <b>Foreground, Background and Bound</b> services. \"Two types only\" is a false statement in the exam.",
      "<b>Foreground services</b>, also called <b>started services</b>, <b>notify the user</b> about their ongoing operations. Users can interact with the service by the notifications. Example: playing an audio track or downloading a file, where the user can follow the progress and can also pause and resume.",
      "You <b>must display a notification</b> so that users are actively aware that the service is running. It <b>cannot be dismissed</b> unless the service is either <b>stopped</b> or <b>removed from the foreground</b>.",
      "A foreground service <b>stays alive even when the app is terminated</b>."
     ],
     "code": "                  +--> Foreground Services\n                  |\nAndroid Services -+--> Background Services\n                  |\n                  +--> Bound Services"
    },
    {
     "h": "Types of services 2: background services",
     "pts": [
      "<b>Background services</b>, also called <b>started services</b>, <b>do not notify the user</b> about ongoing background tasks and do not require any user intervention. Example: an app uses a service to <b>compact its storage</b>.",
      "It is initiated by an application component (like an activity) by calling <code>startService()</code> and runs indefinitely in the background.",
      "It is <b>alive only when the app is running</b> and <b>terminated when the app is terminated</b>. This is the opposite of the foreground service.",
      "The first slides say in general that a service can continue \"even if the application is closed\". When the question names the type <b>background</b>, use the sentence about this type: it ends with the app.",
      "The older slides add that users <b>cannot access</b> background services."
     ],
     "fig": [
      "mo-6-types"
     ],
     "figAt": {
      "mo-6-types": 3
     },
     "figH": {
      "mo-6-types": "Three types: now close the app"
     }
    },
    {
     "h": "Types of services 3: bound services",
     "pts": [
      "A <b>bound service</b> allows the components of the application, like an activity, to <b>bind themselves with it</b>. Once bound, the components can communicate with the service to <b>send and receive data</b> or <b>control its behavior</b>.",
      "The method used to bind a component with a service is <code>bindService( )</code>. <b>More than one component</b> may be bound at a time.",
      "A bound service runs <b>only as long as another application component is bound to it</b>. When <b>all</b> of them unbind, the service is <b>destroyed</b>.",
      "It offers a <b>client-server</b> interaction: the service acts as the <b>server</b> and the binding component (activity, fragment, etc.) as the <b>client</b>. Clients send requests and receive results, even across processes with <b>interprocess communication (IPC)</b>."
     ]
    },
    {
     "h": "Can a started service become bound? What each slide set says",
     "pts": [
      "<b>Exam 2025/26, True or False 2:</b> \"Started services can be converted into bound services but not vice versa.\" The answer is <b>False</b>.",
      "<b>2025 slides (they lead), word for word:</b> \"A bound service can be a started service, but started service cannot be a bound service.\" The sentence of the exam is this sentence with the two types <b>swapped</b>, so it is false.",
      "The <b>next point of the same slide</b> explains it: a started service starts by calling <code>startService()</code>, while a bound service can be started in <b>two ways</b>: by binding with a component that starts it, or by calling <code>startService()</code>, the same way as a started service, and <b>then binding</b> to the component.",
      "<b>Older slides, word for word:</b> \"These two paths aren't entirely separate. You can bind to a service that is already started with startService()\", and \"any service, no matter how it's started, can potentially allow clients to bind to it\".",
      "The two sets <b>disagree on one half only</b>: can a started service be bound to? 2025 says no, the older slides say yes, and real Android behaves like the older slides ‡. On the other half they do not conflict: the 2025 slide says that a bound service <b>can</b> be a started one, and nothing in the older slides denies it.",
      "So \"but <b>not vice versa</b>\" is wrong in both readings, and the whole statement is <b>False</b> whichever set you studied. If a question gives the 2025 sentence itself, answer <b>True</b>."
     ],
     "table": [
      [
       "Direction",
       "2025 slides",
       "Older slides"
      ],
      [
       "bound → can also be started",
       "<b>yes</b> (\"a bound service can be a started service\")",
       "not denied; the two paths \"aren't entirely separate\""
      ],
      [
       "started → can be bound",
       "<b>no</b> (\"started service cannot be a bound service\")",
       "<b>yes</b> (\"you can bind to a service that is already started\")"
      ],
      [
       "Exam sentence: started → bound, not vice versa",
       "false: both halves are reversed",
       "false: \"not vice versa\" is wrong ‡"
      ]
     ],
     "fig": [
      "mo-6-swap"
     ],
     "figAt": {
      "mo-6-swap": 4
     },
     "figH": {
      "mo-6-swap": "Test the exam sentence against both slide sets"
     }
    },
    {
     "h": "Basic methods of services",
     "pts": [
      "To create a service, you must create a <b>subclass of Service</b> or use one of its existing subclasses, then <b>override some callback methods</b> that handle key aspects of the service lifecycle and let components bind to the service, if appropriate.",
      "<b>onStartCommand( )</b> is reached when another component, such as an activity, requests that the service be started. Then the service is started and can run in the background indefinitely. It is <b>your responsibility to stop it</b> when the work is complete with <code>stopSelf()</code> or <code>stopService()</code>.",
      "The order matters: a component calls <code>startService( )</code>, <b>then</b> the system invokes <code>onStartCommand( )</code>. The name \"startCommand( )\" does not exist.",
      "<code>stopSelf()</code> is called by the service itself; <code>stopService()</code> is called by another component (older slides).",
      "If you only want to provide binding, you do not need to implement <code>onStartCommand()</code>. From the older slides: <code>onBind( )</code> must always be implemented and returns an <b>IBinder</b>, the interface that clients use to communicate; if you do not want to allow binding, <b>return null</b>.",
      "From the older slides: if the service is already running, <code>onCreate( )</code> is <b>not called again</b>."
     ],
     "table": [
      [
       "Callback",
       "When the system invokes it",
       "What it is for"
      ],
      [
       "<code>onStartCommand( )</code>",
       "after a component calls <code>startService( )</code>",
       "the service is started and does its work"
      ],
      [
       "<code>onBind( )</code>",
       "after a component calls <code>bindService( )</code>",
       "lets the component bind with the service"
      ],
      [
       "<code>onCreate( )</code>",
       "when the service is initially created, before <code>onStartCommand( )</code> or <code>onBind( )</code>",
       "one-time setup procedures"
      ],
      [
       "<code>onDestroy( )</code>",
       "when the service is no longer used and is being destroyed",
       "clean up resources (registered listeners, receivers; older slides add threads); the last call the service receives"
      ]
     ]
    },
    {
     "h": "Figure: the service lifecycle",
     "pts": [
      "<b>Asked twice as an essay figure.</b> Draw the two columns side by side with their names under them: <b>Unbounded service</b> and <b>Bounded service</b>.",
      "<b>Unbounded:</b> call to <code>startService()</code>, onCreate, onStartCommand, service running, stopped by itself or a client, onDestroy, service shut down.",
      "<b>Bounded:</b> call to <code>bindService()</code>, onCreate, onBind, clients are bound to service, all clients unbind by calling <code>unbindService()</code>, onUnbind, onDestroy, service shut down.",
      "The shaded box in the figure is the <b>active lifetime</b>: from onStartCommand or onBind down to the stop (onUnbind in the bounded column). onCreate and onDestroy are <b>outside</b> the box.",
      "There is <b>no paused state</b>: paused belongs to the activity lifecycle."
     ],
     "code": " startService()      bindService()\n       |                  |\n   onCreate()         onCreate()\n       |                  |\n === active lifetime starts ======\n onStartCommand()     onBind()\n       |                  |\n    Service          Clients are\n    running        bound to service\n       |                  |\n  stopped by       all clients call\n   itself or       unbindService()\n   a client               |\n       |              onUnbind()\n === active lifetime ends ========\n       |                  |\n  onDestroy()        onDestroy()\n       |                  |\n    Service            Service\n   shut down          shut down\n\n  UNBOUNDED           BOUNDED",
     "fig": [
      "mo-6-life"
     ],
     "figAt": {
      "mo-6-life": 2
     },
     "figH": {
      "mo-6-life": "Draw the lifecycle figure row by row"
     }
    },
    {
     "h": "Bound vs unbound services",
     "pts": [
      "The table is the answer to \"Describe and show by figure the difference between bound and unbound services\". Add the lifecycle figure to it.",
      "An <b>unbound</b> service is the <b>started</b> service. It can be (a) a <b>foreground</b> service, which notifies the user, or (b) a <b>background</b> service, which does not."
     ],
     "table": [
      [
       "Point",
       "Bound service",
       "Unbound (started) service"
      ],
      [
       "Relation to components",
       "components bind themselves with it",
       "not bound to any component, works independently"
      ],
      [
       "Begins with",
       "<code>bindService( )</code>",
       "<code>startService( )</code>"
      ],
      [
       "Main callback",
       "<code>onBind( )</code>, later <code>onUnbind( )</code>",
       "<code>onStartCommand( )</code>"
      ],
      [
       "Lives",
       "as long as any component is bound to it",
       "until it is stopped, even with no component attached"
      ],
      [
       "Ends with",
       "all clients call <code>unbindService( )</code>",
       "<code>stopSelf( )</code> or <code>stopService( )</code>"
      ],
      [
       "Communication",
       "client-server: requests and results, IPC",
       "does its task alone"
      ],
      [
       "Kinds",
       "one type: bound",
       "foreground and background"
      ]
     ]
    },
    {
     "h": "Older slides: managing the lifecycle, entire and active lifetime",
     "pts": [
      "<b>Path 1, a started service:</b> created when another component calls <code>startService()</code>. It runs indefinitely and must stop itself with <code>stopSelf()</code>, or another component stops it with <code>stopService()</code>. When it is stopped, the system destroys it.",
      "<b>Path 2, a bound service:</b> created when a client calls <code>bindService()</code>. The client communicates through an <b>IBinder</b> interface and closes the connection with <code>unbindService()</code>. When all clients unbind, the system destroys it. The service does <b>not</b> need to stop itself.",
      "<b>Both together:</b> start a music service with <code>startService()</code>; later an activity binds to it to control the player. Now <code>stopService()</code> or <code>stopSelf()</code> <b>does not actually stop the service until all of the clients unbind</b>.",
      "<b>Entire lifetime:</b> between the time <code>onCreate()</code> is called and the time <code>onDestroy()</code> returns. Setup is done in onCreate and all remaining resources are released in onDestroy. These two are called for <b>all</b> services.",
      "<b>Active lifetime:</b> begins with a call to <code>onStartCommand()</code> or <code>onBind()</code>. For a started service it ends when the entire lifetime ends. For a bound service it ends when <code>onUnbind()</code> returns.",
      "There is <b>no onStop( ) callback</b> in a service. When a started service is stopped, <code>onDestroy()</code> is the only callback received."
     ],
     "table": [
      [
       "What happens",
       "Callbacks in order",
       "Alive?"
      ],
      [
       "startService, then stopService",
       "onCreate, onStartCommand, onDestroy",
       "no"
      ],
      [
       "client A binds, then unbinds",
       "onCreate, onBind, onUnbind, onDestroy",
       "no"
      ],
      [
       "A and B bind, A unbinds",
       "onCreate, onBind",
       "yes, B is still bound"
      ],
      [
       "startService, A binds, stopService",
       "onCreate, onStartCommand, onBind",
       "yes, until A unbinds"
      ]
     ],
     "fig": [
      "mo-6-sim"
     ],
     "figAt": {
      "mo-6-sim": 2
     },
     "figH": {
      "mo-6-sim": "Service simulator: start, bind, stop"
     }
    },
    {
     "h": "From the book: a simple service in code",
     "pts": [
      "The class <b>extends Service</b>. <code>onBind()</code> returns null, so this service cannot be bound to. <code>onStartCommand()</code> writes a log line and stops the service with <code>stopSelf()</code>.",
      "The log shows: <pre>FirstService: FirstService started\nFirstService: FirstService destroyed</pre>",
      "The book overrides the old method <code>onStart(intent, startId)</code>. It was replaced by <code>onStartCommand()</code>, the name in the slides, so we use that here ‡.",
      "Like every component, the service must be declared in <code>AndroidManifest.xml</code>, inside <code>&lt;application&gt;</code>: <pre>&lt;service\n  android:name=\".FirstService\"&gt;\n&lt;/service&gt;</pre>",
      "Start it from an activity with an explicit intent: <pre>Intent i = new Intent(this,\n    FirstService.class);\nstartService(i);</pre>",
      "The value returned by <code>onStartCommand()</code> tells Android what to do if it kills the service: <code>START_STICKY</code> or <code>START_REDELIVER_INTENT</code> mean \"restart it\" (older slides); <code>START_NOT_STICKY</code>, used in the book, means do not recreate it ‡."
     ],
     "code": "public class FirstService\n    extends Service {\n  private static String TAG = \"FirstService\";\n\n  @Override\n  public IBinder onBind(Intent arg0) {\n    return null;  // no binding allowed\n  }\n\n  @Override\n  public int onStartCommand(Intent intent,\n      int flags, int startId) {\n    Log.d(TAG, \"FirstService started\");\n    stopSelf();   // the work is finished\n    return START_NOT_STICKY;\n  }\n\n  @Override\n  public void onDestroy() {\n    super.onDestroy();\n    Log.d(TAG, \"FirstService destroyed\");\n  }\n}",
     "fig": [
      "mo-6-code"
     ],
     "figAt": {
      "mo-6-code": 1
     },
     "figH": {
      "mo-6-code": "FirstService, line by line"
     }
    },
    {
     "h": "What is a thread?",
     "pts": [
      "A <b>thread</b>, also called a <b>lightweight process</b>, is a <b>single sequential flow</b> of programming operations, with a definite <b>beginning and an end</b>. During its lifetime there is only a <b>single point of execution</b>.",
      "A thread by itself is <b>not a program</b> because it cannot run on its own. It <b>runs within a program</b>: it is an independent path of execution within a program.",
      "<b>Multithreading</b> refers to two or more tasks executing <b>concurrently</b> within a single program.",
      "<b>The time figure:</b> three lines on one time axis. A black dot is <b>Begin</b>, a circled dot is <b>End</b>, and // means <b>Suspended/Resumed</b>. The main thread begins first and is suspended once. Thread 2 begins later and ends without a break. Thread 3 begins last, is suspended twice, and ends last, after the main thread.",
      "<b>Concurrency is not parallelism</b> (Exam 2024/25, not on any slide) ‡. Concurrency: several tasks make progress in the same period, by switching between them, even on one core. Parallelism: several tasks run at the very same moment on several cores ‡."
     ],
     "code": "Main     O--//....//-----(O)\nThread 2      O----(O)\nThread 3           O--//..//--//..//-(O)\n         |--> Time\n\nO Begin   (O) End\n// Suspended / Resumed",
     "fig": [
      "mo-6-time",
      "mo-6-par"
     ],
     "figAt": {
      "mo-6-time": 3,
      "mo-6-par": 4
     },
     "figH": {
      "mo-6-time": "The time figure: who is running now?",
      "mo-6-par": "One core or two: concurrency and parallelism"
     }
    },
    {
     "h": "Services and threads: the comparison",
     "pts": [
      "The word \"background\" can be misunderstood as a background thread. <b>Services are not background threads</b>: services run on the <b>same thread that they are created on</b>.",
      "A <b>thread</b> is a feature provided by the <b>operating system</b> to allow the user to perform operations in the background. A <b>service</b> is an <b>Android component</b> that performs a long-running operation about which the user might not be aware, as it does not have UI.",
      "The three rows of the table are the 2025 answer to \"Compare between threads and services\" (8 marks). For full marks add the sentence about the creating thread.",
      "<b>Extra rows of the older slides and the revision sheet:</b> a service is an Android level component, so it has a <b>priority level</b> when Android destroys apps because of low memory; Android does not consider threads in this. A service is restarted if <code>onStartCommand()</code> returned <code>START_STICKY</code> or <code>START_REDELIVER_INTENT</code>. A thread cannot update the UI directly; it needs a <b>handler</b>.",
      "The older table says that a thread stops when the <b>activity</b> is destroyed. The 2025 table corrects it: a thread depends on the containing <b>process</b>. Use the 2025 wording ‡."
     ],
     "table": [
      [
       "Service",
       "Thread"
      ],
      [
       "A running component in the background of an application",
       "An OS level feature that allows to divide a process into lightweight tasks"
      ],
      [
       "If it is destroyed for any reason such as a network error, Android will make sure to restart or resume the service",
       "If it is destroyed, the OS will not guarantee to restart it again"
      ],
      [
       "Has its own lifecycle, independent of the activity lifecycle: when the activity is destroyed the service still runs, unless it is stopped explicitly",
       "Its lifecycle is dependent on the containing process: when the process is destroyed, its threads are also stopped or killed"
      ]
     ],
     "fig": [
      "mo-6-cmp"
     ],
     "figAt": {
      "mo-6-cmp": 2
     },
     "figH": {
      "mo-6-cmp": "Service or thread: what happens if..."
     }
    },
    {
     "h": "Older slides: the main (UI) thread and its two rules",
     "pts": [
      "When an application is launched, the system creates a thread of execution for it, called the <b>main thread</b>. It is in charge of <b>dispatching events and rendering the user interface</b>, so it is usually called the <b>UI thread</b>.",
      "All components (activities, services, etc.) and their code run in the <b>same process</b> and are instantiated <b>by default in the UI thread</b>. That is why a service that does long work directly still blocks the screen.",
      "Long operations such as <b>network access or database queries</b> in the UI thread block the entire UI: the application appears to <b>freeze</b>. From the book: after a few seconds the user sees the <b>\"application not responding\" (ANR)</b> dialog.",
      "<b>Rule 1:</b> do not run long tasks on the main thread (to avoid blocking the UI).<br><b>Rule 2:</b> do not change the UI at all from a background thread (only the main thread), because the Android UI toolkit is <b>not thread-safe</b>.",
      "So uploading and downloading data should be done <b>outside</b> the main thread (revision sheet: True). If you create a custom service, you still need to manage the background threads manually, unless <b>IntentService</b> is used (deprecated in new Android versions ‡).",
      "Create a service only if you need to perform work <b>while your app isn't open</b>. If the work matters only while the user is in the app, a thread is enough ‡.",
      "<b>Threads vs processes figure:</b> the CPU box holds Processes 1 to 4, and Process 3 contains three threads: <b>main, run, draw</b>. Threads live inside a process."
     ],
     "fig": [
      "mo-6-freeze"
     ],
     "figAt": {
      "mo-6-freeze": 3
     },
     "figH": {
      "mo-6-freeze": "Where does the download run?"
     }
    },
    {
     "h": "From the book: processes, worker threads and tools",
     "pts": [
      "By default all components of an application run in the <b>same process</b>. The attribute <code>android:process</code> in the manifest can put a component in another one. When memory is needed, Android shuts down the less important processes first, for example one whose activities are no longer visible.",
      "A <b>worker</b> (background) thread does the long work. To touch the UI again it must hand the last step to the UI thread with one of: <code>Activity.runOnUiThread(Runnable)</code>, <code>View.post(Runnable)</code>, <code>View.postDelayed(Runnable, long)</code>.",
      "In the code above, the picture is processed inside <code>new Thread(...)</code>, and only <code>setImageBitmap</code> runs on the UI thread through <code>imageView.post</code>. Both rules are respected.",
      "The book divides threading components into two categories: (1) <b>attached</b> to an activity or fragment, which end with it: <b>AsyncTask</b>, <b>Loaders</b>; (2) <b>not attached</b>, which can run beyond it: <b>Service</b>.",
      "<b>AsyncTask</b>: <code>doInBackground()</code> does the work on another thread, then <code>onPostExecute()</code> uses the result on the UI thread. It falls short if the screen rotates, because the activity is destroyed. <b>Loaders</b> stop when the activity is destroyed and restart after it is recreated. Both are deprecated now ‡."
     ],
     "code": "public void onClick(View v) {\n  new Thread(new Runnable() {\n    public void run() {\n      // a time consuming task\n      final Bitmap bitmap =\n          processBitMap(\"image.png\");\n      imageView.post(new Runnable() {\n        public void run() {\n          imageView\n              .setImageBitmap(bitmap);\n        }\n      });\n    }\n  }).start();\n}"
    }
   ],
   "cards": [
    [
     "Service",
     "A special Android component that runs in the background to perform long-running operations, such as playing music, downloading files and handling database operations, with no user interface."
    ],
    [
     "Prime aim of a service",
     "To ensure that the application remains active in the background, so the user can operate multiple applications at the same time."
    ],
    [
     "Three types of services",
     "Foreground, background and bound."
    ],
    [
     "Foreground service",
     "A started service that must display a notification. It cannot be dismissed unless the service is stopped or removed from the foreground. It stays alive even when the app is terminated."
    ],
    [
     "Background service",
     "A started service that does not notify the user. Alive only when the app is running; terminated when the app is terminated. Example: compact the storage."
    ],
    [
     "Bound service",
     "Components bind themselves to it with bindService( ). It is a server and they are its clients. It is destroyed when all of them unbind."
    ],
    [
     "Start and bind methods",
     "startService( ) for foreground and background services. bindService( ) for bound services."
    ],
    [
     "Started and bound: the 2025 slide sentence",
     "A bound service can be a started service, but a started service cannot be a bound service. (Older slides: you can also bind to a service that is already started.)"
    ],
    [
     "onCreate( ) in a service",
     "Invoked when the service is initially created, before onStartCommand( ) or onBind( ). One-time setup."
    ],
    [
     "onStartCommand( )",
     "Invoked by the system after a component calls startService( ). You must stop the service later with stopSelf( ) or stopService( )."
    ],
    [
     "onBind( )",
     "Invoked by the system after a component calls bindService( ). Older slides: it returns an IBinder, or null if binding is not allowed."
    ],
    [
     "onDestroy( )",
     "Invoked when the service is no longer used and is being destroyed. It cleans up resources and is the last call that the service receives."
    ],
    [
     "Lifecycle of an unbound service",
     "startService( ) > onCreate( ) > onStartCommand( ) > service running > onDestroy( ) > shut down"
    ],
    [
     "Lifecycle of a bound service",
     "bindService( ) > onCreate( ) > onBind( ) > clients bound > onUnbind( ) > onDestroy( ) > shut down"
    ],
    [
     "Entire and active lifetime (older slides)",
     "Entire: from onCreate( ) until onDestroy( ) returns. Active: starts with onStartCommand( ) or onBind( ); for a bound service it ends when onUnbind( ) returns."
    ],
    [
     "Thread",
     "Also called a lightweight process: a single sequential flow of programming operations with a definite beginning and an end. It runs within a program."
    ],
    [
     "Multithreading",
     "Two or more tasks executing concurrently within a single program."
    ],
    [
     "On which thread does a service run?",
     "On the same thread that it is created on, by default the main thread. A service is not a background thread."
    ],
    [
     "Two rules of the UI thread (older slides)",
     "1. Do not run long tasks on the main thread. 2. Do not change the UI from a background thread."
    ],
    [
     "Concurrency vs parallelism ‡",
     "Concurrency: tasks make progress in the same period by switching, even on one core. Parallelism: tasks run at the same moment on several cores."
    ]
   ],
   "qa": [
    [
     "Compare between threads and services.",
     "1. Nature: a service is a running Android component in the background of an application; a thread is an OS level feature that divides a process into lightweight tasks.\n2. If destroyed: Android makes sure to restart or resume the service; the OS does not guarantee to restart a thread.\n3. Lifecycle: a service has its own lifecycle, independent of the activity, so it still runs when the activity is destroyed unless it is stopped explicitly; a thread depends on the containing process and is stopped with it.\n4. Memory (sheet): a service has a priority level when Android kills apps because of low memory; threads are not considered.\n5. A service is not a background thread: it runs on the same thread that created it.",
     "Revision sheet 2023/24, Essay 8"
    ],
    [
     "Describe and show by figure the difference between bound and unbound services.",
     "Bound service: allows components of the application, like an activity, to bind themselves with it using bindService( ). It performs its task as long as any application component is bound to it. More than one component can bind at a time.\nUnbound service: does not bind itself to any component, so it performs its tasks independently. It can be (a) a foreground service, which notifies the user about its ongoing operations and the user can interact with it, or (b) a background service, which does not notify the user, and users cannot access it.\nFigure: unbounded = startService() > onCreate() > onStartCommand() > service running > (stopped by itself or a client) > onDestroy() > shut down. Bounded = bindService() > onCreate() > onBind() > clients are bound > (all clients unbind) > onUnbind() > onDestroy() > shut down. The active lifetime starts after onCreate() and ends before onDestroy().",
     "Revision sheet 2023/24, Essay 9"
    ],
    [
     "What is a service? State and describe its types.",
     "A service is a special component that lets an application run in the background to perform long-running operations without a user interface, such as playing music or downloading files.\n1. Foreground: started service; displays a notification that cannot be dismissed while it runs; the user can interact with it; stays alive even when the app is terminated.\n2. Background: started service; does not notify the user; alive only when the app is running. Example: compacting storage.\n3. Bound: components bind to it with bindService( ); client-server interaction; destroyed when all of them unbind."
    ],
    [
     "State and describe the basic callback methods of a service.",
     "onCreate( ): one-time setup when the service is initially created, before onStartCommand( ) or onBind( ).\nonStartCommand( ): invoked after a component calls startService( ); the service then runs indefinitely until stopSelf( ) or stopService( ).\nonBind( ): invoked after a component calls bindService( ) to bind with the service.\nonDestroy( ): invoked when the service is no longer used; it cleans up resources and is the last call that the service receives."
    ],
    [
     "Can a started service be converted into a bound service, and vice versa? Explain with the slides.",
     "2025 slides: \"A bound service can be a started service, but started service cannot be a bound service.\" A bound service can be started by a component that binds to it, or by startService( ) first and binding after that.\nOlder slides: you can also bind to a service that is already started with startService( ), and any service can potentially allow clients to bind to it.\nSo \"started can be converted into bound but not vice versa\" (Exam 2025/26) is False: the slide says the opposite, and \"not vice versa\" is wrong in both slide sets."
    ],
    [
     "What is a thread? What is multithreading? Is a service a background thread?",
     "A thread (lightweight process) is a single sequential flow of programming operations with a definite beginning and an end. It is an independent path of execution within a program and cannot run on its own. Multithreading is two or more tasks executing concurrently within a single program. A service is not a background thread: it runs on the same thread that it is created on."
    ],
    [
     "State the two rules of the main thread and explain why they exist. (older slides)",
     "Rule 1: do not run long tasks on the main thread, because it dispatches events and draws the UI; a network or database operation there freezes the app and may lead to the ANR dialog.\nRule 2: do not change the UI from a background thread, because the Android UI toolkit is not thread-safe.\nSolution: do the work in a worker thread and send the UI step to the main thread, for example with View.post(Runnable)."
    ]
   ],
   "quiz": [
    {
     "q": "Which of the following is not a state in the service lifecycle?",
     "o": [
      [
       "destroyed",
       "The lifecycle of both columns ends with onDestroy( ), so destroyed is a real state of a service."
      ],
      [
       "start",
       "A started service begins with startService( ) and onStartCommand( ), so start is part of the figure."
      ],
      [
       "paused",
       "Correct. Paused belongs to the activity lifecycle (onPause). A service has no screen that can lose the focus."
      ],
      [
       "running",
       "\"Service running\" is written in the figure between onStartCommand( ) and the stop."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25 · Revision sheet 2023/24"
    },
    {
     "q": "Which of the following method is used by services to remove allocated resources?",
     "o": [
      [
       "onStop( )",
       "onStop( ) is an activity callback. The older slides say plainly that a service has no onStop( ) callback."
      ],
      [
       "stopService( )",
       "This is the call that another component makes to stop the service. The cleaning is done in the callback that follows."
      ],
      [
       "onDestroy( )",
       "Correct. The service should implement onDestroy( ) to clean up any resources such as registered listeners and receivers."
      ],
      [
       "stopSelf( )",
       "The service calls it to stop itself when the work is complete. It only leads to onDestroy( )."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "The life cycle of an unbound service is as follows:",
     "o": [
      [
       "onReceive( ) – onDestroy( )",
       "onReceive( ) is the method of a broadcast receiver. It does not appear in any service."
      ],
      [
       "onCreate( ) – onReceive( ) – onDestroy( )",
       "The first and last are right, but the middle one belongs to broadcast receivers, not to services."
      ],
      [
       "onCreate( ) – onStartCommand( ) – onDestroy( )",
       "Correct. This is the left column of the lifecycle figure, which begins with a call to startService( )."
      ],
      [
       "service life cycle is same as activity life cycle",
       "An activity has onStart, onResume, onPause and onStop. A service has its own shorter lifecycle."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What handles background application processing?",
     "o": [
      [
       "services",
       "Correct. A service lets the application run in the background to perform long-running operations."
      ],
      [
       "activities",
       "An activity is a visible single screen for the user. Background work is not its job."
      ],
      [
       "broadcast receivers",
       "A receiver reacts to an event quickly and finishes. It is not made for long processing."
      ],
      [
       "content providers",
       "A content provider manages the data and shares it with other applications."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer · Revision sheet 2023/24"
    },
    {
     "q": "Uploading and downloading data should be done outside the main thread of the app",
     "o": [
      [
       "True",
       "Correct. Network work is a long task. On the main thread it blocks the UI and the application appears to freeze."
      ],
      [
       "False",
       "Doing it on the main thread breaks the first rule: do not run long tasks on the main thread."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "There are two types of services, foreground and background services only",
     "o": [
      [
       "True",
       "The figure has three arrows. Foreground and background are only the two kinds of started services."
      ],
      [
       "False",
       "Correct. The third type is the bound service, which components bind to with bindService( )."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Summer · Revision sheet 2023/24"
    },
    {
     "q": "Bound Services allow the components of the application like activity to bind themselves with them",
     "o": [
      [
       "True",
       "Correct. This is the definition in the slide, and the method used for binding is bindService( )."
      ],
      [
       "False",
       "Binding is exactly what gives this type its name; the started types are the ones that work without it."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Threads and services are the same",
     "o": [
      [
       "True",
       "They differ in nature, in restarting after being destroyed and in lifecycle, as the comparison table shows."
      ],
      [
       "False",
       "Correct. A thread is an OS level feature and a service is an Android component with its own lifecycle."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Summer · Revision sheet 2023/24"
    },
    {
     "q": "Services are a special type of activity that do not have a visual user interface",
     "o": [
      [
       "True",
       "Correct according to the doctors' key and the first lecture. The key idea is \"no visual user interface\". Strictly, a service is a separate component and not an Activity ‡."
      ],
      [
       "False",
       "The sheet and the slide of Lecture 1 use this very sentence, so False loses the mark, although a service is technically a separate component ‡."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2024/25"
    },
    {
     "q": "A music app plays while the user reads mail, and a notification that the user cannot dismiss shows the track with a pause button. Which type of service is it?",
     "o": [
      [
       "foreground",
       "Correct. A foreground service must display a notification, and the user can interact with the ongoing task through it."
      ],
      [
       "background",
       "A background service does not notify the user about what it is doing, so there would be no notification."
      ],
      [
       "bound",
       "Being bound describes a client connection. The sign given here is the permanent notification."
      ],
      [
       "IntentService only",
       "The slides define the type by the notification. IntentService is a class that manages a background thread."
      ]
     ],
     "a": 0
    },
    {
     "q": "Activities A and B are bound to a service that was never started with <code>startService( )</code>. A unbinds. What happens?",
     "o": [
      [
       "The service is destroyed at once",
       "It is destroyed only when all the components unbind, and B is still bound to it."
      ],
      [
       "The service keeps running",
       "Correct. A bound service runs as long as any component is bound to it, and B is still a client."
      ],
      [
       "The service becomes a foreground service",
       "Nothing displays a notification here. Unbinding a client does not change the type of the service."
      ],
      [
       "B is unbound automatically",
       "Each client closes its own connection by calling unbindService( ). A has no effect on B."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the lifecycle figure, which callback stands in the bounded column in the place of <code>onStartCommand( )</code>?",
     "o": [
      [
       "<code>onCreate( )</code>",
       "onCreate( ) is in both columns, one step before the place in question."
      ],
      [
       "<code>onUnbind( )</code>",
       "onUnbind( ) comes later, after all the clients have called unbindService( )."
      ],
      [
       "<code>onDestroy( )</code>",
       "onDestroy( ) is the last callback of both columns, outside the active lifetime."
      ],
      [
       "<code>onBind( )</code>",
       "Correct. After onCreate( ), a started service gets onStartCommand( ) and a bound service gets onBind( )."
      ]
     ],
     "a": 3
    },
    {
     "q": "A started service has finished its download. Which method does the <b>service itself</b> call to end?",
     "o": [
      [
       "<code>unbindService( )</code>",
       "It is called by a client of a bound service to close its connection."
      ],
      [
       "<code>stopSelf( )</code>",
       "Correct. It is your responsibility to stop the service when its work is complete, and the service does it with stopSelf( )."
      ],
      [
       "<code>onDestroy( )</code>",
       "This is a callback that the system invokes when the service is being destroyed. You do not call it to stop."
      ],
      [
       "<code>stopService( )</code>",
       "This one is called by another component, such as an activity, to stop the service from outside."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which type of service offers a client-server interaction that can work across processes using IPC?",
     "o": [
      [
       "background service",
       "It does its task silently and alone after startService( ), with no clients attached to it."
      ],
      [
       "foreground service",
       "Its contact is with the user through a notification. The slides do not describe it as a server."
      ],
      [
       "bound service",
       "Correct. The service acts as a server, and the binding component acts as a client that sends requests and receives results."
      ],
      [
       "all started services",
       "Foreground and background services are the started ones. Requests and results come with binding."
      ]
     ],
     "a": 2
    },
    {
     "q": "A foreground service stays alive even when the app is terminated.",
     "o": [
      [
       "True",
       "Correct. This is the difference from a background service, which is terminated when the app is terminated."
      ],
      [
       "False",
       "The slide of foreground services states it directly. The one that ends with the app is the background service."
      ]
     ],
     "a": 0
    },
    {
     "q": "A thread is a program that can run on its own.",
     "o": [
      [
       "True",
       "A thread always runs within a program. It is a path of execution inside it, not a program by itself."
      ],
      [
       "False",
       "Correct. A thread by itself is not a program because it cannot run on its own; it runs within a program."
      ]
     ],
     "a": 1
    },
    {
     "q": "On which thread does a service run by default?",
     "o": [
      [
       "on the same thread that it is created on",
       "Correct. Services are not background threads; normally this thread is the main thread of the application."
      ],
      [
       "on a new background thread made for it",
       "This is the common misunderstanding of the word \"background\" that the slide warns about."
      ],
      [
       "on the thread that shows its notification",
       "A notification is only a message to the user. It does not decide which thread runs the code of the service."
      ],
      [
       "on no thread, because it has no UI",
       "Every piece of code runs on some thread. Having no UI does not remove this need."
      ]
     ],
     "a": 0
    },
    {
     "q": "Method .... is used to initiate foreground and background services:",
     "o": [
      [
       "invokeService( )",
       "There is no method with this name in Android. It is an invented distractor."
      ],
      [
       "runService( )",
       "There is no method with this name in Android. It only sounds reasonable."
      ],
      [
       "startService( )",
       "Correct. Foreground and background services are both <b>started services</b>, so a component starts them by calling <code>startService( )</code>. (L6, Types of Services)"
      ],
      [
       "bindService( )",
       "This one connects a component to a <b>bound</b> service, it is not the way to start foreground or background ones."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "File download is an example of .... in Android:",
     "o": [
      [
       "Activities",
       "An activity is one visible screen. A long download must go on even when the user leaves the screen."
      ],
      [
       "Services",
       "Correct. Downloading a file is a long-running operation that needs no user interface, and this is the job of a <b>service</b>. The slides give the same example, next to playing music. (L6, What is a Service?)"
      ],
      [
       "Broadcast receivers",
       "A receiver must finish in less than 10 seconds, so a long download does not fit it. (L7)"
      ],
      [
       "Intents",
       "An intent can ask a service to start the download, but it is only the message, not the work."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Started services can be converted into bound services but not vice versa.",
     "o": [
      [
       "True",
       "The sentence swaps the two types of the slide: it is the bound service that can also be started."
      ],
      [
       "False",
       "Correct. The slide says the opposite: <i>a bound service can be a started service, but a started service cannot be a bound service</i>. So the direction in the sentence is reversed. (L6, Bound Services) The older slides say that you can also bind to a service that is already started; then 'not vice versa' is the wrong part, so the sentence is false in both readings."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Services can be considered as background threads.",
     "o": [
      [
       "True",
       "The word 'background' is the trap: it means no user interface, it does not mean a separate thread."
      ],
      [
       "False",
       "Correct. Services are <b>not</b> background threads. A service runs on the same thread that created it, normally the main thread. A thread is a feature of the operating system. (L6, Services and Threads)"
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Threads run in a concurrent manner.",
     "o": [
      [
       "True",
       "Correct. Multithreading means that two or more tasks execute <b>concurrently</b> within a single program. (L6, What is a Thread?)"
      ],
      [
       "False",
       "The definition of multithreading in the slide uses the same word: concurrently."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Concurrency and parallelism terms describe the same approach.",
     "o": [
      [
       "True",
       "One core can give concurrency but it can never give parallelism, so the terms are not the same."
      ],
      [
       "False",
       "Correct. They are different ideas. <b>Concurrency</b>: several tasks make progress in the same period by switching, even on one core. <b>Parallelism</b>: several tasks run at the very same moment on several cores ‡. The slides only say that threads execute concurrently. (L6, What is a Thread?)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "To create a service, you override startCommand( ) method which invokes startService( ) method.",
     "o": [
      [
       "True",
       "The call goes the other way: startService( ) comes first and it leads to onStartCommand( )."
      ],
      [
       "False",
       "Correct. Two mistakes. The method is <code>onStartCommand( )</code>, and the order is reversed: another component calls <code>startService( )</code>, and then the system invokes <code>onStartCommand( )</code>. (L6, Basic Methods of Services)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Background services stay alive even after the termination of the app that invoked it.",
     "o": [
      [
       "True",
       "Staying alive after the app is terminated is written on the slide of foreground services."
      ],
      [
       "False",
       "Correct. The slide says that a background service is alive only when the app is running and is terminated with it. The <b>foreground</b> service is the one that stays alive. (L6, Background Services) Another slide says in general that a service can continue after the app is closed; the sentence about this exact type decides."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "To destroy any type of services, all clients must call unbindService( ) method.",
     "o": [
      [
       "True",
       "The words 'any type' make it wrong: started services have no bound clients to unbind."
      ],
      [
       "False",
       "Correct. Only a <b>bound</b> service is destroyed when all clients unbind. A started service stops with <code>stopSelf( )</code> or <code>stopService( )</code>. (L6, Basic Methods and Lifecycle)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 7,
   "title": "Broadcast Receivers",
   "notes": [
    {
     "h": "Where broadcast receivers fit",
     "pts": [
      "The lecture starts by revising the <b>four core components</b> of a mobile application. Activities and services are finished; this lecture is about the third one.",
      "The word that marks a broadcast receiver is <b>event</b>: something happened in the system (a wireless device was found, the battery is low) and the receiver <b>responds accordingly</b>."
     ],
     "table": [
      [
       "Component",
       "What it is (slide wording)"
      ],
      [
       "Activity",
       "A \"single screen\" that is visible to the user"
      ],
      [
       "Service",
       "Long-running background \"part\" of the app (not a separate process or thread)"
      ],
      [
       "Broadcast receiver",
       "Component that <b>listens for particular Android system \"events\"</b>, e.g. \"found wireless device\", and responds accordingly"
      ],
      [
       "Content provider",
       "Manages app data (usually stored in a database) and data access for queries (Lecture 8)"
      ]
     ]
    },
    {
     "h": "What is a broadcast receiver?",
     "pts": [
      "<b>Definition</b>: a broadcast receiver is a component that <b>responds to different messages (intents)</b> that are <b>broadcasted by the system or other applications</b>. It is a <b>dedicated listener</b> that waits for system-wide or locally transmitted messages.",
      "<b>Examples of events</b> it receives: low battery, incoming calls and SMS, wifi availability, connection of bluetooth devices or of the charger.",
      "Broadcast receivers <b>do not display a user interface</b>. A receiver usually responds by using the <b>notification</b> mechanism to request the user's attention.",
      "They are <b>not intended for long-running tasks</b>: they are meant to execute quickly and return control to the system.",
      "Older slides add:<br>(1) A receiver could respond by <b>executing a specific activity</b> or by a notification.<br>(2) It registers with the system by means of a <b>filter acting as a key</b>. When the broadcasted message <b>matches the key</b>, the receiver is activated.<br>(3) Typical quick operations: <b>updating the UI, launching another component, sending a notification</b>.<br>(4) Receivers can receive both <b>implicit and explicit</b> broadcasts.",
      "The revision sheet asks for the <b>purpose</b> in one phrase: receivers <b>handle communication</b> (between the system, the apps and your app). Handling user interaction is the job of activities, and background processing is the job of services."
     ]
    },
    {
     "h": "Two aspects: broadcasting and receiving",
     "pts": [
      "<b>1. Broadcasting an intent</b>: create an <b>intent object</b>, assign a specific <b>action</b> to it, attach a message to a broadcast receiver, then <b>broadcast it</b>.",
      "<b>2. Receiving the broadcasted intent</b>: create a class that <b>extends BroadcastReceiver</b>, implement the <code>onReceive( )</code> method, and make sure to <b>register the receiver</b> in AndroidManifest.xml.",
      "This slide mentions only the manifest, but registration has <b>two ways</b>: the manifest (static) or <code>registerReceiver( )</code> in Java code (dynamic). Both are explained below.",
      "Think of a radio: sending is the station, the <b>action string</b> is the frequency, and the <b>intent filter</b> is the frequency your radio is set to. Only a matching pair is heard."
     ],
     "fig": [
      "mo-7-radio"
     ],
     "figAt": {
      "mo-7-radio": 3
     },
     "figH": {
      "mo-7-radio": "Who hears this broadcast? The action is the key"
     }
    },
    {
     "h": "Types: static and dynamic receivers",
     "pts": [
      "<b>Static (System) broadcast receivers</b>:<br>(1) They <b>work even when the app is closed</b>.<br>(2) They are declared inside the <b>AndroidManifest.xml</b> file.<br>(3) They are suitable for receiving <b>system-wide broadcasts</b> like device boot completion.",
      "<b>Dynamic (Custom) broadcast receivers</b>:<br>(1) They <b>don't work when the app is closed</b>. They only function when the app is either in the <b>active state</b> or is <b>minimized but still present in the background</b>.<br>(2) They are <b>ideal for receiving broadcasts while an app is active</b>, such as changing in network connectivity.",
      "Exam trap: \"minimized\" is <b>not</b> \"closed\". A dynamic receiver still works in a minimized app, until it is unregistered or the app is closed.",
      "Older slides, conclusion: both types can be useful for <b>different types of events and use cases</b>."
     ],
     "fig": [
      "mo-7-states"
     ],
     "figAt": {
      "mo-7-states": 2
     },
     "figH": {
      "mo-7-states": "Active, minimized, closed: which receiver still hears?"
     }
    },
    {
     "h": "Static receivers and the system events they handle",
     "pts": [
      "A static broadcast receiver is <b>defined in the app's manifest file</b> and can respond to system-wide events <b>even when the app is not running</b>. It is registered with an <b>intent filter</b> that specifies the type of event it can handle.",
      "<b>Example: Boot Completed Receiver</b>. It listens for the <code>ACTION_BOOT_COMPLETED</code> system broadcast, which is triggered when the device <b>finishes booting up</b>. It runs even if the app is not running.",
      "Only the first event in the table needs a <b>permission</b>: <code>android.permission.RECEIVE_BOOT_COMPLETED</code>.",
      "On a real phone: for apps that target Android 8.0 or later, most implicit system broadcasts, such as <code>ACTION_BATTERY_LOW</code> and <code>ACTION_POWER_CONNECTED</code>, no longer reach receivers declared in the manifest; they must be registered in code. <code>ACTION_BOOT_COMPLETED</code> is still allowed ‡. <b>In the exam follow the slide</b>."
     ],
     "table": [
      [
       "Event",
       "Description"
      ],
      [
       "<code>Intent.ACTION_BOOT_COMPLETED</code>",
       "Boot completed. Requires the <code>android.permission.RECEIVE_BOOT_COMPLETED</code> permission"
      ],
      [
       "<code>Intent.ACTION_POWER_CONNECTED</code>",
       "Power got connected to the device"
      ],
      [
       "<code>Intent.ACTION_POWER_DISCONNECTED</code>",
       "Power got disconnected from the device"
      ],
      [
       "<code>Intent.ACTION_BATTERY_LOW</code>",
       "Triggered on low battery. Typically used to reduce activities in your app which consume power"
      ],
      [
       "<code>Intent.ACTION_BATTERY_OKAY</code>",
       "Battery status good again"
      ]
     ],
     "fig": [
      "mo-7-events"
     ],
     "figAt": {
      "mo-7-events": 2
     },
     "figH": {
      "mo-7-events": "One phone, five system events"
     }
    },
    {
     "h": "Dynamic receivers and their examples",
     "pts": [
      "A dynamic broadcast receiver is <b>registered and unregistered at runtime</b>, and can only respond to events <b>while the app is running</b>.",
      "It is typically used for events that are <b>specific to the app</b>, such as events triggered by <b>user actions</b> or <b>data changes</b>. So the sheet statement \"receivers triggered by an action of the user are said to be dynamic\" is <b>True</b>.",
      "<b>Example 1, Button Click Receiver</b>: listens for button click events and responds by performing an action, such as <b>starting a new activity or updating the UI</b>. It is registered and unregistered at runtime.",
      "In real code a click first reaches an <code>OnClickListener</code>; a receiver hears about it only if <code>onClick( )</code> sends a broadcast ‡. That is why the exam can ask you to compare receivers with listeners.",
      "<b>Example 2, Location Change Receiver</b> (older slides): listens for the <code>android.location.PROVIDERS_CHANGED</code> system broadcast, triggered when the device's <b>location provider settings</b> are changed. It can start a location update service or update the UI with the new location."
     ]
    },
    {
     "h": "Creating a receiver, step 1: the class",
     "pts": [
      "<b>Step 1</b>: create a new Java class that <b>extends the BroadcastReceiver class</b> and <b>override the onReceive( ) method</b>.",
      "<code>onReceive( )</code> has <b>two parameters</b>: the <b>Context</b> in which the receiver runs, and the <b>Intent</b> that was broadcast (its action and its extra data).",
      "<b>You never call onReceive( ) yourself</b>: the system calls it when a matching broadcast arrives. When it returns, the receiver has finished.",
      "Time limit: the 2025 slide says a receiver should complete in <b>less than 10 seconds</b>. The course book says <b>5 seconds</b>. Use the slide's 10 seconds in the exam."
     ],
     "code": "public class MyReceiver extends BroadcastReceiver {\n    @Override\n    public void onReceive(Context context,\n                          Intent intent) {\n        // Do something when the\n        // broadcast is received\n    }\n}"
    },
    {
     "h": "Step 2, static registration: the manifest",
     "pts": [
      "<b>Static registration</b>: declare the <code>&lt;receiver&gt;</code> element in the <b>AndroidManifest.xml</b> file, inside <code>&lt;application&gt;</code>.",
      "Read the parts:<br>(1) <code>android:name</code> = the receiver class.<br>(2) <code>&lt;intent-filter&gt;</code> = which broadcasts it wants.<br>(3) <code>&lt;action&gt;</code> = the action string of the event.",
      "The name must be the <b>same as your class</b>. The slide calls the class <code>MyReceiver</code> in step 1 and <code>MyBroadcastReceiver</code> in step 2; in one app use one name. The code above uses <code>MyReceiver</code> ‡.",
      "Two additions for a working app: the boot event also needs its <code>&lt;uses-permission&gt;</code> line (from the events table), and since Android 12 a receiver with an intent filter must state <code>android:exported</code> ‡. The slide shows neither."
     ],
     "code": "<uses-permission android:name=\n  \"android.permission.RECEIVE_BOOT_COMPLETED\" />\n\n<application ... >\n  <receiver android:name=\".MyReceiver\"\n            android:exported=\"true\">\n    <intent-filter>\n      <action android:name=\n        \"android.intent.action.BOOT_COMPLETED\" />\n    </intent-filter>\n  </receiver>\n</application>",
     "fig": [
      "mo-7-manifest"
     ],
     "figAt": {
      "mo-7-manifest": 2
     },
     "figH": {
      "mo-7-manifest": "Break the manifest and boot the phone"
     }
    },
    {
     "h": "Step 2, dynamic registration: registerReceiver( )",
     "pts": [
      "<b>Dynamic registration</b>: register the receiver <b>in the activity or service</b> using <code>registerReceiver( )</code>.",
      "Three lines:<br>(1) make an <b>IntentFilter</b> with the action (the slide's example is airplane mode changed),<br>(2) make an <b>object of the receiver class</b>,<br>(3) call <code>registerReceiver(receiver, filter)</code>: the <b>receiver first</b>, then the filter.",
      "<b>Unregistering</b> (course book): when the receiver is no longer needed, call <code>unregisterReceiver(receiver)</code> with a <b>reference to the same receiver object</b>. So keep the object in a variable.",
      "Good habit: register in <code>onStart( )</code> and unregister in <code>onStop( )</code>. A receiver that stays registered after its activity is destroyed is a leak ‡."
     ],
     "code": "IntentFilter filter = new IntentFilter(\n    Intent.ACTION_AIRPLANE_MODE_CHANGED);\nMyReceiver receiver = new MyReceiver();\nregisterReceiver(receiver, filter);\n\n// later, when it is no longer needed:\nunregisterReceiver(receiver);",
     "fig": [
      "mo-7-dynamic"
     ],
     "figAt": {
      "mo-7-dynamic": 2
     },
     "figH": {
      "mo-7-dynamic": "The life of a dynamic receiver, step by step"
     }
    },
    {
     "h": "Sending your own broadcast (course book 3.4)",
     "pts": [
      "A <b>broadcast intent</b> is an Intent object that is sent with <code>sendBroadcast( )</code>, <code>sendOrderedBroadcast( )</code> or <code>sendStickyBroadcast( )</code>. Apps use it to send messages between components, and the system uses it to announce key system events.",
      "<b>What it carries</b>:<br>(1) an <b>action string</b>, required, normally written like the Java package name (<code>com.example.Broadcast</code>),<br>(2) optional <b>data</b> as key-value pairs with <code>putExtra( )</code>,<br>(3) an optional <b>category</b> with <code>addCategory( )</code>.",
      "<b>Trace</b>: the code above sends the action <code>com.example.Broadcast</code> with <code>MyData = 1000</code>. A receiver whose filter has exactly this action string runs <code>onReceive( )</code>, and there <code>intent.getIntExtra(\"MyData\", 0)</code> gives <b>1000</b> ‡. A receiver with another action string is not called.",
      "<b>Stopped applications</b>: since Android 3.0 a launch control security measure prevents components of <b>stopped applications</b> from being launched by an intent. To allow it, add the flag <code>FLAG_INCLUDE_STOPPED_PACKAGES</code> with <code>addFlags( )</code> before sending.",
      "An intent also has <b>data</b> to operate on, expressed as a <b>Uri</b> (such as a person record in the contacts database). The difference: the <b>action</b> says what happened or what to do, the <b>data</b> says on what."
     ],
     "code": "Intent intent = new Intent();\nintent.setAction(\"com.example.Broadcast\");\nintent.putExtra(\"MyData\", 1000);\nsendBroadcast(intent);\n\n// to reach stopped applications too, add this\n// line before sendBroadcast:\nintent.addFlags(\n    Intent.FLAG_INCLUDE_STOPPED_PACKAGES);",
     "fig": [
      "mo-7-send"
     ],
     "figAt": {
      "mo-7-send": 2
     },
     "figH": {
      "mo-7-send": "Your own broadcast, from new Intent to 1000"
     }
    },
    {
     "h": "Static vs. dynamic: the comparison table",
     "pts": [
      "Learn the <b>five features</b> in order: <b>Registration, App running requirements, Lifecycle, Performance, Examples</b>.",
      "<b>Lifecycle</b> is the row that exams like: static = <b>independent</b> of the app components; dynamic = <b>tied</b> to the component that registered it, for example an activity.",
      "<b>Performance</b>: the dynamic type is more efficient, because it is active only when needed."
     ],
     "table": [
      [
       "Feature",
       "Static broadcast receiver",
       "Dynamic broadcast receiver"
      ],
      [
       "Registration",
       "Registered in AndroidManifest.xml",
       "Registered at runtime using <code>registerReceiver( )</code>"
      ],
      [
       "App running requirements",
       "Can receive broadcasts even if the app is not running",
       "Receives broadcasts only when the app is running"
      ],
      [
       "Lifecycle",
       "Exists independently of app components",
       "Tied to the lifecycle of the registering component (e.g. activity)"
      ],
      [
       "Performance",
       "May consume more resources",
       "More efficient as it is active only when needed"
      ],
      [
       "Examples",
       "System events like device boot, battery changes",
       "Events relevant during app usage, like network changes or button clicks"
      ]
     ]
    },
    {
     "h": "Services vs. broadcast receivers (exam essay)",
     "pts": [
      "This table was an <b>8-mark essay</b> in the final of 2024/2025. Learn the <b>eight features</b>: Purpose, Execution time, Trigger, UI, Registration, Resource management, Aliveness, Examples.",
      "The key pair of words: a receiver is <b>event driven</b>, a service is <b>task driven</b>.",
      "<b>Aliveness</b>, in simple words: one run of a receiver ends when <code>onReceive( )</code> completes. The slide adds \"otherwise it is static so it runs indefinitely\": the static receiver <b>stays registered</b> and will be called again for the next event; its code does not run all the time ‡.",
      "Older slides add about services: they are <b>started and stopped</b>, can be <b>bound</b> to other components to communicate, and run in the <b>foreground</b> (with a persistent notification) or in the <b>background</b>. \"The main difference is the <b>type of tasks</b> they are designed to handle\": quick, event-driven tasks against long-running, background operations.",
      "<b>What if an event needs long work?</b> The receiver should only start the work, for example start a service that downloads the file, and return quickly."
     ],
     "table": [
      [
       "Feature",
       "Broadcast receiver",
       "Service"
      ],
      [
       "Purpose",
       "Responds to system-wide or app specific broadcast events, so it is <b>event driven</b>",
       "Performs long running background operations, so it is <b>task driven</b>"
      ],
      [
       "Execution time",
       "Short lived: should complete in less than 10 seconds",
       "Can run indefinitely until stopped"
      ],
      [
       "Trigger",
       "Triggered by broadcasts",
       "Starts when explicitly invoked"
      ],
      [
       "UI",
       "No direct UI, but can start activities if needed",
       "No UI, operates in the background"
      ],
      [
       "Registration",
       "Declared in manifest or registered at runtime",
       "Declared in manifest"
      ],
      [
       "Resource management",
       "Minimum resource usage",
       "May consume more resources"
      ],
      [
       "Aliveness",
       "Once <code>onReceive( )</code> completes, the receiver is finished, otherwise it is static so it runs indefinitely",
       "Service can continue even when the app is minimized or destroyed"
      ],
      [
       "Examples",
       "Handle events like connectivity",
       "Playing music, downloading files"
      ]
     ],
     "fig": [
      "mo-7-limit"
     ],
     "figAt": {
      "mo-7-limit": 4
     },
     "figH": {
      "mo-7-limit": "The 10 second limit: receiver or service?"
     }
    },
    {
     "h": "Broadcast receivers vs. event listeners (exam essay)",
     "pts": [
      "The final of 2025/2026 asked \"Compare between broadcast receivers and <b>listeners</b>\" (6 marks). <b>No slide has this table</b>; this one is built from the slides on receivers and on click listeners (Lectures 3, 4 and 7).",
      "Read the question carefully: \"listeners\" is not \"services\". The services table is a different essay.",
      "<b>What they share</b>: both wait for an event, and then a <b>callback method</b> runs. The slide even calls a receiver \"a dedicated listener\".",
      "A listener in code: <pre>btn.setOnClickListener(\n  new View.OnClickListener() {\n    @Override\n    public void onClick(View v) {\n      // respond to the click\n    }\n});</pre>"
     ],
     "table": [
      [
       "Point",
       "Broadcast receiver",
       "Event listener"
      ],
      [
       "What it is",
       "A core component: a class that extends BroadcastReceiver",
       "An interface attached to a view, such as View.OnClickListener"
      ],
      [
       "Waits for",
       "Broadcast intents from the system or other apps: low battery, boot completed",
       "An action of the user on one widget: click, long-tap"
      ],
      [
       "Method called",
       "<code>onReceive(Context, Intent)</code>",
       "<code>onClick(View v)</code>"
      ],
      [
       "Registration",
       "In the manifest (static) or with <code>registerReceiver( )</code> (dynamic)",
       "In code with <code>setOnClickListener( )</code>, never in the manifest"
      ],
      [
       "Scope",
       "System-wide: messages from the system and other applications",
       "Only the view it is attached to ‡"
      ],
      [
       "App closed",
       "The static type still works",
       "Does not work: the view does not exist ‡"
      ],
      [
       "User interface",
       "Has no user interface",
       "Belongs to a view on the screen"
      ]
     ],
     "fig": [
      "mo-7-hear"
     ],
     "figAt": {
      "mo-7-hear": 2
     },
     "figH": {
      "mo-7-hear": "Listener or receiver: who reacts?"
     }
    }
   ],
   "cards": [
    [
     "Broadcast receiver",
     "A component that responds to different messages (intents) broadcasted by the system or other applications. A dedicated listener that waits for system-wide or locally transmitted messages."
    ],
    [
     "Examples of events received by broadcast receivers",
     "Low battery, incoming calls and SMS, wifi availability, connection of bluetooth devices or charger."
    ],
    [
     "Does a broadcast receiver have a user interface?",
     "No. It usually uses the notification mechanism to request the user's attention."
    ],
    [
     "Two aspects of broadcast receivers",
     "1) Broadcasting an intent. 2) Receiving the broadcasted intent."
    ],
    [
     "onReceive(Context, Intent)",
     "The method you override in a class that extends BroadcastReceiver. The system calls it when a matching broadcast arrives."
    ],
    [
     "Static (System) receiver",
     "Declared in AndroidManifest.xml. Works even when the app is closed. Suitable for system-wide broadcasts like boot completion."
    ],
    [
     "Dynamic (Custom) receiver",
     "Registered and unregistered at runtime in Java code. Works only while the app is active or minimized in the background."
    ],
    [
     "ACTION_BOOT_COMPLETED",
     "Sent when the device finishes booting up. Requires the RECEIVE_BOOT_COMPLETED permission."
    ],
    [
     "ACTION_BATTERY_LOW",
     "Triggered on low battery. Used to reduce activities in your app which consume power."
    ],
    [
     "ACTION_BATTERY_OKAY",
     "Battery status good again."
    ],
    [
     "ACTION_POWER_CONNECTED / ACTION_POWER_DISCONNECTED",
     "Power got connected to / disconnected from the device."
    ],
    [
     "Steps to create a broadcast receiver",
     "1) A class that extends BroadcastReceiver and overrides onReceive( ). 2) Register it: <receiver> in the manifest (static) or registerReceiver( ) (dynamic)."
    ],
    [
     "registerReceiver(receiver, filter)",
     "Registers a dynamic receiver from an activity or service. The filter is an IntentFilter with the action."
    ],
    [
     "unregisterReceiver(receiver)",
     "Cancels a dynamic registration, using a reference to the same receiver object."
    ],
    [
     "sendBroadcast(intent)",
     "Broadcasts an intent that has an action string and optional extra data and category."
    ],
    [
     "Lifecycle: static vs dynamic",
     "Static: exists independently of app components. Dynamic: tied to the lifecycle of the registering component."
    ],
    [
     "Performance: static vs dynamic",
     "Static may consume more resources. Dynamic is more efficient as it is active only when needed."
    ],
    [
     "Receiver vs service in two words each",
     "Receiver: event driven. Service: task driven."
    ],
    [
     "Time limit of a receiver",
     "It should complete in less than 10 seconds (slide). The course book says 5 seconds."
    ],
    [
     "Location Change Receiver (older slides)",
     "A dynamic receiver for android.location.PROVIDERS_CHANGED: the location provider settings were changed."
    ]
   ],
   "qa": [
    [
     "Compare between services and broadcast receivers.",
     "1) Purpose. Receiver: responds to system-wide or app specific broadcast events, so it is event driven. Service: performs long running background operations, so it is task driven.\n2) Execution time. Receiver: short lived, should complete in less than 10 seconds. Service: can run indefinitely until stopped.\n3) Trigger. Receiver: triggered by broadcasts. Service: starts when explicitly invoked.\n4) UI. Receiver: no direct UI, but can start activities if needed. Service: no UI, operates in the background.\n5) Registration. Receiver: declared in the manifest or registered at runtime. Service: declared in the manifest.\n6) Resource management. Receiver: minimum resource usage. Service: may consume more resources.\n7) Aliveness. Receiver: finished once onReceive( ) completes (a static one stays registered). Service: can continue even when the app is minimized or destroyed.\n8) Examples. Receiver: events like connectivity. Service: playing music, downloading files.",
     "Exam 2024/25"
    ],
    [
     "Compare between broadcast receivers and listeners.",
     "No slide has this table; it is built from the slides on receivers and on click listeners.\n1) What it is. Receiver: a core component, a class that extends BroadcastReceiver. Listener: an interface attached to a view, such as View.OnClickListener.\n2) Waits for. Receiver: broadcast intents from the system or other apps. Listener: an action of the user on one widget, such as a click.\n3) Method called. Receiver: onReceive(Context, Intent). Listener: onClick(View v).\n4) Registration. Receiver: in the manifest (static) or with registerReceiver( ) (dynamic). Listener: in code with setOnClickListener( ).\n5) Scope. Receiver: system-wide. Listener: only its view.\n6) App closed. Receiver: the static type still works. Listener: does not work.\n7) User interface. Receiver: none. Listener: belongs to a view on the screen.\nCommon point: both wait for an event and then a callback method runs.",
     "Exam 2025/26"
    ],
    [
     "What is a broadcast receiver? Give examples of the events it receives.",
     "A broadcast receiver is a component that responds to different messages (intents) that are broadcasted by the system or other applications. It is a dedicated listener that waits for system-wide or locally transmitted messages.\nExamples of events: low battery, incoming calls and SMS, wifi availability, connection of bluetooth devices or charger.\nIt does not display a user interface; it usually uses a notification to request the user's attention. It is not intended for long-running tasks: it executes quickly and returns control to the system."
    ],
    [
     "Describe the two aspects of broadcast receivers.",
     "1) Broadcasting an intent: create an intent object, assign a specific action to it, attach a message to a broadcast receiver, then broadcast it with sendBroadcast( ).\n2) Receiving the broadcasted intent: create a class that extends BroadcastReceiver, implement the onReceive( ) method, and register the receiver (in AndroidManifest.xml, or with registerReceiver( ))."
    ],
    [
     "Compare between static and dynamic broadcast receivers.",
     "1) Registration. Static: in AndroidManifest.xml. Dynamic: at runtime using registerReceiver( ).\n2) App running requirements. Static: can receive broadcasts even if the app is not running. Dynamic: only when the app is running.\n3) Lifecycle. Static: exists independently of app components. Dynamic: tied to the lifecycle of the registering component (e.g. activity).\n4) Performance. Static: may consume more resources. Dynamic: more efficient, as it is active only when needed.\n5) Examples. Static: system events like device boot, battery changes. Dynamic: events during app usage, like network changes or button clicks."
    ],
    [
     "State five system events that static broadcast receivers can handle, and when each one is triggered.",
     "1) ACTION_BOOT_COMPLETED: the device finished booting; requires the RECEIVE_BOOT_COMPLETED permission.\n2) ACTION_POWER_CONNECTED: power got connected to the device.\n3) ACTION_POWER_DISCONNECTED: power got disconnected from the device.\n4) ACTION_BATTERY_LOW: low battery; used to reduce the activities of the app which consume power.\n5) ACTION_BATTERY_OKAY: the battery status is good again."
    ],
    [
     "Write the steps and the code to create a broadcast receiver and register it statically and dynamically.",
     "Step 1: a class that extends BroadcastReceiver and overrides onReceive( ).\n\npublic class MyReceiver extends BroadcastReceiver {\n  @Override\n  public void onReceive(Context context, Intent intent) {\n    // do something\n  }\n}\n\nStep 2, static: in AndroidManifest.xml, inside <application>:\n\n<receiver android:name=\".MyReceiver\">\n  <intent-filter>\n    <action android:name=\"android.intent.action.BOOT_COMPLETED\" />\n  </intent-filter>\n</receiver>\n\nStep 2, dynamic: in the activity or service:\n\nIntentFilter filter = new IntentFilter(Intent.ACTION_AIRPLANE_MODE_CHANGED);\nMyReceiver receiver = new MyReceiver();\nregisterReceiver(receiver, filter);\n\nWhen it is no longer needed: unregisterReceiver(receiver);"
    ],
    [
     "An app must (a) start a daily alarm again after the phone restarts, and (b) show \"offline\" on its screen while the user is using it. Which receiver type fits each one, and why?",
     "(a) Static: boot completion is a system-wide event and it happens while the app is closed. Declare the receiver in the manifest with BOOT_COMPLETED and add the RECEIVE_BOOT_COMPLETED permission.\n(b) Dynamic: the message matters only while the app is active. Register it with registerReceiver( ) and unregister it when the screen is no longer shown. It is more efficient, because it is active only when needed."
    ],
    [
     "Write code that broadcasts an intent with the action com.example.Broadcast and the value MyData = 1000. Which receivers get it?",
     "Intent intent = new Intent();\nintent.setAction(\"com.example.Broadcast\");\nintent.putExtra(\"MyData\", 1000);\nsendBroadcast(intent);\n\nOnly receivers whose intent filter contains the action string \"com.example.Broadcast\" are activated: the filter acts as a key. Since Android 3.0, components of stopped applications do not get it unless the flag FLAG_INCLUDE_STOPPED_PACKAGES is added to the intent."
    ],
    [
     "Why should a broadcast receiver not download a large file inside onReceive( )? What should it do instead?",
     "A receiver is short lived: it should complete in less than 10 seconds and return control to the system. A download is a long-running task, which is the purpose of a service. So onReceive( ) should only start a service that downloads the file, and then return."
    ]
   ],
   "quiz": [
    {
     "q": "What is the purpose of Broadcast Receivers in Android?",
     "o": [
      [
       "handle user interaction",
       "Handling user interaction is the job of an activity, which has a screen. A receiver has no user interface."
      ],
      [
       "handle background processing",
       "Background processing is what services handle. A receiver must finish in a few seconds."
      ],
      [
       "handle communication",
       "Correct. A receiver takes the messages that the system or other apps broadcast, so it handles communication."
      ],
      [
       "none",
       "One of the listed purposes is right: communication by broadcast messages, so \"none\" is wrong."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "Broadcast receivers which are triggered by an action of the user are said to be dynamic",
     "o": [
      [
       "True",
       "Correct. Dynamic receivers are used for events specific to the app, such as events triggered by user actions."
      ],
      [
       "False",
       "The static type is for system-wide events like boot completion; user actions belong to the dynamic type."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "static broadcast receivers are defined in the app's manifest file",
     "o": [
      [
       "True",
       "Correct. They are declared with a receiver element and an intent filter inside AndroidManifest.xml."
      ],
      [
       "False",
       "The type that is not in the manifest is the dynamic one, which is registered by registerReceiver( )."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "dynamic broadcast receivers are registered and unregistered at runtime",
     "o": [
      [
       "True",
       "Correct. The code calls registerReceiver( ) and later unregisterReceiver( ) while the app is running."
      ],
      [
       "False",
       "A registration that is fixed before running, in the manifest, describes the static type."
      ]
     ],
     "a": 0,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "How does a broadcast receiver usually request the attention of the user?",
     "o": [
      [
       "By drawing its own layout file",
       "A receiver has no user interface, so it has no layout of its own to draw."
      ],
      [
       "By using the notification mechanism",
       "Correct. The slide says it usually responds by using the notification mechanism."
      ],
      [
       "By waiting until the app is opened",
       "It responds as soon as the event arrives. Waiting would make the event useless."
      ],
      [
       "By running a CursorLoader query",
       "A CursorLoader reads data from a content provider in the background. It does not alert anybody."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which method must a class that extends BroadcastReceiver implement?",
     "o": [
      [
       "onReceive( )",
       "Correct. The system calls onReceive(Context, Intent) when a matching broadcast arrives."
      ],
      [
       "onStartCommand( )",
       "This is the method of a started service, called after startService( )."
      ],
      [
       "onCreateView( )",
       "This is a fragment method that builds the view of the fragment."
      ],
      [
       "sendBroadcast( )",
       "This method sends an intent. It is called by the sender, not implemented by the receiver."
      ]
     ],
     "a": 0
    },
    {
     "q": "A receiver must react when the phone finishes booting, although the user has not opened the app. How should it be registered?",
     "o": [
      [
       "With registerReceiver( ) in onCreate( )",
       "onCreate( ) runs only after the app is opened, so the boot event would already be lost."
      ],
      [
       "With setOnClickListener( ) on a button",
       "A click listener waits for the user to press a view. It cannot hear a system event."
      ],
      [
       "With startService( ) from an activity",
       "This starts a service from a running activity. It does not register anything for the boot event."
      ],
      [
       "With a receiver element in AndroidManifest.xml",
       "Correct. A static receiver works even when the app is closed, which is needed for boot completion."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which system event requires a special permission according to the lecture table?",
     "o": [
      [
       "Intent.ACTION_BATTERY_LOW",
       "The table only says it is triggered on low battery. No permission is written for it."
      ],
      [
       "Intent.ACTION_POWER_CONNECTED",
       "The table only says that power got connected. No permission is written for it."
      ],
      [
       "Intent.ACTION_BOOT_COMPLETED",
       "Correct. It requires the permission android.permission.RECEIVE_BOOT_COMPLETED."
      ],
      [
       "Intent.ACTION_BATTERY_OKAY",
       "It means the battery status is good again. The table lists no permission for it."
      ]
     ],
     "a": 2
    },
    {
     "q": "An app wants to stop its heavy animations when the battery becomes weak. Which action should its receiver listen for?",
     "o": [
      [
       "ACTION_BATTERY_LOW",
       "Correct. It is typically used to reduce the activities of the app which consume power."
      ],
      [
       "ACTION_BATTERY_OKAY",
       "This one means the battery is good again, so it is the moment to restart the animations."
      ],
      [
       "ACTION_POWER_DISCONNECTED",
       "The charger was removed, but the battery may still be full at that moment."
      ],
      [
       "ACTION_BOOT_COMPLETED",
       "It is sent once after the device starts and says nothing about the battery level."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the correct order of the arguments in the dynamic registration of the lecture?",
     "o": [
      [
       "registerReceiver(filter, receiver)",
       "The order is reversed. The first argument is the receiver object, so this does not compile."
      ],
      [
       "registerReceiver(receiver, filter)",
       "Correct. First the object of the receiver class, then the IntentFilter with the action."
      ],
      [
       "registerReceiver(intent, receiver)",
       "An Intent is what gets broadcast. Registration needs an IntentFilter, not an Intent."
      ],
      [
       "registerReceiver(context, intent)",
       "These are the parameters of onReceive( ), not of the registration method."
      ]
     ],
     "a": 1
    },
    {
     "q": "A dynamic receiver was registered in an activity. The user presses Home, so the app is minimized, and it was not unregistered. What does the lecture say about the receiver?",
     "o": [
      [
       "It stops, because it needs a visible screen",
       "The slide allows two states: active, and minimized but still present in the background."
      ],
      [
       "It turns into a static receiver",
       "The type is decided by where it is registered. Nothing is written into the manifest at runtime."
      ],
      [
       "It still functions",
       "Correct. Dynamic receivers function while the app is minimized but still present in the background."
      ],
      [
       "It works only after the next boot",
       "Boot is one event among many. A dynamic registration is lost after a restart, not started by it."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which pair of words describes the purpose of the two components in the comparison table?",
     "o": [
      [
       "Receiver: task driven; service: event driven",
       "The two words are swapped. The receiver waits for events and the service does a task."
      ],
      [
       "Receiver: screen driven; service: task driven",
       "A receiver has no direct user interface, so no screen drives it. It is driven by events."
      ],
      [
       "Receiver: event driven; service: data driven",
       "The first half is right, but the table describes the service as task driven, for long operations."
      ],
      [
       "Receiver: event driven; service: task driven",
       "Correct. The receiver responds to broadcast events; the service performs long-running operations."
      ]
     ],
     "a": 3
    },
    {
     "q": "According to the lecture slides, how long may a broadcast receiver take?",
     "o": [
      [
       "Less than 10 seconds",
       "Correct. The comparison table says it is short lived and should complete in less than 10 seconds."
      ],
      [
       "Less than 60 seconds",
       "One minute is far above the limit of the slide. Work of this length belongs to a service."
      ],
      [
       "Until stopSelf( ) is called",
       "stopSelf( ) ends a started service. A receiver ends when onReceive( ) returns."
      ],
      [
       "Until the activity is destroyed",
       "The limit is about one run of onReceive( ), not about the life of an activity."
      ]
     ],
     "a": 0
    },
    {
     "q": "A dynamic broadcast receiver is tied to the lifecycle of the component that registered it.",
     "o": [
      [
       "True",
       "Correct. The table says it is tied to the registering component, for example an activity."
      ],
      [
       "False",
       "Independence from other app components is the property of the static receiver in the table."
      ]
     ],
     "a": 0
    },
    {
     "q": "Dynamic broadcast receivers are registered using Java code.",
     "o": [
      [
       "True",
       "Correct. A dynamic receiver is registered at run time by calling <code>registerReceiver( )</code> with an IntentFilter in the Java code. A static one is declared in the manifest. (L7, Static vs. Dynamic)"
      ],
      [
       "False",
       "Registering in the manifest file is the static type. The dynamic type needs code while the app runs."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Method onReceive( ) is called to receive a broadcast intent.",
     "o": [
      [
       "True",
       "Correct. You extend <code>BroadcastReceiver</code> and implement <code>onReceive(Context, Intent)</code>. The system calls it when a matching broadcast arrives. (L7, Aspects of Broadcast Receivers)"
      ],
      [
       "False",
       "onReceive( ) is the one method that every broadcast receiver class has to implement."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The following component is ideal for receiving broadcasts while an app is active:",
     "o": [
      [
       "An intent",
       "An intent is the message that is broadcast. It is not the component that receives it."
      ],
      [
       "Static broadcast receiver",
       "Static receivers suit system-wide broadcasts, such as boot completion, even when the app is closed."
      ],
      [
       "Dynamic broadcast receiver",
       "Correct. The slide says that <b>dynamic</b> receivers are ideal for receiving broadcasts while an app is active, such as a change in network connectivity. (L7, Types of Broadcast Receivers)"
      ],
      [
       "Static and dynamic receivers (b and c)",
       "Only the dynamic type is described as ideal for an active app. The static type uses more resources."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Lifecycle of a static broadcast receiver is independent of other app components.",
     "o": [
      [
       "True",
       "Correct. The comparison table says that a static receiver exists independently of the app components, while a dynamic one is tied to the lifecycle of the component that registered it. (L7, Static vs. Dynamic)"
      ],
      [
       "False",
       "Being tied to another component is the property of the dynamic receiver, not of the static one."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "What responds to the broadcasting messages obtained from various applications?",
     "o": [
      [
       "Services",
       "A service does background work after it is started. It does not wait for broadcasts."
      ],
      [
       "Activities",
       "An activity shows a screen. It is started by an intent, not by a broadcast."
      ],
      [
       "Broadcast receivers",
       "Correct. A <b>broadcast receiver</b> responds to messages (intents) broadcast by the system or by other applications. (L7, What is a Broadcast Receiver?) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "Content provider",
       "A content provider answers requests for data, not broadcast messages."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "Broadcast receivers and services do not need user interface.",
     "o": [
      [
       "True",
       "Correct. Both work without a screen. A service runs in the background, and a receiver usually uses a notification to get the attention of the user. (L6 and L7) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "False",
       "Only the activity needs a user interface. These two components never draw one."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "Static broadcast receivers cannot work if the app is closed.",
     "o": [
      [
       "True",
       "The limit in the sentence belongs to the dynamic receivers, which need a running app."
      ],
      [
       "False",
       "Correct. Static receivers <b>do</b> work when the app is closed, because they are declared in the manifest. The dynamic ones do not. (L7, Types of Broadcast Receivers) The revision sheet of the doctors has the same question with this answer."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Summer"
    }
   ]
  },
  {
   "n": 8,
   "title": "Content Providers and App Data",
   "notes": [
    {
     "h": "What is a content provider?",
     "pts": [
      "<b>Definition</b>: a content provider is a component in Android that <b>manages access to a structured set of data</b>. It <b>encapsulates</b> the data and provides mechanisms for defining <b>data security</b>.",
      "It allows applications to <b>share data with other applications</b> in a <b>secure and consistent</b> manner.",
      "It acts as an <b>interface to data stored in different locations</b> (e.g. <b>database, file, cloud</b>). The app that asks does not need to know where the data really is.",
      "<b>Android built-in content providers</b>: <b>Contacts, Media Storage and Calendar</b>. The final of 2025/2026 called them \"built-in services\" in a True or False question: that is <b>False</b>, they are providers.",
      "Do not mix it with a <b>database</b>: SQLite <b>stores</b> the rows, while the content provider <b>manages</b> who can reach them and how. The revision sheet asks both: built-in database = SQLite; handles issues of managing databases = content provider."
     ]
    },
    {
     "h": "Basics: who uses it, two scenarios, what it coordinates",
     "pts": [
      "Content providers are <b>primarily used by other applications</b>, which access the provider using a <b>provider client object</b>. Together, providers and provider clients offer a consistent, standard interface to data that also handles <b>interprocess communication</b> and <b>secure data access</b>.",
      "<b>Two scenarios</b>:<br>(a) implementing code to <b>access an existing content provider in another application</b>, such as the contact list and calendar,<br>(b) <b>creating a new content provider</b> in your application to <b>share data with other applications</b>, such as reading latest weather data, or your to do list.",
      "<b>It coordinates access to the data storage layer</b> for these APIs and components:<br>(1) <b>Sharing access</b> to your application data with other applications<br>(2) <b>Sending data to a widget</b><br>(3) <b>Returning custom search suggestions</b> for your application through the search framework<br>(4) <b>Synchronizing</b> application data with your server<br>(5) <b>Loading data in your UI</b> using a CursorLoader",
      "Older slides name the classes: search suggestions use <code>SearchRecentSuggestionsProvider</code>; synchronizing uses an implementation of <code>AbstractThreadedSyncAdapter</code>. Their figure puts <b>ContentProvider in the middle</b>, with two-way arrows to: AbstractThreadedSyncAdapter, CursorLoader, other applications, widgets, search, and the data storages.",
      "Older slides: a provider manages access to a <b>central repository of data</b>, is part of an Android application which often has its own UI, and presents data to external applications as <b>one or more tables</b> similar to the tables of a <b>relational database</b>."
     ]
    },
    {
     "h": "Core components of content providers (exam essay)",
     "pts": [
      "The final of 2024/2025 asked: \"Describe core components of content providers\" (8 marks). There are <b>three</b>.",
      "<b>1. ContentProvider</b>: <b>server-side</b> component that <b>handles data requests</b>. It is the <b>base class that you extend</b> to create your own content provider.",
      "<b>2. ContentResolver</b>: <b>client-side API</b> to access data from a content provider. It provides applications access to the content model, and communicates with the content provider <b>as a client</b>.",
      "<b>3. Content URI</b>: a <b>Uniform Resource Identifier</b> that <b>identifies data in a provider</b>. It includes the authority and the data path.<br><b>authority</b>: unique name of the content provider (usually the package name).<br><b>path</b>: table or dataset.<br><b>id</b>: specific row (<b>optional</b>).",
      "<b>Read an example</b>: in <code>content://com.example.app.provider/users/1</code> the authority is <code>com.example.app.provider</code>, the path is <code>users</code>, and the id is <code>1</code>: row 1 of the table users. Without <code>/1</code> the URI means the whole table."
     ],
     "formula": [
      "content://<authority>/<path>/<id>",
      "content://com.example.app.provider/users/1"
     ],
     "fig": [
      "mo-8-uri"
     ],
     "figAt": {
      "mo-8-uri": 4
     },
     "figH": {
      "mo-8-uri": "Take a content URI apart"
     }
    },
    {
     "h": "Figure: interaction between provider, other classes and storage",
     "pts": [
      "The final of 2025/2026 asked to <b>describe and draw</b> this figure (6 marks). Five boxes, joined by <b>two-way arrows</b>: the request goes one way and the result returns the same way.",
      "On the slide the first four boxes are one above the other, and <b>Data storage</b> is a cylinder to the <b>right</b> of ContentProvider.",
      "<b>Describe it</b>:<br>(1) The <b>Activity or Fragment</b> needs data and calls a CursorLoader.<br>(2) The <b>CursorLoader</b> runs the query asynchronously in the background.<br>(3) The <b>ContentResolver</b> reads the authority of the URI and directs the request to the right provider.<br>(4) The <b>ContentProvider</b> performs the query on the storage.<br>(5) The <b>Data storage</b> (database, file) gives the rows, which go back to the UI as a <b>Cursor</b>.",
      "Memory line for the order: <b>UI, Loader, Resolver, Provider, Storage</b>. The UI never touches the provider or the storage directly."
     ],
     "code": "+----------------------+\n| Activity or Fragment |\n+----------------------+\n          ^\n          v\n+----------------------+\n|     CursorLoader     |\n+----------------------+\n          ^\n          v\n+----------------------+\n|   ContentResolver    |\n+----------------------+\n          ^\n          v\n+----------------------+      (==============)\n|   ContentProvider    | <--> ( Data storage )\n+----------------------+      (==============)",
     "fig": [
      "mo-8-figure"
     ],
     "figAt": {
      "mo-8-figure": 2
     },
     "figH": {
      "mo-8-figure": "The exam figure: the request goes down, the Cursor comes up"
     }
    },
    {
     "h": "The content resolver",
     "pts": [
      "The Content Resolver is the <b>single, global instance in your application</b> that provides access to <b>your (and other applications') content providers</b>. An exam sentence that ends with \"access to <b>activities</b>\" is <b>False</b>.",
      "It <b>accepts requests from clients</b>, and <b>resolves</b> these requests by directing them to the content provider with a distinct <b>authority</b> (a unique identifier of the provider that tells which app owns it).",
      "To do this, it <b>stores a mapping from authorities to content providers</b>. This design is important, as it allows a <b>simple and secure</b> means of accessing other applications' content providers.",
      "It includes the <b>CRUD</b> methods (create, read, update, delete) that correspond to the <b>abstract methods</b> of the ContentProvider class: <b>insert, query, update, delete</b>. So create = <code>insert( )</code> and read = <code>query( )</code>.",
      "Older slides: the resolver <b>does not know the implementation</b> of the providers it interacts with, nor does it need to know. Each method is passed a <b>URI</b> that specifies which provider to interact with.",
      "<b>What the provider adds</b>: an abstraction from the underlying data source (i.e. a SQLite database), data security (by enforcing <b>read/write permissions</b>), and a standard interface that connects data in one process with code running in another process."
     ]
    },
    {
     "h": "Accessing a provider: the CursorLoader pattern",
     "pts": [
      "Older slides: to access data in a content provider, you use the <b>ContentResolver object in your application's context</b> to communicate with the provider <b>as a client</b>. The provider object receives the requests, performs the requested action, and returns the results.",
      "<b>Common pattern from the UI</b>: use a <b>CursorLoader</b> to run an <b>asynchronous query in the background</b>. The activity calls a CursorLoader, which in turn gets the ContentProvider <b>using the ContentResolver</b>.",
      "<b>Why?</b> This lets the UI <b>continue to be available to the user while the query is running</b>. A long query on the main thread would freeze the screen.",
      "Note: in current Android the loaders, CursorLoader included, are deprecated in favour of ViewModel with LiveData ‡. The course and its exams still use CursorLoader."
     ],
     "fig": [
      "mo-8-loader"
     ],
     "figAt": {
      "mo-8-loader": 2
     },
     "figH": {
      "mo-8-loader": "The same slow query, with and without a CursorLoader"
     }
    },
    {
     "h": "What happens when a query is made: 4 steps",
     "pts": [
      "<b>Step 1</b>: a call to <code>getContentResolver( ).query(...)</code> is made. It invokes the <b>Content Resolver's</b> query method, <b>not</b> the ContentProvider's.",
      "<b>Step 2</b>: the Content Resolver <b>parses the URI argument and extracts its authority</b>.",
      "<b>Step 3</b>: the Content Resolver <b>directs the request to the content provider registered with the (unique) authority</b>, by calling the Content Provider's query method.",
      "<b>Step 4</b>: when the Content Provider's query method is invoked, the query is performed and a <b>Cursor is returned</b> (or an <b>exception is thrown</b>).",
      "<b>Trace</b>: for <code>content://com.example.myprovider/items</code> the resolver extracts the authority <code>com.example.myprovider</code>, finds the provider registered with it, and that provider reads the table <code>items</code>.",
      "Slip in the slide: it writes the parameters as query(Uri, String, String, String, String). The real types are <code>query(Uri, String[], String, String[], String)</code>, because projection and selectionArgs are <b>arrays</b> ‡."
     ],
     "fig": [
      "mo-8-route"
     ],
     "figAt": {
      "mo-8-route": 4
     },
     "figH": {
      "mo-8-route": "How the resolver finds the right provider"
     }
    },
    {
     "h": "query( ) in code, compared to SQL SELECT",
     "pts": [
      "<b>Read the table</b>: Uri is the FROM, projection is the list of columns, selection is the WHERE, sortOrder is the ORDER BY. The result is a <b>Cursor</b>.",
      "<b>selectionArgs</b> (older slides): it has no exact SQL equivalent; its values <b>replace the ? placeholders</b> in the selection, in order.",
      "<b>Slip in the 2025 code</b>: it passes only <b>four</b> arguments and leaves <code>selectionArgs</code> out, so it does not compile. The older slide has all <b>five</b>, and the code above follows it ‡. (The comment \"Queries the UserDictionary\" also comes from the older slide; the 2025 URI is <code>com.example.myprovider/items</code>.)",
      "<b>Worked example</b>: the code above means<br><span class=\"ltr\">SELECT _id, name, price</span><br><span class=\"ltr\">FROM items</span><br><span class=\"ltr\">WHERE price &gt; 50</span><br><span class=\"ltr\">ORDER BY name ASC</span><br>With the rows (1, Pen, 10), (2, Lamp, 120), (3, Bag, 300), (4, Cup, 50) the Cursor has <b>2 rows</b>: Bag, then Lamp. Cup is out, because 50 is not greater than 50.",
      "Pass <code>null</code> as projection for all columns, as selection for all rows, and as sortOrder for the default order ‡. Prefer <code>?</code> with selectionArgs over joining user text into the selection: it is safer against SQL injection ‡."
     ],
     "code": "Uri CONTENT_URI = Uri.parse(\n    \"content://com.example.myprovider/items\");\nString[] projection = {\"_id\", \"name\", \"price\"};\nString selectionClause = \"price > ?\";\nString[] selectionArgs = {\"50\"};\nString sortOrder = \"name ASC\";\n\nCursor cursor = getContentResolver().query(\n    CONTENT_URI,      // the content URI\n    projection,       // columns of each row\n    selectionClause,  // selection criteria\n    selectionArgs,    // values of the ? marks\n    sortOrder);       // order of the rows",
     "table": [
      [
       "query( ) argument",
       "SELECT keyword/parameter",
       "Notes"
      ],
      [
       "Uri",
       "FROM table_name",
       "Uri maps to the table in the provider named table_name"
      ],
      [
       "projection",
       "col, col, col, ...",
       "projection is an array of columns that is included for each row retrieved"
      ],
      [
       "selection",
       "WHERE col = value",
       "selection specifies the criteria for selecting rows"
      ],
      [
       "selectionArgs (older slides)",
       "No exact equivalent",
       "Selection arguments replace ? placeholders in the selection clause"
      ],
      [
       "sortOrder",
       "ORDER BY col, col, ...",
       "sortOrder specifies the order in which rows appear in the returned Cursor"
      ]
     ],
     "fig": [
      "mo-8-query"
     ],
     "figAt": {
      "mo-8-query": 3
     },
     "figH": {
      "mo-8-query": "Build a query( ) and read it as SQL"
     }
    },
    {
     "h": "Content provider vs. content resolver",
     "pts": [
      "Three features: <b>Role, Implementation, Security</b>. In one line: the provider is the <b>server</b> that owns and protects the data; the resolver is the <b>client</b> that asks for it.",
      "Both have methods with the <b>same four names</b>. The provider <b>defines</b> them; the resolver <b>uses</b> them.",
      "<b>Security</b>: the provider <b>can enforce</b> permissions; the resolver <b>requires</b> the appropriate permissions. Example: to read the contacts, your app needs the permission <code>READ_CONTACTS</code> ‡."
     ],
     "table": [
      [
       "Feature",
       "Content provider",
       "Content resolver"
      ],
      [
       "Role",
       "Acts as a <b>server component</b> that handles data requests, manages and shares structured data such as data stored in databases, files, or other persistent storage to other applications",
       "Acts as a <b>client interface</b> to access data from content providers. It communicates with the appropriate content provider using a content URI, to enable applications to perform CRUD operations on the data"
      ],
      [
       "Implementation",
       "Subclass of ContentProvider that <b>defines</b> methods like query( ), insert( ), update( ), and delete( )",
       "<b>Utilizes</b> methods like query( ), insert( ), update( ), and delete( ) to interact with content providers"
      ],
      [
       "Security",
       "Can <b>enforce</b> permissions to control access to its data",
       "<b>Requires</b> appropriate permissions to access data from content providers"
      ]
     ],
     "fig": [
      "mo-8-gate"
     ],
     "figAt": {
      "mo-8-gate": 2
     },
     "figH": {
      "mo-8-gate": "Who asks, and who guards?"
     }
    },
    {
     "h": "SQLite: create the database and write to it (book, Chapter 7)",
     "pts": [
      "<b>SQLite</b> is an <b>open source SQL database</b> that stores data in a file on the device. <b>Android comes with a built-in SQLite implementation</b>. It supports the relational database features, and <b>no connection like JDBC or ODBC</b> is needed. The package is <code>android.database.sqlite</code>. (The book says \"text file\"; in fact it is one binary file ‡.)",
      "<b>The five steps of the book (7.4)</b>:<br>(1) Create a <b>SQLiteDatabase</b> object.<br>(2) <b>Open or create</b> the database.<br>(3) Perform <b>insert, update or delete</b>.<br>(4) Create a <b>Cursor</b> to display data.<br>(5) <b>Close</b> the database connectivity.",
      "<code>openOrCreateDatabase(name, mode, factory)</code>: opens the database if it exists, otherwise creates it. <code>MODE_PRIVATE</code> (0) is the default mode; the <b>CursorFactory</b> is optional, so pass <code>null</code>. <code>openDatabase( )</code> only opens an existing database, with flags such as <code>OPEN_READWRITE</code> and <code>OPEN_READONLY</code>.",
      "<code>execSQL(sql)</code> executes a <b>single SQL statement that returns no data</b>: anything other than SELECT, such as CREATE TABLE or INSERT. A second form, <code>execSQL(sql, bindArgs)</code>, takes the values separately. Put it in <b>try and catch</b>: an <code>SQLException</code> means an error in parsing or execution.",
      "<b>ContentValues</b> maps a <b>column name</b> to its <b>value</b> with <code>put( )</code>. <code>insert(table, nullColumnHack, values)</code> returns a <b>long</b>: the <b>row ID</b> of the new row, or <b>-1 if an error occurred</b>.",
      "<b>Where is the file?</b> <code>/data/data/&lt;your.package.name&gt;/databases/&lt;database-name&gt;</code>. The book advises to close the database in <code>onStop( )</code>, and the cursor right after using it."
     ],
     "code": "SQLiteDatabase db = openOrCreateDatabase(\n    \"StudentDB\", MODE_PRIVATE, null);\ndb.execSQL(\"CREATE TABLE IF NOT EXISTS \"\n    + \"Temp(id INTEGER, name TEXT)\");\n\nContentValues values = new ContentValues();\nvalues.put(\"id\", 7);\nvalues.put(\"name\", \"Mona\");\nlong row = db.insert(\"Temp\", null, values);\nif (row != -1) {\n    // record successfully inserted\n}"
    },
    {
     "h": "Reading rows: rawQuery( ) and the Cursor",
     "pts": [
      "<code>rawQuery(sql, selectionArgs)</code> runs a SELECT and returns a <b>Cursor</b>: an interface that gives access to the <b>result set</b>. The <code>?</code> marks of the WHERE clause are replaced by selectionArgs, and the values are bound as strings.",
      "<b>Column numbers start at 0</b>: <code>getString(0)</code> is the first column, <code>getString(1)</code> the second.",
      "<b>The loop</b>: <code>moveToFirst( )</code>, then <code>while (!c.isAfterLast( ))</code>, read the row, and <code>moveToNext( )</code>. If you forget <code>moveToNext( )</code>, the loop never ends.",
      "<b>Trace</b>: if Temp has the rows (7, Mona) and (9, Ali) in this order, the code above adds \"7 Mona\" and then \"9 Ali\"; <code>getCount( )</code> is 2 and <code>getColumnCount( )</code> is 2.",
      "The book's description of <code>isAfterLast( )</code> is unclear (\"returns false if the pointer is not at last position\"). Exactly: it is <b>true only after the last row has been passed</b>; on the last row itself it is still false ‡."
     ],
     "code": "Cursor c = db.rawQuery(\n    \"SELECT * FROM Temp\", null);\nc.moveToFirst();\nwhile (!c.isAfterLast()) {\n    String line = c.getString(0)\n        + \" \" + c.getString(1);\n    list.add(line);\n    c.moveToNext();\n}\nc.close();",
     "table": [
      [
       "Cursor method",
       "What it does"
      ],
      [
       "moveToFirst( )",
       "Moves the pointer to the first row of the result set"
      ],
      [
       "moveToNext( )",
       "Moves the pointer to the row after the current one"
      ],
      [
       "isAfterLast( )",
       "Tells if the pointer has passed the last row"
      ],
      [
       "getColumnCount( )",
       "Total number of columns"
      ],
      [
       "getColumnIndex(name)",
       "Index number of the column with this name"
      ],
      [
       "getColumnName(index)",
       "Name of the column with this index"
      ],
      [
       "getColumnNames( )",
       "Array of all the column names"
      ],
      [
       "getCount( )",
       "Total number of rows in the cursor"
      ],
      [
       "getPosition( )",
       "Current position of the cursor"
      ],
      [
       "isClosed( )",
       "True if the cursor is closed, false otherwise"
      ]
     ],
     "fig": [
      "mo-8-cursor"
     ],
     "figAt": {
      "mo-8-cursor": 3
     },
     "figH": {
      "mo-8-cursor": "Follow the Cursor, and break the loop"
     }
    },
    {
     "h": "SQLiteOpenHelper and the contacts example",
     "pts": [
      "<b>SQLiteOpenHelper</b> is a helper class that <b>automatically manages the creation and update of the database</b>. You extend it and write <code>onCreate(db)</code>, which creates the tables, and <code>onUpgrade(db, oldVersion, newVersion)</code>, which changes them when the version number grows.",
      "The constructor calls <code>super(context, DATABASE_NAME, null, 1)</code>: context, file name, cursor factory, version. The short syntax in the book has a constructor with no parameter, so <code>context</code> would be undefined; the full example of the book passes it, as above ‡.",
      "<b>Contacts app of the book, the four operations</b>:<br>insert: <code>db.insert(\"contacts\", null, values)</code><br>read one: <code>db.rawQuery(\"select * from contacts where id=\" + id, null)</code><br>update: <code>db.update(\"contacts\", values, \"id = ? \", new String[]{...})</code><br>delete: <code>db.delete(\"contacts\", \"id = ? \", new String[]{...})</code>",
      "Use <code>getWritableDatabase( )</code> before insert, update and delete, and <code>getReadableDatabase( )</code> before reading.",
      "<b>How the app is built</b>: <code>MainActivity</code> shows all names in a <b>ListView</b> through an ArrayAdapter; a click opens <code>DisplayContact</code> with the id in a <b>Bundle</b> (id 0 means \"add a new contact\"); <code>DBHelper</code> does the database work. A Toast says \"done\", \"Updated\" or \"Deleted Successfully\".",
      "Mistakes in the printed book code ‡: in DisplayContact the views of <b>email and street are swapped</b> (<code>email = findViewById(R.id.editTextStreet)</code>); a semicolon is missing after <code>putInt(\"id\", 0)</code>; a comma is missing in <code>inflate(R.menu.menu_main menu)</code>; and <code>id = arg2 + 1</code> (row position + 1) is wrong as soon as a contact has been deleted."
     ],
     "code": "public class DBHelper extends SQLiteOpenHelper {\n  public DBHelper(Context context) {\n    super(context, \"MyDBName.db\", null, 1);\n  }\n  @Override\n  public void onCreate(SQLiteDatabase db) {\n    db.execSQL(\"create table contacts \"\n      + \"(id integer primary key, name text, \"\n      + \"phone text, email text, \"\n      + \"street text, place text)\");\n  }\n  @Override\n  public void onUpgrade(SQLiteDatabase db,\n      int oldVersion, int newVersion) {\n    db.execSQL(\"DROP TABLE IF EXISTS contacts\");\n    onCreate(db);\n  }\n  public Integer deleteContact(Integer id) {\n    SQLiteDatabase db = getWritableDatabase();\n    return db.delete(\"contacts\", \"id = ? \",\n      new String[] { Integer.toString(id) });\n  }\n}",
     "fig": [
      "mo-8-helper"
     ],
     "figAt": {
      "mo-8-helper": 1
     },
     "figH": {
      "mo-8-helper": "onCreate, onUpgrade, or neither?"
     }
    },
    {
     "h": "Internet connection: client, repository, threads (book, Chapter 8)",
     "pts": [
      "<b>1. Choose an HTTP client</b>. Most network-connected apps use <b>HTTP</b>. Android includes <b>HttpsURLConnection</b> (TLS, streaming uploads and downloads, configurable timeouts, IPv6, connection pooling). Third-party: <b>Retrofit</b> (type-safe client for the JVM from Square, built on OkHttp) and <b>Ktor</b> (from JetBrains, built entirely for Kotlin, powered by coroutines).",
      "<b>2. Resolve DNS queries</b>. Android 10 (API 29) and higher: the <b>DnsResolver API</b>, asynchronous, looks up SRV, NAPTR and other record types, through cleartext lookups and DNS-over-TLS. Android 9 (API 28) and lower: only <b>A and AAAA</b> records.",
      "<b>3. Encapsulate network operations with a repository</b>. A <b>repository</b> is a class that <b>handles data operations and provides a clean API abstraction</b> over some specific data or resource. The components that call it don't need to know how the data is stored, and future changes (a new API endpoint, local caching) stay inside it.",
      "<b>4. Never use the network on the main thread</b>. It would make the UI unresponsive, and Android throws a <code>NetworkOnMainThreadException</code>. In the code above the method only <b>returns a Call</b>: nothing is sent until the caller uses <code>enqueue( )</code> (or coroutines in Kotlin).",
      "<b>5. Survive configuration changes</b>. A screen rotation destroys and recreates the activity or fragment, and unsaved data is lost. A <b>ViewModel</b> stores and manages UI-related data in a lifecycle-conscious way: it asks the repository and gives the result to the UI with <b>LiveData</b>.",
      "Slip in the book: the interface declares <code>getUserById(id)</code> but the repository calls <code>userService.getUser(id)</code>, which does not exist. The code above calls <code>getUserById(id)</code> ‡."
     ],
     "code": "public interface UserService {\n    @GET(\"/user/{id}\")\n    Call<User> getUserById(@Path(\"id\") String id);\n}\n\nclass UserRepository {\n    private UserService userService;\n    public UserRepository(UserService s) {\n        this.userService = s;\n    }\n    public Call<User> getUserById(String id) {\n        return userService.getUserById(id);\n    }\n}"
    },
    {
     "h": "Checking the network connection, and permissions",
     "pts": [
      "Wi-Fi is typically <b>faster</b>, and mobile data is often <b>metered</b> (it can get expensive). A common strategy: fetch large data <b>only if a Wi-Fi network is available</b>. If there is no connection, the app should <b>respond gracefully</b>.",
      "Two classes:<br><b>ConnectivityManager</b>: answers queries about the state of network connectivity, and notifies applications when it changes.<br><b>NetworkInfo</b>: describes the status of a network interface of a given type (mobile or Wi-Fi).",
      "<code>getActiveNetworkInfo( )</code> returns the first connected network interface, or <b>null</b> if none is connected. So test <b>null first</b>, then <code>isConnected( )</code>.",
      "Do not decide by \"<b>available</b>\". Always check <code>isConnected( )</code>: it handles flaky mobile networks, airplane mode, and restricted background data.",
      "<b>Permissions in the manifest</b>: <code>android.permission.INTERNET</code> to use the network and <code>android.permission.ACCESS_NETWORK_STATE</code> to check it ‡. Newer Android versions replace NetworkInfo (deprecated in API 29) with NetworkCapabilities ‡."
     ],
     "code": "public boolean isOnline() {\n    ConnectivityManager connMgr =\n        (ConnectivityManager) getSystemService(\n            Context.CONNECTIVITY_SERVICE);\n    NetworkInfo networkInfo =\n        connMgr.getActiveNetworkInfo();\n    return (networkInfo != null\n        && networkInfo.isConnected());\n}",
     "fig": [
      "mo-8-online"
     ],
     "figAt": {
      "mo-8-online": 3
     },
     "figH": {
      "mo-8-online": "isOnline( ) on four networks"
     }
    }
   ],
   "cards": [
    [
     "Content provider",
     "A component in Android that manages access to a structured set of data. It encapsulates the data and provides mechanisms for defining data security."
    ],
    [
     "Android built-in content providers",
     "Contacts, Media Storage and Calendar."
    ],
    [
     "Two scenarios of working with content providers",
     "(a) Accessing an existing content provider in another application. (b) Creating a new content provider to share your data with other applications."
    ],
    [
     "Five things a content provider coordinates",
     "1) Sharing access to app data. 2) Sending data to a widget. 3) Custom search suggestions. 4) Synchronizing data with your server. 5) Loading data in the UI using a CursorLoader."
    ],
    [
     "Three core components of content providers",
     "ContentProvider (server side), ContentResolver (client side), Content URI (address of the data)."
    ],
    [
     "ContentProvider (class)",
     "Server-side component that handles data requests. The base class you extend to create your own provider."
    ],
    [
     "ContentResolver",
     "Client-side API. The single, global instance in your application that provides access to content providers."
    ],
    [
     "Content URI format",
     "content://<authority>/<path>/<id>"
    ],
    [
     "authority, path, id",
     "authority: unique name of the provider (usually the package name). path: table or dataset. id: specific row (optional)."
    ],
    [
     "How does the resolver find the right provider?",
     "It extracts the authority from the URI and uses its stored mapping from authorities to content providers."
    ],
    [
     "Order of the interaction figure",
     "Activity or Fragment, CursorLoader, ContentResolver, ContentProvider, Data storage. All arrows are two-way."
    ],
    [
     "CursorLoader",
     "Runs an asynchronous query in the background, so the UI continues to be available to the user."
    ],
    [
     "CRUD methods",
     "create = insert( ), read = query( ), update = update( ), delete = delete( )."
    ],
    [
     "query( ) arguments vs SQL",
     "Uri = FROM, projection = columns, selection = WHERE, selectionArgs = values of the ? marks, sortOrder = ORDER BY."
    ],
    [
     "What does query( ) return?",
     "A Cursor with the result rows, or an exception is thrown."
    ],
    [
     "Provider vs resolver: security",
     "The provider can enforce permissions. The resolver requires appropriate permissions."
    ],
    [
     "SQLite",
     "The built-in database of Android: an open source SQL database that stores data in a file on the device."
    ],
    [
     "execSQL( ) vs rawQuery( )",
     "execSQL: one statement that returns no data (CREATE, INSERT). rawQuery: a SELECT that returns a Cursor."
    ],
    [
     "insert( ) return value",
     "The row ID of the new row, or -1 if an error occurred."
    ],
    [
     "SQLiteOpenHelper",
     "A helper class that manages the creation (onCreate) and update (onUpgrade) of the database."
    ],
    [
     "Repository",
     "A class that handles data operations and provides a clean API abstraction over some specific data or resource."
    ],
    [
     "NetworkOnMainThreadException",
     "Thrown when network operations are performed on the main (UI) thread."
    ]
   ],
   "qa": [
    [
     "Describe core components of content providers.",
     "1) ContentProvider: the server-side component that handles data requests. It is the base class that you extend to create your own content provider.\n2) ContentResolver: the client-side API to access data from a content provider. It communicates with the content provider as a client.\n3) Content URI: a Uniform Resource Identifier that identifies data in a provider. Its format is content://<authority>/<path>/<id>, where authority is the unique name of the provider (usually the package name), path is the table or dataset, and id is a specific row (optional).\nExample: content://com.example.app.provider/users/1 is row 1 of users.",
     "Exam 2024/25"
    ],
    [
     "Describe and draw a figure of interaction between content provider, other classes and storage.",
     "Draw: Activity or Fragment <-> CursorLoader <-> ContentResolver <-> ContentProvider <-> Data storage (four boxes in a column and a cylinder beside ContentProvider; every arrow is two-way).\n1) The activity or fragment needs data and calls a CursorLoader.\n2) The CursorLoader runs an asynchronous query in the background, so the UI stays available to the user.\n3) The ContentResolver parses the URI, extracts the authority and directs the request to the provider registered with it.\n4) The ContentProvider performs the query on the data storage (database, file).\n5) A Cursor is returned along the same path, or an exception is thrown.",
     "Exam 2025/26"
    ],
    [
     "Compare between content provider and content resolver.",
     "1) Role. Provider: a server component that handles data requests, and manages and shares structured data (databases, files, other persistent storage) with other applications. Resolver: a client interface to access data from content providers, using a content URI, to perform CRUD operations.\n2) Implementation. Provider: a subclass of ContentProvider that defines query( ), insert( ), update( ), delete( ). Resolver: utilizes these methods to interact with content providers.\n3) Security. Provider: can enforce permissions to control access to its data. Resolver: requires appropriate permissions to access the data."
    ],
    [
     "State the sequence of events that occurs when a query is made.",
     "1) A call to getContentResolver( ).query(...) is made. It invokes the Content Resolver's query method, not the ContentProvider's.\n2) The Content Resolver parses the URI argument and extracts its authority.\n3) The Content Resolver directs the request to the content provider registered with this unique authority, by calling the provider's query method.\n4) The provider performs the query and a Cursor is returned (or an exception is thrown)."
    ],
    [
     "What is a content provider? State two scenarios to work with it and five things it coordinates.",
     "It is a component that manages access to a structured set of data, encapsulates the data and provides mechanisms for defining data security. Built-in examples: Contacts, Media Storage, Calendar.\nScenarios: (a) implementing code to access an existing content provider in another application; (b) creating a new content provider in your application to share data with other applications.\nIt coordinates access to the storage layer for: 1) sharing access to your application data with other applications; 2) sending data to a widget; 3) returning custom search suggestions; 4) synchronizing application data with your server; 5) loading data in your UI using a CursorLoader."
    ],
    [
     "Write a content resolver query that returns the name and price of the rows of content://com.example.myprovider/items whose price is above 50, ordered by name. Give the equivalent SQL.",
     "Uri uri = Uri.parse(\"content://com.example.myprovider/items\");\nString[] projection = {\"name\", \"price\"};\nCursor cursor = getContentResolver().query(\n    uri, projection, \"price > ?\",\n    new String[] {\"50\"}, \"name ASC\");\n\nEquivalent SQL:\nSELECT name, price FROM items WHERE price > 50 ORDER BY name ASC"
    ],
    [
     "Create a university database using SQLite for an application with admin, employee, doctor and student interfaces. Show the tables and how to insert, update, delete and read data.",
     "One possible solution. One helper class creates the tables, and every interface (activity) uses it.\n\nIn onCreate(SQLiteDatabase db) of a class that extends SQLiteOpenHelper:\ndb.execSQL(\"CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, password TEXT, role TEXT)\");\ndb.execSQL(\"CREATE TABLE courses(id INTEGER PRIMARY KEY, title TEXT, doctor_id INTEGER)\");\ndb.execSQL(\"CREATE TABLE grades(student_id INTEGER, course_id INTEGER, grade INTEGER, PRIMARY KEY(student_id, course_id))\");\n\nLogin: SELECT role FROM users WHERE name = ? AND password = ?. The role (admin, employee, doctor, student) decides which activity to open with an intent.\n\nInsert (admin adds a user):\nContentValues v = new ContentValues();\nv.put(\"name\", \"Mona\");\nv.put(\"password\", \"m1\");\nv.put(\"role\", \"student\");\nlong row = db.insert(\"users\", null, v); // -1 means error\n\nUpdate (doctor changes a grade):\nContentValues g = new ContentValues();\ng.put(\"grade\", 85);\ndb.update(\"grades\", g, \"student_id = ? AND course_id = ?\", new String[]{\"1\", \"5\"});\n\nDelete (employee removes a course):\ndb.delete(\"courses\", \"id = ?\", new String[]{\"5\"});\n\nRead (student sees the grades):\nCursor c = db.rawQuery(\"SELECT c.title, g.grade FROM grades g JOIN courses c ON c.id = g.course_id WHERE g.student_id = ?\", new String[]{\"1\"});\n\nIn a real application a password is never stored as plain text.",
     "Book, Chapter 7 exercise 1"
    ],
    [
     "Write a Java function to check the availability of a network (mobile or Wi-Fi).",
     "public boolean isOnline() {\n  ConnectivityManager connMgr = (ConnectivityManager)\n      getSystemService(Context.CONNECTIVITY_SERVICE);\n  NetworkInfo networkInfo = connMgr.getActiveNetworkInfo();\n  return (networkInfo != null && networkInfo.isConnected());\n}\n\ngetActiveNetworkInfo( ) returns the first connected interface (mobile or Wi-Fi) or null if none is connected, so null is tested first. The manifest needs the ACCESS_NETWORK_STATE permission.",
     "Book, Chapter 8 exercise 1"
    ],
    [
     "What is the use of the UserRepository class?",
     "It encapsulates the network operations of the user data and exposes their results. It has a UserService object, and its method getUserById(id) returns the Call of the service. The components that call the repository don't need to know how the data is stored, code is not duplicated, and any future change (a new API endpoint, local caching) stays isolated inside the repository. It does not start the request itself: the caller must do the threading, for example with enqueue( ).",
     "Book, Chapter 8 exercise 2"
    ]
   ],
   "quiz": [
    {
     "q": "Which of the following is the built in database of Android?",
     "o": [
      [
       "Oracle",
       "Oracle is a large server database. It is not part of the Android system."
      ],
      [
       "MySQL",
       "MySQL runs on a server and is reached over a network. Android does not include it."
      ],
      [
       "SQLite",
       "Correct. Android comes with a built-in SQLite implementation, in the package android.database.sqlite."
      ],
      [
       "none",
       "Android does have a built-in database, and it is one of the listed options."
      ]
     ],
     "a": 2,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "What handles issues of managing databases?",
     "o": [
      [
       "services",
       "Services do long-running work in the background. They do not manage access to stored data."
      ],
      [
       "broadcast receivers",
       "Receivers respond to broadcast messages from the system or other apps, not to data requests."
      ],
      [
       "activities",
       "An activity is a screen for the user. It asks for data, but it does not manage it."
      ],
      [
       "content provider",
       "Correct. It manages app data, usually stored in a database, and the data access for queries."
      ]
     ],
     "a": 3,
     "src": "Revision sheet 2023/24"
    },
    {
     "q": "In <code>content://<wbr>com.example.app.provider<wbr>/users/1</code>, what is <code>users</code>?",
     "o": [
      [
       "The authority",
       "The authority is com.example.app.provider, the unique name of the provider."
      ],
      [
       "The path",
       "Correct. The path is the table or dataset inside the provider."
      ],
      [
       "The id",
       "The id is the last part, 1. It selects one specific row and it is optional."
      ],
      [
       "The scheme",
       "The scheme is the first part, content, before the two slashes ‡."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which part of a content URI may be left out?",
     "o": [
      [
       "The id",
       "Correct. The id points to one specific row and is optional; without it the URI means the whole table."
      ],
      [
       "The authority",
       "Without the authority the resolver cannot know which provider owns the data."
      ],
      [
       "The word content",
       "It marks the address as a content URI, so it is always written ‡."
      ],
      [
       "The authority and the path together",
       "Then nothing would identify the provider or the table, so no request could be directed."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which list gives the figure of interaction in the right order, from the user interface to the data?",
     "o": [
      [
       "Activity, ContentResolver, CursorLoader, ContentProvider, storage",
       "The loader comes before the resolver: the UI calls the loader, and the loader uses the resolver."
      ],
      [
       "Activity, CursorLoader, ContentProvider, ContentResolver, storage",
       "The resolver must come before the provider, because it finds the provider by its authority."
      ],
      [
       "Activity, CursorLoader, ContentResolver, ContentProvider, storage",
       "Correct. This is the order of the slide, and the result comes back along the same path."
      ],
      [
       "Activity, ContentProvider, ContentResolver, CursorLoader, storage",
       "The activity never talks directly to the provider, and the provider is the one next to the storage."
      ]
     ],
     "a": 2
    },
    {
     "q": "Why does the UI use a CursorLoader?",
     "o": [
      [
       "To create the tables of the database",
       "Tables are created by execSQL( ) or in onCreate( ) of a SQLiteOpenHelper, not by a loader."
      ],
      [
       "To enforce the read and write permissions",
       "Permissions are enforced by the content provider, which protects its own data."
      ],
      [
       "To store the mapping of the authorities",
       "This mapping is stored by the content resolver, which directs the requests."
      ],
      [
       "To run the query in the background while the UI stays available",
       "Correct. The query is asynchronous, so the user can go on using the screen."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the first thing that the content resolver does when its query method is invoked?",
     "o": [
      [
       "It parses the URI and extracts its authority",
       "Correct. The authority tells it which registered provider must get the request."
      ],
      [
       "It opens the SQLite file and reads the table",
       "Reading the storage is the work of the provider, and it is the last step."
      ],
      [
       "It returns an empty Cursor to the activity",
       "A Cursor is returned only after the provider has performed the query."
      ],
      [
       "It registers a new provider for the request",
       "Providers are registered already. The resolver only looks for the right one."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which argument of <code>query( )</code> corresponds to the WHERE clause of SQL?",
     "o": [
      [
       "projection",
       "The projection is the array of columns, which is the part after the word SELECT."
      ],
      [
       "selection",
       "Correct. The selection specifies the criteria for selecting rows, like WHERE col = value."
      ],
      [
       "sortOrder",
       "The sortOrder corresponds to ORDER BY and only arranges the returned rows."
      ],
      [
       "Uri",
       "The Uri maps to the table, so it corresponds to FROM table_name."
      ]
     ],
     "a": 1
    },
    {
     "q": "The provider has a table items with the rows (Pen, 10), (Lamp, 120), (Bag, 300), (Cup, 50). What names does this query return, in order?<pre>query(uri, projection,\n  \"price &gt;= ?\",\n  new String[] {\"50\"},\n  \"price DESC\")</pre>",
     "o": [
      [
       "Lamp, Bag",
       "Cup has the price 50, and >= includes 50. The order is also ascending here, not DESC."
      ],
      [
       "Cup, Lamp, Bag",
       "These are the right rows, but DESC means from the highest price to the lowest."
      ],
      [
       "Bag, Lamp, Cup",
       "Correct. Prices 300, 120 and 50 pass the condition, sorted from high to low."
      ],
      [
       "Bag, Lamp",
       "This is the answer for \"price > ?\". With >= the row Cup (50) is included too."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the comparison table, how do the provider and the resolver differ in <b>security</b>?",
     "o": [
      [
       "The provider can enforce permissions; the resolver requires them",
       "Correct. The provider protects its data, and the client side must have the permission to access it."
      ],
      [
       "The resolver enforces permissions; the provider requires them",
       "The roles are swapped. The owner of the data, the provider, is the one that controls access."
      ],
      [
       "Both enforce permissions on the activity",
       "Only the provider enforces. The resolver works for the application that asks."
      ],
      [
       "Neither of them deals with permissions",
       "The security row of the table is about permissions for both of them."
      ]
     ],
     "a": 0
    },
    {
     "q": "A content provider can act as an interface to data stored in a database, a file or the cloud.",
     "o": [
      [
       "True",
       "Correct. The slide lists exactly these examples of different locations."
      ],
      [
       "False",
       "The provider is not limited to SQLite. It hides where the data is stored from the clients."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does <code>db.insert(\"Temp\", null, values)</code> return if an error occurs?",
     "o": [
      [
       "0",
       "Zero is not used as the error value. Do not mix it with the update and delete counts."
      ],
      [
       "null",
       "The return type is long, a primitive number, so it can never be null."
      ],
      [
       "false",
       "The return type is long and not boolean. Only the book's own insertContact( ) returns a boolean."
      ],
      [
       "-1",
       "Correct. It returns the row ID of the new row, or -1 if an error occurred."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which method is used for a SELECT statement on a SQLiteDatabase?",
     "o": [
      [
       "execSQL( )",
       "execSQL( ) is for a statement that returns no data, such as CREATE TABLE or INSERT."
      ],
      [
       "rawQuery( )",
       "Correct. It runs the SELECT and returns a Cursor pointing to the result set."
      ],
      [
       "openDatabase( )",
       "This method only opens an existing database. It does not run any SQL statement."
      ],
      [
       "moveToFirst( )",
       "This moves a Cursor that already exists. The query must be run before it."
      ]
     ],
     "a": 1
    },
    {
     "q": "What happens if an app performs a network operation on the main thread?",
     "o": [
      [
       "Android moves it to a service automatically",
       "Nothing is moved automatically. The programmer must do the threading."
      ],
      [
       "It works, but only on a Wi-Fi network",
       "The type of the network does not matter. The rule is about the thread."
      ],
      [
       "A NetworkOnMainThreadException is thrown",
       "Correct. By default Android requires another thread, so that the UI stays responsive."
      ],
      [
       "The activity is registered as a receiver",
       "Receivers are about broadcast events and have no relation to network calls."
      ]
     ],
     "a": 2
    },
    {
     "q": ".... stores mapping from authorities to content providers.",
     "o": [
      [
       "Content provider",
       "The provider is the target of the mapping. It manages its own data and does not know the other providers."
      ],
      [
       "Content URI",
       "The URI only carries one authority inside it. It is an address, it stores no table of mappings."
      ],
      [
       "Content resolver",
       "Correct. The <b>content resolver</b> receives the request, reads the authority from the URI and directs it to the right provider. To do this it stores a mapping from authorities to content providers. (L8, Content Resolver)"
      ],
      [
       "Cursor loader",
       "The cursor loader runs the query asynchronously in the background. Finding the provider is not its job."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Contacts and calendars are examples of Android built-in services.",
     "o": [
      [
       "True",
       "A service does long-running work without an interface. Contacts and calendar are shared data, so they are providers."
      ],
      [
       "False",
       "Correct. Contacts, media storage and calendar are built-in <b>content providers</b>, because they share structured data with other apps. (L8, What is a Content Provider?)"
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Content provider is considered as the .... that handles data requests:",
     "o": [
      [
       "Server side",
       "Correct. The <b>ContentProvider</b> is the server-side component that handles data requests. The ContentResolver is the client side. (L8, Core Components of Content Providers)"
      ],
      [
       "Client side",
       "The client side is the ContentResolver, which sends the request to the provider."
      ],
      [
       "Server side or client side (a or b is correct)",
       "The two sides are different components, so only one of them fits the provider."
      ],
      [
       "Cursor loader",
       "A cursor loader runs the query in the background for the user interface. It is not the side that answers requests."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": ".... is a component of content providers that identifies data in this provider:",
     "o": [
      [
       "Content resolver",
       "The resolver uses the URI to find the right provider. It does not identify the data itself."
      ],
      [
       "Content URI",
       "Correct. A <b>content URI</b> is a Uniform Resource Identifier that identifies data in a provider: <code>content://&lt;authority&gt;/&lt;path&gt;/&lt;id&gt;</code>. (L8, Core Components of Content Providers)"
      ],
      [
       "Cursor loader",
       "The cursor loader runs the query asynchronously. It is not an identifier of data."
      ],
      [
       "None of the mentioned",
       "The content URI is named in the slide for this job, so 'none' is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The Content Resolver is the instance in your application that provides access to activities.",
     "o": [
      [
       "True",
       "One word is changed from the slide: 'content providers' became 'activities'."
      ],
      [
       "False",
       "Correct. The content resolver is the single, global instance in your application that provides access to <b>content providers</b>, not to activities. (L8, Content Resolver) The revision sheet of the doctors has the same question with this answer."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Cursor Loader is a class that is used to access a content provider through UI.",
     "o": [
      [
       "True",
       "Correct. The common pattern to access a content provider from the user interface uses a <b>CursorLoader</b>, which runs an asynchronous query in the background. (L8, Accessing a Provider)"
      ],
      [
       "False",
       "The slide describes this exact pattern: activity, CursorLoader, ContentResolver, ContentProvider."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The following manages data sending (sharing) among applications:",
     "o": [
      [
       "Content provider",
       "Correct. A <b>content provider</b> manages the app data and gives other applications a safe, standard way to read and change it. (L8, What is a Content Provider?) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "Broadcast receivers",
       "Receivers listen for event messages. They do not manage or store shared data."
      ],
      [
       "Services",
       "Services do long-running work in the background. Sharing data is not their purpose."
      ],
      [
       "Intents",
       "An intent carries a small message between components. It does not manage the data of an app."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer"
    },
    {
     "q": "A content provider presents data to external applications.",
     "o": [
      [
       "True",
       "Correct. It presents the data to external applications as one or more tables, similar to the tables of a relational database. (L8, Basics of Content Provider) The revision sheet of the doctors has the same question with this answer."
      ],
      [
       "False",
       "Sharing data with other applications is the main reason why content providers exist."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Summer"
    }
   ]
  },
  {
   "n": 9,
   "title": "Mobile Applications: Types, Design Issues and Development Process",
   "notes": [
    {
     "h": "Read this first: where this lecture is asked",
     "pts": [
      "<b>Asked only in the 2023/2024 papers</b> (the Flutter syllabus): the final had 2 essays and 4 choices from here, and the midterm 11 of its 20 questions. The Android finals (Summer 2023/24, 2024/25, 2025/26) asked nothing from it.",
      "<b>Sources:</b> Chapter 1 of this course book (needs, design issues, types, lifecycle), Lab 1, and the <b>older slides</b> of the Flutter syllabus. What comes only from those slides is labelled \"older slides\".",
      "<b>How to use it:</b> study Lectures 1 to 8 first. From this one, learn three things well: <b>native against web based</b>, <b>the development process</b>, and <b>the definitions</b>."
     ]
    },
    {
     "h": "What a mobile application is, and why we need them",
     "pts": [
      "<b>Mobile application:</b> a <b>software application</b> designed to run on smartphones, tablet computers and other mobile devices. (older slides)",
      "Users can open the <b>mobile web version</b> of a service or a <b>specially created app</b>, for example for news, weather, email and social networks. (older slides)",
      "<b>Need 1, transformative devices:</b> the phone is with you all day and it has <b>sensors</b>: location (to within a few meters), heading, orientation, acceleration, proximity, light, temperature, pressure and magnetic field. It communicates by Wi-Fi, Bluetooth, <b>cellular signals and NFC</b>.",
      "<b>Need 2, reaching customers:</b> the user almost always has the device within reach. A mobile friendly website may be enough, but an <b>app</b> gives a stronger link: static data and the interface are already on the device, so less data is transferred, access is quicker, and some functions work with no Internet.",
      "<b>Need 3, making money:</b> the store (Google Play, Apple App Store) takes care of distribution, returns and payment collection. An app earns by a <b>one time fee</b> or by <b>advertisements</b>: ads pay per click, so they need many users.",
      "<b>More reasons in the older slides:</b> smartphones run apps by <b>3rd party developers</b>, downloading apps is the most popular data activity, apps solve real problems and create an impact, and the demand is high.",
      "<b>App categories</b> (older slides): games, social networking, entertainment, travel and lifestyle. In the chart of the slide games are the biggest part, 17.3%."
     ]
    },
    {
     "h": "Platforms, stores and what companies gain",
     "pts": [
      "<b>Platforms</b> in the older slides: iPhone (iOS), Android, Windows Phone, BlackBerry, and in the newer set also <b>Harmony</b>. The table above compares the three big stores. Its numbers are old; learn the ideas, not the counts.",
      "<b>Device fragmentation</b> is the known problem of Android: many companies make the hardware, so devices differ a lot. Apple makes both the hardware and the software.",
      "<b>Small and mid enterprise gain:</b> access to potential customers, direct contact with customers, targeted sales, ease of use, better customer care, enhanced customer loyalty and engagement.",
      "<b>Large enterprise gain:</b> process automation, information sharing, reduced IT complexity, increased agility.",
      "<b>What a client wants:</b> fast and transparent communication, excellent UI/UX designs, bug free coding, ROI optimization, tech expertise, fast time to market, and customer support or lifetime support."
     ],
     "table": [
      [
       "Point",
       "Apple iPhone",
       "Google Android",
       "Windows Phone"
      ],
      [
       "Store",
       "Apple App Store (June 2008)",
       "Google Play, and other stores such as Amazon",
       "Windows Marketplace (October 2010)"
      ],
      [
       "Apps (old numbers)",
       "More than 1.5 million",
       "More than 1.6 million",
       "About 400,000"
      ],
      [
       "Approval",
       "Apple approves every app",
       "The slide says no formal approval (today Google reviews apps too ‡)",
       "Apps are approved before publishing"
      ],
      [
       "Hardware by",
       "Apple itself",
       "Samsung, HTC and others",
       "Mostly Nokia"
      ],
      [
       "System by",
       "Apple (iOS)",
       "Google",
       "Microsoft"
      ],
      [
       "Developer share",
       "70%",
       "70%",
       "70%"
      ]
     ]
    },
    {
     "h": "Design issues of mobile applications",
     "pts": [
      "Mobile development is similar to other development, but some items <b>are not present in traditional development</b>: another way of running apps, environmental sensors, a <b>limited power supply</b> and a <b>much smaller screen</b>. That is the answer to \"mobile development is unique because of ...\": <b>hardware restrictions</b>.",
      "<b>1. Operating system:</b> a mobile system is not a true multitasking system: <b>only one app is active at a time</b>. The other goes to the background and may be killed if it stays too long or memory is low. So the developer must handle the <b>life cycle</b> and save the data.",
      "<b>2. Screen size and orientation:</b> very little space and a busy user. Use scrolling carefully: vertical is natural for lists, <b>horizontal is not</b>. Each screen should focus on one task, and a task of several steps is split into distinct screens.",
      "<b>3. Connectivity:</b> the connection can be lost or slow, even after moving a few feet, and the user may not notice. Apple requires a <b>warning when the network is lost</b>; Android does not require it.",
      "<b>4. Battery:</b> the <b>display</b> takes the most power. Write efficient code and let users continue where they left off, so the screen stays on for less time.",
      "<b>5. Hardware:</b> two problems. <b>Availability:</b> the component may be missing from the device, or useless in this place (GPS indoors). <b>Time delay:</b> the component needs time to answer (GPS may take more than a minute), so do not stop the whole app while waiting."
     ]
    },
    {
     "h": "Life cycle: Android against iOS",
     "pts": [
      "<b>Android</b> (book Figure 1.1) has one cycle <b>per activity</b>: onCreate, onStart, onResume, onPause, onStop, onDestroy. The details are in Lecture 2.",
      "<b>iOS</b> uses <b>two cycles</b>: one for the <b>app</b> (Figure 1.2) and one for the <b>view</b>, the screen (Figure 1.3). A screen is controlled by a ViewController.",
      "<b>viewDidLoad</b> runs only <b>once</b> while the view stays in memory. <b>viewWillAppear</b> runs <b>every time</b> the view appears again.",
      "<b>Same idea in both:</b> when the app is interrupted, turn off services and save the data of the user before it is lost.",
      "<code>viewDidUnload</code> is in the book, but newer iOS versions no longer call it ‡."
     ],
     "table": [
      [
       "Moment",
       "Android method",
       "iOS method"
      ],
      [
       "The app starts",
       "onCreate( ), for one activity",
       "application:didFinishLaunchingWithOptions:, for the complete app"
      ],
      [
       "The app is interrupted",
       "onPause( )",
       "applicationWillResignActive:"
      ],
      [
       "The app is no longer visible",
       "onStop( )",
       "applicationDidEnterBackground:"
      ],
      [
       "The screen is loaded in memory",
       "onCreate( )",
       "viewDidLoad"
      ],
      [
       "The screen is about to be visible",
       "onStart( )",
       "viewWillAppear:"
      ],
      [
       "The screen is about to leave",
       "onPause( )",
       "viewWillDisappear:"
      ],
      [
       "Last chance to save",
       "onDestroy( )",
       "viewDidUnload"
      ]
     ],
     "fig": [
      "mo-9-cycles"
     ],
     "figAt": {
      "mo-9-cycles": 3
     },
     "figH": {
      "mo-9-cycles": "The same moments on Android and on iOS"
     }
    },
    {
     "h": "Types of mobile applications: native, web (HTML5), hybrid",
     "pts": [
      "<b>Native app:</b> built for <b>one specific platform</b> (iOS or Android) with the tools, language and code libraries of that platform. It is installed on the device. It looks and performs the best.",
      "<b>Web based (HTML5) app:</b> a web page or pages, made for a tiny screen, <b>hosted on the web</b> and opened from a mobile browser, with HTML5, JavaScript and CSS. \"Write once, run anywhere\", device agnostic, and searchable. Mobile browsers in the slides: Safari, Opera Mini, Chrome, Android browser, Internet Explorer Mobile.",
      "<b>Hybrid app:</b> a web app (HTML5 and JavaScript) <b>wrapped inside a thin native container</b> that gives it access to the native features. The slide says: a native app with a web app inside (embedded HTML), best of both worlds. <b>PhoneGap</b> is the best known container.",
      "<b>Only native gives all of these</b> (book): multi touch, fast graphics API, fluid animation, built-in components (camera, address book, geolocation, encrypted storage), ease of use, and a lot of documentation. The price: it is <b>harder to develop</b> and needs more experience.",
      "<b>Limits of HTML5 apps:</b> session management, secure offline storage, and access to native device functions such as camera and calendar. The text of the book puts geolocation in this list too, but its own table says Yes for geolocation: answer with the table.",
      "<b>Figure in the book:</b> native is \"single platform, full capability\"; HTML5 is \"multiple platforms, partial capability\"; hybrid is \"multiple platforms, full capability\".",
      "<b>Older slides on hybrid:</b> normally based on web languages (HTML, CSS, JavaScript, Dart), built once to run on Android and iOS. Their list of hybrid development: <b>Ionic, React Native, Flutter, Native Script, Xamarin</b>. In exact words React Native, Flutter and Xamarin are <b>cross platform</b> frameworks, with no web page inside ‡.",
      "<b>Android is not a type of app.</b> It is an operating system (a platform). The exam used it as the odd one out.",
      "<b>Third type in the older slides, \"Web Apps / Progressive Web Apps\":</b> web based, runs in the browser of the phone, and can have some native features based on HTML5."
     ],
     "fig": [
      "mo-9-road"
     ],
     "figAt": {
      "mo-9-road": 2
     },
     "figH": {
      "mo-9-road": "Can this app reach the camera?"
     }
    },
    {
     "h": "The comparison table of the book",
     "pts": [
      "<b>How to remember the device rows:</b> native and hybrid say Yes everywhere. HTML5 says Yes only to <b>geolocation and swipe</b>, and No to camera, notifications, contacts and calendar, pinch and spread.",
      "<b>Performance and look:</b> only native is fast with a native look. HTML5 and hybrid are slow and <b>emulated</b> (an imitation).",
      "<b>Distribution:</b> native and hybrid through the app store, HTML5 through the web.",
      "The table is from the book. Today browsers can also use the camera and send notifications with permission ‡, but answer with the table."
     ],
     "table": [
      [
       "Point",
       "Native",
       "HTML5 (web)",
       "Hybrid"
      ],
      [
       "Graphics",
       "Native APIs",
       "HTML, Canvas, SVG",
       "HTML, Canvas, SVG"
      ],
      [
       "Performance",
       "Fast",
       "Slow",
       "Slow"
      ],
      [
       "Look and feel",
       "Native",
       "Emulated",
       "Emulated"
      ],
      [
       "Distribution",
       "App store",
       "Web",
       "App store"
      ],
      [
       "Camera",
       "Yes",
       "No",
       "Yes"
      ],
      [
       "Notifications",
       "Yes",
       "No",
       "Yes"
      ],
      [
       "Contacts, calendar",
       "Yes",
       "No",
       "Yes"
      ],
      [
       "Offline storage",
       "Secure file storage",
       "Shared SQL",
       "Secure file system, shared SQL"
      ],
      [
       "Geolocation",
       "Yes",
       "Yes",
       "Yes"
      ],
      [
       "Swipe",
       "Yes",
       "Yes",
       "Yes"
      ],
      [
       "Pinch, spread",
       "Yes",
       "No",
       "Yes"
      ],
      [
       "Connectivity",
       "Online and offline",
       "Mostly online",
       "Online and offline"
      ],
      [
       "Skills",
       "Objective-C, Java",
       "HTML5, CSS, JavaScript",
       "HTML5, CSS, JavaScript"
      ]
     ],
     "fig": [
      "mo-9-choose"
     ],
     "figAt": {
      "mo-9-choose": 2
     },
     "figH": {
      "mo-9-choose": "Tick what you need, see which type fits"
     }
    },
    {
     "h": "Native against web based: the essay (older slides)",
     "pts": [
      "This comparison was <b>question 2 of the final 2023/24 (5 marks)</b>. Start with the two definitions, then the pros and cons in the table above.",
      "<b>Native in one line:</b> faster, reaches the hardware, sits in the store and is approved, but costs more and is updated slowly.",
      "<b>Web in one line:</b> one common code base, easy to maintain and released quickly with no store, but limited in device features, hard to discover, and not checked by anyone.",
      "<b>The pattern that helps memory:</b> the approval process is a pro for native (security) and its absence is a con for web; the same absence is a pro for web (speed of release)."
     ],
     "table": [
      [
       "",
       "Native apps",
       "Web apps"
      ],
      [
       "Pros",
       "Work with built in features, so they are faster and can access the hardware",
       "Much easier to maintain: a common code base across platforms"
      ],
      [
       "Pros",
       "Easily downloaded from the app stores",
       "No need to submit the app to the stores"
      ],
      [
       "Pros",
       "They go through an approval process, so users can be sure they are secure",
       "No approval, so released and iterated much faster"
      ],
      [
       "Pros",
       "Developers get tools and SDKs",
       "Users need not visit a store to download or update"
      ],
      [
       "Cons",
       "More expensive to develop, especially for multiple platforms",
       "Limited access to the features of the device"
      ],
      [
       "Cons",
       "Higher cost of maintenance and updates on multiple platforms",
       "Supporting multiple browsers can be expensive"
      ],
      [
       "Cons",
       "Getting updates is tedious, developers cannot iterate quickly",
       "Difficult to discover: not listed on the stores"
      ],
      [
       "Cons",
       "Can be lost in the sea of apps in the stores",
       "No approval process, so users are not sure of their security"
      ]
     ],
     "fig": [
      "mo-9-fix"
     ],
     "figAt": {
      "mo-9-fix": 3
     },
     "figH": {
      "mo-9-fix": "One bug fix on its way to the users"
     }
    },
    {
     "h": "Development platforms and cross platform frameworks",
     "pts": [
      "<b>Native development:</b> each system has its own tool and language (table above). The first slide deck pairs Android with NetBeans and iPhone with Objective C only; the newer one gives <b>Android Studio</b> and adds Swift and Kotlin.",
      "<b>Legacy languages:</b> <b>Java</b> for Android and <b>Objective-C</b> for iPhone. The newer ones are Kotlin and Swift.",
      "<b>Web development platforms:</b> PhoneGap (Apache Cordova) and Sencha Touch, with HTML, CSS and JavaScript. Such platforms let developers reuse what they know, build faster with visual tools, and use fewer resources ‡.",
      "<b>HTML5 is the web language with the best multimedia support</b>: it added audio, video and canvas elements ‡.",
      "<b>Cross platform</b> (Lab 1): an approach to build one mobile solution that is compatible with several operating systems at the same time.",
      "<b>Three frameworks of Lab 1:</b> <b>Flutter</b> (Google, released May 2017, language Dart), <b>Xamarin</b> (founded 2011, C#, Microsoft), <b>React Native</b> (Facebook, JavaScript).",
      "<b>Cross platform or native</b> (Lab 1 figure). Cost: cross platform saves up to 80% of the budget. Time: native code is written from scratch for each platform, cross platform code is highly reusable. Users: one platform can lose up to 50% of the users. Design: native design is simpler because the OS supports it. Expertise: native skills cost more and are harder to find."
     ],
     "table": [
      [
       "System",
       "Tool",
       "Language"
      ],
      [
       "Apple iPhone",
       "Xcode",
       "Swift, Objective-C"
      ],
      [
       "Google Android",
       "Android Studio",
       "Java, Kotlin (Lab 1 adds C, C++)"
      ],
      [
       "Windows Phone",
       "Visual Studio",
       "C#, Visual Basic"
      ],
      [
       "Web and hybrid",
       "PhoneGap (Cordova), Sencha Touch",
       "HTML, CSS, JavaScript"
      ]
     ]
    },
    {
     "h": "The development process: the essay (older slides)",
     "pts": [
      "This was <b>question 1 of the final 2023/24 (5 marks)</b>. Five stages: <b>Initiation, Design, Development, Acceptance, Support</b>. The detail slide of stage 4 is titled <b>Testing</b>; write \"Testing (acceptance)\".",
      "<b>1. Initiation:</b> the project moves from the <b>sales team to the technical team</b>. They do the kick off with the client and the sales team to understand the requirement. The newer deck: define the purpose, scope and feasibility.",
      "<b>2. Design, five parts:</b> <b>process flow</b> (a chart of the steps, also called process mapping or flow diagram), <b>wire frame</b> (the elements visible on each screen), <b>storyboard</b> (images, icons, theme, color, background), <b>architecture design</b> (the structure of the application), <b>test planning</b> (checks at different conditions so the app is robust and flawless).",
      "<b>3. Development, four releases:</b> prototype, alpha, beta, release candidate. See the table above.",
      "<b>4. Testing (acceptance):</b> <b>final build:</b> test early and often on <b>actual devices</b>, because even devices with the same hardware specs behave differently. <b>Final release:</b> the tested app is made available to end users.",
      "<b>5. Support:</b> services that help customers use the product correctly and at a good cost: planning, installation, training, troubleshooting, maintenance, upgrading and disposal.",
      "‡ The slide puts \"coding is done to give life to the application\" under architecture design. Coding belongs to the development stage.",
      "<b>The newer deck gives one line for each stage:</b> Initiation: define the purpose, scope and feasibility. Design: create a blueprint of the user interface and user experience. Development: build the app according to the design specifications. Acceptance: validate that the app meets the requirements and is ready for deployment. Support: maintain and improve the app after it has been deployed."
     ],
     "table": [
      [
       "Release",
       "Functionality",
       "Bugs"
      ],
      [
       "Prototype",
       "Proof of concept: only core functions or specific parts work",
       "Major bugs are present"
      ],
      [
       "Alpha",
       "Core functions code-complete: built, but not fully tested; the rest may be missing",
       "Major bugs are still present"
      ],
      [
       "Beta",
       "Most functions complete, with at least light testing and bug fixing",
       "Major known issues may still be present"
      ],
      [
       "Release candidate",
       "All functions complete and tested",
       "Ready for release unless new bugs appear"
      ]
     ],
     "fig": [
      "mo-9-stages",
      "mo-9-design",
      "mo-9-releases"
     ],
     "figAt": {
      "mo-9-stages": 0,
      "mo-9-design": 2,
      "mo-9-releases": 3
     },
     "figH": {
      "mo-9-stages": "Five stages, and what each one hands over",
      "mo-9-design": "The five parts of the design, on one screen",
      "mo-9-releases": "Prototype, alpha, beta, release candidate"
     }
    },
    {
     "h": "The lifecycle in the course book",
     "pts": [
      "The lifecycle of mobile development is largely the same as the <b>SDLC</b> of web or desktop. <b>Five major phases: Inception, Design, Development, Stabilization, Deployment.</b> The book first lists a sixth, Maintenance, and then says \"usually 5\".",
      "<b>Inception:</b> define and refine the idea. Ask about <b>competitive advantage</b> (similar apps?), <b>infrastructure integration</b> (for enterprise apps), <b>value</b> for the users, and <b>form or mobility</b>. Then write the <b>actors</b> (roles) and <b>use cases</b> (actions).",
      "<b>Design: UX then UI.</b> UX is how the app is laid out and works, made with <b>wireframes or mockups</b>, usually black and white. UI adds the <b>colors and graphics</b>. Follow the guidelines of each platform: iOS has the tab bar at the bottom, Android at the top, UWP uses the pivot or tab view.",
      "<b>Development:</b> the most resource intensive phase, the actual building. It starts early, often with a prototype.",
      "<b>Stabilization:</b> QA tests and bugs are fixed, for function, <b>usability and performance</b>. The versions go prototype, alpha, beta, release candidate, each shown to more people. Fixing early is cheaper.",
      "<b>Difference to notice:</b> the slides put the four releases inside <b>Development</b>; the book puts them inside <b>Stabilization</b>. Phases overlap, and they fit Agile, Spiral or Waterfall.",
      "<b>Deployment, iOS:</b> <b>App Store</b> (public), <b>in-house</b> (inside a company), <b>ad hoc</b> (a limited number of devices, for development and testing).",
      "<b>Deployment, Android:</b> every app must be <b>signed</b> with a certificate protected by a private key; most developers self-sign. Many stores are allowed: Google Play, Amazon, AppBrain, Handango, GetJar. <b>UWP:</b> the Microsoft Store."
     ]
    },
    {
     "h": "Considerations: common, iOS, Android, Windows",
     "pts": [
      "<b>Common to all, four points:</b> <b>multitasking</b> (one app in the foreground, and background work uses the battery), <b>form factor</b> (phones and tablets), <b>fragmentation</b> of devices and systems, <b>limited resources</b> (memory and CPU).",
      "<b>Fragmentation touches every phase.</b> Planning: features differ between devices. Design: different ratios and resolutions. Development: <b>ask the OS if the feature exists</b> before using it. Testing: on actual devices, early and often.",
      "<b>iOS:</b> multitasking is tightly controlled and an app that breaks the rules is <b>terminated</b>; check for a feature before using it; each app runs in a <b>sandbox</b> and may write only in its own directory.",
      "<b>Android:</b> multitasking has two parts, the <b>activity lifecycle</b> and <b>services</b>. Many devices, so most people test on the most popular 5 or 6. By default an app can do very little: it asks for <b>permissions in the manifest</b>. The book says they are shown at install time; since Android 6 the dangerous ones are asked while running ‡.",
      "<b>Windows (UWP):</b> each screen is an instance of the <b>Page</b> class, background agents do the work in the background, and the camera, compass and gyroscope are optional."
     ]
    },
    {
     "h": "Android terms and why Android (older slides)",
     "pts": [
      "Two of these definitions came word for word in both 2023/24 papers: <b>layout</b> and <b>event</b>.",
      "<b>A view is a widget or a layout.</b> The widget is seen (a button), the layout is invisible and only arranges.",
      "<b>Why an app and not a website:</b> better and snappier UI, different kinds of widgets, more direct access to the hardware, and users prefer apps over mobile web browsing.",
      "<b>Why Android and not iOS:</b> a familiar language (Java instead of Objective-C or Swift), free developer tools, a more liberated store, and a larger install base.",
      "<b>Dalvik (DVM) and ART:</b> Dalvik converts the bytecode every time the app is launched; <b>ART converts it once, during installation</b>. ART replaced Dalvik from Lollipop."
     ],
     "table": [
      [
       "Term",
       "Definition"
      ],
      [
       "Activity",
       "A single screen of UI that appears in your app; the fundamental unit of GUI"
      ],
      [
       "View",
       "Items that appear on the screen in an activity"
      ],
      [
       "Widget",
       "A GUI control such as a button or a text field"
      ],
      [
       "Layout",
       "Invisible container that manages positions and sizes of widgets"
      ],
      [
       "Event",
       "Action that occurs when the user interacts with widgets: clicks, typing, scrolling"
      ],
      [
       "Action bar",
       "A menu of common actions at the top of the app"
      ],
      [
       "Notification area",
       "Topmost system menu and icons"
      ]
     ],
     "fig": [
      "mo-9-terms",
      "mo-9-art"
     ],
     "figAt": {
      "mo-9-terms": 1,
      "mo-9-art": 4
     },
     "figH": {
      "mo-9-terms": "Seven terms on one phone",
      "mo-9-art": "Dalvik and ART: launch the app a few times"
     }
    },
    {
     "h": "Lab 1: front end, back end, databases and AI. iOS steps",
     "pts": [
      "<b>Mobile UI:</b> the display or screen on the device, the space where users interact with what is on it.",
      "<b>Front end:</b> everything with which the user interacts. <b>Back end:</b> the code that lets the program operate and that the user cannot access.",
      "<b>Databases:</b> <b>SQL</b> (MySQL, SQL Server, Oracle) and <b>NoSQL</b> (MongoDB, Firebase Realtime Database, Cassandra).",
      "<b>AI in mobile apps:</b> it understands the behavior of the user from previous shopping patterns, so the app is customized and engagement grows. Uses: stronger authentication, automated reply, real-time translation, facial recognition, better search, emotion recognition, chatbots. Examples named: Snapchat, Facebook, Uber, Instagram.",
      "<b>iOS app with SwiftUI</b> (book Chapter 6, the Dice app; needs a Mac with Xcode): (1) install Xcode and create a project with Interface SwiftUI and Language Swift, (2) import the images into Assets, (3) use the Canvas preview, (4) add an Image view, (5) insert values, (6) configure the views, (7) run in the Simulator.",
      "In that code <code>let</code> declares a constant, <code>VStack</code> puts its children vertically, and <code>\\(diceNumber)</code> puts a value inside a text."
     ],
     "code": "struct ContentView: View {\n  let diceNumber = Int.random(in: 1...6)\n  var body: some View {\n    VStack {\n      Image(\"dice-\\(diceNumber)\")\n      Text(\"You rolled a \\(diceNumber)\")\n    }\n    .padding()\n  }\n}"
    }
   ],
   "cards": [
    [
     "Mobile application (definition)",
     "A software application designed to run on smartphones, tablet computers and other mobile devices."
    ],
    [
     "Three needs of mobile applications (book)",
     "Transformative devices (sensors, always with you), reaching customers, making money."
    ],
    [
     "Five design issues",
     "Operating system (life cycle), screen size and orientation, connectivity, battery, hardware."
    ],
    [
     "Two problems of hardware components",
     "Availability (missing, or useless in this place, like GPS indoors) and time delay (GPS may take more than a minute)."
    ],
    [
     "Native app",
     "Built for one specific platform, with its code libraries, and it accesses the hardware. Installed on the device."
    ],
    [
     "Web based (HTML5) app",
     "Hosted on the web and accessed from a mobile browser; uses HTML5, JavaScript and CSS."
    ],
    [
     "Hybrid app",
     "A web app (HTML5, JavaScript) wrapped inside a thin native container that gives access to native features. Example container: PhoneGap."
    ],
    [
     "Device access an HTML5 app has, by the book table",
     "Geolocation and swipe only. No camera, no notifications, no contacts or calendar, no pinch and spread."
    ],
    [
     "Pros of native apps",
     "Faster with hardware access; easily downloaded from stores; approved, so secure; tools and SDKs for developers."
    ],
    [
     "Cons of native apps",
     "Expensive to develop for many platforms; costly maintenance; updates are tedious; can be lost in the sea of apps."
    ],
    [
     "Pros of web apps",
     "Easier to maintain (common code base); no store submission; released and iterated faster; nothing to download or update."
    ],
    [
     "Cons of web apps",
     "Limited device features; supporting many browsers is expensive; hard to discover; no approval, so security is uncertain."
    ],
    [
     "Five stages of the development process (slides)",
     "Initiation, Design, Development, Acceptance (testing), Support."
    ],
    [
     "Five parts of the design stage",
     "Process flow, wire frame, storyboard, architecture design, test planning."
    ],
    [
     "Prototype, alpha, beta, release candidate",
     "Prototype: proof of concept. Alpha: core code-complete, not fully tested. Beta: most functions complete, light testing. Release candidate: all complete and tested."
    ],
    [
     "Five phases of the lifecycle (book)",
     "Inception, Design, Development, Stabilization, Deployment."
    ],
    [
     "UX design versus UI design",
     "UX: general layout and how it works, with wireframes or mockups, black and white. UI: the colors and graphics are added."
    ],
    [
     "Three ways to distribute an iOS app",
     "App Store (public), in-house deployment (inside a company), ad hoc deployment (limited devices, for testing)."
    ],
    [
     "Activity, view, widget",
     "Activity: a single screen of UI. View: an item on the screen. Widget: a GUI control such as a button."
    ],
    [
     "Layout and event",
     "Layout: invisible container that manages positions and sizes of widgets. Event: action that occurs when the user interacts with widgets."
    ],
    [
     "Dalvik (DVM) versus ART",
     "Dalvik converts the bytecode every time the app is launched. ART converts it once, during installation."
    ],
    [
     "Cross platform frameworks of Lab 1",
     "Flutter (Google, Dart), Xamarin (Microsoft, C#), React Native (Facebook, JavaScript)."
    ]
   ],
   "qa": [
    [
     "Discuss two reasons of the need of mobile applications.",
     "1. Reaching customers: users almost always have the phone within reach, so the organization is ready when the customer is interested. An app gives a stronger link than a website: the interface and static data are on the device, so access is quicker and some functions work without the Internet.\n2. Making money: the store gives access to the market and takes care of distribution, returns and payment collection. The app earns from a one time fee or from ads that pay per click.\n(A third reason: transformative devices. The phone is always with the user and has sensors, cellular signals and NFC.)",
     "Book exercise 1.1"
    ],
    [
     "Differentiate between the lifecycle of Android and iOS operating systems.",
     "1. Number of cycles: Android has one cycle for each activity. iOS has two: one for the app and one for the view (screen).\n2. Start: Android onCreate prepares one activity. iOS application:didFinishLaunchingWithOptions: sets up the complete app.\n3. Interrupted: Android onPause. iOS applicationWillResignActive:.\n4. Not visible: Android onStop. iOS applicationDidEnterBackground:.\n5. Screen methods in iOS: viewDidLoad (once), viewWillAppear: (every time), viewWillDisappear:, viewDidUnload.\nSimilar: both save the data and stop services when the app is interrupted.",
     "Book exercise 1.2"
    ],
    [
     "Describe two design issues of mobile applications.",
     "1. Battery: the device is not always connected to power. An app that drains the battery gets bad reviews and is not used. The display takes the most power, so the code must be efficient and the user must be able to continue where he left off.\n2. Connectivity: the connection can be lost or slow, even after moving a few feet. The app must warn the user and keep working as much as possible.\n(The others: operating system and life cycle, screen size and orientation, hardware components.)",
     "Book exercise 1.3"
    ],
    [
     "Describe the five phases of the mobile application development lifecycle.",
     "1. Inception: define and refine the idea; ask about competitive advantage, value and mobility; write actors and use cases.\n2. Design: the UX (layout and how it works, with wireframes), then the UI (colors and graphics).\n3. Development: the actual building, the most resource intensive phase.\n4. Stabilization: QA tests the app and bugs are fixed, through prototype, alpha, beta and release candidate.\n5. Deployment: distribute the app, for example in the App Store or Google Play.",
     "Book exercise 1.4"
    ],
    [
     "Compare native, HTML5 and hybrid applications in performance, distribution, camera access, connectivity and skills.",
     "Performance: native fast; HTML5 slow; hybrid slow.\nDistribution: native app store; HTML5 web; hybrid app store.\nCamera: native yes; HTML5 no; hybrid yes.\nConnectivity: native online and offline; HTML5 mostly online; hybrid online and offline.\nSkills: native Objective-C or Java; HTML5 and hybrid HTML5, CSS and JavaScript."
    ],
    [
     "What are the parts of the design stage in the development process?",
     "1. Process flow: a chart that shows the steps of the process (process mapping, flow diagram).\n2. Wire frame: the elements visible on each screen are discussed and noted down.\n3. Storyboard: the images, icons, theme, color and background.\n4. Architecture design: planning and developing the application architecture.\n5. Test planning: programs and checks at different conditions, so the app is robust and flawless."
    ],
    [
     "Explain the four releases of an application before its final release.",
     "Prototype: proof of concept, only core functionality or specific parts work, major bugs are present.\nAlpha: core functionality is code-complete but not fully tested, major bugs are still present, and other functions may be missing.\nBeta: most functionality is complete with at least light testing and bug fixing, major known issues may remain.\nRelease candidate: all functionality is complete and tested; without new bugs it is ready for release."
    ],
    [
     "What does a small enterprise gain from a mobile application, and what does a large one gain?",
     "Small and mid enterprise: access to potential customers, direct contact with customers, targeted sales, ease of use, better customer care, enhanced customer loyalty and engagement.\nLarge enterprise: process automation, information sharing, reduced IT complexity, increased agility."
    ]
   ],
   "quiz": [
    {
     "q": "True or false: on a mobile device only one app can be active in the foreground at a time.",
     "o": [
      [
       "True",
       "Correct. The book says a mobile system is not a true multitasking system: the interrupted app goes to the background."
      ],
      [
       "False",
       "Several apps may be open, but only one is in the foreground. The others wait in the background."
      ]
     ],
     "a": 0
    },
    {
     "q": "A delivery app must start quickly, use the camera and send notifications, on Android only. Which type fits best?",
     "o": [
      [
       "HTML5 app",
       "By the book table an HTML5 app has no camera access and no notifications, and it is slow."
      ],
      [
       "Native app",
       "Correct. Native is fast, has the camera and notifications, and one platform is enough here."
      ],
      [
       "Mobile website",
       "A mobile friendly website is opened in the browser and does not reach these device features well."
      ],
      [
       "Hybrid app",
       "It reaches the camera, but its performance is slow, and its advantage of many platforms is not needed."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which device feature can an HTML5 app use according to the comparison table of the book?",
     "o": [
      [
       "Camera",
       "The table says No for HTML5 and Yes for native and hybrid."
      ],
      [
       "Notifications",
       "The table says No for HTML5. The browser app has no notifications there."
      ],
      [
       "Contacts and calendar",
       "These are inside the device, and the table says No for HTML5."
      ],
      [
       "Geolocation",
       "Correct. Geolocation is Yes in all three columns, together with swipe."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which statement is an advantage of web apps over native apps?",
     "o": [
      [
       "They can be released and iterated much faster",
       "Correct. No store approval is needed, so a new version goes online immediately."
      ],
      [
       "They access all hardware features of the device",
       "This is the advantage of native apps. Web apps have limited access."
      ],
      [
       "Users are sure of their security after the approval process",
       "This belongs to native apps. Web apps pass no approval process."
      ],
      [
       "They are easy to discover in the App Store",
       "Web apps are not listed on the stores, so they are harder to discover."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the development process of the slides, where are the images, icons, theme and colors decided?",
     "o": [
      [
       "Process flow",
       "The process flow chart shows the steps of the process, not the look of the screens."
      ],
      [
       "Wire frame",
       "The wire frame notes which elements are visible on each screen, without their look."
      ],
      [
       "Storyboard",
       "Correct. The storyboard holds everything about the look: images, icons, theme, color and background."
      ],
      [
       "Test planning",
       "Test planning prepares the checks that find bugs. It decides no colors."
      ]
     ],
     "a": 2
    },
    {
     "q": "An app has all core functions coded, but it is not fully tested and has major bugs. Which release is it?",
     "o": [
      [
       "Prototype",
       "In a prototype only specific parts work, as a proof of concept. Here the core is code-complete."
      ],
      [
       "Alpha",
       "Correct. Alpha: core functionality is generally code-complete, but not fully tested, with major bugs."
      ],
      [
       "Beta",
       "In a beta most functionality is complete and it has had at least light testing and bug fixing."
      ],
      [
       "Release candidate",
       "A release candidate has all functions complete and tested."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which stage moves the project from the sales team to the technical team?",
     "o": [
      [
       "Support",
       "Support comes at the end and helps the customers after the release."
      ],
      [
       "Design",
       "Design draws the flow, the wireframes and the storyboard after the requirement is understood."
      ],
      [
       "Acceptance",
       "Acceptance checks that the finished app meets the requirements."
      ],
      [
       "Initiation",
       "Correct. Initiation is this transition, with a kick off meeting to understand the requirement."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the course book, which phase contains prototype, alpha, beta and release candidate?",
     "o": [
      [
       "Stabilization",
       "Correct. The book describes these stages under Stabilization, where bugs are worked out. The slides put them in Development."
      ],
      [
       "Inception",
       "Inception only defines and refines the idea; nothing is tested there."
      ],
      [
       "Deployment",
       "Deployment distributes an app that is already stable."
      ],
      [
       "Design",
       "Design produces the UX and the UI, before versions are built."
      ]
     ],
     "a": 0
    },
    {
     "q": "Black and white wireframes that show the general layout of the app belong to which activity?",
     "o": [
      [
       "UI design",
       "UI design comes after and adds the colors and graphics."
      ],
      [
       "Stabilization",
       "Stabilization works out the bugs of a built app."
      ],
      [
       "UX design",
       "Correct. UX is usually done with wireframes or mockups, in black and white, before the UI."
      ],
      [
       "Deployment",
       "Deployment is the distribution to users, long after the wireframes."
      ]
     ],
     "a": 2
    },
    {
     "q": "An iOS app tries to write in the directory of another app. What happens according to the book?",
     "o": [
      [
       "It succeeds if the user accepted the permission",
       "Manifest permissions are the Android way, and they do not open the directory of another app here."
      ],
      [
       "It is terminated, because it runs in a sandbox",
       "Correct. An app may read and write only in its own directory. Outside it iOS terminates the app."
      ],
      [
       "The file is copied to its own directory",
       "The sandbox does not copy anything. It prevents the access."
      ],
      [
       "A warning appears and the app continues",
       "The book says the app is terminated, not warned."
      ]
     ],
     "a": 1
    },
    {
     "q": "True or false: ART converts the bytecode each time the app is launched.",
     "o": [
      [
       "True",
       "This describes Dalvik, the older runtime, which ART replaced."
      ],
      [
       "False",
       "Correct. ART converts it once, during installation, so running the app is easier for the CPU."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which iOS method runs only once while the view stays in memory?",
     "o": [
      [
       "viewWillAppear:",
       "It runs every time the view reappears on the device."
      ],
      [
       "viewWillDisappear:",
       "It runs every time the view is about to go to the background."
      ],
      [
       "applicationWillResignActive:",
       "It belongs to the app cycle and runs at each interruption."
      ],
      [
       "viewDidLoad",
       "Correct. It executes after the view is loaded into memory, one time, and sets the initial state."
      ]
     ],
     "a": 3
    },
    {
     "q": "The most popular container for creating hybrid apps, as the book says, is:",
     "o": [
      [
       "Xcode",
       "Xcode is the development tool for native iOS apps."
      ],
      [
       "jQuery Mobile",
       "It gives interface components for HTML5 apps, but it is not a native container."
      ],
      [
       "PhoneGap",
       "Correct. PhoneGap wraps the web app in a thin native container with access to the device."
      ],
      [
       "Visual Studio",
       "Visual Studio is the tool for Windows Phone apps in the slides."
      ]
     ],
     "a": 2
    },
    {
     "q": "Why should an app avoid stopping all its work while it waits for the GPS?",
     "o": [
      [
       "The GPS needs time to find enough satellites, possibly over a minute",
       "Correct. This is the time delay issue: the user waits, and the screen may even time out."
      ],
      [
       "The GPS works only when the Internet is connected",
       "The GPS needs the satellite signal. The issue named in the book is time and indoor use."
      ],
      [
       "The store refuses all apps that use the GPS",
       "Stores accept such apps. The device sensors are a main advantage of mobile."
      ],
      [
       "The GPS can be used by one app during the day",
       "There is no such limit. The problem is the delay before the first answer."
      ]
     ],
     "a": 0
    },
    {
     "q": "A mobile application is a .... designed to run on smartphones.",
     "o": [
      [
       "Software application",
       "Correct. The slide definition: a mobile application is a <b>software application</b> designed to run on smartphones, tablet computers and other mobile devices. (L9, older slides, Mobile App Development)"
      ],
      [
       "System software",
       "System software runs the device itself, such as drivers. A mobile app serves the user instead."
      ],
      [
       "Operating system",
       "The operating system is Android or iOS. The app is installed on top of it."
      ],
      [
       "Compiler",
       "A compiler translates source code. It is a tool of the developer, not the app itself."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Mobile application development is unique because of ....",
     "o": [
      [
       "Hardware restrictions",
       "Correct. A mobile device has a small screen, a limited battery, changing connectivity and sensors such as GPS, which a normal computer program does not have to handle. The book explains these <b>hardware</b> issues in chapter 1. (L9, Design Issues) No slide states this sentence, and the marks on different copies disagree, so ask the doctors if it matters."
      ],
      [
       "Software restrictions",
       "Software limits exist for every kind of program. They are not what makes mobile work special."
      ],
      [
       "Development environments",
       "Every kind of software has its own development environment, such as Android Studio or Visual Studio."
      ],
      [
       "Delivery restrictions",
       "Delivery through a store is easy for the user. The slides do not name it as the unique restriction."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Invisible container that manages positions/sizes of widgets is ....",
     "o": [
      [
       "Activity",
       "An activity is a single screen of the app. It is visible, and it holds the layout."
      ],
      [
       "View",
       "A view is any item that appears on the screen, so it is not invisible."
      ],
      [
       "Layout",
       "Correct. This is the slide definition of a <b>layout</b>: an invisible container that manages the positions and sizes of widgets. (L9, Android terminology; the same idea is in L3)"
      ],
      [
       "Event",
       "An event is an action such as a click or typing. It contains nothing."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Action that occurs when user interacts with widgets is ....",
     "o": [
      [
       "Activity",
       "An activity is a single screen of user interface, not something that occurs."
      ],
      [
       "View",
       "A view is an item on the screen. The event happens to it, it is not the event."
      ],
      [
       "Action bar",
       "The action bar is a menu of common actions at the top of the app. The name is a trap."
      ],
      [
       "Event",
       "Correct. The slide definition: an <b>event</b> is an action that occurs when the user interacts with widgets, for example clicks, typing and scrolling. (L9, Android terminology)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which language type is used for hybrid apps?",
     "o": [
      [
       "A language specific to each supported platform",
       "A language for each platform, such as Swift or Java, describes the native apps."
      ],
      [
       "A language focused on client-side technologies that can be accessed from any device",
       "Client-side technologies opened from any device describe the web apps, which run in the browser."
      ],
      [
       "A language wrapped in a platform-specific shell",
       "Correct. A hybrid app is a web app (embedded HTML) <b>wrapped inside a thin native container</b>, so its code runs in a platform-specific shell. (L9, Hybrid Apps; book 1.3)"
      ],
      [
       "None of the above",
       "The third choice matches the definition of hybrid apps, so 'none' is wrong."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "Which is the most widely used legacy mobile app programming language?",
     "o": [
      [
       "Python",
       "Python is hardly used to write mobile apps, and the slides never list it for them."
      ],
      [
       "Java",
       "Correct. <b>Java</b> is the original language of Android, the most used mobile system, so it is the most widely used legacy language ‡. The slides list Java for Android and Objective-C for iPhone. (L9, Native App Development Platforms)"
      ],
      [
       "Objective-C",
       "Objective-C is also a legacy language, but only for the iPhone, which has a smaller share."
      ],
      [
       "Kotlin",
       "Kotlin is the newer language of Android, so it is not a legacy one."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "Which web app language provides the best support for multimedia?",
     "o": [
      [
       "JavaScript",
       "JavaScript adds behavior and logic to the page. The media elements come from HTML5."
      ],
      [
       "CSS",
       "CSS controls the style and the look of the page. It does not play audio or video."
      ],
      [
       "C++",
       "C++ is not a web app language. It is used for native programs."
      ],
      [
       "HTML5",
       "Correct. <b>HTML5</b> added the audio, video and canvas elements, so multimedia works in the browser without plugins ‡. The slides say that web based apps normally use HTML5. (L9, Native VS Mobile Web Apps)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "What are the advantages of mobile application development platforms?",
     "o": [
      [
       "They don't require developers to learn a new coding language",
       "This is a real advantage, but the other two are real as well, so it is not complete."
      ],
      [
       "They simplify the development process with point-and-click and drag-and-drop operations",
       "This is a real advantage, but the other two are real as well, so it is not enough alone."
      ],
      [
       "They require fewer resources to create mobile apps",
       "This is a real advantage, but the first two are real as well, so it is not the full answer."
      ],
      [
       "All of the above",
       "Correct. Development platforms, such as PhoneGap and Sencha Touch in the slides, let developers reuse what they know, build faster with visual tools and spend less, so all three are advantages ‡. (L9, Mobile app development platforms)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "Which apps are built for a specific platform or device and cannot be created with just any programming language?",
     "o": [
      [
       "Native apps",
       "Correct. A <b>native</b> app is built for a specific platform with its own language, tools and code libraries, such as Java for Android or Objective-C for iPhone. (L9, Native VS Mobile Web Apps)"
      ],
      [
       "Web-based apps",
       "Web-based apps run in the browser of any device and use HTML5, CSS and JavaScript."
      ],
      [
       "Hybrid apps",
       "Hybrid apps are built once with web languages and run on Android and iOS."
      ],
      [
       "Cross-platform apps",
       "Cross-platform apps are built for several platforms from one codebase, the opposite of the question."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "Which of the following is NOT a mobile application category?",
     "o": [
      [
       "Hybrid",
       "Hybrid is a real type: a web app inside a native container."
      ],
      [
       "Web-based",
       "Web-based is a real type: it opens in the browser of the phone."
      ],
      [
       "Android",
       "Correct. The three categories (types) are native, web-based and hybrid. <b>Android</b> is an operating system, a platform on which the apps run. (L9, Types of Mobile Applications)"
      ],
      [
       "Native",
       "Native is a real type: it is built for one specific platform."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "Which of the following is a characteristic of mobile applications?",
     "o": [
      [
       "Run on handheld devices",
       "This is true, but the other two statements are true as well, so it is not complete."
      ],
      [
       "Are specific to particular hardware",
       "This is true for native apps, but the other two are true as well, so it is not enough alone."
      ],
      [
       "Are available in large numbers",
       "This is true, the stores hold over a million apps, but the first two are true as well."
      ],
      [
       "All of the answers are correct.",
       "Correct. Mobile apps run on handheld devices, a native app is built for a particular platform and its hardware, and the stores have more than a million apps each. All three are true. (L9, older slides, platforms and native apps)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Flutter syllabus"
    }
   ]
  },
  {
   "n": 10,
   "title": "Flutter and Dart (the Labs)",
   "notes": [
    {
     "h": "Read this first: where this lecture is asked",
     "pts": [
      "<b>Written exams:</b> only the 2023/2024 papers (the older Flutter syllabus) asked it: in the final 2 essays, 4 code questions and 16 choices, and in the midterm 9 of 20. The Android finals (Summer 2023/24, 2024/25, 2025/26) did not ask Flutter at all.",
      "<b>The labs are Flutter now.</b> The 2025 lab decks (Labs 1 to 5 and 7) teach Dart and Flutter while the lectures teach Android. So this lecture is for the <b>practical exam and the project</b>. Lab 6 was not in the files.",
      "<b>Sources:</b> the lab decks, Chapter 5 of the course book, and the older slides of the Flutter syllabus, labelled \"older slides\".",
      "<b>The slides are older than the tools.</b> Some of their code no longer compiles. The code here was run with <b>Dart 3.11</b> and the current Flutter, and each change is marked ‡."
     ]
    },
    {
     "h": "What is Flutter",
     "pts": [
      "<b>Flutter</b> is an <b>open source framework by Google</b> for building beautiful, <b>natively compiled, multi-platform</b> applications from a <b>single codebase</b>. It was released in May 2017.",
      "<b>Platforms:</b> iOS, Android, web, Windows, macOS, Linux, embedded.",
      "<b>Two parts</b> (Lab 1): an <b>SDK</b>, the tools that help you develop, including the tools that compile to native machine code; and a <b>framework</b>, a UI library of reusable widgets (buttons, text inputs, sliders).",
      "<b>Hot reload:</b> save the change and see it in the running app almost instantly, <b>without losing the state</b>.",
      "<b>Why Flutter in the older slides:</b> fast (compiles to ARM or Intel machine code and JavaScript), flexible (controls every pixel), beautiful, productive (hot reload), open, portable.",
      "<b>Everything is a widget:</b> the screen, a section of it, a tiny part of it. You build widget upon widget, and the result is a <b>widget tree</b>.",
      "<b>Layers of the architecture</b> (book), from the top: widgets for the specific system (Material for Android, Cupertino for iOS ‡), then the native Flutter widgets, then rendering, then animation and gestures.",
      "‡ The book says the Flutter code \"is compiled into Java\". It is compiled to <b>native machine code</b>, as the slides say."
     ]
    },
    {
     "h": "Advantages and disadvantages of Flutter: the essay",
     "pts": [
      "This was <b>question 3 of the final 2023/24 (5 marks)</b>. The first row of the table above is the slide of that course; the second is Lab 1; the third is the book.",
      "<b>Explain each word in one line:</b> high performance = compiled to machine code; immediate updates = hot reload; custom widgets = quick UI coding; mild learning curve = easy if you know Java or JavaScript.",
      "<b>Flutter and React Native</b> (book): Flutter 2017, Dart, Google, paints every pixel itself; React Native 2015, React JS, Facebook, uses the native components through a <b>JavaScript bridge</b>."
     ],
     "table": [
      [
       "Source",
       "Advantages",
       "Disadvantages"
      ],
      [
       "Older slides (exam answer)",
       "High performance; immediate updates; custom widgets for quick UI coding; mild learning curve",
       "Large file sizes; lack of third-party libraries; issues with iOS"
      ],
      [
       "Lab 1",
       "Single codebase for any device; faster prototyping; lesser code; rich libraries and widgets; Fuchsia OS support",
       "Large file sizes because of widgets; limitation in libraries; getting platform specific feel; delayed functionality introduction"
      ],
      [
       "Course book",
       "Single codebase; own set of widgets; hot reload; portability over Android versions; community support",
       "Bugs when converting Dart to JavaScript; no backend framework for Dart"
      ]
     ]
    },
    {
     "h": "What is Dart, and its two runtime modes: the essay",
     "pts": [
      "<b>Dart</b> is a programming language <b>designed for client development</b> (web and mobile apps), <b>developed by Google</b>. It can also build server and desktop applications. Designers: Lars Bak and Kasper Lund; shown in October 2011; version 1.0 in November 2013.",
      "<b>Its nature:</b> object-oriented, class-based, garbage-collected, with C-style syntax.",
      "<b>Three benefits:</b> <b>optimized for UI</b>, <b>productive development</b> (hot reload), <b>fast on all platforms</b> (ARM and x64 machine code, or JavaScript for the web).",
      "<b>Compilation:</b> both Ahead-Of-Time (<b>AOT</b>) and Just-In-Time (<b>JIT</b>). JIT serves hot reload while developing, AOT makes the released app fast ‡.",
      "<b>Production mode</b> (final 2023/24, question 4, 5 marks): the <b>default</b> mode, optimized for speed; it <b>ignores assert statements and static types</b>. Deploy in it.",
      "<b>Checked mode:</b> a developer-friendly mode that catches some type errors at run time. Example: a non-number assigned to a variable declared as <code>num</code> <b>throws an exception</b>. Develop and debug in it.",
      "‡ These are the modes of <b>Dart 1</b>. Current Dart always checks types; only the assert statements are still off by default. In the exam write the slide answer."
     ]
    },
    {
     "h": "Dart against Java, C# and JavaScript. Basic concepts",
     "pts": [
      "The table above is in two decks. Dart takes from both sides: classes like Java, functions as values like JavaScript.",
      "<b>Everything in a variable is an object</b>, even numbers, functions and null, and every object comes from the class <b>Object</b> (null is of class Null ‡).",
      "<b>No keywords public, protected, private.</b> A name that starts with an underscore <code>_</code> is <b>private to its library</b>.",
      "<b>Warnings</b> do not stop the program. <b>Errors:</b> a compile-time error prevents running at all; a run-time error raises an exception while running.",
      "<b>main( )</b> is the required top-level function where execution starts. It may take <code>List&lt;String&gt; args</code>.",
      "<b>Import a package</b> with <code>import</code>, for example <code>import 'package:flutter/material.dart';</code>."
     ],
     "table": [
      [
       "Feature",
       "Dart",
       "Java / C#",
       "JavaScript"
      ],
      [
       "Type system",
       "Optional, dynamic (static and sound today ‡)",
       "Strong, static",
       "Weak, dynamic"
      ],
      [
       "First class functions",
       "Yes",
       "Can simulate with anonymous functions",
       "Yes"
      ],
      [
       "Closures",
       "Yes",
       "Yes, with anonymous classes",
       "Yes"
      ],
      [
       "Classes",
       "Yes, single inheritance",
       "Yes, single inheritance",
       "Prototypal"
      ],
      [
       "Interfaces",
       "Yes, multiple",
       "Yes, multiple",
       "No"
      ],
      [
       "Concurrency",
       "Isolates",
       "Threads",
       "HTML5 web workers"
      ]
     ]
    },
    {
     "h": "Variables, types and null safety",
     "pts": [
      "<b>Types:</b> int, double (both are <b>num</b>), String, bool, List, Map, Set. The names String, List, Map and Object start with a <b>capital letter</b>; the slides print list, map, object in small letters, which does not compile ‡.",
      "<b>var with a first value</b> fixes the type: <code>var a = 10; a = \"John\";</code> is a compile error. <b>var without a value</b> stays dynamic: <code>var b; b = 10; b = \"John\";</code> is fine.",
      "<b>Object</b> and <b>dynamic</b> always accept a new type. With dynamic you can also call any method, and the check happens at run time ‡.",
      "<b>Null safety:</b> by default a variable <b>cannot be null</b>. <code>String name2; print(name2);</code> is an error. Add <code>?</code> to allow null: <code>String? name1;</code> prints null.",
      "The older slides say uninitialized variables are null, numbers too. That was before null safety (Dart 2.12 ‡); now it is true only for types with ? and for var without a value.",
      "<b>Interpolation:</b> <code>$name</code> puts a variable in a text, <code>${3 + 5}</code> an expression. <b>Trap:</b> <code>\\$</code> prints the dollar sign itself. Lab 2 writes <code>\"Number: \\$i\"</code> in its loop, so it prints <code>Number: $i</code> five times; remove the backslash ‡.",
      "<b>Division:</b> <code>10 / 4</code> is 2.5 (always double), <code>10 ~/ 4</code> is 2, <code>10 % 4</code> is 2 ‡."
     ],
     "code": "void main() {\n  String name = \"Alice\";\n  int age = 25;\n  double height = 5.7;\n  bool isStudent = false;\n  print(\"Name: $name, Age: $age\");\n  print('3 + 5 = ${3 + 5}');\n\n  String? city;          // may be null\n  print(city);           // null\n  print(city ?? 'none'); // none\n}",
     "fig": [
      "mo-10-vars"
     ],
     "figAt": {
      "mo-10-vars": 4
     },
     "figH": {
      "mo-10-vars": "Runs, compile error or run-time error?"
     }
    },
    {
     "h": "const, final and late",
     "pts": [
      "<b>const</b>: a <b>compile-time constant</b>. It must get its value in the declaration and never changes. For values known while writing the code. In a class it must be <code>static const</code>.",
      "<b>final</b>: assigned <b>once</b>, and the value may be known only at run time. A field can get it in the constructor.",
      "<b>late</b>: a promise to initialize <b>later, before the first use</b>. It can change after that. Using it empty gives a run-time <b>LateInitializationError</b>.",
      "<b>A const list cannot be changed inside:</b> add throws an error. A final list can get new elements; only the variable is fixed ‡.",
      "<b>Why const in Flutter?</b> (the question on the slide) A const widget is created once and is not rebuilt, so the screen is faster ‡."
     ],
     "table": [
      [
       "Point",
       "const",
       "final",
       "late"
      ],
      [
       "Value known at",
       "Compile time",
       "Compile or run time",
       "Later, before use"
      ],
      [
       "Can change after?",
       "No",
       "No",
       "Yes"
      ],
      [
       "In the declaration?",
       "Must be",
       "Usual; a field may wait for the constructor",
       "Not needed"
      ],
      [
       "Example",
       "const int a = 10;",
       "final int b = 20;",
       "late int c;"
      ]
     ]
    },
    {
     "h": "Conditions, loops and switch",
     "pts": [
      "<b>if, else if, else</b> are the same as C++ and Java. The condition must be a bool. The braces may be dropped when there is one statement.",
      "<b>Ternary:</b> <code>condition ? a : b</code>. It is an expression, so it can be used inside print or after =>.",
      "<b>Loops:</b> for, for in, while, do while, and the method <b>forEach</b>. break and continue work as usual.",
      "<b>switch</b> works with integers, strings and constants. <b>Empty cases fall through:</b> Terminating and Terminated share one body.",
      "<b>The program above prints</b> Positive number, then 0 1 2, then Cairo and Giza, then Closing, each on its own line.",
      "‡ The slide example of a star triangle names its function print, so the calls inside it call itself with a text and do not compile. Also, print always ends the line; build the row in a String first."
     ],
     "code": "void main() {\n  int num = 10;\n  if (num > 0) {\n    print(\"Positive number\");\n  } else {\n    print(\"Negative number\");\n  }\n  for (int i = 0; i < 3; i++) {\n    print(i);\n  }\n  for (var c in ['Cairo', 'Giza']) {\n    print(c);\n  }\n  switch ('Terminated') {\n    case 'Closed':\n      print('Closed');\n      break;\n    case 'Terminating':\n    case 'Terminated':\n      print('Closing');\n      break;\n  }\n}"
    },
    {
     "h": "List and Map",
     "pts": [
      "<b>List:</b> an <b>ordered group</b> of objects, like an array; the first index is 0.",
      "<b>Ways to make a list:</b> <code>[1, 2, 3]</code>; <code>List&lt;int&gt;.filled(3, 0)</code> gives [0, 0, 0]; <code>List&lt;int&gt;.of([1, 2, 3])</code>; <code>List&lt;int&gt;.generate(5, (i) =&gt; i * 2)</code> gives [0, 2, 4, 6, 8]; <code>const [1, 2, 3]</code> cannot be changed.",
      "<b>Methods and properties:</b> add, remove (by value), <code>n[0] = 10</code>; first, last, isEmpty, isNotEmpty, length, reversed.",
      "<b>Map:</b> a collection of <b>key-value pairs</b>; each key has exactly one value. It prints as <code>{Ahmed: 30, Mohamed: 25}</code>. A missing key gives null.",
      "<b>Map functions:</b> addAll, clear, remove (by key), forEach. <b>Properties:</b> keys, values, length, isEmpty, isNotEmpty.",
      "<b>Other collections:</b> <b>Set</b> has no repeated elements, and Queue."
     ],
     "code": "void main() {\n  List<int> n = [1, 2, 3, 4, 5];\n  n.add(6);        // [1, 2, 3, 4, 5, 6]\n  n.remove(3);     // [1, 2, 4, 5, 6]\n  n[0] = 10;       // [10, 2, 4, 5, 6]\n  print('${n.first} ${n.last} ${n.length}');\n  // 10 6 5\n  print(n.reversed.toList());\n  // [6, 5, 4, 2, 10]\n\n  Map<String, int> ages = {\n    'Ahmed': 20,\n    'Salah': 22,\n  };\n  ages.addAll({'Sama': 24});\n  ages.remove('Ahmed');\n  ages.forEach((k, v) {\n    print('$k is $v years old');\n  });\n  // Salah is 22 years old\n  // Sama is 24 years old\n}",
     "fig": [
      "mo-10-listmap"
     ],
     "figAt": {
      "mo-10-listmap": 4
     },
     "figH": {
      "mo-10-listmap": "A List and a Map, one statement at a time"
     }
    },
    {
     "h": "Functions: arrow form and optional parameters",
     "pts": [
      "<b>Function:</b> a group of statements that together perform a specific task. Write the return type; <b>void</b> means it returns nothing.",
      "<b>Arrow form:</b> <code>=&gt; expr;</code> is short for <code>{ return expr; }</code>. Only an <b>expression</b> can stand there, not an if statement; the ternary is allowed.",
      "<b>Exam question (final 2023/24):</b> isEven returns true when the remainder of the division by 2 is 0. The comparison itself is the result; no if is needed.",
      "<b>Optional positional parameters</b> go in <code>[ ]</code> at the end: <code>add(20, 10)</code> is 30 and <code>add(20)</code> is 25. The slide title calls them \"named\"; named ones use <code>{ }</code> ‡.",
      "<b>Named parameters</b> in <code>{ }</code> are passed by name, in any order; <code>required</code> makes one a must. Every Flutter widget uses them: <code>Container(width: 200)</code>.",
      "An optional parameter with no default must be nullable: <code>[String? user]</code>. The slide writes <code>[string user]</code> ‡.",
      "<b>First class functions:</b> a function is an object, so it can be stored in a variable or passed to another function, as we do with <code>onPressed</code>."
     ],
     "code": "bool isEven(int n) {\n  return n % 2 == 0;\n}\nint square(int x) => x * x;       // arrow\nint add(int a, [int b = 5]) => a + b;\nint area({required int w, int h = 2}) {\n  return w * h;\n}\n\nvoid main() {\n  print(isEven(4));        // true\n  print(isEven(7));        // false\n  print(square(6));        // 36\n  print(add(20, 10));      // 30\n  print(add(20));          // 25\n  print(area(h: 4, w: 3)); // 12\n  print(area(w: 3));       // 6\n}"
    },
    {
     "h": "Classes and objects: the Laptop question",
     "pts": [
      "A <b>class</b> is a blueprint for objects. It holds <b>fields, getters and setters, constructors, functions</b>.",
      "<b>Short constructor:</b> <code>Laptop(this.id, this.name, this.ram);</code> puts each argument in the field with the same name. With no constructor written, Dart gives an empty default one.",
      "<b>Exam question (final 2023/24):</b> class Laptop with id, name, ram; create <b>3 objects</b> and print all details. The code is above.",
      "<b>new is optional</b> in Dart: <code>Laptop(...)</code> and <code>new Laptop(...)</code> do the same.",
      "With null safety, a field without a value and not in the constructor needs <code>late</code> or <code>?</code>. The Employee class of the slides (<code>String firstName;</code> alone) is an error today ‡.",
      "<b>Getter and setter:</b> <code>String get empName =&gt; name;</code> and <code>set empName(String n) { name = n; }</code>. They are used like a field: <code>e.empName = 'Lars';</code>.",
      "<b>Cascade <code>..</code></b>: calls a method and returns the <b>original object</b>, so many calls are written on one object without repeating its name."
     ],
     "code": "class Laptop {\n  int id;\n  String name;\n  int ram;\n  Laptop(this.id, this.name, this.ram);\n\n  void display() {\n    print('ID: $id, $name, $ram GB');\n  }\n}\n\nvoid main() {\n  Laptop l1 = Laptop(1, 'Dell', 8);\n  Laptop l2 = Laptop(2, 'HP', 16);\n  Laptop l3 = Laptop(3, 'Lenovo', 32);\n  l1.display();   // ID: 1, Dell, 8 GB\n  l2.display();   // ID: 2, HP, 16 GB\n  l3.display();   // ID: 3, Lenovo, 32 GB\n\n  l1\n    ..ram = 12\n    ..display();  // ID: 1, Dell, 12 GB\n}"
    },
    {
     "h": "Inheritance, polymorphism and mixins",
     "pts": [
      "<b>Four principles of OOP</b> (Lab 2): encapsulation, inheritance, polymorphism, abstraction.",
      "<b>Inheritance:</b> <code>class Dog extends Animal</code> gets its properties and methods. Dart has <b>single inheritance</b> and multiple interfaces.",
      "<b>Polymorphism:</b> <code>Shape shape = Circle(); shape.draw();</code> prints Drawing a circle: the method of the real object runs. Mark it with <code>@override</code>.",
      "<b>Lab 2 assignment, solved above:</b> Car, then ElectricCar that adds batteryLife and overrides displayInfo( ). The values must go up to the parent by <code>super</code>.",
      "<b>Mixin:</b> a way to reuse code in many class hierarchies, <b>\"included\" rather than \"inherited\"</b>, with the keyword <code>with</code>: <code>class Bird with Fly, Walk</code>. It avoids the ambiguity of multiple inheritance.",
      "<b>Restrictions in the slides:</b> no constructor, its superclass is Object, no calls to super.",
      "‡ The slides write the mixin as <code>abstract class HasAC</code>. Dart 3 refuses it; write <code>mixin HasAC</code>. Their example Car (temperature 20, decrease by 5) prints 15.0, not 15, since it is a double."
     ],
     "code": "class Car {\n  String brand, model;\n  int year;\n  Car(this.brand, this.model, this.year);\n  void displayInfo() {\n    print('Car: $brand $model ($year)');\n  }\n}\n\nclass ElectricCar extends Car {\n  int batteryLife;\n  ElectricCar(String b, String m, int y,\n      this.batteryLife) : super(b, m, y);\n  @override\n  void displayInfo() {\n    print('Electric Car: $brand $model '\n        '($year) - Battery Life: '\n        '${batteryLife}km');\n  }\n}\n\nvoid main() {\n  Car('Toyota', 'Corolla', 2020)\n      .displayInfo();\n  ElectricCar('Tesla', 'Model S', 2022, 500)\n      .displayInfo();\n}\n// Car: Toyota Corolla (2020)\n// Electric Car: Tesla Model S (2022) -\n//   Battery Life: 500km  (one line)"
    },
    {
     "h": "A Flutter project: commands and files",
     "pts": [
      "<b>Install:</b> download the Flutter SDK, add <code>flutter\\bin</code> to PATH, install Android Studio (or VS Code) and the <b>Flutter and Dart plugins</b>, then run <code>flutter doctor</code>.",
      "<b>The commands in the table above</b> are for the practical exam; <code>flutter create</code> also came in the final 2023/24.",
      "<b>Create in VS Code:</b> flutter create hello_world, cd hello_world, code . <b>In Android Studio:</b> File, New, New Flutter Project, choose Flutter Application, type the name and location, Finish.",
      "<b>lib/main.dart</b> is the entry point, where you write the code. The folders android, ios, web, windows, linux, macos hold each platform, and test holds the tests.",
      "<b>pubspec.yaml</b> holds the name, version, SDK range, <b>dependencies, assets and fonts</b>. Spaces matter in it ‡.",
      "<b>After changing pubspec.yaml run <code>flutter pub get</code>:</b> it fetches new dependencies, updates package versions, and links assets and fonts.",
      "<b>The package name</b> (com.example.app) cannot be changed after the release, so make it unique."
     ],
     "table": [
      [
       "Command",
       "What it does"
      ],
      [
       "flutter doctor",
       "Checks the installation and reports what is missing"
      ],
      [
       "flutter create name",
       "Creates a new project"
      ],
      [
       "flutter pub get",
       "Gets the packages written in pubspec.yaml"
      ],
      [
       "flutter run",
       "Compiles and runs on the device or emulator"
      ]
     ]
    },
    {
     "h": "Structure of an app: main, runApp, MaterialApp, Scaffold",
     "pts": [
      "<b>The tree of the slide:</b> MaterialApp, then Scaffold, then Center, then Text.",
      "<b>main( )</b> starts the program and calls <b>runApp( )</b>, which takes one widget and puts it on the screen: it starts the app.",
      "<b>MaterialApp:</b> the root wrapper that follows Material Design. Properties: title, theme, home, <code>debugShowCheckedModeBanner</code> (false hides the DEBUG ribbon).",
      "<b>build(BuildContext context)</b> returns the widgets. All that you see on the screen is written in it.",
      "<b>child</b> takes one widget (Center, Container, Padding). <b>children</b> takes a list (Row, Column, ListView).",
      "<b>SafeArea</b> keeps the content away from the notch and the system bars.",
      "<b>Key:</b> an identifier for widgets, elements and semantics nodes; it helps Flutter to know which widget is which ‡. That is the <code>{super.key}</code> in the constructor."
     ],
     "code": "import 'package:flutter/material.dart';\n\nvoid main() {\n  runApp(const HelloWorldApp());\n}\n\nclass HelloWorldApp extends StatelessWidget {\n  const HelloWorldApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(\n          title: const Text('Hello World App'),\n        ),\n        body: const SafeArea(\n          child: Center(\n            child: Text('Hello, World!'),\n          ),\n        ),\n      ),\n    );\n  }\n}",
     "fig": [
      "mo-10-tree"
     ],
     "figAt": {
      "mo-10-tree": 0
     },
     "figH": {
      "mo-10-tree": "The widget tree next to the phone"
     }
    },
    {
     "h": "Stateless and stateful widgets",
     "pts": [
      "<b>Stateless:</b> <b>immutable</b>; its properties cannot change after it is built. It is redrawn only when its input data changes from outside.",
      "<b>Stateful:</b> stores variables, the <b>state</b>, in a separate <b>State</b> object, and rebuilds itself when the state changes. This is the widget that refreshes the screen.",
      "<b>setState( )</b> tells Flutter that the state changed, so build runs again. In the test of the code above, two taps show <code>Count: 2</code>. The same code <b>without setState</b> still shows <code>Count: 0</code>, although the variable is 2.",
      "<b>Two classes:</b> the widget with <code>createState( )</code>, and the State class with the variables and build( ).",
      "<b>Examples in the slides.</b> Stateless: Text, Icon. Stateful: Checkbox, Radio, Slider, Form, TextField.",
      "‡ The slides also list InkWell as stateful (it is stateless in the Flutter source), and they put buttons once with the static and once with the stateful ones. ElevatedButton is stateful inside."
     ],
     "code": "class Counter extends StatefulWidget {\n  const Counter({super.key});\n  @override\n  State<Counter> createState() =>\n      _CounterState();\n}\n\nclass _CounterState extends State<Counter> {\n  int count = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Center(child: Text('Count: $count')),\n      floatingActionButton: FloatingActionButton(\n        onPressed: () {\n          setState(() {\n            count++;\n          });\n        },\n        child: const Icon(Icons.add),\n      ),\n    );\n  }\n}",
     "fig": [
      "mo-10-setstate"
     ],
     "figAt": {
      "mo-10-setstate": 2
     },
     "figH": {
      "mo-10-setstate": "One counter with setState, one without"
     }
    },
    {
     "h": "Scaffold and its properties: the Hello World screen",
     "pts": [
      "<b>Scaffold:</b> the <b>basic structure</b> (layout) of a page. It saves you from making each visual part by hand.",
      "<b>Five main properties</b> are in the table above. Others: backgroundColor, endDrawer, bottomSheet, persistentFooterButtons, floatingActionButtonLocation, resizeToAvoidBottomInset.",
      "<b>By default the body starts at the top left corner.</b> Use Center to put it in the middle.",
      "<b>AppBar:</b> leading (left), title, actions (right, a list), backgroundColor, centerTitle, elevation.",
      "<b>Exam question (final 2023/24):</b> a screen with Hello World in the center and a round + button. The answer is the Center and the FloatingActionButton of the code above.",
      "‡ One slide titles property 5 \"drawer\" again; its text is about <b>bottomNavigationBar</b>. A slide also starts runApp with a Scaffold and no MaterialApp; add MaterialApp around it."
     ],
     "table": [
      [
       "Property",
       "What it is"
      ],
      [
       "appBar",
       "Horizontal bar at the top of the screen"
      ],
      [
       "body",
       "The main content of the page"
      ],
      [
       "floatingActionButton",
       "Circular icon button that floats over the content, bottom right, for the main action"
      ],
      [
       "drawer",
       "Side panel, usually hidden; the user swipes to open it"
      ],
      [
       "bottomNavigationBar",
       "Bar of icons or texts at the bottom"
      ]
     ],
     "code": "Scaffold(\n  appBar: AppBar(title: Text('My App')),\n  body: Center(\n    child: Text('Hello World'),\n  ),\n  floatingActionButton: FloatingActionButton(\n    onPressed: () {\n      // Add your onPressed code here!\n    },\n    child: Icon(Icons.add),\n  ),\n)",
     "fig": [
      "mo-10-scaffold"
     ],
     "figAt": {
      "mo-10-scaffold": 1
     },
     "figH": {
      "mo-10-scaffold": "The five properties of Scaffold, on and off"
     }
    },
    {
     "h": "Layout widgets: Container, Row, Column, Expanded",
     "pts": [
      "<b>Layout widgets on the slide:</b> Container, Center, Column, Row, SingleChildScrollView.",
      "<b>Exam question (final 2023/24):</b> the Row above. Its result: <b>three equal parts side by side</b>, the two texts centered in their parts, then the Flutter logo. On a screen 360 wide each Expanded took exactly 120. A text that is wider than its part wraps to a new line; in the picture of the slide the first text takes two lines and the second one line.",
      "<b>Row</b> puts its children horizontally, <b>Column</b> vertically. The <b>main axis</b> of a Row is horizontal and of a Column is vertical.",
      "<b>mainAxisAlignment:</b> start, end, center, spaceBetween, spaceAround, spaceEvenly. For three boxes of 60 on 360: spaceBetween puts them at 0, 150, 300; spaceAround at 30, 150, 270.",
      "<b>Expanded</b> fills the free space of a Row or Column; <b>flex</b> gives the share. <b>SizedBox</b> with a width or height makes a <b>gap between widgets</b>.",
      "<b>Container</b> is a box: width, height, color, <b>padding (inside)</b>, <b>margin (outside)</b>, alignment, decoration. <code>EdgeInsets.all(10)</code> means all four sides. Use color or decoration, not both ‡: put the color inside BoxDecoration.",
      "<b>Center</b> centers its child. <b>Padding</b> gives space around its child. <b>SingleChildScrollView</b> lets one widget scroll when the space is too small (one slide is titled SingleScrollView ‡).",
      "‡ The older lab prints <code>Row(</code> in the code of its Column example. The picture beside it is a Column."
     ],
     "code": "Row(\n  children: <Widget>[\n    Expanded(\n      child: Text('Deliver features faster',\n          textAlign: TextAlign.center),\n    ),\n    Expanded(\n      child: Text('Craft beautiful UIs',\n          textAlign: TextAlign.center),\n    ),\n    Expanded(\n      child: FittedBox(\n        fit: BoxFit.contain,\n        child: const FlutterLogo(),\n      ),\n    ),\n  ],\n)",
     "fig": [
      "mo-10-examrow",
      "mo-10-layout",
      "mo-10-box"
     ],
     "figAt": {
      "mo-10-examrow": 1,
      "mo-10-layout": 4,
      "mo-10-box": 5
     },
     "figH": {
      "mo-10-examrow": "The Row of the final 2023/24 as a picture",
      "mo-10-layout": "Row, Column and Expanded: try the layout",
      "mo-10-box": "Padding is inside, margin is outside"
     }
    },
    {
     "h": "Visible widgets: Text, Image, Icon, buttons",
     "pts": [
      "<b>Visible widgets on the slide:</b> Text, Image, Button, Icon, Slider.",
      "<b>Text</b> shows a text with a single style; the style comes from <b>TextStyle</b>: fontSize, fontWeight, color, fontStyle, letterSpacing, fontFamily. Text also has textAlign, maxLines, overflow.",
      "<b>Image</b> comes from a URL, the assets folder, a file or memory: NetworkImage, AssetImage, FileImage, MemoryImage. Short forms: <code>Image.network(url)</code>, <code>Image.asset(path)</code>. <b>errorBuilder</b> shows something else if loading fails.",
      "<b>Add an image in three steps:</b> (1) make an assets directory, (2) put the image in it, (3) write it in pubspec.yaml.",
      "<b>CircleAvatar:</b> an image or initials in a circle: radius, backgroundColor, foregroundColor, backgroundImage. radius 100 gives a circle 200 wide.",
      "<b>Buttons now</b> (Lab 5): <b>ElevatedButton, TextButton, OutlinedButton, IconButton</b>. <b>In the older slides and the exam:</b> <b>RaisedButton and FlatButton</b>. These two were removed from Flutter: use ElevatedButton and TextButton ‡.",
      "<b>onPressed</b> is the function that runs on a press. If it is null the button is <b>disabled</b> ‡.",
      "‡ The Lab 5 slide says buttons are \"used for displaying icons\"; that line was copied from the Icon slide. Buttons are for user interaction and form submission."
     ],
     "code": "Column(\n  children: [\n    Text('Hello Flutter',\n        style: TextStyle(\n            fontSize: 24, color: Colors.blue)),\n    Image.asset('assets/logo.png'),\n    Icon(Icons.audiotrack,\n        color: Colors.green, size: 30.0),\n    ElevatedButton(\n      onPressed: () {\n        print('Button Pressed!');\n      },\n      child: Text('Click Me'),\n    ),\n  ],\n)"
    },
    {
     "h": "Input widgets: TextField, form, slider, BMI app",
     "pts": [
      "<b>TextField</b> takes text from the user. In its <b>InputDecoration</b>: labelText (the title), hintText (a hint), border: OutlineInputBorder( ). <code>obscureText: true</code> hides a password.",
      "<b>TextFormField</b> adds a <b>validator</b>: return a message if the value is wrong, <b>return null if it is right</b>. The check runs when <code>validate( )</code> of the Form is called ‡.",
      "<b>TextEditingController</b> listens to its TextField and holds its text: <code>int.parse(c.text)</code> turns it into a number (Add Two Numbers app).",
      "<b>Slider</b> selects a value between min and max. <b>onChanged</b> must save the new value inside setState, otherwise the slider does not move ‡.",
      "<b>Assignment 2, BMI calculator:</b> a <b>stateful</b> widget (height, weight, bmi), Scaffold, SingleChildScrollView, Column, two sliders and a button. The formula: <b>weight in kg / (height in m)²</b>. With the picture values, 170 cm and 50 kg: 50 / 2.89 = <b>17.3</b> ‡.",
      "<b>Navigation:</b> <code>Navigator.push(context, MaterialPageRoute(builder: (context) =&gt; FirstScreen( )))</code> opens another page; <code>Navigator.pop(context)</code> goes back ‡.",
      "<b>Login page of the older lab:</b> AppBar, logo Image, two TextFields inside Padding, a text button for Forgot Password, and a Login button."
     ],
     "code": "// inside the State class\ndouble height = 170, weight = 50, bmi = 0;\n\nSlider(\n  value: height,\n  min: 100,\n  max: 220,\n  onChanged: (v) {\n    setState(() {\n      height = v;\n    });\n  },\n),\nElevatedButton(\n  onPressed: () {\n    setState(() {\n      final m = height / 100;\n      bmi = weight / (m * m);\n    });\n  },\n  child: Text('Calculate'),\n),\nText('BMI: ${bmi.toStringAsFixed(1)}'),",
     "fig": [
      "mo-10-bmi"
     ],
     "figAt": {
      "mo-10-bmi": 4
     },
     "figH": {
      "mo-10-bmi": "The BMI calculator, and why it needs setState"
     }
    },
    {
     "h": "Lab 7: Card, ListTile, ListView, GridView, ThemeData",
     "pts": [
      "<b>Material Design:</b> a design system by Google that gives consistency across platforms.",
      "<b>Card:</b> a compact surface for content and actions about <b>one subject</b>, with rounded corners and elevation (shadow).",
      "<b>ListTile:</b> one structured row: <b>leading</b> (start), <b>title</b>, <b>subtitle</b>, <b>trailing</b> (end), onTap.",
      "<b>ListView:</b> a scrollable list of widgets, one after the other. <b>ListView.builder</b> makes only the items that are needed, from itemCount and itemBuilder.",
      "<b>GridView:</b> a scrollable grid. <code>GridView.count(crossAxisCount: 2)</code> puts <b>2 items in each row</b>.",
      "<b>ThemeData</b> in MaterialApp styles the whole app from one place: colors, typography, shapes, light and dark. <code>primarySwatch: Colors.blue</code> makes blue the main color; <b>cardTheme</b> changes all the cards. New versions write CardThemeData where the slide has CardTheme ‡.",
      "<b>Product app (above):</b> index.isEven gives blue and green cards in turn. In <code>'\\$${...}'</code> the first dollar is printed and the second starts the value: <b>$999.99</b>."
     ],
     "code": "ListView.builder(\n  itemCount: products.length,\n  itemBuilder: (context, index) {\n    final p = products[index];\n    return Card(\n      color: index.isEven\n          ? Colors.blue\n          : Colors.green,\n      child: ListTile(\n        title: Text(p.name),\n        subtitle: Text(\n            '\\$${p.price.toStringAsFixed(2)}'),\n      ),\n    );\n  },\n)"
    },
    {
     "h": "JSON and REST APIs",
     "pts": [
      "<b>JSON</b> (JavaScript Object Notation): a lightweight data format, the standard for sending data between a server and an application.",
      "<b>Two forms:</b> an <b>array</b>, a list of values <code>[\"a\", \"m\", \"y\"]</code>; an <b>object</b>, a hash of properties and values <code>{\"name\": \"value\"}</code>.",
      "<b>In Dart:</b> import dart:convert; <b>jsonEncode</b> turns a map into a JSON text, <b>jsonDecode</b> turns the text into a map. In JavaScript: JSON.stringify and JSON.parse.",
      "<b>Rules of valid JSON:</b> empty objects and arrays are fine; <code>null</code> alone is valid; property names in <b>double quotes</b>; values are String, Number, Boolean, Object, Array or null; numbers are <b>decimal</b> only; <b>no trailing comma</b>.",
      "<b>Invalid:</b> <code>{ name: \"John\" }</code>, single quotes, <code>0xFFF</code>, undefined, functions, dates.",
      "<b>REST API:</b> the app sends a GET, POST, PUT or DELETE request and gets JSON, HTML or XML back.",
      "<b>Six steps to use an API:</b> (1) get the URL and endpoints, (2) add packages such as http or dio, (3) a constants file for the URLs, (4) a model class to parse the JSON, (5) a file with the methods that fetch and parse, (6) use the data in the app."
     ],
     "code": "import 'dart:convert';\n\nvoid main() {\n  final data = {'name': 'John Doe', 'age': 32};\n  String s = jsonEncode(data);\n  print(s);\n  // {\"name\":\"John Doe\",\"age\":32}\n\n  final back = jsonDecode(s);\n  print(back['age'] + 1);   // 33\n}"
    },
    {
     "h": "Smaller points of the labs, the book and the older slides",
     "pts": [
      "<b>Widgets by their job</b> (Lab 4): <b>structural</b> widgets control the layout (Column, Row, Container); <b>functional</b> widgets handle user input (Button, GestureDetector); <b>styling</b> widgets manage the look (Padding, Align, TextStyle).",
      "<b>crossAxisAlignment</b> (widgets table of the labs): places the children of a Row or Column on the other axis. In a Row it is the vertical direction, in a Column the horizontal one: start, center, end, stretch ‡.",
      "<b>A Flutter application mainly consists of</b> (book 5.2): widgets, gestures, the concept of state, layers.",
      "<b>Gestures</b> (book): every physical interaction, such as tapping, dragging and swiping, is handled by an invisible widget, the <b>GestureDetector</b>.",
      "<b>Concept of state</b> (book): the states are data objects. When the state changes, only the widgets that belong to it are drawn again, not the whole application.",
      "<b>Why Dart was made</b> (older slides): large applications are hard to write in JavaScript, because it lacks structuring mechanisms, tools, editors and code analyzers. The goal of Dart: help developers write complex, high fidelity client apps for the modern web.",
      "<b>More features of Dart</b> (older slides): purely object-oriented (even int is an object), optional static typing, lexical scoping and closures, single inheritance with mixins, top-level functions and functions inside functions.",
      "<b>Comments:</b> <code>//</code> for one line and <code>/* ... */</code> for many lines. An <b>identifier</b> starts with a letter or <code>_</code>, then letters, <code>_</code> and digits."
     ]
    }
   ],
   "cards": [
    [
     "Flutter (definition)",
     "Open source framework by Google for building natively compiled, multi-platform applications from a single codebase."
    ],
    [
     "Two parts of Flutter",
     "An SDK (tools, including compilation to native machine code) and a framework (UI library of widgets)."
    ],
    [
     "Hot reload",
     "Shows a code change in the running app almost instantly, without losing the state."
    ],
    [
     "Advantages of Flutter (older slides)",
     "High performance, immediate updates, custom widgets for quick UI coding, mild learning curve."
    ],
    [
     "Disadvantages of Flutter (older slides)",
     "Large file sizes, lack of third-party libraries, issues with iOS."
    ],
    [
     "Dart (definition)",
     "Object-oriented, class-based, garbage-collected language with C-style syntax, designed by Google for client development (web and mobile)."
    ],
    [
     "Three benefits of Dart",
     "Optimized for UI, productive development, fast on all platforms."
    ],
    [
     "Production mode versus checked mode",
     "Production: default, optimized for speed, ignores asserts and static types. Checked: for developers, catches some type errors at run time."
    ],
    [
     "var a = 10; a = \"John\";",
     "Compile error: the first value fixed the type to int. With \"var a;\" and no value it would be allowed."
    ],
    [
     "String versus String?",
     "String can never be null. String? may be null and starts as null."
    ],
    [
     "const, final, late",
     "const: value known at compile time. final: assigned once, maybe at run time. late: initialized later, before use, and can change."
    ],
    [
     "Arrow function",
     "=> expr; is short for { return expr; }. One expression only, no if statement."
    ],
    [
     "[ ] versus { } in the parameters",
     "[ ] optional positional: add(20). { } named: area(w: 3). required makes a named one a must."
    ],
    [
     "Cascade ..",
     "Calls a method or setter and returns the original object, so calls can follow each other on it."
    ],
    [
     "Mixin",
     "Reusable code included in a class with the keyword with. No constructor, superclass Object, no super calls."
    ],
    [
     "main( ), runApp( ), build( )",
     "main: where execution starts. runApp: puts the first widget on the screen. build: returns the widgets."
    ],
    [
     "Stateless versus stateful",
     "Stateless: immutable, for static content. Stateful: keeps state in a State object and rebuilds after setState( )."
    ],
    [
     "Five main properties of Scaffold",
     "appBar, body, floatingActionButton, bottomNavigationBar, drawer."
    ],
    [
     "Layout widgets on the slide",
     "Container, Center, Column, Row, SingleChildScrollView."
    ],
    [
     "Padding versus margin in a Container",
     "Padding: space inside, between the border and the child. Margin: space outside, around the box."
    ],
    [
     "Old and new button names",
     "RaisedButton is now ElevatedButton. FlatButton is now TextButton. The old two were removed."
    ],
    [
     "Four commands of a Flutter project",
     "flutter doctor (check), flutter create name (new project), flutter pub get (packages), flutter run (start)."
    ],
    [
     "Two forms of JSON",
     "Array [ ]: list of values. Object { }: properties in double quotes with values."
    ]
   ],
   "qa": [
    [
     "State the pros and cons of Flutter.",
     "Pros: high performance (compiled to machine code), immediate updates (hot reload), custom widgets for quick UI coding, mild learning curve; also a single codebase and strong community support.\nCons: large file sizes, lack of third-party libraries, issues with iOS; the book adds bugs when Dart is converted to JavaScript and no backend framework.",
     "Book exercise 5.1"
    ],
    [
     "Lab 2 assignment: write class Car (brand, model, year) with displayInfo( ), and class ElectricCar that adds batteryLife and overrides displayInfo( ). Test both.",
     "class Car {\n  String brand, model;\n  int year;\n  Car(this.brand, this.model, this.year);\n  void displayInfo() {\n    print('Car: $brand $model ($year)');\n  }\n}\nclass ElectricCar extends Car {\n  int batteryLife;\n  ElectricCar(String b, String m, int y, this.batteryLife) : super(b, m, y);\n  @override\n  void displayInfo() {\n    print('Electric Car: $brand $model ($year) - Battery Life: ${batteryLife}km');\n  }\n}\nvoid main() {\n  Car('Toyota', 'Corolla', 2020).displayInfo();\n  ElectricCar('Tesla', 'Model S', 2022, 500).displayInfo();\n}\nOutput:\nCar: Toyota Corolla (2020)\nElectric Car: Tesla Model S (2022) - Battery Life: 500km",
     "Lab sheet 2"
    ],
    [
     "Lab 4 task: build a simple birthday card app with a title in the AppBar, a greeting and a message.",
     "class BirthdayCard extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        backgroundColor: Colors.red,\n        appBar: AppBar(title: Text('Birthday Card App')),\n        body: Center(\n          child: Column(\n            mainAxisAlignment: MainAxisAlignment.center,\n            children: [\n              Text('Happy Birthday!', style: TextStyle(fontSize: 30)),\n              SizedBox(height: 20),\n              Container(\n                padding: EdgeInsets.all(10),\n                color: Colors.blue,\n                child: Text('Wish you a wonderful year ahead!'),\n              ),\n            ],\n          ),\n        ),\n      ),\n    );\n  }\n}",
     "Lab sheet 4"
    ],
    [
     "Assignment 2: which widgets does the BMI calculator need, why must it be stateful, and how is the BMI calculated?",
     "It is stateful because height, weight and bmi change while the app runs and the screen must be rebuilt.\nWidgets: Scaffold with an AppBar, SingleChildScrollView, Container, a Column with the logo Image, the title and subtitle, two Sliders (height and weight), a button and a Text for the result.\nCalculation: height in meters = cm / 100; bmi = weight / (height * height). Example: 170 cm and 50 kg give 50 / 2.89 = 17.3.\nThe sliders and the button change the variables inside setState( ).",
     "Lecture assignment 2"
    ],
    [
     "Create a user friendly calculator application using Flutter.",
     "class Calc extends StatefulWidget {\n  const Calc({super.key});\n  @override\n  State<Calc> createState() => _CalcState();\n}\nclass _CalcState extends State<Calc> {\n  final a = TextEditingController();\n  final b = TextEditingController();\n  String result = '0';\n\n  void calculate(String op) {\n    final x = double.tryParse(a.text);\n    final y = double.tryParse(b.text);\n    setState(() {\n      if (x == null || y == null) {\n        result = 'Enter two numbers';\n      } else if (op == '/' && y == 0) {\n        result = 'Cannot divide by 0';\n      } else if (op == '+') {\n        result = '${x + y}';\n      } else if (op == '-') {\n        result = '${x - y}';\n      } else if (op == '*') {\n        result = '${x * y}';\n      } else {\n        result = '${x / y}';\n      }\n    });\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: Text('Calculator')),\n      body: Column(children: [\n        TextField(controller: a,\n            keyboardType: TextInputType.number,\n            decoration: InputDecoration(labelText: 'Number 1')),\n        TextField(controller: b,\n            keyboardType: TextInputType.number,\n            decoration: InputDecoration(labelText: 'Number 2')),\n        Row(children: [\n          for (final op in ['+', '-', '*', '/'])\n            Expanded(\n              child: ElevatedButton(\n                onPressed: () => calculate(op),\n                child: Text(op),\n              ),\n            ),\n        ]),\n        Text('Result: $result'),\n      ]),\n    );\n  }\n}",
     "Book exercise 5.2"
    ],
    [
     "Short quiz: write the code of a screen with the title Mobile Application Development in the bar, the text My Flutter Layout Using Scaffolds in the center, and a round button at the bottom right.",
     "class MyApp extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(\n          title: Text('Mobile Application Development'),\n        ),\n        body: Center(\n          child: Text('My Flutter Layout Using Scaffolds'),\n        ),\n        floatingActionButton: FloatingActionButton(\n          onPressed: () {\n            print('onPressed..');\n          },\n          child: Icon(Icons.ac_unit),\n        ),\n      ),\n    );\n  }\n}",
     "Lecture short quiz"
    ],
    [
     "Compare stateless and stateful widgets.",
     "Stateless: immutable; its properties cannot change after it is built; one class with build( ); redrawn only when its input data changes; for static content. Examples: Text, Icon.\nStateful: mutable; stores variables (state); two classes, the widget and its State; redrawn when the input data or the state changes, after setState( ); for interactive content. Examples: Checkbox, Slider, TextField."
    ],
    [
     "Write a StatefulWidget that shows a counter and increases it with a button.",
     "class Counter extends StatefulWidget {\n  @override\n  State<Counter> createState() => _CounterState();\n}\nclass _CounterState extends State<Counter> {\n  int count = 0;\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Center(child: Text('Count: $count')),\n      floatingActionButton: FloatingActionButton(\n        onPressed: () {\n          setState(() {\n            count++;\n          });\n        },\n        child: Icon(Icons.add),\n      ),\n    );\n  }\n}"
    ],
    [
     "Compare Dart with Java or C# and with JavaScript.",
     "Type system: Dart optional and dynamic (slides); Java and C# strong and static; JavaScript weak and dynamic.\nFirst class functions: Dart yes; Java and C# simulate them with anonymous functions; JavaScript yes.\nClasses: Dart and Java single inheritance; JavaScript prototypal.\nInterfaces: Dart and Java multiple; JavaScript no.\nConcurrency: Dart isolates; Java and C# threads; JavaScript HTML5 web workers."
    ],
    [
     "What are the rules of valid JSON? Give one invalid example and correct it.",
     "Property names are in double quotes; values are String, Number, Boolean, Object, Array or null; numbers are decimal only; no trailing comma; empty objects and arrays and a single null are valid.\nInvalid: { name: \"John Doe\", 'age': 32 }\nCorrect: { \"name\": \"John Doe\", \"age\": 32 }"
    ]
   ],
   "quiz": [
    {
     "q": "What is the output?<pre>int add(int a, [int b = 5]) {\n  return a + b;\n}\nvoid main() {\n  print(add(20, 10));\n  print(add(20));\n}</pre>",
     "o": [
      [
       "30 then 25",
       "Correct. The first call gives b the value 10. The second leaves b out, so the default 5 is used."
      ],
      [
       "30 then 20",
       "The missing b is not zero. Its default value is 5, so 5 is added."
      ],
      [
       "25 then 25",
       "The default is used only when the argument is missing. In the first call it is 10."
      ],
      [
       "30 then a compile error",
       "The square brackets make b optional, so add(20) is legal."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "What does this print?<pre>class Shape {\n  void draw() =&gt; print('Drawing a shape');\n}\nclass Circle extends Shape {\n  @override\n  void draw() =&gt; print('Drawing a circle');\n}\nvoid main() {\n  Shape shape = Circle();\n  shape.draw();\n}</pre>",
     "o": [
      [
       "Drawing a shape",
       "The type of the variable is Shape, but the object is a Circle, and the object decides."
      ],
      [
       "Drawing a circle",
       "Correct. Polymorphism: the overridden method of the real object runs."
      ],
      [
       "Both lines",
       "The parent method runs too only if the child calls super.draw( )."
      ],
      [
       "A compile error",
       "A child object may be stored in a variable of the parent type."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 2"
    },
    {
     "q": "In the lab loop the line is <code>print(\"Number: \\$i\");</code>. What is printed in each turn?",
     "o": [
      [
       "Number: 1, then Number: 2, and so on",
       "This is what the author wanted. It needs $i without the backslash."
      ],
      [
       "Number: \\1",
       "The backslash is not printed. It only cancels the special meaning of the dollar sign."
      ],
      [
       "Nothing, it is a compile error",
       "An escaped dollar sign is legal in a Dart string."
      ],
      [
       "Number: $i, the same text every time",
       "Correct. The backslash makes the dollar sign a normal character, so no variable is read."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output?<pre>void main() {\n  var list = List&lt;int&gt;.generate(\n      5, (index) =&gt; index * 2);\n  print(list);\n}</pre>",
     "o": [
      [
       "[2, 4, 6, 8, 10]",
       "The index starts at 0, not at 1, so the first element is 0."
      ],
      [
       "[0, 1, 2, 3, 4]",
       "These are the indexes. The function returns each index multiplied by 2."
      ],
      [
       "[0, 2, 4, 6, 8]",
       "Correct. Five elements for the indexes 0 to 4, each one doubled."
      ],
      [
       "[0, 2, 4, 6, 8, 10]",
       "This list has six elements. The first argument asks for five."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Which declaration makes this line legal later: <code>a = \"John\";</code> ?",
     "o": [
      [
       "<code>var a = 10;</code>",
       "The first value fixes the type to int, so a text is refused at compile time."
      ],
      [
       "<code>Object a = 10;</code>",
       "Correct. An Object variable accepts a value of any type at any time."
      ],
      [
       "<code>int a = 10;</code>",
       "The type int is written clearly, so a String cannot be stored."
      ],
      [
       "<code>const a = 10;</code>",
       "A const variable never gets a new value, of any type."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which line has an error under null safety?",
     "o": [
      [
       "<code>String? name1; print(name1);</code>",
       "The question mark allows null, so it prints null."
      ],
      [
       "<code>String name = \"a\"; print(name);</code>",
       "It has a value from the start, so printing it is no problem."
      ],
      [
       "<code>String name2; print(name2);</code>",
       "Correct. name2 is non-nullable and it is used before it gets a value."
      ],
      [
       "<code>var b; print(b);</code>",
       "A var without a value is dynamic, and it prints null."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which command must run after editing pubspec.yaml?",
     "o": [
      [
       "<code>flutter pub get</code>",
       "Correct. It fetches the new packages and links the assets and fonts written in the file."
      ],
      [
       "<code>flutter doctor</code>",
       "This checks the installation of Flutter. It does not read your dependencies."
      ],
      [
       "<code>flutter create</code>",
       "This makes a new project. The project already exists."
      ],
      [
       "<code>flutter clean</code>",
       "It deletes the build files. The packages are still not fetched ‡."
      ]
     ],
     "a": 0
    },
    {
     "q": "Two taps are made on this button. The variable starts at 0. What does the screen show?<pre>onPressed: () {\n  count++;\n},\n// body: Text('Count: $count')</pre>",
     "o": [
      [
       "Count: 2",
       "The variable is 2, but no rebuild was requested, so the old text stays."
      ],
      [
       "Count: 1",
       "There is no partial rebuild. Without setState none of the taps is shown."
      ],
      [
       "A run-time error",
       "Changing a variable without setState is legal. The screen just does not follow."
      ],
      [
       "Count: 0",
       "Correct. Without setState( ) the build method does not run again."
      ]
     ],
     "a": 3
    },
    {
     "q": "A Row on a screen of width 360 holds: <code>Expanded(flex: 2)</code>, <code>Expanded( )</code> and <code>SizedBox(width: 60)</code>. How wide is the first child?",
     "o": [
      [
       "240",
       "This shares 360 by 2 to 1 and forgets the 60 of the SizedBox."
      ],
      [
       "200",
       "Correct. The SizedBox takes 60 first. The remaining 300 is shared 2 to 1: 200 and 100."
      ],
      [
       "150",
       "This would be right if both had the same flex. Here the first has 2."
      ],
      [
       "120",
       "The width is not divided equally among three children, since one of them has a fixed size."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which code gives an empty gap of 20 between two texts in a Column?",
     "o": [
      [
       "<code>Center(height: 20)</code>",
       "Center has no height property. It only centers its child."
      ],
      [
       "<code>Expanded(flex: 20)</code>",
       "Expanded takes a share of all the free space, not 20 units, and it needs a child."
      ],
      [
       "<code>SizedBox(height: 20)</code>",
       "Correct. In a Column the gap is vertical, so the height is given."
      ],
      [
       "<code>SizedBox(width: 20)</code>",
       "This has a width but no height, so it leaves no vertical gap. It suits a Row."
      ]
     ],
     "a": 2
    },
    {
     "q": "What does <code>print(car.temperature)</code> show?<pre>mixin HasAC {\n  double temperature = 20;\n  void decrease(double by) {\n    temperature -= by;\n  }\n}\nclass Car with HasAC {}\nvoid main() {\n  var car = Car();\n  car.decrease(5);\n  print(car.temperature);\n}</pre>",
     "o": [
      [
       "15.0",
       "Correct. The mixin gives Car the field and the method. A double prints with .0."
      ],
      [
       "20.0",
       "decrease changed the field of this object, so 20 is the old value."
      ],
      [
       "15",
       "The value is right, but temperature is a double, so Dart prints 15.0."
      ],
      [
       "A compile error: Car has no temperature",
       "The members of the mixin are included in Car by the keyword with."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which JSON text is valid?",
     "o": [
      [
       "<code>{ name: \"John\" }</code>",
       "The property name must be in double quotes."
      ],
      [
       "<code>[32, 64, 0xFFF]</code>",
       "Hex numbers are not allowed in JSON, only decimal."
      ],
      [
       "<code>{\"names\": [\"John\", \"Jane\"]}</code>",
       "Correct. An object whose value is an array: nesting valid values is allowed."
      ],
      [
       "<code>[\"one\", \"two\", ]</code>",
       "A comma after the last element is not allowed."
      ]
     ],
     "a": 2
    },
    {
     "q": "In checked mode (Dart 1, as in the slides), what happens when a text is assigned to a <code>num</code> variable?",
     "o": [
      [
       "The text becomes 0",
       "Dart does not convert a text to a number by itself."
      ],
      [
       "An exception is thrown",
       "Correct. Checked mode helps the developer to catch type errors during run time."
      ],
      [
       "The statement is ignored for speed",
       "Ignoring types for speed describes production mode."
      ],
      [
       "The variable becomes dynamic",
       "The declared type stays num. That is why the error appears."
      ]
     ],
     "a": 1
    },
    {
     "q": "A list tile must show a cart icon at the start and an arrow at the end. Which two properties are used?",
     "o": [
      [
       "title and subtitle",
       "These hold the two texts in the middle of the tile."
      ],
      [
       "appBar and drawer",
       "These are properties of a Scaffold, not of a ListTile."
      ],
      [
       "margin and padding",
       "These are spaces of a Container. They show no icon."
      ],
      [
       "leading and trailing",
       "Correct. leading comes at the start of the tile and trailing at its end."
      ]
     ],
     "a": 3
    },
    {
     "q": "A <code>validator</code> of a TextFormField returns null. What does it mean?",
     "o": [
      [
       "The value is accepted",
       "Correct. A returned text is the error message. null means there is no error."
      ],
      [
       "The field is empty",
       "The empty case should return a message such as Please enter some text."
      ],
      [
       "The app stops",
       "Returning null is the normal result of a correct value."
      ],
      [
       "The text is deleted",
       "A validator only checks. It does not change the text."
      ]
     ],
     "a": 0
    },
    {
     "q": ".... is a programming language designed for client development developed by Google.",
     "o": [
      [
       "Flutter",
       "Flutter is the framework, not a language. Its code is written in Dart."
      ],
      [
       "Java",
       "Java was not developed by Google. It is the language of the native Android lectures."
      ],
      [
       "Dart",
       "Correct. <b>Dart</b> is the programming language developed by Google that Flutter uses as its main language. (L10, About Dart)"
      ],
      [
       "Swift",
       "Swift belongs to Apple and is used for iOS applications."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "What is the main purpose of the Dart compiler?",
     "o": [
      [
       "Automatically import packages in a Dart project.",
       "Packages are imported by the programmer with the import statement, not by the compiler."
      ],
      [
       "Generate the user interface for Flutter applications.",
       "The interface is written by the programmer as widgets. The compiler does not design it."
      ],
      [
       "Convert Dart code into machine code that can run on various platforms.",
       "Correct. Dart compiles to ARM and x64 <b>machine code</b> for mobile, desktop and backend, or to JavaScript for the web. (L10, Benefits of Dart: Fast on all platforms)"
      ],
      [
       "Debug the Dart code while developing.",
       "Finding errors while running is the job of a debugger and of checked mode, not of the compiler."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "What are functions in programming?",
     "o": [
      [
       "A data container.",
       "A data container is a variable or a collection such as a list."
      ],
      [
       "A sequence of instructions that perform a specific task.",
       "Correct. A function groups a <b>sequence of instructions</b> under one name to perform a specific task, and it can be called many times. (L10, Dart functions)"
      ],
      [
       "A tool to compile code.",
       "The tool that compiles code is the compiler, a separate program."
      ],
      [
       "A method to create user interfaces.",
       "Interfaces in Flutter are built with widgets. Functions are general and do any task."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "How do you import a package in a Dart file?",
     "o": [
      [
       "use \"package_name\";",
       "The word use is not a Dart keyword. Other languages, such as PHP, import with it."
      ],
      [
       "include \"package_name\";",
       "The word include belongs to C and C++, where it is written with a hash sign."
      ],
      [
       "import \"package_name\";",
       "Correct. Dart uses the keyword <code>import</code>, for example <code>import 'package:flutter/material.dart';</code>, the first line of every Flutter app in the labs. (L10)"
      ],
      [
       "require \"package_name\";",
       "The word require belongs to JavaScript (Node) and PHP, not to Dart."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which open-source framework creates native apps through cross-platform development?",
     "o": [
      [
       "Flutter",
       "Correct. <b>Flutter</b> is an open source framework by Google for building natively compiled, multi-platform applications from a single codebase. (L10, What is Flutter?)"
      ],
      [
       "JavaScript",
       "JavaScript is a programming language for the web. It is not a framework."
      ],
      [
       "TypeScript",
       "TypeScript is a language built on JavaScript. It is not a framework either."
      ],
      [
       "OpenScript",
       "OpenScript is not a mobile framework, and it does not appear in the slides."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": ".... component allows us to specify the distance between widgets on the screen:",
     "o": [
      [
       "Table",
       "A table arranges children in rows and columns. It is not used as a gap between two widgets."
      ],
      [
       "AppBar",
       "The AppBar is the bar at the top of the page, with the title and the actions."
      ],
      [
       "SizedBox",
       "Correct. A <b>SizedBox</b> with a height or a width puts an empty space between the widgets of a Column or a Row. (L10, lab widgets table)"
      ],
      [
       "Safe area",
       "SafeArea keeps the content away from the notch and the system bars, not from other widgets ‡."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "In Flutter, which of the following is used as identifiers for widgets, elements, and semantic nodes?",
     "o": [
      [
       "Buttons",
       "Buttons are visible widgets that the user presses. They identify nothing."
      ],
      [
       "Widgets",
       "Widgets are the things that need an identifier, so they are not the identifier."
      ],
      [
       "Keys",
       "Correct. A <b>Key</b> is an identifier for widgets, elements and semantics nodes. It helps Flutter to know which widget is which when the tree is rebuilt ‡. The slides do not explain keys."
      ],
      [
       "Streams",
       "Streams deliver a sequence of asynchronous data. They are not identifiers."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "What is the purpose of the Scaffold widget in Flutter?",
     "o": [
      [
       "To create a new widget",
       "You create a new widget by writing a class that extends StatelessWidget or StatefulWidget."
      ],
      [
       "To provide a set of material design widgets",
       "The set of material widgets comes from the material library. Scaffold only arranges the page with places for them."
      ],
      [
       "To provide a layout for the application's pages",
       "Correct. A <b>Scaffold</b> is the basic structure of a page: appBar, body, floatingActionButton, bottomNavigationBar and drawer. (L10, Scaffold)"
      ],
      [
       "To manage the state of the application",
       "State is managed by a StatefulWidget and its setState( ), not by Scaffold."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which of these functions contain the code which houses the widgets of your app?",
     "o": [
      [
       "debug( )",
       "There is no debug( ) function that holds the widgets of a Flutter app."
      ],
      [
       "runApp( )",
       "runApp( ) only starts the app and receives the first widget. The tree is written in build( )."
      ],
      [
       "build( )",
       "Correct. <code>build(BuildContext context)</code> returns the widget tree, so the widgets of the app are written inside it. (L10, Hello World and Stateless Widget)"
      ],
      [
       "None of the above",
       "build( ) is exactly this function, so 'none' is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which of the following widgets are used for layout?",
     "o": [
      [
       "Text",
       "Text is in the list of visible widgets: it displays a string and arranges nothing."
      ],
      [
       "Column",
       "Correct. The slide 'Widgets for layouting' lists Container, Center, <b>Column</b>, Row and SingleChildScrollView. (L10) Expanded also helps inside a Row or a Column, but it is not in that list, so Column is the expected answer."
      ],
      [
       "Expanded",
       "Expanded only stretches one child inside a Row or Column. It is not in the layout list of the slide."
      ],
      [
       "Image",
       "Image is in the list of visible widgets: it displays a picture and arranges nothing."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "What is a \"widget\" in Flutter?",
     "o": [
      [
       "A graphical user interface element",
       "Correct. In Flutter everything on the screen is a <b>widget</b>: the screen, a section of it, and even a tiny part of it. (L10, Everything is a widget)"
      ],
      [
       "A database management tool",
       "A widget draws a part of the screen. It does not manage a database."
      ],
      [
       "A web development framework",
       "The framework is Flutter itself. A widget is one building block inside it."
      ],
      [
       "A cloud service.",
       "A cloud service runs on remote servers. A widget is a part of the app on the phone."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which widget is used to create a button in Flutter?",
     "o": [
      [
       "Button",
       "It is only the general name. Alone it leaves out the two types that the slides teach."
      ],
      [
       "Raised Button",
       "It is a real button in the slides, but Flat Button is one too, so this is not complete."
      ],
      [
       "Flat Button",
       "It is a real button in the slides, but Raised Button is one too, so this is not complete."
      ],
      [
       "All of the above",
       "Correct. The slides teach <b>RaisedButton</b> and name <b>FlatButton</b> as another type, so two choices are right and 'all' is the only choice that includes both. (L10, RaisedButton) There is no widget called just Button, and new versions use ElevatedButton and TextButton instead ‡."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "What is the purpose of the Scaffold widget in Flutter?",
     "o": [
      [
       "To create a drawer menu",
       "The drawer is only one optional property of the Scaffold, not its purpose."
      ],
      [
       "To define the app's color scheme",
       "Colors of the whole app are set with ThemeData in MaterialApp, not with Scaffold."
      ],
      [
       "To implement the app's structure and layout",
       "Correct. A <b>Scaffold</b> gives the page its basic structure: appBar, body, floatingActionButton, bottomNavigationBar and drawer. (L10, Scaffold)"
      ],
      [
       "To manage user authentication",
       "Authentication is program logic. It has nothing to do with the structure of the page."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which Flutter command is used to create a new Flutter project?",
     "o": [
      [
       "flutter new",
       "Flutter has no 'new' command. Other tools use this word for the same job."
      ],
      [
       "flutter generate",
       "Flutter has no command with this name to make a project."
      ],
      [
       "flutter create",
       "Correct. The command is <code>flutter create project_name</code>, and then <code>flutter run</code> starts it. (L10, course book chapter 5)"
      ],
      [
       "flutter start",
       "Flutter has no 'start' command. An existing project is started with flutter run."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "What is the purpose of the Stateless Widget in Flutter?",
     "o": [
      [
       "To build a widget tree based on the state of a future",
       "Building from the state of a future is the job of FutureBuilder ‡, not of a stateless widget."
      ],
      [
       "To manage the state of the application",
       "A stateless widget has no state at all, so it cannot manage the state of the app."
      ],
      [
       "To create a new widget",
       "This is too general: every widget class creates a widget. It does not say what stateless means."
      ],
      [
       "To build a widget tree that does not depend on any mutable state",
       "Correct. A <b>stateless</b> widget is immutable: it cannot change its state while the app runs, so what it builds does not depend on mutable state. (L10, Stateless Widget)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which of the following widget allows us to refresh the screen?",
     "o": [
      [
       "Stateless widgets",
       "A stateless widget is immutable and cannot be redrawn by itself while the app runs."
      ],
      [
       "Stateful widget",
       "Correct. A <b>stateful</b> widget stores variables (state) and rebuilds itself whenever the state changes, so the screen is refreshed. (L10, Stateful Widget)"
      ],
      [
       "Statebuild widget",
       "There is no widget with this name in Flutter. It is an invented choice."
      ],
      [
       "None of the above",
       "The stateful widget does exactly this, so 'none' is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Flutter syllabus"
    },
    {
     "q": "Which widget is used to display an image in Flutter?",
     "o": [
      [
       "ImageField",
       "Flutter has no widget with this name. TextFormField is the one for typing text."
      ],
      [
       "ImageWidget",
       "Flutter has no widget with this name, although Image is itself a widget."
      ],
      [
       "Image",
       "Correct. The widget is called <code>Image</code>. It shows a picture from a URL (NetworkImage) or from the assets folder of the app. (L10, Image)"
      ],
      [
       "ImageView",
       "ImageView is the widget of native Android (L4), not of Flutter."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": ".... is an open-source framework developed by Google.",
     "o": [
      [
       "Dart",
       "Dart is also from Google and open source, but it is a programming language, not a framework."
      ],
      [
       "Flutter",
       "Correct. <b>Flutter</b> is an open source UI framework by Google. (L10, What is Flutter?)"
      ],
      [
       "Java",
       "Java is a programming language, and it was not developed by Google."
      ],
      [
       "Kotlin",
       "Kotlin is a programming language made by JetBrains ‡, not a framework."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "What is the purpose of the runApp( ) function in Flutter?",
     "o": [
      [
       "To start the Flutter application",
       "Correct. <code>main( )</code> calls <code>runApp( )</code>, which receives the first widget and <b>starts the app</b> with it on the screen. (L10, Structure of a Flutter app)"
      ],
      [
       "To define the layout of the user interface",
       "The layout is defined inside build( ) with widgets such as Scaffold, Row and Column."
      ],
      [
       "To handle user input",
       "User input is handled by widgets with callbacks such as onPressed and onChanged."
      ],
      [
       "To manage the state of the application",
       "State is managed by a StatefulWidget with setState( ), after the app has started."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Flutter syllabus"
    },
    {
     "q": "One of the following is not a benefit of Dart:",
     "o": [
      [
       "Optimized for UI",
       "It is the first benefit in the slide: a language specialized around the needs of user interfaces."
      ],
      [
       "Productive development",
       "It is the second benefit in the slide: hot reload shows the result instantly in the running app."
      ],
      [
       "Fast on all platforms",
       "It is the third benefit in the slide: Dart compiles to machine code, or to JavaScript for the web."
      ],
      [
       "Drag and Drop option",
       "Correct. The slide lists three benefits: optimized for UI, productive development and fast on all platforms. <b>Drag and drop</b> is a feature of visual tools, not of a language. (L10, Benefits of Dart)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Flutter syllabus"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "Second Term · 2 hours · 60 marks · CS207 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from photos of the two pages; every line is readable. No official answer key was found, the answers are ours from the lectures. The choices 'a and b' and 'a or b is correct' are written out with their names. The comparison of receivers and listeners has no slide of its own.",
   "sections": [
    {
     "title": "Question 1 · I · Choose the correct answer",
     "marks": "15 marks (1.5 each)",
     "items": [
      {
       "type": "mcq",
       "q": "Android is not actually owned by Google. Who owns the Android platform?",
       "o": [
        "Oracle",
        "Open Handset Alliance",
        "Dalvik",
        "Apple"
       ],
       "a": 1,
       "why": "Android was developed by the <b>Open Handset Alliance</b> (more than 80 companies) together with Google, so the platform belongs to the alliance and not to one company. (L1, What is Android?) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "Oracle is the company behind Java. It is not named as the owner of Android anywhere in the lecture.",
        null,
        "Dalvik is the virtual machine that runs .dex files inside Android, not a company or an owner.",
        "Apple owns iOS, the competing platform. It has no part in the Open Handset Alliance."
       ]
      },
      {
       "type": "mcq",
       "q": "The res folder contains the following:",
       "o": [
        "Layouts",
        "Strings",
        "Drawable",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "The <code>res</code> (resources) folder holds everything that is not code: <code>drawable</code> for images, <code>layout</code> for the XML screens, <code>mipmap</code> for launcher icons and <code>values</code> for strings, colors and styles. (L1, res Folder)",
       "ow": [
        "Layouts are really there (res/layout), but strings and drawables are there too, so this choice is not complete.",
        "Strings are really there (res/values/strings.xml), but layouts and drawables are there too, so this is not complete.",
        "Drawables are really there (res/drawable), but layouts and strings are there too, so this is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What are used in displaying weather forecasts on Android?",
       "o": [
        "App icons",
        "Widgets",
        "App icons and widgets (a and b)",
        "None of the mentioned"
       ],
       "a": 1,
       "why": "A home screen <b>widget</b> shows live information, such as the weather, without opening the app. An icon only opens the app. The revision sheet of the doctors has the same question with this answer. No slide says it, the sheet is the source.",
       "ow": [
        "An app icon is a fixed picture that launches the app. It does not show the forecast itself.",
        null,
        "Only widgets show the forecast. The icon part of this choice is wrong, so the pair is wrong.",
        "Widgets do exactly this job on the home screen, so 'none' cannot be right."
       ]
      },
      {
       "type": "mcq",
       "q": "All layout classes are subclasses of:",
       "o": [
        "android.view.ViewGroup",
        "android.view.View",
        "android.widget",
        "None of the mentioned"
       ],
       "a": 0,
       "why": "<code>ViewGroup</code> is the base class of all layouts: an invisible container that holds other views. (L3, The ViewGroup Class) The revision sheet of the doctors has the same question with this answer. ViewGroup itself extends View, so the direct and expected parent is ViewGroup.",
       "ow": [
        null,
        "View is the base class of widgets such as Button and TextView. Layouts reach it only indirectly, through ViewGroup.",
        "android.widget is a package that contains classes, it is not a class, so nothing can be its subclass.",
        "The first choice is exactly what the slide says about layouts, so 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Method .... is used to initiate foreground and background services:",
       "o": [
        "invokeService( )",
        "runService( )",
        "startService( )",
        "bindService( )"
       ],
       "a": 2,
       "why": "Foreground and background services are both <b>started services</b>, so a component starts them by calling <code>startService( )</code>. (L6, Types of Services)",
       "ow": [
        "There is no method with this name in Android. It is an invented distractor.",
        "There is no method with this name in Android. It only sounds reasonable.",
        null,
        "This one connects a component to a <b>bound</b> service, it is not the way to start foreground or background ones."
       ]
      },
      {
       "type": "mcq",
       "q": "The following Android component displays a part of an activity on the screen:",
       "o": [
        "View",
        "Manifest",
        "Intent",
        "Fragment"
       ],
       "a": 3,
       "why": "A <b>fragment</b> (mini activity) is a reusable portion of the user interface. It is hosted by an activity and shows a part of its screen, with its own layout and lifecycle. (L4, Fragments)",
       "ow": [
        "A view is one drawn element such as a button. It has no lifecycle and is not called a part of an activity in the slides.",
        "The manifest is a configuration file that describes the app. It never appears on the screen.",
        "An intent is a message between components. It draws nothing on the screen.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": ".... stores mapping from authorities to content providers.",
       "o": [
        "Content provider",
        "Content URI",
        "Content resolver",
        "Cursor loader"
       ],
       "a": 2,
       "why": "The <b>content resolver</b> receives the request, reads the authority from the URI and directs it to the right provider. To do this it stores a mapping from authorities to content providers. (L8, Content Resolver)",
       "ow": [
        "The provider is the target of the mapping. It manages its own data and does not know the other providers.",
        "The URI only carries one authority inside it. It is an address, it stores no table of mappings.",
        null,
        "The cursor loader runs the query asynchronously in the background. Finding the provider is not its job."
       ]
      },
      {
       "type": "mcq",
       "q": "What is used to allow components to communicate?",
       "o": [
        "Intents",
        "Views",
        "Layouts",
        "Fragments"
       ],
       "a": 0,
       "why": "An <b>intent</b> is the message that is passed between components such as activities, services, broadcast receivers and content providers. (L5, Android Intent) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        null,
        "Views are elements drawn on the screen. They talk to the user, not to other components.",
        "Layouts are containers that arrange views on the screen. They carry no messages.",
        "A fragment is a part of the user interface inside an activity. It is not a message."
       ]
      },
      {
       "type": "mcq",
       "q": "File download is an example of .... in Android:",
       "o": [
        "Activities",
        "Services",
        "Broadcast receivers",
        "Intents"
       ],
       "a": 1,
       "why": "Downloading a file is a long-running operation that needs no user interface, and this is the job of a <b>service</b>. The slides give the same example, next to playing music. (L6, What is a Service?)",
       "ow": [
        "An activity is one visible screen. A long download must go on even when the user leaves the screen.",
        null,
        "A receiver must finish in less than 10 seconds, so a long download does not fit it. (L7)",
        "An intent can ask a service to start the download, but it is only the message, not the work."
       ]
      },
      {
       "type": "mcq",
       "q": "When you create a .... fragment, this type cannot be replaced during runtime:",
       "o": [
        "Dynamic",
        "Static",
        "Dynamic or static (a or b is correct)",
        "None of the mentioned"
       ],
       "a": 1,
       "why": "A <b>static</b> fragment is written in the activity layout XML with the <code>&lt;fragment&gt;</code> tag, so it cannot be replaced at run time. (L4, Adding Fragments to Android App)",
       "ow": [
        "A dynamic fragment is added from Java with the FragmentManager, and it can be replaced while the app runs.",
        null,
        "The dynamic type can be replaced, so the two types are not equal and this choice is wrong.",
        "The static type has exactly this limit in the slide, so 'none' is wrong."
       ]
      }
     ]
    },
    {
     "title": "Question 1 · II · True or False",
     "marks": "15 marks (1.5 each)",
     "items": [
      {
       "type": "tf",
       "q": "Android is an open source, Linux-based software.",
       "a": 0,
       "why": "Android is a Linux-based operating system, open source and free, developed by the Open Handset Alliance and Google. (L1, What is Android?)",
       "ow": [
        null,
        "Both parts are in the first slide about Android: the kernel is Linux and the code is open source."
       ]
      },
      {
       "type": "tf",
       "q": "Started services can be converted into bound services but not vice versa.",
       "a": 1,
       "why": "The slide says the opposite: <i>a bound service can be a started service, but a started service cannot be a bound service</i>. So the direction in the sentence is reversed. (L6, Bound Services) The older slides say that you can also bind to a service that is already started; then 'not vice versa' is the wrong part, so the sentence is false in both readings.",
       "ow": [
        "The sentence swaps the two types of the slide: it is the bound service that can also be started.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Services can be considered as background threads.",
       "a": 1,
       "why": "Services are <b>not</b> background threads. A service runs on the same thread that created it, normally the main thread. A thread is a feature of the operating system. (L6, Services and Threads)",
       "ow": [
        "The word 'background' is the trap: it means no user interface, it does not mean a separate thread.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Dynamic broadcast receivers are registered using Java code.",
       "a": 0,
       "why": "A dynamic receiver is registered at run time by calling <code>registerReceiver( )</code> with an IntentFilter in the Java code. A static one is declared in the manifest. (L7, Static vs. Dynamic)",
       "ow": [
        null,
        "Registering in the manifest file is the static type. The dynamic type needs code while the app runs."
       ]
      },
      {
       "type": "tf",
       "q": "Object of type Bundle is used to store information about the current state of an activity.",
       "a": 0,
       "why": "A <b>Bundle</b> keeps key-value pairs. The state is saved in it with <code>onSaveInstanceState( )</code> and comes back as the parameter of <code>onCreate(Bundle)</code>. (L2, Overriding the Callback Methods)",
       "ow": [
        null,
        "This is exactly why onCreate receives a parameter called savedInstanceState of type Bundle."
       ]
      },
      {
       "type": "tf",
       "q": "When you create an activity, the method OnStart( ) is the first method to call.",
       "a": 1,
       "why": "The first method is <code>onCreate( )</code>, which prepares the user interface. <code>onStart( )</code> comes second, just before the activity becomes visible. (L2, Activity Lifecycle Methods)",
       "ow": [
        "onStart( ) is the second one. The order is onCreate, then onStart, then onResume.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Method onReceive( ) is called to receive a broadcast intent.",
       "a": 0,
       "why": "You extend <code>BroadcastReceiver</code> and implement <code>onReceive(Context, Intent)</code>. The system calls it when a matching broadcast arrives. (L7, Aspects of Broadcast Receivers)",
       "ow": [
        null,
        "onReceive( ) is the one method that every broadcast receiver class has to implement."
       ]
      },
      {
       "type": "tf",
       "q": "wrap_content indicates the widget should just fill up its natural space.",
       "a": 0,
       "why": "<code>wrap_content</code> makes the widget just as big as its content needs. <code>match_parent</code> takes all the space of the parent. (L3, Fill Model)",
       "ow": [
        null,
        "Filling the whole parent is match_parent (old name fill_parent), not wrap_content."
       ]
      },
      {
       "type": "tf",
       "q": "Contacts and calendars are examples of Android built-in services.",
       "a": 1,
       "why": "Contacts, media storage and calendar are built-in <b>content providers</b>, because they share structured data with other apps. (L8, What is a Content Provider?)",
       "ow": [
        "A service does long-running work without an interface. Contacts and calendar are shared data, so they are providers.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Threads run in a concurrent manner.",
       "a": 0,
       "why": "Multithreading means that two or more tasks execute <b>concurrently</b> within a single program. (L6, What is a Thread?)",
       "ow": [
        null,
        "The definition of multithreading in the slide uses the same word: concurrently."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Answer the following",
     "marks": "30 marks (6 each)",
     "items": [
      {
       "type": "written",
       "q": "a- What is an Android manifest.xml file? What is its importance? (6 marks)",
       "ans": "<b>What it is:</b> an XML file that every Android application must have, with precisely the name <code>AndroidManifest.xml</code>, in its root directory. It presents the essential information about the application to the Android system.<br><b>Importance:</b><br>1. It names the Java <b>package</b> of the application, which is its unique identifier.<br>2. It describes the <b>components</b>: activities, services, broadcast receivers and content providers.<br>3. It names the <b>classes</b> that implement the components and publishes their capabilities (for example which intents they can handle).<br>4. It declares the <b>permissions</b> that the application needs to reach protected parts of the API and other applications.<br>5. It declares the permissions that <b>others</b> must have to interact with its components.<br>6. It lists the <b>libraries</b> that the application must be linked with, such as the Google Maps library.<br>7. It states the required <b>hardware features</b>, such as a camera with autofocus.<br>(L1, Android Manifest xml File)"
      },
      {
       "type": "written",
       "q": "b- What is a layout manager in Android? What is the problem that layout managers solved? State and describe two types of layout managers. (6 marks)",
       "ans": "<b>Layout manager:</b> a class (a kind of ViewGroup) that programmers use to bind different views of the user interface together and to control their locations on the screen.<br><b>The problem:</b> phones have screens of different dimensions, small, middle and large. It is hard to design one screen that keeps the same views in the same places on all of them. Layout managers solved this: the user sees the views placed correctly on every screen.<br><b>Types (any two):</b><br>- <b>Linear layout:</b> organizes its children into a single horizontal or vertical row, and creates a scrollbar when required. Use it when widgets flow in one direction.<br>- <b>Relative layout:</b> places child objects relative to each other (to the left of) or to the parent (right side, centered).<br>- <b>Table layout:</b> organizes its children into rows and columns. Good for many labels and entries.<br>(L3, Layout Managers and Common Layouts)"
      },
      {
       "type": "written",
       "q": "c- Describe and draw a figure of interaction between content provider, other classes and storage. (6 marks)",
       "ans": "<b>Figure:</b><pre>Activity / Fragment\n      |  ^\n      v  |\n CursorLoader\n      |  ^\n      v  |\n ContentResolver\n      |  ^\n      v  |\n ContentProvider\n      |  ^\n      v  |\n Data storage</pre><b>Description:</b><br>1. The <b>activity or fragment</b> in the user interface needs data, so it uses a <b>CursorLoader</b>, which runs the query asynchronously in the background. The interface stays available to the user.<br>2. The CursorLoader calls the <b>ContentResolver</b> with <code>getContentResolver( ).query(...)</code>.<br>3. The resolver reads the <b>authority</b> from the content URI and directs the request to the provider registered with it.<br>4. The <b>ContentProvider</b> performs the query on the <b>data storage</b> (such as a SQLite database or files).<br>5. A <b>Cursor</b> with the results goes back along the same path to the user interface, or an exception is thrown.<br>(L8, Interaction between Content Provider, other Classes and Storage)"
      },
      {
       "type": "written",
       "q": "d- Compare between broadcast receivers and listeners. (6 marks)",
       "ans": "The lectures have no ready table for this. It is built from the slides of broadcast receivers (L7) and of click listeners (L4).<br><b>1. What it is</b><br>Broadcast receiver: A core component of the app, a class that extends <code>BroadcastReceiver</code>.<br>Event listener: An interface attached to a view, such as <code>View.OnClickListener</code>.<br><b>2. What it waits for</b><br>Broadcast receiver: System-wide or app broadcasts (intents): low battery, boot completed, connectivity.<br>Event listener: An action of the user on one widget: a click on a button.<br><b>3. Method called</b><br>Broadcast receiver: <code>onReceive(Context, Intent)</code>.<br>Event listener: <code>onClick(View v)</code>.<br><b>4. Registration</b><br>Broadcast receiver: In the manifest (static) or with <code>registerReceiver( )</code> (dynamic).<br>Event listener: In code with <code>setOnClickListener( )</code>; not in the manifest.<br><b>5. Scope</b><br>Broadcast receiver: Can receive messages from the system and from other applications.<br>Event listener: Works only inside the activity that shows the view ‡.<br><b>6. App closed</b><br>Broadcast receiver: The static type still works.<br>Event listener: Does not work: the view does not exist ‡.<br><b>7. User interface</b><br>Broadcast receiver: Has no user interface.<br>Event listener: Belongs to a view on the screen.<br><b>Example of a listener:</b><pre>btn.setOnClickListener(\n  new View.OnClickListener() {\n    @Override\n    public void onClick(View v) {\n      // respond to the click\n    }\n});</pre><b>Example of a receiver:</b><pre>IntentFilter f = new IntentFilter(\n    Intent.ACTION_BATTERY_LOW);\nregisterReceiver(new MyReceiver(), f);</pre>Common point: both wait for an event and then run a callback method."
      },
      {
       "type": "written",
       "q": "e- Show by figure only the service lifecycle of bound and unbound services. (6 marks)",
       "ans": "<b>Unbounded (started) service:</b><pre>Call to startService( )\n        |\n    onCreate( )\n        |\n onStartCommand( )\n        |\n  Service running\n        |  (stopped by itself\n        |   or by a client)\n    onDestroy( )\n        |\nService shut down</pre><b>Bounded service:</b><pre>Call to bindService( )\n        |\n    onCreate( )\n        |\n     onBind( )\n        |\nClients are bound to service\n        |  (all clients unbind:\n        |   unbindService( ))\n    onUnbind( )\n        |\n    onDestroy( )\n        |\nService shut down</pre>The question says figure only, so the two drawings side by side are the full answer. The part from onStartCommand( ) or onBind( ) until the service stops is marked as the <b>active lifetime</b>. (L6, Service Lifecycle)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "Second Term · 2 hours · 60 marks · CS207 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from scans of the two pages; every line is readable. No official answer key was found, the answers are ours from the lectures. The choices 'a or b is correct' and 'b and c' are written out with their names. True or False 4 prints startCommand( ) as on the paper; the real name is onStartCommand( ).",
   "sections": [
    {
     "title": "Question 1 · I · Choose the correct answer",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "What is the file for application configuration?",
       "o": [
        "Activity",
        "Manifest",
        "Layout",
        "Service"
       ],
       "a": 1,
       "why": "<code>AndroidManifest.xml</code> describes the application to the system: package name, components, permissions and required hardware. (L1, Android Manifest xml File)",
       "ow": [
        "An activity is a Java class that implements one screen. It is a component, not a settings file.",
        null,
        "A layout file only describes how the views of one screen are arranged.",
        "A service is a component that does long-running work in the background, not a file of settings."
       ]
      },
      {
       "type": "mcq",
       "q": ".... is the parent class of all widgets.",
       "o": [
        "Layout",
        "Activity",
        "View",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "<code>View</code> is the base class for widgets such as TextView, EditText and Button. It occupies a rectangular area and is responsible for drawing and event handling. (L3, The View Class)",
       "ow": [
        "Layouts are containers and are built on ViewGroup. Widgets do not inherit from them.",
        "An activity is a component that shows a screen. Widgets are placed in it, they do not inherit from it.",
        null,
        "View is exactly the base class named in the slide, so 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "In Android architecture, which layer directly interacts with hardware?",
       "o": [
        "Application layer",
        "Application framework",
        "Libraries",
        "Linux kernel"
       ],
       "a": 3,
       "why": "The <b>Linux kernel</b> is the lowest layer. It holds the hardware drivers and provides security, memory, process and power management. (L1, Android Architecture)",
       "ow": [
        "Applications are the top layer, next to the user, so they are the farthest from the hardware.",
        "The framework gives ready services to the applications. It does not contain the drivers.",
        "The native libraries sit above the kernel and reach the hardware only through it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The following is not a type of Layout:",
       "o": [
        "Linear",
        "Table",
        "XML",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "XML is the <b>language</b> used to write the layout file. Linear, Relative and Table are the common layouts. (L3, Common Layouts) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "LinearLayout is a real layout: it puts its children in one horizontal or vertical row.",
        "TableLayout is a real layout: it organizes its children into rows and columns.",
        null,
        "XML is clearly not a layout type, so there is a correct choice and 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "It defines and manages its own layout, lifecycle and can handle its own input events:",
       "o": [
        "Service",
        "Fragment",
        "Intent",
        "View"
       ],
       "a": 1,
       "why": "This is the slide definition of a <b>fragment</b>: a reusable portion of the user interface with its own layout, its own lifecycle and its own input events. (L4, Fragments)",
       "ow": [
        "A service has its own lifecycle but no user interface, so it has no layout and no input events.",
        null,
        "An intent is a message object. It has neither a layout nor a lifecycle.",
        "A view handles events, but it does not manage a layout and a lifecycle of its own."
       ]
      },
      {
       "type": "mcq",
       "q": "Content provider is considered as the .... that handles data requests:",
       "o": [
        "Server side",
        "Client side",
        "Server side or client side (a or b is correct)",
        "Cursor loader"
       ],
       "a": 0,
       "why": "The <b>ContentProvider</b> is the server-side component that handles data requests. The ContentResolver is the client side. (L8, Core Components of Content Providers)",
       "ow": [
        null,
        "The client side is the ContentResolver, which sends the request to the provider.",
        "The two sides are different components, so only one of them fits the provider.",
        "A cursor loader runs the query in the background for the user interface. It is not the side that answers requests."
       ]
      },
      {
       "type": "mcq",
       "q": "The following component is ideal for receiving broadcasts while an app is active:",
       "o": [
        "An intent",
        "Static broadcast receiver",
        "Dynamic broadcast receiver",
        "Static and dynamic receivers (b and c)"
       ],
       "a": 2,
       "why": "The slide says that <b>dynamic</b> receivers are ideal for receiving broadcasts while an app is active, such as a change in network connectivity. (L7, Types of Broadcast Receivers)",
       "ow": [
        "An intent is the message that is broadcast. It is not the component that receives it.",
        "Static receivers suit system-wide broadcasts, such as boot completion, even when the app is closed.",
        null,
        "Only the dynamic type is described as ideal for an active app. The static type uses more resources."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is not a state in the service lifecycle?",
       "o": [
        "Paused",
        "Start",
        "Destroyed",
        "Running"
       ],
       "a": 0,
       "why": "<b>Paused</b> belongs to the activity lifecycle (onPause). The service figure has start, running, bound and shut down or destroyed. (L6, Service Lifecycle)",
       "ow": [
        null,
        "The service starts with startService( ), which leads to onStartCommand( ), so start is in the lifecycle.",
        "The lifecycle ends with onDestroy( ), so destroyed is a real state of the service.",
        "'Service running' is written inside the figure, between onStartCommand( ) and onDestroy( )."
       ]
      },
      {
       "type": "mcq",
       "q": ".... is a component of content providers that identifies data in this provider:",
       "o": [
        "Content resolver",
        "Content URI",
        "Cursor loader",
        "None of the mentioned"
       ],
       "a": 1,
       "why": "A <b>content URI</b> is a Uniform Resource Identifier that identifies data in a provider: <code>content://&lt;authority&gt;/&lt;path&gt;/&lt;id&gt;</code>. (L8, Core Components of Content Providers)",
       "ow": [
        "The resolver uses the URI to find the right provider. It does not identify the data itself.",
        null,
        "The cursor loader runs the query asynchronously. It is not an identifier of data.",
        "The content URI is named in the slide for this job, so 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Method .... is used to initiate foreground and background services:",
       "o": [
        "invokeService( )",
        "runService( )",
        "bindService( )",
        "startService( )"
       ],
       "a": 3,
       "why": "Foreground and background services are both <b>started services</b>, so they begin with <code>startService( )</code>. (L6, Types of Services)",
       "ow": [
        "Android has no method with this name. It is there only to look possible.",
        "Android has no method with this name, even if 'run' sounds reasonable.",
        "bindService( ) connects a component to a <b>bound</b> service, which is the third type.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 · II · True or False",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "When you create a static fragment, it cannot be replaced at runtime.",
       "a": 0,
       "why": "A static fragment is written in the activity layout file, so it stays for the whole run. To replace fragments you add them dynamically with the FragmentManager. (L4, Adding Fragments to Android App)",
       "ow": [
        null,
        "Only dynamic fragments can be replaced while the app runs, and the sentence speaks about the static type."
       ]
      },
      {
       "type": "tf",
       "q": "Concurrency and parallelism terms describe the same approach.",
       "a": 1,
       "why": "They are different ideas. <b>Concurrency</b>: several tasks make progress in the same period by switching, even on one core. <b>Parallelism</b>: several tasks run at the very same moment on several cores ‡. The slides only say that threads execute concurrently. (L6, What is a Thread?)",
       "ow": [
        "One core can give concurrency but it can never give parallelism, so the terms are not the same.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The operating system on a mobile is a true multitasking operating system.",
       "a": 1,
       "why": "The course book says that a mobile operating system is <b>not</b> a true multitasking system. One app is in front, and the system moves the others to states where it may stop them to save memory and battery. (L2, book section 1.2.1)",
       "ow": [
        "The lifecycle methods exist because the system may pause and kill apps that are not in front.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "To create a service, you override startCommand( ) method which invokes startService( ) method.",
       "a": 1,
       "why": "Two mistakes. The method is <code>onStartCommand( )</code>, and the order is reversed: another component calls <code>startService( )</code>, and then the system invokes <code>onStartCommand( )</code>. (L6, Basic Methods of Services)",
       "ow": [
        "The call goes the other way: startService( ) comes first and it leads to onStartCommand( ).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The Content Resolver is the instance in your application that provides access to activities.",
       "a": 1,
       "why": "The content resolver is the single, global instance in your application that provides access to <b>content providers</b>, not to activities. (L8, Content Resolver) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "One word is changed from the slide: 'content providers' became 'activities'.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Lifecycle of a static broadcast receiver is independent of other app components.",
       "a": 0,
       "why": "The comparison table says that a static receiver exists independently of the app components, while a dynamic one is tied to the lifecycle of the component that registered it. (L7, Static vs. Dynamic)",
       "ow": [
        null,
        "Being tied to another component is the property of the dynamic receiver, not of the static one."
       ]
      },
      {
       "type": "tf",
       "q": "Background services stay alive even after the termination of the app that invoked it.",
       "a": 1,
       "why": "The slide says that a background service is alive only when the app is running and is terminated with it. The <b>foreground</b> service is the one that stays alive. (L6, Background Services) Another slide says in general that a service can continue after the app is closed; the sentence about this exact type decides.",
       "ow": [
        "Staying alive after the app is terminated is written on the slide of foreground services.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "android:gravity is same as android:layout_gravity.",
       "a": 1,
       "why": "<code>android:gravity</code> aligns the content <b>inside</b> the widget. <code>android:layout_gravity</code> places the widget itself <b>inside its parent</b>. (L3, Linear Layout: Gravity) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "They work on two different things: the text inside the button and the position of the button.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "To destroy any type of services, all clients must call unbindService( ) method.",
       "a": 1,
       "why": "Only a <b>bound</b> service is destroyed when all clients unbind. A started service stops with <code>stopSelf( )</code> or <code>stopService( )</code>. (L6, Basic Methods and Lifecycle)",
       "ow": [
        "The words 'any type' make it wrong: started services have no bound clients to unbind.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Cursor Loader is a class that is used to access a content provider through UI.",
       "a": 0,
       "why": "The common pattern to access a content provider from the user interface uses a <b>CursorLoader</b>, which runs an asynchronous query in the background. (L8, Accessing a Provider)",
       "ow": [
        null,
        "The slide describes this exact pattern: activity, CursorLoader, ContentResolver, ContentProvider."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Answer the following",
     "marks": "40 marks (8 each)",
     "items": [
      {
       "type": "written",
       "q": "a- Define mobile application development then state and describe the basic components of an Android mobile application. (8 marks)",
       "ans": "<b>Mobile application development</b> is the set of processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets.<br><b>Core components:</b><br>1. <b>Activity:</b> a single screen that is visible to the user, such as a login screen.<br>2. <b>Service:</b> a long-running background part of the app with no user interface, such as playing music or downloading a file. It is not a separate process or thread.<br>3. <b>Broadcast receiver:</b> a component that listens for particular Android system events, such as a low battery or a found wireless device, and responds accordingly.<br>4. <b>Content provider:</b> manages the app data (usually stored in a database) and the access to it for queries, so other apps can share it, such as contacts.<br>All of them are declared in the manifest file. (L1, Components of an Android Application)"
      },
      {
       "type": "written",
       "q": "b- Compare between services and broadcast receivers. (8 marks)",
       "ans": "<b>1. Purpose</b><br>Broadcast receiver: Responds to system-wide or app-specific broadcast events, so it is event driven.<br>Service: Performs long-running background operations, so it is task driven.<br><b>2. Execution time</b><br>Broadcast receiver: Short lived, should complete in less than 10 seconds.<br>Service: Can run indefinitely until it is stopped.<br><b>3. Trigger</b><br>Broadcast receiver: Triggered by broadcasts.<br>Service: Starts when it is explicitly invoked.<br><b>4. User interface</b><br>Broadcast receiver: No direct UI, but it can start activities if needed.<br>Service: No UI, it operates in the background.<br><b>5. Registration</b><br>Broadcast receiver: In the manifest, or at run time.<br>Service: In the manifest.<br><b>6. Resources</b><br>Broadcast receiver: Minimum resource usage.<br>Service: May consume more resources.<br><b>7. Aliveness</b><br>Broadcast receiver: Finished once onReceive( ) completes; a static one stays registered.<br>Service: Can continue even when the app is minimized or destroyed.<br><b>8. Examples</b><br>Broadcast receiver: Connectivity change, low battery.<br>Service: Playing music, downloading files.<br>(L7, Differences between Services and Broadcast Receivers)"
      },
      {
       "type": "written",
       "q": "c- What is MVC? Describe its components. (8 marks)",
       "ans": "<b>MVC (Model-View-Controller)</b> is an important software design pattern whose main goal is to separate the user interface, the business logic and the input logic.<br><b>Components:</b><br>1. <b>Model:</b> stores the application data and has no knowledge about the interface. It handles the domain logic (real-world business rules) and the communication with the database and network layers.<br>2. <b>View:</b> the user interface layer. It holds the components that are visible on the screen, shows the data stored in the Model and offers interaction to the user.<br>3. <b>Controller:</b> establishes the relationship between the View and the Model. It contains the core application logic, is informed of the behavior of the user (touchscreen, keyboard, GPS chip and others) and updates the Model as needed.<br>(L3, What is MVC?)"
      },
      {
       "type": "written",
       "q": "d- Describe core components of content providers. (8 marks)",
       "ans": "1. <b>ContentProvider:</b> the server-side component that handles data requests. It is the base class that you extend to create your own content provider. It defines <code>query( )</code>, <code>insert( )</code>, <code>update( )</code> and <code>delete( )</code> and can enforce permissions.<br>2. <b>ContentResolver:</b> the client-side API used to access data from a content provider. It is a single, global instance in the application. It reads the authority of the URI, directs the request to the right provider and communicates with it as a client.<br>3. <b>Content URI:</b> a Uniform Resource Identifier that identifies data in a provider. Its format is <code>content://&lt;authority&gt;/&lt;path&gt;/&lt;id&gt;</code>:<br><b>authority</b> = the unique name of the provider (usually the package name),<br><b>path</b> = the table or dataset,<br><b>id</b> = a specific row (optional).<br><b>Example:</b><pre>content://com.example.app.provider\n         /users/1</pre>This is row 1 of the table users in that provider. (L8, Core Components of Content Providers)"
      },
      {
       "type": "written",
       "q": "e- Show by figure only the relation among methods of activity lifecycle. Also, name and describe the killable state used to commit data changes. (8 marks)",
       "ans": "<b>Figure:</b><pre>  onCreate( )\n      |\n  [Created]\n      |\n  onStart( ) &lt;--- onRestart( )\n      |                ^\n  [Started]            |\n  (visible)            |\n      |                |\n  onResume( ) &lt;--+     |\n      |          |     |\n  [Resumed]      |     |\n  (visible)      |     |\n      |          |     |\n  onPause( )     |     |\n      |          |     |\n  [Paused] ------+     |\n  (partially           |\n   visible)            |\n      |                |\n  onStop( )            |\n      |                |\n  [Stopped] -----------+\n  (hidden)\n      |\n  onDestroy( )\n      |\n  [Destroyed]</pre>From Paused the activity can go back with onResume( ). From Stopped it goes back through onRestart( ) then onStart( ), or it ends with onDestroy( ).<br><b>The killable state used to commit data: onPause( ).</b> A killable state is one that the system may terminate when memory becomes critically low. The killable ones are onPause, onStop and onDestroy. <code>onPause( )</code> is called when the system is about to start another activity, and it is the only one <b>guaranteed</b> to complete before the process is killed. That is why pending persistent data is written there. (L2, Relation among Activity Lifecycle Methods and Killable Methods)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · Summer",
   "meta": "Summer Term · 2 hours · 60 marks · CS207 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from a scan of the two pages; every line is readable. No official answer key was found. The copy has pen marks of unknown origin on the choices; they agree with our answers. The choice 'a and b' is written out with its names.",
   "sections": [
    {
     "title": "Question 1 · I · Choose the correct answer",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "What is the top layer in the architecture of Android?",
       "o": [
        "Linux kernel",
        "Android runtime",
        "Application framework",
        "Libraries"
       ],
       "a": 2,
       "why": "Among these choices the highest layer is the <b>application framework</b>. In the figure the real top layer is Applications, but it is not offered. (L1, Android Architecture) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "The Linux kernel is the lowest layer of all, directly above the hardware.",
        "The Android runtime sits beside the libraries, in the layer under the application framework.",
        null,
        "The libraries are above the kernel and under the application framework, so they are not the top."
       ]
      },
      {
       "type": "mcq",
       "q": "The following is not a type of Layout:",
       "o": [
        "Linear",
        "Table",
        "XML",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "XML is the language in which the layout file is written. Linear, Relative and Table are the common layouts. (L3, Common Layouts) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "Linear is a common layout that puts its children in a single horizontal or vertical row.",
        "Table is a common layout that organizes its children into rows and columns.",
        null,
        "XML is a language and not a layout, so there is a right choice and 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "What are used in displaying Weather forecasts on Android?",
       "o": [
        "App icons",
        "Widgets",
        "App icons and widgets (a and b)",
        "None of the mentioned"
       ],
       "a": 1,
       "why": "A home screen <b>widget</b> shows live information, such as the weather, without opening the app. The revision sheet of the doctors has the same question with this answer. No slide says it, the sheet is the source.",
       "ow": [
        "An app icon only launches the app. It is a fixed picture and shows no forecast.",
        null,
        "The icon part is wrong, so the pair cannot be the answer.",
        "Widgets do this job, so there is a right choice and 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Which is the Java callback method invoked when a view is clicked?",
       "o": [
        "onClickListener",
        "onClickDetector",
        "onTapListener",
        "detector"
       ],
       "a": 0,
       "why": "The view is given an <b>OnClickListener</b> and its <code>onClick(View v)</code> runs on the click. Exactly, onClick is the method and OnClickListener is the interface that holds it, but only the listener is offered. (L4, listeners) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        null,
        "Android has no class or method with the name onClickDetector. It is an invented name.",
        "Android has no onTapListener. A tap on a view is reported as a click.",
        "The word detector alone names nothing that can be attached to a view."
       ]
      },
      {
       "type": "mcq",
       "q": "In which state the activity is not in focus but still visible on the screen?",
       "o": [
        "Stopped state",
        "Paused state",
        "Destroyed state",
        "Running state"
       ],
       "a": 1,
       "why": "An activity is <b>paused</b> if it lost focus but is still visible: another activity is on top that is transparent or does not cover the full screen. (L2, Activity Lifecycle States)",
       "ow": [
        "A stopped activity is completely hidden by another activity, so it is not visible.",
        null,
        "A destroyed activity is closed and removed. There is nothing to see on the screen.",
        "A running activity is at the top of the stack and it has the focus."
       ]
      },
      {
       "type": "mcq",
       "q": "What does the Manifest.xml contain?",
       "o": [
        "Source code",
        "List of strings used in the app",
        "Permissions required by the app",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "The manifest declares the <b>permissions</b> the app needs, together with its package, components, libraries and hardware features. (L1, Android Manifest xml File)",
       "ow": [
        "The source code is in the java folder, for example MainActivity.java.",
        "The strings are in res/values/strings.xml, not in the manifest.",
        null,
        "Permissions are really written in the manifest, so 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "What handles background application processing?",
       "o": [
        "Services",
        "Activities",
        "Broadcast receivers",
        "Content providers"
       ],
       "a": 0,
       "why": "A <b>service</b> lets the app do long-running work in the background, such as playing music or downloading a file, with no user interface. (L6, What is a Service?)",
       "ow": [
        null,
        "Activities are the visible screens that the user interacts with, not the background work.",
        "Receivers react quickly to a broadcast and finish. They are not for long processing.",
        "Providers manage and share data. They do not run background tasks for the app."
       ]
      },
      {
       "type": "mcq",
       "q": "The following manages data sending (sharing) among applications:",
       "o": [
        "Content provider",
        "Broadcast receivers",
        "Services",
        "Intents"
       ],
       "a": 0,
       "why": "A <b>content provider</b> manages the app data and gives other applications a safe, standard way to read and change it. (L8, What is a Content Provider?) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        null,
        "Receivers listen for event messages. They do not manage or store shared data.",
        "Services do long-running work in the background. Sharing data is not their purpose.",
        "An intent carries a small message between components. It does not manage the data of an app."
       ]
      },
      {
       "type": "mcq",
       "q": "A formatted label of text is displayed by ....",
       "o": [
        "Button",
        "Image view",
        "Text view",
        "Edit text"
       ],
       "a": 2,
       "why": "A <b>TextView</b> is a label: it shows text that the user cannot edit. (L4, Basic Widgets: Labels) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "A button can carry text, but its purpose is to be clicked to run an action.",
        "An ImageView shows a picture from the drawable folder, not text.",
        null,
        "An EditText is a box where the user types, so it is an input and not a label."
       ]
      },
      {
       "type": "mcq",
       "q": "What responds to the broadcasting messages obtained from various applications?",
       "o": [
        "Services",
        "Activities",
        "Broadcast receivers",
        "Content provider"
       ],
       "a": 2,
       "why": "A <b>broadcast receiver</b> responds to messages (intents) broadcast by the system or by other applications. (L7, What is a Broadcast Receiver?) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "A service does background work after it is started. It does not wait for broadcasts.",
        "An activity shows a screen. It is started by an intent, not by a broadcast.",
        null,
        "A content provider answers requests for data, not broadcast messages."
       ]
      }
     ]
    },
    {
     "title": "Question 1 · II · True or False",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "The MVC is a software design pattern whose goal is to separate user interface, business & input logic.",
       "a": 0,
       "why": "This is the definition in the slide: Model for the data, View for the interface and Controller between them. (L3, What is MVC?)",
       "ow": [
        null,
        "The sentence is the slide definition in a shorter form, so nothing in it is wrong."
       ]
      },
      {
       "type": "tf",
       "q": "android:gravity is same as android:layout_gravity.",
       "a": 1,
       "why": "<code>android:gravity</code> aligns the content inside the widget, while <code>android:layout_gravity</code> places the widget itself with respect to its parent. (L3, CAUTION: gravity vs. layout_gravity) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "The slide has a CAUTION title about this pair: one is for the content, the other for the widget.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A linear layout is a ViewGroup that allows you to position elements relative to each other.",
       "a": 1,
       "why": "That is the <b>relative</b> layout. A linear layout puts its children in one horizontal or vertical row. (L3, Common Layouts)",
       "ow": [
        "The words 'relative to each other' describe RelativeLayout, not LinearLayout.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In Android, Java class is converted into dex File.",
       "a": 0,
       "why": "The Java code is compiled into Dalvik byte code in <code>.dex</code> files, and the Dalvik virtual machine runs them. (L1, Android Apps)",
       "ow": [
        null,
        "The Dalvik VM does not run .class files directly, so the conversion to .dex is really needed."
       ]
      },
      {
       "type": "tf",
       "q": "The Content Resolver is the instance in your application that provides access to activities.",
       "a": 1,
       "why": "It provides access to <b>content providers</b>, yours and those of other applications. (L8, Content Resolver) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "Activities are started with intents. The resolver deals only with content providers.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "There are two types of services, foreground and background services only.",
       "a": 1,
       "why": "There is a third type: the <b>bound</b> service, which components connect to with <code>bindService( )</code>. (L6, Types of Services) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "The word 'only' makes it false, because the bound service is missing.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Broadcast receivers and services do not need user interface.",
       "a": 0,
       "why": "Both work without a screen. A service runs in the background, and a receiver usually uses a notification to get the attention of the user. (L6 and L7) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        null,
        "Only the activity needs a user interface. These two components never draw one."
       ]
      },
      {
       "type": "tf",
       "q": "Threads and services are the same.",
       "a": 1,
       "why": "A thread is a feature of the operating system: a path of execution inside a process. A service is an Android component with its own lifecycle that runs, by default, on the thread that created it. (L6, Service vs. Thread) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "The slide gives a whole comparison table between them, so they cannot be the same.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Static broadcast receivers cannot work if the app is closed.",
       "a": 1,
       "why": "Static receivers <b>do</b> work when the app is closed, because they are declared in the manifest. The dynamic ones do not. (L7, Types of Broadcast Receivers) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        "The limit in the sentence belongs to the dynamic receivers, which need a running app.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A content provider presents data to external applications.",
       "a": 0,
       "why": "It presents the data to external applications as one or more tables, similar to the tables of a relational database. (L8, Basics of Content Provider) The revision sheet of the doctors has the same question with this answer.",
       "ow": [
        null,
        "Sharing data with other applications is the main reason why content providers exist."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Answer the following",
     "marks": "40 marks (8 each)",
     "items": [
      {
       "type": "written",
       "q": "a- Compare between threads and services. (8 marks)",
       "ans": "<b>1. What it is</b><br>Thread: An operating system feature that divides a process into lightweight tasks.<br>Service: An Android component that runs in the background of an application.<br><b>2. If it is destroyed</b><br>Thread: The OS does not guarantee to restart it.<br>Service: If it is destroyed for a reason such as a network error, Android makes sure to restart or resume it.<br><b>3. Lifecycle</b><br>Thread: Depends on the lifecycle of the containing process: when the process is destroyed, its threads stop too.<br>Service: Its own lifecycle, independent of the activity: it still runs after the activity is destroyed, unless it is stopped.<br><b>4. Where it runs</b><br>Thread: It is its own path of execution inside the program.<br>Service: On the same thread that created it; it is not a background thread.<br><b>5. Used for</b><br>Thread: Running operations concurrently inside one program.<br>Service: Long-running operations with no user interface, such as playing music.<br><b>6. When memory is low</b> (older slides and revision sheet)<br>Thread: It is not an Android component, so Android does not consider it when it kills apps.<br>Service: It is an Android component, so it has a priority level that is considered.<br>(L6, Services and Threads)"
      },
      {
       "type": "written",
       "q": "b- Describe five states (methods) of an activity in Android. What is a killable state? What are the killable states of activity lifecycle on Android? Which state is the one used to save all before being killed and why? (8 marks)",
       "ans": "<b>Methods (any five):</b><br>1. <b>onCreate( ):</b> called when the activity is first created. The user interface is initialized here.<br>2. <b>onStart( ):</b> called just before the activity becomes visible to the user.<br>3. <b>onResume( ):</b> called when the activity is ready for interaction and starts interacting with the user.<br>4. <b>onPause( ):</b> called when the system is about to start another activity, so this one is about to lose focus. It stays visible.<br>5. <b>onStop( ):</b> called when the activity is no longer visible to the user.<br>6. <b>onRestart( ):</b> called after the activity was stopped, before it starts again.<br>7. <b>onDestroy( ):</b> called before the activity is destroyed, because the user ended the app or the OS needs memory.<br><b>Killable state:</b> a state in which the system can terminate the activity when memory resources become critically low.<br><b>Killable states:</b> onPause, onStop and onDestroy.<br><b>The one used to save: onPause( ).</b> It is the only one that is guaranteed to be given a chance to complete before the process is killed, so any pending data is saved in it. (L2, Activity Lifecycle Methods and Killable Methods)"
      },
      {
       "type": "written",
       "q": "c- Describe and show by figure the difference between bound and unbound services. (8 marks)",
       "ans": "<b>Bound service:</b> allows components of the application, such as an activity, to bind themselves to it with <code>bindService( )</code>. It works as a server and the components are its clients: they send requests and receive results. More than one component can bind at a time. It runs only while at least one is bound, and it is destroyed when all of them unbind.<br><b>Unbound (started) service:</b> it is not bound to any component and does its work independently. It starts with <code>startService( )</code> and stops with <code>stopSelf( )</code> or <code>stopService( )</code>. It can be a <b>foreground</b> service, which shows a notification that the user can interact with, or a <b>background</b> service, which does not notify the user.<br><b>Unbounded (started) service:</b><pre>Call to startService( )\n        |\n    onCreate( )\n        |\n onStartCommand( )\n        |\n  Service running\n        |  (stopped by itself\n        |   or by a client)\n    onDestroy( )\n        |\nService shut down</pre><b>Bounded service:</b><pre>Call to bindService( )\n        |\n    onCreate( )\n        |\n     onBind( )\n        |\nClients are bound to service\n        |  (all clients unbind:\n        |   unbindService( ))\n    onUnbind( )\n        |\n    onDestroy( )\n        |\nService shut down</pre>(L6, Types of Services and Service Lifecycle)"
      },
      {
       "type": "written",
       "q": "d- What is intent? What is the purpose of using intents? Describe types of intents. (8 marks)",
       "ans": "<b>Intent:</b> the message that is passed between components such as activities, content providers, broadcast receivers and services.<br><b>Purpose:</b><br>1. <b>Start an activity:</b> pass the intent to <code>startActivity( )</code>.<br>2. <b>Start a service:</b> pass it to <code>startService( )</code>.<br>3. <b>Deliver a broadcast:</b> pass it to <code>sendBroadcast( )</code>, for example to tell the apps that the battery is low.<br><b>Types:</b><br><b>1. Explicit intent:</b> specifies the component to start by its class name. It is usually used inside your own app, because you know the class name.<pre>Intent i = new Intent(this,\n    SecondActivity.class);\nstartActivity(i);</pre><b>2. Implicit intent:</b> does not specify the component. It gives the action and the data, and the system compares them with the <b>intent filters</b> in the manifest files of the apps. If several apps match, a dialog lets the user pick one.<pre>Intent intent =\n    new Intent(Intent.ACTION_VIEW);\nintent.setData(Uri.parse(\n    \"http://www.storename.com\"));\nstartActivity(intent);</pre>(L5, Types of Android Intents)"
      },
      {
       "type": "written",
       "q": "e- What is an Android manifest.xml file? What is its importance? (8 marks)",
       "ans": "<b>What it is:</b> an XML file that every Android application must have, with precisely the name <code>AndroidManifest.xml</code>, in its root directory. It presents the essential information about the application to the Android system.<br><b>Importance:</b><br>1. It names the Java <b>package</b> of the application, which is its unique identifier.<br>2. It describes the <b>components</b>: activities, services, broadcast receivers and content providers.<br>3. It names the <b>classes</b> that implement the components and publishes their capabilities (for example which intents they can handle).<br>4. It declares the <b>permissions</b> that the application needs to reach protected parts of the API and other applications.<br>5. It declares the permissions that <b>others</b> must have to interact with its components.<br>6. It lists the <b>libraries</b> that the application must be linked with, such as the Google Maps library.<br>7. It states the required <b>hardware features</b>, such as a camera with autofocus.<br>(L1, Android Manifest xml File)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · Flutter syllabus",
   "meta": "Second Term · 2 hours · 60 marks · CS207 · Dr. Hatem Keshk, Dr. Lamiaa Hassaan",
   "note": "This paper is from the older syllabus (Flutter and Dart), before the lectures changed to native Android. Transcribed from photos of the two pages; every line is readable. No official answer key was found. The copy has pen marks of unknown origin on the choices; they agree with our answers. The figure of code question 3 is described in words. The two pure Dart programs were run; the results of the widgets are taken from the lecture slides.",
   "sections": [
    {
     "title": "Question 1 · Answer the following questions",
     "marks": "20 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "1- What's Mobile Application Development Process? (5 marks)",
       "ans": "The process has five stages:<br>1. <b>Initiation:</b> the project moves from the sales team to the technical team. They hold the kick off with the client to understand the requirements.<br>2. <b>Design:</b> process flow chart, wireframes (the elements on each screen), storyboard (images, icons, colors, theme), architecture design and test planning.<br>3. <b>Development:</b> <b>prototype</b> (proof of concept, only core functions), <b>alpha</b> (core functions coded, not fully tested, major bugs present), <b>beta</b> (most functions complete, light testing and bug fixing), <b>release candidate</b> (all complete and tested).<br>4. <b>Testing (acceptance):</b> the final build is tested early and often on actual devices, and then the final release is made available to the users.<br>5. <b>Support:</b> customer services after the release: installation, training, troubleshooting, maintenance and upgrading.<br>(L9, older slides, Mobile Application Development Process)"
      },
      {
       "type": "written",
       "q": "2- Compare between Native and Web-based mobile app? (5 marks)",
       "ans": "<b>1. Definition</b><br>Native app: Built for a specific platform such as iPhone or Android, with its code libraries.<br>Web based app: Hosted on the web and opened from a mobile browser, normally with HTML5.<br><b>2. Speed and hardware</b><br>Native app: Faster, and can access the hardware (GPS, camera).<br>Web based app: Limited access to the features of the device.<br><b>3. Cost</b><br>Native app: More expensive to develop and maintain for several platforms.<br>Web based app: Easier to maintain, one common code base for all platforms.<br><b>4. Getting it</b><br>Native app: Downloaded easily from the App Store.<br>Web based app: No store needed, but harder to discover because it is not listed there.<br><b>5. Updates</b><br>Native app: Slow, developers cannot iterate quickly.<br>Web based app: Released and updated much faster, no approval is needed.<br><b>6. Security</b><br>Native app: Goes through an approval process, so users trust it more.<br>Web based app: No approval process, so users are not sure of its security.<br><b>7. Other points</b><br>Native app: Developers get tools and SDKs, but the app can be lost among the many apps in the stores.<br>Web based app: Users do not visit a store to download or update, but supporting many browsers can be expensive.<br>(L9, older slides, Native VS Mobile Web Apps)"
      },
      {
       "type": "written",
       "q": "3- What's the Advantage and Disadvantage of Flutter? (5 marks)",
       "ans": "<b>Advantages:</b><br>1. <b>High performance:</b> the code is compiled to machine code.<br>2. <b>Immediate updates:</b> hot reload shows a change at once without losing the state.<br>3. <b>Custom widgets</b> for quick UI coding.<br>4. <b>Mild learning curve:</b> Dart is easy for anyone who knows Java or JavaScript.<br>It is also open source and uses one codebase for many platforms.<br><b>Disadvantages:</b><br>1. <b>Large file sizes</b> of the applications.<br>2. <b>Lack of third-party libraries.</b><br>3. <b>Issues with iOS.</b><br>(L10, Flutter Pros and Cons)"
      },
      {
       "type": "written",
       "q": "4- Dart has two different runtime modes, Describe both of them? (5 marks)",
       "ans": "<b>1. Production mode:</b> the <b>default</b> runtime mode of a Dart program. It is optimized for speed and it ignores assert statements and static types. The finished app is deployed in it.<br><b>2. Checked mode:</b> a developer-friendly mode that helps to catch some type errors during run time. For example, if you assign a non-number to a variable declared as <code>num</code>, checked mode throws an exception. Developing and debugging are done in it.<br>(L10, Dart Modes) These are the modes of Dart 1, as in the slides. Current Dart always checks the types ‡."
      }
     ]
    },
    {
     "title": "Question 2 · Choose the correct answer",
     "marks": "20 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "A mobile application is a .... designed to run on smartphones.",
       "o": [
        "Software application",
        "System software",
        "Operating system",
        "Compiler"
       ],
       "a": 0,
       "why": "The slide definition: a mobile application is a <b>software application</b> designed to run on smartphones, tablet computers and other mobile devices. (L9, older slides, Mobile App Development)",
       "ow": [
        null,
        "System software runs the device itself, such as drivers. A mobile app serves the user instead.",
        "The operating system is Android or iOS. The app is installed on top of it.",
        "A compiler translates source code. It is a tool of the developer, not the app itself."
       ]
      },
      {
       "type": "mcq",
       "q": ".... is a programming language designed for client development developed by Google.",
       "o": [
        "Flutter",
        "Java",
        "Dart",
        "Swift"
       ],
       "a": 2,
       "why": "<b>Dart</b> is the programming language developed by Google that Flutter uses as its main language. (L10, About Dart)",
       "ow": [
        "Flutter is the framework, not a language. Its code is written in Dart.",
        "Java was not developed by Google. It is the language of the native Android lectures.",
        null,
        "Swift belongs to Apple and is used for iOS applications."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of the Dart compiler?",
       "o": [
        "Automatically import packages in a Dart project.",
        "Generate the user interface for Flutter applications.",
        "Convert Dart code into machine code that can run on various platforms.",
        "Debug the Dart code while developing."
       ],
       "a": 2,
       "why": "Dart compiles to ARM and x64 <b>machine code</b> for mobile, desktop and backend, or to JavaScript for the web. (L10, Benefits of Dart: Fast on all platforms)",
       "ow": [
        "Packages are imported by the programmer with the import statement, not by the compiler.",
        "The interface is written by the programmer as widgets. The compiler does not design it.",
        null,
        "Finding errors while running is the job of a debugger and of checked mode, not of the compiler."
       ]
      },
      {
       "type": "mcq",
       "q": "What are functions in programming?",
       "o": [
        "A data container.",
        "A sequence of instructions that perform a specific task.",
        "A tool to compile code.",
        "A method to create user interfaces."
       ],
       "a": 1,
       "why": "A function groups a <b>sequence of instructions</b> under one name to perform a specific task, and it can be called many times. (L10, Dart functions)",
       "ow": [
        "A data container is a variable or a collection such as a list.",
        null,
        "The tool that compiles code is the compiler, a separate program.",
        "Interfaces in Flutter are built with widgets. Functions are general and do any task."
       ]
      },
      {
       "type": "mcq",
       "q": "How do you import a package in a Dart file?",
       "o": [
        "use \"package_name\";",
        "include \"package_name\";",
        "import \"package_name\";",
        "require \"package_name\";"
       ],
       "a": 2,
       "why": "Dart uses the keyword <code>import</code>, for example <code>import 'package:flutter/material.dart';</code>, the first line of every Flutter app in the labs. (L10)",
       "ow": [
        "The word use is not a Dart keyword. Other languages, such as PHP, import with it.",
        "The word include belongs to C and C++, where it is written with a hash sign.",
        null,
        "The word require belongs to JavaScript (Node) and PHP, not to Dart."
       ]
      },
      {
       "type": "mcq",
       "q": "Which open-source framework creates native apps through cross-platform development?",
       "o": [
        "Flutter",
        "JavaScript",
        "TypeScript",
        "OpenScript"
       ],
       "a": 0,
       "why": "<b>Flutter</b> is an open source framework by Google for building natively compiled, multi-platform applications from a single codebase. (L10, What is Flutter?)",
       "ow": [
        null,
        "JavaScript is a programming language for the web. It is not a framework.",
        "TypeScript is a language built on JavaScript. It is not a framework either.",
        "OpenScript is not a mobile framework, and it does not appear in the slides."
       ]
      },
      {
       "type": "mcq",
       "q": "Mobile application development is unique because of ....",
       "o": [
        "Hardware restrictions",
        "Software restrictions",
        "Development environments",
        "Delivery restrictions"
       ],
       "a": 0,
       "why": "A mobile device has a small screen, a limited battery, changing connectivity and sensors such as GPS, which a normal computer program does not have to handle. The book explains these <b>hardware</b> issues in chapter 1. (L9, Design Issues) No slide states this sentence, and the marks on different copies disagree, so ask the doctors if it matters.",
       "ow": [
        null,
        "Software limits exist for every kind of program. They are not what makes mobile work special.",
        "Every kind of software has its own development environment, such as Android Studio or Visual Studio.",
        "Delivery through a store is easy for the user. The slides do not name it as the unique restriction."
       ]
      },
      {
       "type": "mcq",
       "q": "Invisible container that manages positions/sizes of widgets is ....",
       "o": [
        "Activity",
        "View",
        "Layout",
        "Event"
       ],
       "a": 2,
       "why": "This is the slide definition of a <b>layout</b>: an invisible container that manages the positions and sizes of widgets. (L9, Android terminology; the same idea is in L3)",
       "ow": [
        "An activity is a single screen of the app. It is visible, and it holds the layout.",
        "A view is any item that appears on the screen, so it is not invisible.",
        null,
        "An event is an action such as a click or typing. It contains nothing."
       ]
      },
      {
       "type": "mcq",
       "q": ".... component allows us to specify the distance between widgets on the screen:",
       "o": [
        "Table",
        "AppBar",
        "SizedBox",
        "Safe area"
       ],
       "a": 2,
       "why": "A <b>SizedBox</b> with a height or a width puts an empty space between the widgets of a Column or a Row. (L10, lab widgets table)",
       "ow": [
        "A table arranges children in rows and columns. It is not used as a gap between two widgets.",
        "The AppBar is the bar at the top of the page, with the title and the actions.",
        null,
        "SafeArea keeps the content away from the notch and the system bars, not from other widgets ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "In Flutter, which of the following is used as identifiers for widgets, elements, and semantic nodes?",
       "o": [
        "Buttons",
        "Widgets",
        "Keys",
        "Streams"
       ],
       "a": 2,
       "why": "A <b>Key</b> is an identifier for widgets, elements and semantics nodes. It helps Flutter to know which widget is which when the tree is rebuilt ‡. The slides do not explain keys.",
       "ow": [
        "Buttons are visible widgets that the user presses. They identify nothing.",
        "Widgets are the things that need an identifier, so they are not the identifier.",
        null,
        "Streams deliver a sequence of asynchronous data. They are not identifiers."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of the Scaffold widget in Flutter?",
       "o": [
        "To create a new widget",
        "To provide a set of material design widgets",
        "To provide a layout for the application's pages",
        "To manage the state of the application"
       ],
       "a": 2,
       "why": "A <b>Scaffold</b> is the basic structure of a page: appBar, body, floatingActionButton, bottomNavigationBar and drawer. (L10, Scaffold)",
       "ow": [
        "You create a new widget by writing a class that extends StatelessWidget or StatefulWidget.",
        "The set of material widgets comes from the material library. Scaffold only arranges the page with places for them.",
        null,
        "State is managed by a StatefulWidget and its setState( ), not by Scaffold."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of these functions contain the code which houses the widgets of your app?",
       "o": [
        "debug( )",
        "runApp( )",
        "build( )",
        "None of the above"
       ],
       "a": 2,
       "why": "<code>build(BuildContext context)</code> returns the widget tree, so the widgets of the app are written inside it. (L10, Hello World and Stateless Widget)",
       "ow": [
        "There is no debug( ) function that holds the widgets of a Flutter app.",
        "runApp( ) only starts the app and receives the first widget. The tree is written in build( ).",
        null,
        "build( ) is exactly this function, so 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following widgets are used for layout?",
       "o": [
        "Text",
        "Column",
        "Expanded",
        "Image"
       ],
       "a": 1,
       "why": "The slide 'Widgets for layouting' lists Container, Center, <b>Column</b>, Row and SingleChildScrollView. (L10) Expanded also helps inside a Row or a Column, but it is not in that list, so Column is the expected answer.",
       "ow": [
        "Text is in the list of visible widgets: it displays a string and arranges nothing.",
        null,
        "Expanded only stretches one child inside a Row or Column. It is not in the layout list of the slide.",
        "Image is in the list of visible widgets: it displays a picture and arranges nothing."
       ]
      },
      {
       "type": "mcq",
       "q": "What is a \"widget\" in Flutter?",
       "o": [
        "A graphical user interface element",
        "A database management tool",
        "A web development framework",
        "A cloud service."
       ],
       "a": 0,
       "why": "In Flutter everything on the screen is a <b>widget</b>: the screen, a section of it, and even a tiny part of it. (L10, Everything is a widget)",
       "ow": [
        null,
        "A widget draws a part of the screen. It does not manage a database.",
        "The framework is Flutter itself. A widget is one building block inside it.",
        "A cloud service runs on remote servers. A widget is a part of the app on the phone."
       ]
      },
      {
       "type": "mcq",
       "q": "Which widget is used to create a button in Flutter?",
       "o": [
        "Button",
        "Raised Button",
        "Flat Button",
        "All of the above"
       ],
       "a": 3,
       "why": "The slides teach <b>RaisedButton</b> and name <b>FlatButton</b> as another type, so two choices are right and 'all' is the only choice that includes both. (L10, RaisedButton) There is no widget called just Button, and new versions use ElevatedButton and TextButton instead ‡.",
       "ow": [
        "It is only the general name. Alone it leaves out the two types that the slides teach.",
        "It is a real button in the slides, but Flat Button is one too, so this is not complete.",
        "It is a real button in the slides, but Raised Button is one too, so this is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of the Scaffold widget in Flutter?",
       "o": [
        "To create a drawer menu",
        "To define the app's color scheme",
        "To implement the app's structure and layout",
        "To manage user authentication"
       ],
       "a": 2,
       "why": "A <b>Scaffold</b> gives the page its basic structure: appBar, body, floatingActionButton, bottomNavigationBar and drawer. (L10, Scaffold)",
       "ow": [
        "The drawer is only one optional property of the Scaffold, not its purpose.",
        "Colors of the whole app are set with ThemeData in MaterialApp, not with Scaffold.",
        null,
        "Authentication is program logic. It has nothing to do with the structure of the page."
       ]
      },
      {
       "type": "mcq",
       "q": "Action that occurs when user interacts with widgets is ....",
       "o": [
        "Activity",
        "View",
        "Action bar",
        "Event"
       ],
       "a": 3,
       "why": "The slide definition: an <b>event</b> is an action that occurs when the user interacts with widgets, for example clicks, typing and scrolling. (L9, Android terminology)",
       "ow": [
        "An activity is a single screen of user interface, not something that occurs.",
        "A view is an item on the screen. The event happens to it, it is not the event.",
        "The action bar is a menu of common actions at the top of the app. The name is a trap.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which Flutter command is used to create a new Flutter project?",
       "o": [
        "flutter new",
        "flutter generate",
        "flutter create",
        "flutter start"
       ],
       "a": 2,
       "why": "The command is <code>flutter create project_name</code>, and then <code>flutter run</code> starts it. (L10, course book chapter 5)",
       "ow": [
        "Flutter has no 'new' command. Other tools use this word for the same job.",
        "Flutter has no command with this name to make a project.",
        null,
        "Flutter has no 'start' command. An existing project is started with flutter run."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of the Stateless Widget in Flutter?",
       "o": [
        "To build a widget tree based on the state of a future",
        "To manage the state of the application",
        "To create a new widget",
        "To build a widget tree that does not depend on any mutable state"
       ],
       "a": 3,
       "why": "A <b>stateless</b> widget is immutable: it cannot change its state while the app runs, so what it builds does not depend on mutable state. (L10, Stateless Widget)",
       "ow": [
        "Building from the state of a future is the job of FutureBuilder ‡, not of a stateless widget.",
        "A stateless widget has no state at all, so it cannot manage the state of the app.",
        "This is too general: every widget class creates a widget. It does not say what stateless means.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following widget allows us to refresh the screen?",
       "o": [
        "Stateless widgets",
        "Stateful widget",
        "Statebuild widget",
        "None of the above"
       ],
       "a": 1,
       "why": "A <b>stateful</b> widget stores variables (state) and rebuilds itself whenever the state changes, so the screen is refreshed. (L10, Stateful Widget)",
       "ow": [
        "A stateless widget is immutable and cannot be redrawn by itself while the app runs.",
        null,
        "There is no widget with this name in Flutter. It is an invented choice.",
        "The stateful widget does exactly this, so 'none' is wrong."
       ]
      }
     ]
    },
    {
     "title": "Question 3 · Solve / write the following code",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "1- Write a function in Dart called isEven that takes a number as an argument and returns True if the number is even, and False otherwise.",
       "ans": "<pre>bool isEven(int n) {\n  return n % 2 == 0;\n}\n\nvoid main() {\n  print(isEven(4));   // true\n  print(isEven(7));   // false\n}</pre>The remainder of dividing an even number by 2 is 0, so the comparison itself is the result. The short form is <code>bool isEven(int n) =&gt; n % 2 == 0;</code> (L10, Dart functions)"
      },
      {
       "type": "written",
       "q": "2- Write a Dart program to create a class Laptop with properties [id, name, ram] and create 3 objects of it and print all details.",
       "ans": "<pre>class Laptop {\n  int id;\n  String name;\n  int ram;\n\n  Laptop(this.id, this.name, this.ram);\n\n  void display() {\n    print('ID: $id');\n    print('Name: $name');\n    print('RAM: $ram GB');\n  }\n}\n\nvoid main() {\n  Laptop l1 = Laptop(1, 'Dell', 8);\n  Laptop l2 = Laptop(2, 'HP', 16);\n  Laptop l3 = Laptop(3, 'Lenovo', 32);\n\n  l1.display();\n  l2.display();\n  l3.display();\n}</pre><b>Output:</b><pre>ID: 1\nName: Dell\nRAM: 8 GB\nID: 2\nName: HP\nRAM: 16 GB\nID: 3\nName: Lenovo\nRAM: 32 GB</pre>(L10, Dart classes and objects)"
      },
      {
       "type": "written",
       "q": "3- Write the code of these widgets only. (The figure shows a phone screen with the text \"Hello World\" in the center, and a round button with a + sign at the bottom right. An arrow points to each of the two.)",
       "ans": "<b>The text in the center:</b><pre>Center(\n  child: Text('Hello World'),\n),</pre><b>The floating action button:</b><pre>floatingActionButton:\n    FloatingActionButton(\n  onPressed: () {\n    // Add your onPressed code here!\n  },\n  child: Icon(Icons.add),\n),</pre>In a complete page both are properties of the Scaffold: the Center is the <code>body</code>. The question asks for the widgets only, so the rest of the app is not needed. (L10, Center and Floating Action Button)"
      },
      {
       "type": "written",
       "q": "4- Write the result of the given code:<pre>Row(\n  children: &lt;Widget&gt;[\n    Expanded(\n      child: Text(\n        'Deliver features faster',\n        textAlign: TextAlign.center),\n    ),\n    Expanded(\n      child: Text(\n        'Craft beautiful UIs',\n        textAlign: TextAlign.center),\n    ),\n    Expanded(\n      child: FittedBox(\n        fit: BoxFit.contain,\n        child: const FlutterLogo(),\n      ),\n    ),\n  ],\n)</pre>",
       "ans": "One <b>horizontal row</b> with three parts of equal width:<pre>Deliver features|Craft beautiful UIs|Flutter\n     faster     |                   |  logo</pre><br>1. The text 'Deliver features faster', centered in its part. In the picture of the slide it takes <b>two lines</b>: 'Deliver features', then 'faster'.<br>2. The text 'Craft beautiful UIs', centered in its part, on <b>one line</b>.<br>3. The Flutter logo, scaled by FittedBox to fill the width of its part without being cut, so it is the tallest of the three. The two texts stand at the middle of its height.<br><b>Why:</b> Row displays its children in a horizontal array, and each <code>Expanded</code> takes an equal share of the width. A text that is wider than its part wraps to a new line, so the line breaks depend on the width of the screen ‡. (L10, Row)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Flutter syllabus",
   "meta": "Second Term · 1 hour · 20 marks · CS207 · Dr. Hatem Keshk",
   "note": "Forms A and B have the same 20 questions in a different order, so they are one exam here, in the order of Form B. It is from the older syllabus (Flutter and Dart), before the lectures changed to native Android. Every line is readable. No official answer key was found; the pen marks on the two copies are of unknown origin and disagree only on question 13.",
   "sections": [
    {
     "title": "Choose the correct answer",
     "marks": "20 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": ".... is a programming language designed for client development developed by Google.",
       "o": [
        "Flutter",
        "Java",
        "Dart",
        "Swift"
       ],
       "a": 2,
       "why": "<b>Dart</b> is the programming language developed by Google that Flutter uses as its main language. (L10, About Dart)",
       "ow": [
        "Flutter is the framework, not a language. Its code is written in Dart.",
        "Java was not developed by Google. It is the language of the native Android lectures.",
        null,
        "Swift belongs to Apple and is used for iOS applications."
       ]
      },
      {
       "type": "mcq",
       "q": "A mobile application is a .... designed to run on smartphones.",
       "o": [
        "Software application",
        "System software",
        "Operating system",
        "Compiler"
       ],
       "a": 0,
       "why": "The slide definition: a mobile application is a <b>software application</b> designed to run on smartphones, tablet computers and other mobile devices. (L9, older slides, Mobile App Development)",
       "ow": [
        null,
        "System software runs the device itself, such as drivers. A mobile app serves the user instead.",
        "The operating system is Android or iOS. The app is installed on top of it.",
        "A compiler translates source code. It is a tool of the developer, not the app itself."
       ]
      },
      {
       "type": "mcq",
       "q": "Which language type is used for hybrid apps?",
       "o": [
        "A language specific to each supported platform",
        "A language focused on client-side technologies that can be accessed from any device",
        "A language wrapped in a platform-specific shell",
        "None of the above"
       ],
       "a": 2,
       "why": "A hybrid app is a web app (embedded HTML) <b>wrapped inside a thin native container</b>, so its code runs in a platform-specific shell. (L9, Hybrid Apps; book 1.3)",
       "ow": [
        "A language for each platform, such as Swift or Java, describes the native apps.",
        "Client-side technologies opened from any device describe the web apps, which run in the browser.",
        null,
        "The third choice matches the definition of hybrid apps, so 'none' is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Which is the most widely used legacy mobile app programming language?",
       "o": [
        "Python",
        "Java",
        "Objective-C",
        "Kotlin"
       ],
       "a": 1,
       "why": "<b>Java</b> is the original language of Android, the most used mobile system, so it is the most widely used legacy language ‡. The slides list Java for Android and Objective-C for iPhone. (L9, Native App Development Platforms)",
       "ow": [
        "Python is hardly used to write mobile apps, and the slides never list it for them.",
        null,
        "Objective-C is also a legacy language, but only for the iPhone, which has a smaller share.",
        "Kotlin is the newer language of Android, so it is not a legacy one."
       ]
      },
      {
       "type": "mcq",
       "q": "Which web app language provides the best support for multimedia?",
       "o": [
        "JavaScript",
        "CSS",
        "C++",
        "HTML5"
       ],
       "a": 3,
       "why": "<b>HTML5</b> added the audio, video and canvas elements, so multimedia works in the browser without plugins ‡. The slides say that web based apps normally use HTML5. (L9, Native VS Mobile Web Apps)",
       "ow": [
        "JavaScript adds behavior and logic to the page. The media elements come from HTML5.",
        "CSS controls the style and the look of the page. It does not play audio or video.",
        "C++ is not a web app language. It is used for native programs.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What are the advantages of mobile application development platforms?",
       "o": [
        "They don't require developers to learn a new coding language",
        "They simplify the development process with point-and-click and drag-and-drop operations",
        "They require fewer resources to create mobile apps",
        "All of the above"
       ],
       "a": 3,
       "why": "Development platforms, such as PhoneGap and Sencha Touch in the slides, let developers reuse what they know, build faster with visual tools and spend less, so all three are advantages ‡. (L9, Mobile app development platforms)",
       "ow": [
        "This is a real advantage, but the other two are real as well, so it is not complete.",
        "This is a real advantage, but the other two are real as well, so it is not enough alone.",
        "This is a real advantage, but the first two are real as well, so it is not the full answer.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Invisible container that manages positions/sizes of widgets is ....",
       "o": [
        "Activity",
        "View",
        "Layout",
        "Event"
       ],
       "a": 2,
       "why": "This is the slide definition of a <b>layout</b>: an invisible container that manages the positions and sizes of widgets. (L9, Android terminology; the same idea is in L3)",
       "ow": [
        "An activity is a single screen of the app. It is visible, and it holds the layout.",
        "A view is any item that appears on the screen, so it is not invisible.",
        null,
        "An event is an action such as a click or typing. It contains nothing."
       ]
      },
      {
       "type": "mcq",
       "q": "Which apps are built for a specific platform or device and cannot be created with just any programming language?",
       "o": [
        "Native apps",
        "Web-based apps",
        "Hybrid apps",
        "Cross-platform apps"
       ],
       "a": 0,
       "why": "A <b>native</b> app is built for a specific platform with its own language, tools and code libraries, such as Java for Android or Objective-C for iPhone. (L9, Native VS Mobile Web Apps)",
       "ow": [
        null,
        "Web-based apps run in the browser of any device and use HTML5, CSS and JavaScript.",
        "Hybrid apps are built once with web languages and run on Android and iOS.",
        "Cross-platform apps are built for several platforms from one codebase, the opposite of the question."
       ]
      },
      {
       "type": "mcq",
       "q": "Which open-source framework creates native apps through cross-platform development?",
       "o": [
        "Flutter",
        "JavaScript",
        "TypeScript",
        "OpenScript"
       ],
       "a": 0,
       "why": "<b>Flutter</b> is an open source framework by Google for building natively compiled, multi-platform applications from a single codebase. (L10, What is Flutter?)",
       "ow": [
        null,
        "JavaScript is a programming language for the web. It is not a framework.",
        "TypeScript is a language built on JavaScript. It is not a framework either.",
        "OpenScript is not a mobile framework, and it does not appear in the slides."
       ]
      },
      {
       "type": "mcq",
       "q": "Which widget is used to display an image in Flutter?",
       "o": [
        "ImageField",
        "ImageWidget",
        "Image",
        "ImageView"
       ],
       "a": 2,
       "why": "The widget is called <code>Image</code>. It shows a picture from a URL (NetworkImage) or from the assets folder of the app. (L10, Image)",
       "ow": [
        "Flutter has no widget with this name. TextFormField is the one for typing text.",
        "Flutter has no widget with this name, although Image is itself a widget.",
        null,
        "ImageView is the widget of native Android (L4), not of Flutter."
       ]
      },
      {
       "type": "mcq",
       "q": ".... is an open-source framework developed by Google.",
       "o": [
        "Dart",
        "Flutter",
        "Java",
        "Kotlin"
       ],
       "a": 1,
       "why": "<b>Flutter</b> is an open source UI framework by Google. (L10, What is Flutter?)",
       "ow": [
        "Dart is also from Google and open source, but it is a programming language, not a framework.",
        null,
        "Java is a programming language, and it was not developed by Google.",
        "Kotlin is a programming language made by JetBrains ‡, not a framework."
       ]
      },
      {
       "type": "mcq",
       "q": "Action that occurs when user interacts with widgets is ....",
       "o": [
        "Activity",
        "View",
        "Action bar",
        "Event"
       ],
       "a": 3,
       "why": "The slide definition: an <b>event</b> is an action that occurs when the user interacts with widgets, for example clicks, typing and scrolling. (L9, Android terminology)",
       "ow": [
        "An activity is a single screen of user interface, not something that occurs.",
        "A view is an item on the screen. The event happens to it, it is not the event.",
        "The action bar is a menu of common actions at the top of the app. The name is a trap.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Mobile application development is unique because of ....",
       "o": [
        "Hardware restrictions",
        "Software restrictions",
        "Development environments",
        "Delivery restrictions"
       ],
       "a": 0,
       "why": "A mobile device has a small screen, a limited battery, changing connectivity and sensors such as GPS, which a normal computer program does not have to handle. The book explains these <b>hardware</b> issues in chapter 1. (L9, Design Issues) No slide states this sentence, and the marks on different copies disagree, so ask the doctors if it matters.",
       "ow": [
        null,
        "Software limits exist for every kind of program. They are not what makes mobile work special.",
        "Every kind of software has its own development environment, such as Android Studio or Visual Studio.",
        "Delivery through a store is easy for the user. The slides do not name it as the unique restriction."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is NOT a mobile application category?",
       "o": [
        "Hybrid",
        "Web-based",
        "Android",
        "Native"
       ],
       "a": 2,
       "why": "The three categories (types) are native, web-based and hybrid. <b>Android</b> is an operating system, a platform on which the apps run. (L9, Types of Mobile Applications)",
       "ow": [
        "Hybrid is a real type: a web app inside a native container.",
        "Web-based is a real type: it opens in the browser of the phone.",
        null,
        "Native is a real type: it is built for one specific platform."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of the runApp( ) function in Flutter?",
       "o": [
        "To start the Flutter application",
        "To define the layout of the user interface",
        "To handle user input",
        "To manage the state of the application"
       ],
       "a": 0,
       "why": "<code>main( )</code> calls <code>runApp( )</code>, which receives the first widget and <b>starts the app</b> with it on the screen. (L10, Structure of a Flutter app)",
       "ow": [
        null,
        "The layout is defined inside build( ) with widgets such as Scaffold, Row and Column.",
        "User input is handled by widgets with callbacks such as onPressed and onChanged.",
        "State is managed by a StatefulWidget with setState( ), after the app has started."
       ]
      },
      {
       "type": "mcq",
       "q": "Which widget is used to create a button in Flutter?",
       "o": [
        "Button",
        "Raised Button",
        "Flat Button",
        "All of the above"
       ],
       "a": 3,
       "why": "The slides teach <b>RaisedButton</b> and name <b>FlatButton</b> as another type, so two choices are right and 'all' is the only choice that includes both. (L10, RaisedButton) There is no widget called just Button, and new versions use ElevatedButton and TextButton instead ‡.",
       "ow": [
        "It is only the general name. Alone it leaves out the two types that the slides teach.",
        "It is a real button in the slides, but Flat Button is one too, so this is not complete.",
        "It is a real button in the slides, but Raised Button is one too, so this is not complete.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a characteristic of mobile applications?",
       "o": [
        "Run on handheld devices",
        "Are specific to particular hardware",
        "Are available in large numbers",
        "All of the answers are correct."
       ],
       "a": 3,
       "why": "Mobile apps run on handheld devices, a native app is built for a particular platform and its hardware, and the stores have more than a million apps each. All three are true. (L9, older slides, platforms and native apps)",
       "ow": [
        "This is true, but the other two statements are true as well, so it is not complete.",
        "This is true for native apps, but the other two are true as well, so it is not enough alone.",
        "This is true, the stores hold over a million apps, but the first two are true as well.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of the Scaffold widget in Flutter?",
       "o": [
        "To create a new widget",
        "To provide a set of material design widgets",
        "To provide a layout for the application's pages",
        "To manage the state of the application"
       ],
       "a": 2,
       "why": "A <b>Scaffold</b> is the basic structure of a page: appBar, body, floatingActionButton, bottomNavigationBar and drawer. (L10, Scaffold)",
       "ow": [
        "You create a new widget by writing a class that extends StatelessWidget or StatefulWidget.",
        "The set of material widgets comes from the material library. Scaffold only arranges the page with places for them.",
        null,
        "State is managed by a StatefulWidget and its setState( ), not by Scaffold."
       ]
      },
      {
       "type": "mcq",
       "q": "One of the following is not a benefit of Dart:",
       "o": [
        "Optimized for UI",
        "Productive development",
        "Fast on all platforms",
        "Drag and Drop option"
       ],
       "a": 3,
       "why": "The slide lists three benefits: optimized for UI, productive development and fast on all platforms. <b>Drag and drop</b> is a feature of visual tools, not of a language. (L10, Benefits of Dart)",
       "ow": [
        "It is the first benefit in the slide: a language specialized around the needs of user interfaces.",
        "It is the second benefit in the slide: hot reload shows the result instantly in the running app.",
        "It is the third benefit in the slide: Dart compiles to machine code, or to JavaScript for the web.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of the Stateless Widget in Flutter?",
       "o": [
        "To build a widget tree based on the state of a future",
        "To manage the state of the application",
        "To create a new widget",
        "To build a widget tree that does not depend on any mutable state"
       ],
       "a": 3,
       "why": "A <b>stateless</b> widget is immutable: it cannot change its state while the app runs, so what it builds does not depend on mutable state. (L10, Stateless Widget)",
       "ow": [
        "Building from the state of a future is the job of FutureBuilder ‡, not of a stateless widget.",
        "A stateless widget has no state at all, so it cannot manage the state of the app.",
        "This is too general: every widget class creates a widget. It does not say what stateless means.",
        null
       ]
      }
     ]
    }
   ]
  }
 ]
};
