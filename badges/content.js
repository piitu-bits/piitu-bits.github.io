// ═══════════════════════════════════════════════════════════════════════
// SE&MIT Badges — COURSE CONTENT (English, simplified for ESL students)
//
// This is the ONLY file you need to edit to add, remove, or modify a course.
// Everything content-related lives here: name, tags, competence label,
// preparatory reading (competences / sections / further-reading links),
// and every quiz question (theory block, options, answer, explanation).
//
// Source: merged and simplified from the full NTU "KhPI" SE&MIT curriculum
// (bachelor core courses F2/F3, master core courses F2/F3 + prof tracks,
// bachelor electives dvv_bak, and master electives dvv_mag). Parallel-track
// and multi-part courses (e.g. "Частина 1/2/3", or F2 vs F3 equivalents)
// were merged into a single course to avoid duplication and reduce load.
//
// competence field values:
//   "Bachelor" — core course from the bachelor curriculum (bak)
//   "Master"   — core course from the master curriculum (mag)
//   "Elective" — elective / selective course (dvv)
//
// Schema for one course:
// {
//   id:  <number>            unique, stable — used in URLs/certificates
//   name: <string>           displayed everywhere
//   competence: <string>     "Bachelor" | "Master" | "Elective"
//   tags: [<string>, ...]    short topic keywords, used in search + banners
//   reading: {
//     competences: [<string>, ...]      chips shown on the reading screen
//     sections: [{ heading, text }]     the intensive reading content
//     links: [{ label, url }]           further-reading links
//   },
//   questions: [
//     {
//       theory: { points: [<string>,...], code: <html-string-or-null> } | null
//       q: <string>              question text (\n allowed for code samples)
//       options: [<string>, ...]
//       answer: <number>         index into options[]
//       explain: <string>        shown after answering
//     }, ...
//   ]
// }
// ═══════════════════════════════════════════════════════════════════════

const COURSES = [
  {
    "id": 1,
    "name": "Programming Fundamentals",
    "competence": "Bachelor",
    "tags": [
      "C++",
      "variables",
      "loops"
    ],
    "reading": {
      "competences": [
        "Read and write simple C++ programs",
        "Understand variables, loops, and conditions",
        "Use functions to organise code",
        "Explain what a compiler does"
      ],
      "sections": [
        {
          "heading": "What happens when you run a program",
          "text": "A computer cannot read C++ directly. You write source code, then a compiler turns it into machine code — a list of instructions the CPU understands. A variable is a named box in memory that holds a value, like a number or a word. When you write \"int x = 5;\", you are telling the computer: make a box called x, and put 5 inside it. Later you can change what is inside the box, but the box keeps its name."
        },
        {
          "heading": "Making decisions and repeating actions",
          "text": "Programs become useful when they can choose between actions and repeat steps. An if statement checks a condition and runs code only when it is true. A loop (for or while) repeats a block of code until a condition stops it. A function is a named block of code you can reuse — instead of copying the same lines many times, you write them once and call the function whenever you need it."
        }
      ],
      "links": [
        {
          "label": "C++ variables — cppreference",
          "url": "https://en.cppreference.com/w/cpp/language/declarations"
        },
        {
          "label": "C++ tutorial — W3Schools",
          "url": "https://www.w3schools.com/cpp/"
        }
      ]
    },
    "questions": [
      {
        "q": "What does this code print?\n\nint x = 5;\nx = x + 3;\ncout << x;",
        "options": [
          "5",
          "8",
          "x + 3",
          "error"
        ],
        "answer": 1,
        "explain": "x starts at 5. The line x = x + 3 takes the current value of x (5), adds 3, and stores the result (8) back into x. So the program prints 8.",
        "theory": {
          "points": [
            "A variable holds one value at a time",
            "Assignment (=) replaces the old value with a new one",
            "The right side of = is calculated first, then stored in the variable on the left"
          ],
          "code": "<span class=\"tp\">int</span> x = <span class=\"nm\">5</span>;\nx = x + <span class=\"nm\">3</span>;  <span class=\"cm\">// x becomes 8</span>\ncout &lt;&lt; x;   <span class=\"cm\">// prints 8</span>"
        }
      },
      {
        "q": "Which loop keeps repeating as long as a condition stays true, and is best when you don't know in advance how many times you will repeat?",
        "options": [
          "for",
          "while",
          "if",
          "switch"
        ],
        "answer": 1,
        "explain": "A while loop checks its condition before each repeat and keeps going until the condition becomes false. It is the right choice when the number of repeats is not fixed in advance — for example, reading input until the user types \"stop\".",
        "theory": {
          "points": [
            "for loops are best when you know the exact number of repeats",
            "while loops are best when you repeat until something changes",
            "if is not a loop — it runs code once, only if a condition is true"
          ],
          "code": "<span class=\"kw\">int</span> count = <span class=\"nm\">0</span>;\n<span class=\"kw\">while</span> (count &lt; <span class=\"nm\">3</span>) {\n  cout &lt;&lt; count;\n  count = count + <span class=\"nm\">1</span>;\n}\n<span class=\"cm\">// prints 0 1 2</span>"
        }
      }
    ]
  },
  {
    "id": 2,
    "name": "Software Engineering and Computer Science Foundations",
    "competence": "Bachelor",
    "tags": [
      "SDLC",
      "requirements",
      "AI basics"
    ],
    "reading": {
      "competences": [
        "Name the stages of the software life cycle",
        "Explain why skipping a stage causes problems later",
        "Tell the difference between a rule-based program and a machine-learning model"
      ],
      "sections": [
        {
          "heading": "The software life cycle",
          "text": "Building software is not just writing code. A typical project moves through stages: gather requirements (what should the software do), design (how will it be built), implementation (writing the code), testing (checking it works), and maintenance (fixing and improving it after release). Skipping requirements or testing to save time usually costs more later, because mistakes found late are much harder and more expensive to fix than mistakes found early."
        },
        {
          "heading": "Two ways to make a computer 'smart'",
          "text": "A traditional program follows rules the programmer wrote by hand: if this happens, do that. A machine-learning model works differently — you give it many examples, and it learns its own rules from patterns in the data, without a programmer writing each rule directly. This is the core idea behind artificial intelligence: instead of programming every decision, you let the system learn decisions from data."
        }
      ],
      "links": [
        {
          "label": "Software development process — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Software_development_process"
        },
        {
          "label": "Machine learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Machine_learning"
        }
      ]
    },
    "questions": [
      {
        "q": "Put the software life cycle stages in the usual order.",
        "options": [
          "Requirements → Design → Implementation → Testing → Maintenance",
          "Implementation → Requirements → Testing → Design → Maintenance",
          "Testing → Requirements → Design → Implementation → Maintenance",
          "Maintenance → Design → Requirements → Testing → Implementation"
        ],
        "answer": 0,
        "explain": "You must know what to build (requirements) before you plan how to build it (design), then write the code (implementation), check it works (testing), and finally keep it running well after release (maintenance).",
        "theory": {
          "points": [
            "Requirements come first — you cannot design what you don't understand",
            "Testing happens before release, maintenance happens after",
            "Real projects often repeat these stages in short cycles instead of doing each one only once"
          ],
          "code": null
        }
      },
      {
        "q": "What is the main difference between a traditional program and a machine-learning model?",
        "options": [
          "A traditional program follows rules written by a person; a machine-learning model learns rules from data",
          "A traditional program is always faster",
          "A machine-learning model never makes mistakes",
          "There is no real difference"
        ],
        "answer": 0,
        "explain": "In a traditional program, a human writes every rule. In machine learning, the system is shown many examples and finds patterns itself, producing rules (a model) that were not written by hand.",
        "theory": {
          "points": [
            "Traditional programming: rules → program → answers",
            "Machine learning: data + answers → program learns the rules",
            "Both approaches can be combined in one real system"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 3,
    "name": "Computer Architecture and Operating Systems",
    "competence": "Bachelor",
    "tags": [
      "CPU",
      "OS",
      "Linux"
    ],
    "reading": {
      "competences": [
        "Describe the layers of a computer system",
        "Explain what an operating system does",
        "Tell the difference between a program and a process"
      ],
      "sections": [
        {
          "heading": "Layers of a computer system",
          "text": "A computer has hardware at the bottom (CPU, memory, disk), an operating system (OS) in the middle, and applications on top. The OS is the manager: it decides which program uses the CPU at each moment, keeps programs from overwriting each other's memory, and provides a common way for applications to access files, screens, and networks, so each application does not have to talk to the hardware directly."
        },
        {
          "heading": "Processes and multitasking",
          "text": "A program is a file sitting on disk, like an .exe. A process is that program while it is actually running, with its own memory and state. A computer can run many processes at once because the OS scheduler switches between them very quickly, giving each one a small slice of CPU time. This switching is so fast that it looks like everything is running at the same time, even on a single CPU core."
        }
      ],
      "links": [
        {
          "label": "Operating system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Operating_system"
        },
        {
          "label": "Process (computing) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Process_(computing)"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main job of an operating system?",
        "options": [
          "To manage hardware resources and give applications a common way to use them",
          "To write application code automatically",
          "To connect the computer to the internet only",
          "To replace the need for a CPU"
        ],
        "answer": 0,
        "explain": "The OS sits between hardware and applications. It manages the CPU, memory, storage, and devices, and offers services (like opening a file) so applications don't need to control the hardware directly.",
        "theory": {
          "points": [
            "Hardware → Operating System → Applications",
            "The OS scheduler decides which process gets the CPU next",
            "Linux, Windows, and macOS are all operating systems with the same basic job"
          ],
          "code": null
        }
      },
      {
        "q": "What is the difference between a program and a process?",
        "options": [
          "A process is a program that is currently running, with its own memory",
          "They are exactly the same thing",
          "A program can only run once, a process can run many times",
          "A process is stored on disk, a program is in memory"
        ],
        "answer": 0,
        "explain": "A program is inactive code sitting on disk. Once you launch it, the OS creates a process — a running instance of that program, with memory and CPU time allocated to it. You can start several processes from the same program.",
        "theory": {
          "points": [
            "Program = file on disk (not running)",
            "Process = program in execution, with its own memory space",
            "One program can create several processes at the same time"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 4,
    "name": "Algorithms and Data Structures",
    "competence": "Bachelor",
    "tags": [
      "sorting",
      "complexity",
      "structures"
    ],
    "reading": {
      "competences": [
        "Explain what Big-O notation measures",
        "Choose between an array, a linked list, and a hash table",
        "Describe how binary search works"
      ],
      "sections": [
        {
          "heading": "Big-O: how work grows with input size",
          "text": "Big-O notation describes how the running time of an algorithm grows as the input gets bigger — not how fast it runs on one specific computer. An algorithm that is O(n) does roughly twice the work for twice the input. An algorithm that is O(n²) does four times the work for twice the input. For small inputs the difference may not matter, but for large inputs an O(n log n) algorithm will always beat an O(n²) algorithm eventually, no matter how well the slower one is optimised."
        },
        {
          "heading": "Choosing the right data structure",
          "text": "An array stores items in a row in memory: reading any item is fast (O(1)), but inserting in the middle is slow because later items must shift. A linked list makes inserting fast but reading a specific item slow, because you must follow links one by one. A hash table gives very fast lookup on average by turning a key into a memory location directly, but it does not keep items in any particular order. There is no single 'best' structure — pick the one that matches how your program will use the data."
        }
      ],
      "links": [
        {
          "label": "Big O notation — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Big_O_notation"
        },
        {
          "label": "Binary search algorithm — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Binary_search_algorithm"
        }
      ]
    },
    "questions": [
      {
        "q": "Binary search finds a value in a sorted list of 1,000,000 items in roughly how many steps?",
        "options": [
          "1,000,000",
          "500,000",
          "About 20",
          "1,000"
        ],
        "answer": 2,
        "explain": "Binary search is O(log n): each step cuts the search space in half. log2(1,000,000) is about 20, so binary search needs roughly 20 comparisons instead of checking every item one by one.",
        "theory": {
          "points": [
            "Binary search requires the list to be sorted first",
            "Each comparison eliminates half of the remaining items",
            "O(log n) grows very slowly, which is why binary search scales so well"
          ],
          "code": "<span class=\"cm\">// Binary search idea</span>\n<span class=\"kw\">while</span> (low &lt;= high) {\n  mid = (low + high) / <span class=\"nm\">2</span>;\n  <span class=\"kw\">if</span> (arr[mid] == target) <span class=\"kw\">return</span> mid;\n  <span class=\"kw\">else if</span> (arr[mid] &lt; target) low = mid + <span class=\"nm\">1</span>;\n  <span class=\"kw\">else</span> high = mid - <span class=\"nm\">1</span>;\n}"
        }
      },
      {
        "q": "You need a structure where you very often look up a value by a unique key (like a username), and order does not matter. Which is the best choice?",
        "options": [
          "Array",
          "Linked list",
          "Hash table",
          "None of these work"
        ],
        "answer": 2,
        "explain": "A hash table gives fast average lookup by key (close to O(1)) because it computes where to store or find a value directly from the key, instead of scanning through items one by one.",
        "theory": {
          "points": [
            "Array: fast lookup by position, slow insert in the middle",
            "Linked list: fast insert/remove, slow lookup by position",
            "Hash table: fast lookup by key, no guaranteed order"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 5,
    "name": "Discrete and Computational Mathematics",
    "competence": "Bachelor",
    "tags": [
      "logic",
      "sets",
      "linear algebra"
    ],
    "reading": {
      "competences": [
        "Use basic set notation",
        "Explain what a matrix is and why computing uses matrices",
        "Understand simple logical statements (AND, OR, NOT)"
      ],
      "sections": [
        {
          "heading": "Sets and logic — the language behind algorithms",
          "text": "A set is simply a collection of distinct items, written like {1, 2, 3}. Computer science uses sets to describe groups of possible values or solutions. Logic uses AND, OR, and NOT to combine true/false statements — the same logic that appears in every 'if' statement in code. Understanding sets and logic clearly makes it much easier to read formal definitions in algorithms, databases, and AI."
        },
        {
          "heading": "Why matrices matter for computing",
          "text": "A matrix is a grid of numbers arranged in rows and columns. Matrices are used to represent many things in computing: images (a grid of pixel values), transformations in graphics, and the weights inside a neural network. Multiplying matrices combines information from two grids into one, which is exactly how a neural network layer processes data — this is why linear algebra is a required foundation for AI and computer graphics."
        }
      ],
      "links": [
        {
          "label": "Set (mathematics) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Set_(mathematics)"
        },
        {
          "label": "Matrix (mathematics) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Matrix_(mathematics)"
        }
      ]
    },
    "questions": [
      {
        "q": "If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∩ B (the intersection)?",
        "options": [
          "{1, 2, 3, 4}",
          "{2, 3}",
          "{1, 4}",
          "{}"
        ],
        "answer": 1,
        "explain": "Intersection (∩) means the items that appear in BOTH sets. 2 and 3 appear in both A and B, so A ∩ B = {2, 3}.",
        "theory": {
          "points": [
            "Union (∪) = everything from both sets, no repeats",
            "Intersection (∩) = only the items shared by both sets",
            "These operations appear directly in database queries (JOIN, WHERE)"
          ],
          "code": null
        }
      },
      {
        "q": "Why are matrices important in computing and AI?",
        "options": [
          "They are used to represent and process data like images and neural network weights",
          "They are only used in accounting software",
          "Computers cannot store numbers without them",
          "They replace the need for variables"
        ],
        "answer": 0,
        "explain": "Images, transformations, and neural network layers are all naturally represented as grids of numbers (matrices). Multiplying matrices lets a computer process this kind of data efficiently and is at the core of how neural networks compute their output.",
        "theory": {
          "points": [
            "A matrix is a rectangular grid of numbers",
            "Matrix multiplication combines two grids into a new one",
            "Neural networks apply matrix multiplication at every layer"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 6,
    "name": "Probability and Statistics",
    "competence": "Bachelor",
    "tags": [
      "probability",
      "mean",
      "distribution"
    ],
    "reading": {
      "competences": [
        "Calculate a simple probability",
        "Explain the difference between mean and median",
        "Understand why statistics matters for testing and machine learning"
      ],
      "sections": [
        {
          "heading": "What probability actually measures",
          "text": "Probability is a number between 0 and 1 that tells how likely an event is: 0 means impossible, 1 means certain. If an event has several equally likely outcomes, the probability of one specific outcome is 1 divided by the number of outcomes. For example, rolling a fair six-sided die: each number has a probability of 1/6."
        },
        {
          "heading": "Mean vs median — two kinds of 'average'",
          "text": "The mean is the sum of all values divided by how many values there are. The median is the middle value when all values are sorted. They usually look similar, but one extreme value (an outlier) can pull the mean far away from what feels 'typical', while the median stays stable. This is why average salary reports often use median — one very high salary can distort the mean."
        }
      ],
      "links": [
        {
          "label": "Probability — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Probability"
        },
        {
          "label": "Median — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Median"
        }
      ]
    },
    "questions": [
      {
        "q": "You flip a fair coin. What is the probability of getting heads?",
        "options": [
          "0",
          "0.25",
          "0.5",
          "1"
        ],
        "answer": 2,
        "explain": "A fair coin has two equally likely outcomes: heads or tails. Probability of heads = 1 outcome / 2 total outcomes = 0.5.",
        "theory": {
          "points": [
            "Probability = 0 means impossible, 1 means certain",
            "For equally likely outcomes: probability = 1 / number of outcomes",
            "All probabilities of possible outcomes must add up to 1"
          ],
          "code": null
        }
      },
      {
        "q": "A team has salaries: 30k, 32k, 31k, 33k, 300k. Which measure best describes the 'typical' salary here?",
        "options": [
          "Mean, because it uses all the data",
          "Median, because it is not pulled by the one extreme value",
          "They give the same answer",
          "Neither can be calculated"
        ],
        "answer": 1,
        "explain": "The mean here would be pulled far up by the 300k outlier, giving a misleading picture. The median (31k) sits in the middle and better represents what a typical team member earns.",
        "theory": {
          "points": [
            "Mean is sensitive to extreme values (outliers)",
            "Median is resistant to outliers",
            "Always check for outliers before trusting a mean"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 7,
    "name": "Object-Oriented Programming",
    "competence": "Bachelor",
    "tags": [
      "classes",
      "inheritance",
      "encapsulation"
    ],
    "reading": {
      "competences": [
        "Explain the difference between a class and an object",
        "Describe inheritance and why it saves code duplication",
        "Understand encapsulation as hiding internal details"
      ],
      "sections": [
        {
          "heading": "Classes and objects",
          "text": "A class is a blueprint — it describes what data (fields) and behaviour (methods) something will have. An object is one actual instance built from that blueprint. Think of \"Car\" as a class describing that every car has a colour and a speed, and can accelerate; a specific red car in your program is an object of that class."
        },
        {
          "heading": "Inheritance and encapsulation",
          "text": "Inheritance lets a new class reuse the fields and methods of an existing class, adding or changing only what's different. For example, an \"ElectricCar\" class can inherit everything from \"Car\" and just add a battery field, instead of rewriting the whole class. Encapsulation means hiding a class's internal details (marking them private) and only exposing a clear public interface — this stops other code from depending on details that might change later."
        }
      ],
      "links": [
        {
          "label": "Object-oriented programming — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Object-oriented_programming"
        },
        {
          "label": "Inheritance (object-oriented programming) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the difference between a class and an object?",
        "options": [
          "A class is the blueprint; an object is one instance built from that blueprint",
          "They are exactly the same",
          "An object always contains many classes",
          "A class can only be used once"
        ],
        "answer": 0,
        "explain": "A class defines the structure (fields and methods) that objects of that type will have. You can create many objects from one class, each with its own values.",
        "theory": {
          "points": [
            "class Car { ... } defines the blueprint",
            "Car myCar; creates one object from that blueprint",
            "You can create many objects from the same class"
          ],
          "code": "<span class=\"kw\">class</span> <span class=\"tp\">Car</span> {\n  <span class=\"kw\">public</span>:\n    <span class=\"tp\">string</span> colour;\n};\n<span class=\"tp\">Car</span> myCar;       <span class=\"cm\">// one object</span>\nmyCar.colour = <span class=\"st\">\"red\"</span>;"
        }
      },
      {
        "q": "Why is encapsulation useful?",
        "options": [
          "It hides internal details so other code cannot depend on things that might change",
          "It makes programs run faster automatically",
          "It removes the need for functions",
          "It prevents a class from having more than one object"
        ],
        "answer": 0,
        "explain": "By keeping fields private and exposing only a clear public interface, you can change the internal implementation later without breaking code that uses the class — as long as the public interface stays the same.",
        "theory": {
          "points": [
            "private fields are hidden from outside code",
            "public methods form the interface other code depends on",
            "Encapsulation reduces unwanted coupling between parts of a program"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 8,
    "name": "Computer Networks",
    "competence": "Bachelor",
    "tags": [
      "IP",
      "TCP/UDP",
      "internet"
    ],
    "reading": {
      "competences": [
        "Explain what an IP address identifies",
        "Describe the difference between TCP and UDP",
        "Understand the basic client-server model"
      ],
      "sections": [
        {
          "heading": "How computers find each other",
          "text": "Every device on a network has an IP address, a unique number that identifies it, similar to a postal address for a house. When your browser requests a website, it sends a message to the server's IP address, and the server sends the webpage back to your IP address. Most everyday communication follows the client-server model: the client (your device) asks for something, and the server provides it."
        },
        {
          "heading": "TCP vs UDP: reliable or fast",
          "text": "TCP checks that every piece of data arrives correctly and in order, resending anything lost — this makes it reliable but a bit slower, and it's used for things like loading web pages or sending files. UDP does not check delivery at all — it's faster but can lose data, which is fine for video calls or games where a missing frame is less important than staying fast and low-delay."
        }
      ],
      "links": [
        {
          "label": "IP address — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/IP_address"
        },
        {
          "label": "Transmission Control Protocol — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Transmission_Control_Protocol"
        }
      ]
    },
    "questions": [
      {
        "q": "What does an IP address identify?",
        "options": [
          "A specific file on disk",
          "A device on a network",
          "A programming language",
          "A type of cable"
        ],
        "answer": 1,
        "explain": "An IP address uniquely identifies a device (or a network interface) on a network, allowing other devices to send data to it, similar to how a postal address identifies where to deliver a letter.",
        "theory": {
          "points": [
            "IPv4 addresses look like 192.168.1.1",
            "Devices use IP addresses to find and communicate with each other",
            "A domain name (like google.com) is translated into an IP address by DNS"
          ],
          "code": null
        }
      },
      {
        "q": "You are building a video call app where speed matters more than never losing a single frame. Which protocol fits better?",
        "options": [
          "TCP, because it is always better",
          "UDP, because it favours speed over guaranteed delivery",
          "Neither protocol can be used for video",
          "HTTP, because it is the only network protocol"
        ],
        "answer": 1,
        "explain": "UDP does not wait to confirm delivery or resend lost packets, so it keeps video calls fast and low-delay, accepting that an occasional frame might be lost — a reasonable trade-off for real-time communication.",
        "theory": {
          "points": [
            "TCP = reliable, ordered, a bit slower (web pages, file downloads)",
            "UDP = fast, no delivery guarantee (video calls, live games)",
            "Choosing the right protocol depends on what matters more: reliability or speed"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 9,
    "name": "Web Development Basics",
    "competence": "Bachelor",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "reading": {
      "competences": [
        "Explain the roles of HTML, CSS, and JavaScript",
        "Understand the difference between client-side and server-side code",
        "Read simple HTML structure"
      ],
      "sections": [
        {
          "heading": "Three languages, three jobs",
          "text": "A webpage is normally built from three technologies with three separate jobs: HTML defines the structure and content (headings, paragraphs, buttons), CSS controls how it looks (colours, layout, fonts), and JavaScript makes it interactive (responding to clicks, updating content without reloading the page). Keeping these jobs separate makes websites easier to build and maintain."
        },
        {
          "heading": "Client-side vs server-side",
          "text": "Client-side code (usually JavaScript) runs in the visitor's browser — it can change what's on screen instantly. Server-side code runs on a remote server before the page is even sent to you — it often handles things like checking a password or reading data from a database. A modern website usually uses both: server-side code prepares and secures data, client-side code makes the page feel responsive."
        }
      ],
      "links": [
        {
          "label": "HTML — MDN Web Docs",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTML"
        },
        {
          "label": "Client-server model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Client%E2%80%93server_model"
        }
      ]
    },
    "questions": [
      {
        "q": "Which language is responsible for the structure and content of a webpage (headings, paragraphs, buttons)?",
        "options": [
          "CSS",
          "HTML",
          "JavaScript",
          "SQL"
        ],
        "answer": 1,
        "explain": "HTML (HyperText Markup Language) defines the structure and content of a page. CSS controls appearance, and JavaScript adds interactive behaviour.",
        "theory": {
          "points": [
            "HTML = structure and content",
            "CSS = visual style",
            "JavaScript = interactive behaviour"
          ],
          "code": "&lt;h1&gt;Welcome&lt;/h1&gt;\n&lt;p&gt;This is a paragraph.&lt;/p&gt;\n&lt;button&gt;Click me&lt;/button&gt;"
        }
      },
      {
        "q": "A website checks a user's password against a database before letting them log in. Where should this check happen?",
        "options": [
          "Only client-side, in the browser",
          "Server-side, so the check cannot be bypassed by the user",
          "It doesn't matter where",
          "In CSS"
        ],
        "answer": 1,
        "explain": "Server-side checks are trusted because the server controls the database and logic. Client-side (browser) checks can be bypassed by anyone who edits the page's JavaScript, so sensitive checks like passwords must happen on the server.",
        "theory": {
          "points": [
            "Client-side code runs in the browser and can be seen/modified by the user",
            "Server-side code runs on a machine the user does not control",
            "Security-sensitive logic belongs on the server"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 10,
    "name": "Databases and Data Storage",
    "competence": "Bachelor",
    "tags": [
      "SQL",
      "tables",
      "keys"
    ],
    "reading": {
      "competences": [
        "Explain what a relational database table is",
        "Understand what a primary key does",
        "Read a simple SQL SELECT statement"
      ],
      "sections": [
        {
          "heading": "Tables, rows, and keys",
          "text": "A relational database stores data in tables, similar to spreadsheets: each row is one record (like one student), and each column is one piece of information about that record (like name or grade). A primary key is a column (or set of columns) that uniquely identifies each row — no two rows can share the same primary key, so it always points to exactly one record."
        },
        {
          "heading": "Asking questions with SQL",
          "text": "SQL (Structured Query Language) is how you ask a database questions. SELECT chooses which columns you want, FROM says which table, and WHERE filters which rows to include. For example, SELECT name FROM students WHERE grade > 90 asks for the names of every student whose grade is above 90 — the database does the filtering, you don't have to check each row yourself."
        }
      ],
      "links": [
        {
          "label": "Relational database — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Relational_database"
        },
        {
          "label": "SQL — W3Schools",
          "url": "https://www.w3schools.com/sql/"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a primary key used for?",
        "options": [
          "To uniquely identify each row in a table",
          "To make the table look nicer",
          "To store passwords only",
          "To delete duplicate columns"
        ],
        "answer": 0,
        "explain": "A primary key guarantees that every row can be uniquely identified — no two rows have the same primary key value. This is essential for connecting tables together and for reliably updating or deleting a specific record.",
        "theory": {
          "points": [
            "Each table usually has one primary key column, like student_id",
            "Primary keys cannot repeat and cannot be empty",
            "Other tables can reference a primary key as a 'foreign key'"
          ],
          "code": null
        }
      },
      {
        "q": "What does this query return?\n\nSELECT name FROM students WHERE grade > 90;",
        "options": [
          "All columns for every student",
          "The names of students whose grade is above 90",
          "The number of students in the table",
          "It deletes students with grade below 90"
        ],
        "answer": 1,
        "explain": "SELECT name picks only the name column, FROM students picks the table, and WHERE grade > 90 filters to only rows where the grade column is above 90. Nothing here modifies or deletes data — SELECT only reads.",
        "theory": {
          "points": [
            "SELECT chooses which columns to return",
            "FROM chooses which table",
            "WHERE filters which rows are included"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 11,
    "name": "Requirements Engineering and Business Analysis",
    "competence": "Bachelor",
    "tags": [
      "requirements",
      "stakeholders",
      "use cases"
    ],
    "reading": {
      "competences": [
        "Distinguish functional from non-functional requirements",
        "Name techniques for gathering requirements from stakeholders",
        "Understand why unclear requirements cause project failures"
      ],
      "sections": [
        {
          "heading": "Functional vs non-functional requirements",
          "text": "A functional requirement describes what the system must do — for example, 'the system must let a user reset their password'. A non-functional requirement describes how well the system must do it — for example, 'the password reset email must arrive within 30 seconds' or 'the system must support 10,000 users at once'. Both types matter: a system that does the right things too slowly is still a failure."
        },
        {
          "heading": "Getting requirements right",
          "text": "Requirements usually come from interviews, workshops, and observing how people currently do their work. Different stakeholders often want different, even conflicting things — a manager wants detailed reports, an operator wants fewer clicks. A business analyst's job is to uncover these needs, resolve conflicts, and write requirements clearly enough that developers and clients understand them the same way, before any code is written."
        }
      ],
      "links": [
        {
          "label": "Requirements engineering — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Requirements_engineering"
        },
        {
          "label": "Business analysis — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Business_analysis"
        }
      ]
    },
    "questions": [
      {
        "q": "\"The system must respond to a search within 2 seconds.\" What kind of requirement is this?",
        "options": [
          "Functional",
          "Non-functional",
          "Not a requirement at all",
          "A design decision only"
        ],
        "answer": 1,
        "explain": "This describes a quality of the system (speed), not a feature it must perform. Statements about performance, security, or reliability are non-functional requirements.",
        "theory": {
          "points": [
            "Functional: what the system does (e.g. 'user can search products')",
            "Non-functional: how well it does it (e.g. speed, security, capacity)",
            "Both must be written down clearly, or they get forgotten"
          ],
          "code": null
        }
      },
      {
        "q": "Two stakeholders describe the same feature very differently, and neither is talking to the other. What should a business analyst do first?",
        "options": [
          "Pick whichever description seems easier to code",
          "Bring both stakeholders together to clarify and resolve the conflict",
          "Ignore both descriptions and guess",
          "Cancel the project"
        ],
        "answer": 1,
        "explain": "Conflicting requirements are common and normal. The analyst's job is to surface the conflict early — before development starts — by talking to both stakeholders together and finding an agreed, written-down requirement.",
        "theory": {
          "points": [
            "Conflicting stakeholder needs are common, not exceptional",
            "Resolving conflicts before coding is far cheaper than after",
            "Written, agreed requirements prevent misunderstandings later"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 12,
    "name": "Software Architecture and Design",
    "competence": "Bachelor",
    "tags": [
      "architecture",
      "UML",
      "patterns"
    ],
    "reading": {
      "competences": [
        "Compare a monolithic architecture to a microservices architecture",
        "Explain what a UML diagram represents",
        "Understand why architecture decisions are hard to reverse"
      ],
      "sections": [
        {
          "heading": "Monolith vs microservices",
          "text": "A monolithic application is built and deployed as one single unit — simple to start with, but as it grows, changes in one part risk breaking others, and the whole thing must be redeployed for any update. A microservices architecture splits the system into small, independently deployable services that communicate over the network. This adds complexity (services must talk to each other reliably) but lets teams update and scale each part separately."
        },
        {
          "heading": "UML: a shared visual language",
          "text": "UML (Unified Modeling Language) diagrams let developers describe a system's structure and behaviour visually, before or while writing code. A class diagram shows classes, their fields, methods, and relationships. A sequence diagram shows the order in which objects send messages to each other over time. These diagrams help a team agree on a design and communicate it clearly, especially in a large project."
        }
      ],
      "links": [
        {
          "label": "Software architecture — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Software_architecture"
        },
        {
          "label": "Unified Modeling Language — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Unified_Modeling_Language"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a key trade-off of choosing microservices over a monolith?",
        "options": [
          "Microservices are always simpler to build",
          "Microservices allow independent scaling and deployment, at the cost of added network complexity",
          "Monoliths cannot be deployed at all",
          "There is no trade-off"
        ],
        "answer": 1,
        "explain": "Splitting a system into small services allows each team to deploy and scale their part independently, but it introduces new challenges: services must communicate reliably over a network, which is more complex than calling a function inside one program.",
        "theory": {
          "points": [
            "Monolith: one deployable unit, simpler at small scale",
            "Microservices: many small services, more flexible but more complex to operate",
            "The right choice depends on team size and project scale"
          ],
          "code": null
        }
      },
      {
        "q": "What does a UML class diagram mainly show?",
        "options": [
          "The order of messages between objects over time",
          "Classes, their attributes and methods, and how they relate to each other",
          "The colour scheme of a website",
          "Server hardware specifications"
        ],
        "answer": 1,
        "explain": "A class diagram is a static view of a system's structure: it shows the classes that will exist, what data and behaviour each one has, and relationships like inheritance or association between them.",
        "theory": {
          "points": [
            "Class diagram = structure (what classes exist and how they relate)",
            "Sequence diagram = behaviour over time (who calls whom, and in what order)",
            "Diagrams are agreed before coding to catch design problems early"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 13,
    "name": "Software Testing and Quality Assurance",
    "competence": "Bachelor",
    "tags": [
      "testing",
      "unit tests",
      "coverage"
    ],
    "reading": {
      "competences": [
        "Explain the difference between unit and integration testing",
        "Understand what test coverage measures and its limits",
        "Describe why testing early is cheaper than testing late"
      ],
      "sections": [
        {
          "heading": "Unit tests vs integration tests",
          "text": "A unit test checks one small piece of code — usually one function — in isolation, to confirm it behaves correctly for given inputs. An integration test checks that several pieces work correctly together, for example that your code correctly saves data into a real database. Unit tests are fast and pinpoint exactly where a bug is; integration tests catch problems that only appear when parts interact."
        },
        {
          "heading": "What test coverage does and doesn't tell you",
          "text": "Test coverage measures what percentage of your code was executed while running the tests. High coverage means most lines were run at least once — but it does NOT mean the tests actually checked the results were correct. You can have 100% coverage with weak tests that run every line but never verify the output is right. Coverage is a useful signal, not a guarantee of quality."
        }
      ],
      "links": [
        {
          "label": "Unit testing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Unit_testing"
        },
        {
          "label": "Code coverage — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Code_coverage"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main purpose of a unit test?",
        "options": [
          "To check one small piece of code in isolation",
          "To test the whole system exactly as a user would",
          "To measure how fast the server responds",
          "To replace the need for requirements"
        ],
        "answer": 0,
        "explain": "A unit test isolates a single function or small piece of logic and checks it behaves correctly for specific inputs, independent of the rest of the system. This makes bugs easy to locate.",
        "theory": {
          "points": [
            "Unit test: tests one function/module in isolation",
            "Integration test: tests how several modules work together",
            "A healthy project usually has many unit tests and fewer integration tests"
          ],
          "code": null
        }
      },
      {
        "q": "A project has 100% test coverage. What can you conclude?",
        "options": [
          "The software has no bugs",
          "Every line was executed by the tests, but the tests may still not check results correctly",
          "The software is definitely fast",
          "No more testing is ever needed"
        ],
        "answer": 1,
        "explain": "Coverage only tells you which lines ran during testing, not whether the tests actually verified the correct output. A test can run a line without checking that its result is right, so 100% coverage does not guarantee correctness.",
        "theory": {
          "points": [
            "Coverage = percentage of code executed by tests",
            "Coverage does not measure whether outputs were checked correctly",
            "High coverage with weak assertions can hide bugs"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 14,
    "name": "CI/CD and Continuous Delivery",
    "competence": "Bachelor",
    "tags": [
      "CI",
      "CD",
      "pipeline"
    ],
    "reading": {
      "competences": [
        "Explain what Continuous Integration aims to catch early",
        "Describe the typical stages of a CI/CD pipeline",
        "Understand the difference between continuous delivery and continuous deployment"
      ],
      "sections": [
        {
          "heading": "Why integrate continuously",
          "text": "Continuous Integration (CI) means developers merge their code into a shared project frequently — often several times a day — and each merge automatically triggers a build and a run of automated tests. This catches conflicts and bugs early, while they are small and easy to fix, instead of discovering many problems at once when several people's work is merged after weeks of separate work."
        },
        {
          "heading": "A typical pipeline",
          "text": "A CI/CD pipeline is an automated sequence of steps: build the code, run automated tests, package the application, and deploy it. Continuous Delivery means the software is always ready to be released, but a human still decides when to actually release it. Continuous Deployment goes one step further: every change that passes all checks is released to users automatically, with no manual approval step."
        }
      ],
      "links": [
        {
          "label": "Continuous integration — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Continuous_integration"
        },
        {
          "label": "Continuous delivery — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Continuous_delivery"
        }
      ]
    },
    "questions": [
      {
        "q": "What problem does Continuous Integration mainly try to prevent?",
        "options": [
          "Large, painful merge conflicts and integration bugs discovered late",
          "Slow internet connections",
          "The need for version control",
          "Users writing bad reviews"
        ],
        "answer": 0,
        "explain": "By merging and testing code frequently, CI catches conflicts and bugs while they are small and isolated, instead of letting weeks of separate work collide all at once.",
        "theory": {
          "points": [
            "CI = merge frequently, build and test automatically",
            "Small, frequent merges are easier to fix than huge, rare ones",
            "CI requires a good automated test suite to be effective"
          ],
          "code": null
        }
      },
      {
        "q": "What is the key difference between continuous delivery and continuous deployment?",
        "options": [
          "There is no difference",
          "Continuous delivery still needs a human decision to release; continuous deployment releases automatically",
          "Continuous deployment does not use automated tests",
          "Continuous delivery is only for mobile apps"
        ],
        "answer": 1,
        "explain": "In continuous delivery, every change that passes the pipeline is release-ready, but a person chooses when to press 'release'. In continuous deployment, that last human step is removed — passing changes go live automatically.",
        "theory": {
          "points": [
            "Continuous delivery = always release-ready, human approves release",
            "Continuous deployment = automatic release with no manual step",
            "Both require strong automated testing to be safe"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 15,
    "name": "Distributed and Cloud Computing",
    "competence": "Bachelor",
    "tags": [
      "cloud",
      "IaaS",
      "distributed systems"
    ],
    "reading": {
      "competences": [
        "Define a distributed system",
        "Explain the difference between IaaS, PaaS, and SaaS",
        "Understand common challenges of distributed systems"
      ],
      "sections": [
        {
          "heading": "What makes a system 'distributed'",
          "text": "A distributed system is made of several separate computers that work together and communicate over a network, but appear to the user as one system. This brings benefits — more capacity, resilience if one machine fails — but also new challenges: the network can be slow or fail, and different machines may temporarily disagree about the current state of the data."
        },
        {
          "heading": "Cloud service models",
          "text": "IaaS (Infrastructure as a Service) gives you raw virtual machines and storage — you manage the operating system and everything above it. PaaS (Platform as a Service) gives you a ready platform to deploy your code on, without managing servers yourself. SaaS (Software as a Service) gives you a finished application you simply use, like Gmail. As you move from IaaS to SaaS, you manage less, but you also control less."
        }
      ],
      "links": [
        {
          "label": "Distributed computing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Distributed_computing"
        },
        {
          "label": "Cloud computing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Cloud_computing"
        }
      ]
    },
    "questions": [
      {
        "q": "Which cloud service model gives you a finished application to simply use, like an email service?",
        "options": [
          "IaaS",
          "PaaS",
          "SaaS",
          "None of these"
        ],
        "answer": 2,
        "explain": "SaaS (Software as a Service) delivers a complete, ready-to-use application. You don't manage servers, platforms, or code — you just use the software, as with Gmail or Google Docs.",
        "theory": {
          "points": [
            "IaaS: you manage OS and up, provider manages hardware",
            "PaaS: you manage your code, provider manages the platform",
            "SaaS: provider manages everything, you just use the app"
          ],
          "code": null
        }
      },
      {
        "q": "What is a common challenge unique to distributed systems that a single-computer program does not face?",
        "options": [
          "Running out of variable names",
          "Network failures and machines disagreeing on the current state of data",
          "Needing more colours on the screen",
          "Not being able to use loops"
        ],
        "answer": 1,
        "explain": "Because the parts of a distributed system communicate over a network, they must deal with delays, message loss, and temporary disagreement about data — problems that simply don't exist inside one machine's memory.",
        "theory": {
          "points": [
            "Distributed systems gain capacity and resilience",
            "But must handle network delay, failure, and consistency between machines",
            "This trade-off is central to designing large-scale systems"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 16,
    "name": "Mathematical Modelling and Systems Analysis",
    "competence": "Bachelor",
    "tags": [
      "modelling",
      "systems",
      "feedback"
    ],
    "reading": {
      "competences": [
        "Explain what a mathematical model represents",
        "Describe a feedback loop with a real example",
        "Understand why models are simplifications, not exact copies"
      ],
      "sections": [
        {
          "heading": "What a model is for",
          "text": "A mathematical model is a simplified representation of a real system, built to answer specific questions without needing the real, often expensive or risky, thing. A model of traffic flow, for example, doesn't need to represent every car exactly — it needs to be accurate enough to predict how traffic will behave under different conditions, like adding a new traffic light."
        },
        {
          "heading": "Feedback loops",
          "text": "A feedback loop happens when a system's output affects its own future behaviour. A thermostat is a classic example: when the room gets too cold, the heater turns on (output affects the input — temperature). This kind of loop appears everywhere in systems analysis, from population growth models to software systems that adjust their own load based on current traffic."
        }
      ],
      "links": [
        {
          "label": "Mathematical model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Mathematical_model"
        },
        {
          "label": "Feedback — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Feedback"
        }
      ]
    },
    "questions": [
      {
        "q": "Why do we build simplified models instead of studying the exact real system directly?",
        "options": [
          "Because simplified models are always more accurate",
          "Because a good model is cheaper and faster to study while still answering the question we care about",
          "Because real systems cannot be measured at all",
          "Models are never useful"
        ],
        "answer": 1,
        "explain": "A model doesn't need to capture every detail of reality — it needs to be good enough to answer the specific question being asked, which is usually far cheaper and faster than experimenting on the real system.",
        "theory": {
          "points": [
            "A model is always a simplification, chosen for a specific purpose",
            "Too simple → inaccurate answers; too detailed → too slow or expensive to use",
            "A good model balances accuracy with practicality"
          ],
          "code": null
        }
      },
      {
        "q": "A thermostat turns the heater on when the room is cold and off when it's warm enough. What kind of system behaviour is this?",
        "options": [
          "A one-time calculation",
          "A feedback loop",
          "A database query",
          "A compiler error"
        ],
        "answer": 1,
        "explain": "The thermostat's output (turning the heater on/off) directly affects its own future input (room temperature), which is the definition of a feedback loop.",
        "theory": {
          "points": [
            "Feedback loop: output influences future input",
            "Negative feedback pushes a system toward stability (like a thermostat)",
            "Positive feedback amplifies change (like a snowball effect)"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 17,
    "name": "Cybersecurity Fundamentals",
    "competence": "Bachelor",
    "tags": [
      "CIA triad",
      "phishing",
      "security"
    ],
    "reading": {
      "competences": [
        "Explain the CIA triad (Confidentiality, Integrity, Availability)",
        "Recognise common attack types like phishing",
        "Understand why security is a process, not a one-time fix"
      ],
      "sections": [
        {
          "heading": "The CIA triad",
          "text": "Security goals are usually summarised as three ideas: Confidentiality means only authorised people can see the data. Integrity means the data cannot be changed without permission or detection. Availability means the system stays accessible to legitimate users when needed. A good security decision usually protects all three; focusing on only one can leave serious gaps."
        },
        {
          "heading": "Common attacks: phishing and beyond",
          "text": "Phishing is when an attacker tricks a person into giving away sensitive information, often through a fake email or website that looks trustworthy. Unlike a technical hack, phishing exploits human trust rather than software bugs — which is why security training for people is just as important as technical protections like firewalls and encryption."
        }
      ],
      "links": [
        {
          "label": "Information security — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Information_security"
        },
        {
          "label": "Phishing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Phishing"
        }
      ]
    },
    "questions": [
      {
        "q": "What does the 'A' in the CIA triad stand for?",
        "options": [
          "Authentication",
          "Availability",
          "Anonymity",
          "Access"
        ],
        "answer": 1,
        "explain": "The CIA triad is Confidentiality, Integrity, and Availability. Availability means legitimate users can access the system and data when they need to.",
        "theory": {
          "points": [
            "Confidentiality: only authorised people can see the data",
            "Integrity: data cannot be changed without detection",
            "Availability: the system stays usable when needed"
          ],
          "code": null
        }
      },
      {
        "q": "An email pretending to be from your bank asks you to click a link and enter your password. What kind of attack is this?",
        "options": [
          "A software bug",
          "Phishing",
          "A network outage",
          "A database backup"
        ],
        "answer": 1,
        "explain": "Phishing tricks a person into giving away sensitive information by pretending to be a trustworthy source, like a bank. It targets human trust, not a technical flaw in software.",
        "theory": {
          "points": [
            "Phishing relies on deception, not hacking software directly",
            "Warning signs: urgent tone, suspicious links, requests for passwords by email",
            "User awareness training is a key defence against phishing"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 18,
    "name": "Decision Theory and Operations Research",
    "competence": "Bachelor",
    "tags": [
      "decision-making",
      "optimization",
      "linear programming"
    ],
    "reading": {
      "competences": [
        "Explain a decision criterion under uncertainty (maximin)",
        "Understand the goal of linear programming",
        "Recognise when a problem can be framed as optimization"
      ],
      "sections": [
        {
          "heading": "Deciding when the outcome is uncertain",
          "text": "Decision theory studies how to choose the best action when outcomes are uncertain. One common approach, maximin, picks the option whose worst possible outcome is the least bad — a cautious strategy useful when you cannot afford a very bad result. Other approaches focus on average expected outcomes instead, accepting more risk for a potentially higher average gain."
        },
        {
          "heading": "Linear programming: optimizing under limits",
          "text": "Linear programming finds the best value of some goal (like maximum profit or minimum cost) while respecting a set of limits (constraints), such as limited materials or working hours. Many real business and engineering problems — from delivery routes to production planning — can be written as: maximise or minimise this goal, subject to these constraints, and solved systematically instead of by trial and error."
        }
      ],
      "links": [
        {
          "label": "Decision theory — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Decision_theory"
        },
        {
          "label": "Linear programming — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Linear_programming"
        }
      ]
    },
    "questions": [
      {
        "q": "A decision-maker chooses the option whose worst possible outcome is the least damaging. What is this strategy called?",
        "options": [
          "Maximin",
          "Random choice",
          "Best-case only",
          "Ignoring risk"
        ],
        "answer": 0,
        "explain": "Maximin means 'maximise the minimum' — you look at the worst outcome of each option and pick the option where that worst outcome is best. It's a cautious strategy for high-risk situations.",
        "theory": {
          "points": [
            "Maximin focuses on avoiding the worst possible outcome",
            "It is a cautious strategy, useful when losses would be very costly",
            "Other strategies accept more risk for a higher average expected gain"
          ],
          "code": null
        }
      },
      {
        "q": "What does linear programming try to do?",
        "options": [
          "Write any computer program using only straight lines of code",
          "Find the best value of a goal (max or min) while respecting a set of constraints",
          "Guess an answer randomly",
          "Draw graphs for presentations"
        ],
        "answer": 1,
        "explain": "Linear programming is an optimization method: it finds the values that make a goal (like profit or cost) as good as possible, while staying within given limits, such as available time, budget, or materials.",
        "theory": {
          "points": [
            "Objective: what you want to maximise or minimise",
            "Constraints: the limits your solution must respect",
            "Used for scheduling, resource allocation, and production planning"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 19,
    "name": "Research Seminar in Software and Intelligent Systems",
    "competence": "Bachelor",
    "tags": [
      "research",
      "literature review",
      "methodology"
    ],
    "reading": {
      "competences": [
        "Describe the first step of structuring a research problem",
        "Explain the purpose of a literature review",
        "Understand how to present findings clearly"
      ],
      "sections": [
        {
          "heading": "Starting a research problem",
          "text": "Good research begins with a clear, narrow question — not a vague topic. 'How does caching affect API response time under high load?' is researchable; 'is caching good?' is too broad to answer meaningfully. Defining the question precisely determines what you will measure and how you will know if you found an answer."
        },
        {
          "heading": "Why review existing literature first",
          "text": "A literature review means reading what other researchers have already published on your topic before starting your own work. It prevents you from repeating work that's already been done, helps you find methods and tools others have used successfully, and lets you clearly explain what is new about your own contribution."
        }
      ],
      "links": [
        {
          "label": "Research question — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Research_question"
        },
        {
          "label": "Literature review — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Literature_review"
        }
      ]
    },
    "questions": [
      {
        "q": "Which is a better first step for starting a research project?",
        "options": [
          "Immediately start coding a solution",
          "Define a clear, narrow research question",
          "Write the conclusion first",
          "Skip reading other people's work to save time"
        ],
        "answer": 1,
        "explain": "A clear, narrow question tells you exactly what to measure and how to know if you succeeded. Without it, you risk doing a lot of work that doesn't actually answer anything specific.",
        "theory": {
          "points": [
            "A good research question is specific and measurable",
            "Vague topics lead to unfocused work",
            "The question shapes your whole method"
          ],
          "code": null
        }
      },
      {
        "q": "What is the main purpose of a literature review?",
        "options": [
          "To copy other people's results as your own",
          "To understand existing work, avoid repeating it, and clarify what is new about your research",
          "To make the paper longer",
          "It has no real purpose"
        ],
        "answer": 1,
        "explain": "Reviewing existing literature shows you what has already been studied, what methods worked, and where gaps remain — helping you position your own work as a genuine, non-duplicated contribution.",
        "theory": {
          "points": [
            "Literature review comes before (or alongside) your own experiments",
            "It reveals gaps your research can fill",
            "It also builds credibility by showing awareness of prior work"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 20,
    "name": "Software Modelling and Analysis",
    "competence": "Bachelor",
    "tags": [
      "modelling",
      "diagrams",
      "static vs dynamic"
    ],
    "reading": {
      "competences": [
        "Distinguish static models from dynamic models",
        "Explain what a sequence diagram captures",
        "Understand why modelling happens before heavy coding"
      ],
      "sections": [
        {
          "heading": "Static models vs dynamic models",
          "text": "A static model describes the structure of a system at rest — what parts (classes, components) exist and how they relate. A dynamic model describes behaviour over time — how those parts interact when the system runs, in what order, and under what conditions. Both views are needed: structure alone doesn't tell you if the design will actually work correctly when used."
        },
        {
          "heading": "Sequence diagrams",
          "text": "A sequence diagram shows a specific scenario as a timeline: which objects send messages to each other, in what order, and what each message does. For example, a login sequence diagram would show the user's browser sending credentials to a server, the server checking a database, and a response coming back — making the exact flow of a process visible before it's coded."
        }
      ],
      "links": [
        {
          "label": "Sequence diagram — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Sequence_diagram"
        },
        {
          "label": "Systems modeling — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Systems_modeling"
        }
      ]
    },
    "questions": [
      {
        "q": "What does a sequence diagram mainly show?",
        "options": [
          "The colours used in the user interface",
          "The order in which objects exchange messages during a specific scenario",
          "The static list of all classes in the system",
          "The server's hardware specifications"
        ],
        "answer": 1,
        "explain": "A sequence diagram is a dynamic (behavioural) view — it shows the exact sequence of messages between objects over time for one particular scenario, like logging in.",
        "theory": {
          "points": [
            "Sequence diagrams show behaviour, not static structure",
            "Time flows top to bottom in the diagram",
            "Useful for spotting logic errors before coding"
          ],
          "code": null
        }
      },
      {
        "q": "What is the key difference between a static model and a dynamic model?",
        "options": [
          "A static model shows structure; a dynamic model shows behaviour over time",
          "A dynamic model never involves diagrams",
          "They are the same thing",
          "A static model only applies to hardware"
        ],
        "answer": 0,
        "explain": "Static models (like class diagrams) capture what exists and how parts relate. Dynamic models (like sequence diagrams) capture how the system behaves as it runs. Good design needs both.",
        "theory": {
          "points": [
            "Static: structure (classes, relationships)",
            "Dynamic: behaviour (interactions over time)",
            "Modelling both catches design problems before coding starts"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 21,
    "name": "Mathematical Methods in Software Engineering",
    "competence": "Bachelor",
    "tags": [
      "formal methods",
      "graphs",
      "specification"
    ],
    "reading": {
      "competences": [
        "Explain the benefit of a formal specification",
        "Understand how graphs (nodes and edges) model software systems",
        "Recognise when formal methods are worth the extra effort"
      ],
      "sections": [
        {
          "heading": "Why write a formal specification",
          "text": "A formal specification describes exactly what a system should do using precise, mathematical language, instead of ambiguous natural language. This removes room for misinterpretation and even allows some properties (like 'this can never deadlock') to be checked automatically. It takes more upfront effort than a plain-English description, which is why it's usually reserved for systems where mistakes are very costly — like safety-critical software."
        },
        {
          "heading": "Graphs as a modelling tool",
          "text": "A graph is made of nodes (points) and edges (connections between them). In software engineering, graphs model many things: a call graph shows which functions call which others, a state machine shows which states a system can be in and how it moves between them, and a BPMN process diagram shows the flow of steps in a business process. Thinking in graphs helps analyse complexity, find cycles, and spot unreachable parts of a system."
        }
      ],
      "links": [
        {
          "label": "Formal specification — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Formal_specification"
        },
        {
          "label": "Graph (discrete mathematics) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main benefit of a formal specification over a plain-English description?",
        "options": [
          "It is always shorter to write",
          "It removes ambiguity and can allow automated checking of certain properties",
          "It requires no mathematical background",
          "It replaces the need for testing entirely"
        ],
        "answer": 1,
        "explain": "Formal specifications use precise mathematical notation, which removes the ambiguity of natural language and can, in some cases, allow tools to automatically verify properties like 'this state is unreachable' or 'this process can never deadlock'.",
        "theory": {
          "points": [
            "Natural language descriptions can be interpreted differently by different people",
            "Formal specifications are precise and, in some cases, machine-checkable",
            "They require more effort, so they're used where correctness is critical"
          ],
          "code": null
        }
      },
      {
        "q": "In a graph model of a software system, what do the nodes and edges typically represent?",
        "options": [
          "Nodes are colours, edges are fonts",
          "Nodes are elements (like states or functions), edges are the connections or transitions between them",
          "Nodes are database tables only",
          "Graphs cannot represent software systems"
        ],
        "answer": 1,
        "explain": "In a call graph, nodes are functions and edges are calls between them. In a state machine, nodes are states and edges are transitions. This general node-and-edge structure is reused across many kinds of software models.",
        "theory": {
          "points": [
            "Nodes = elements (states, functions, process steps)",
            "Edges = relationships or transitions between elements",
            "Graph analysis can find cycles, bottlenecks, and unreachable parts"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 22,
    "name": "Artificial Intelligence and Computational Intelligence",
    "competence": "Bachelor",
    "tags": [
      "AI",
      "neural networks",
      "fuzzy logic"
    ],
    "reading": {
      "competences": [
        "Explain what fuzzy logic is used for",
        "Describe the basic function of a neuron in a neural network",
        "Distinguish rule-based AI from learning-based AI"
      ],
      "sections": [
        {
          "heading": "Fuzzy logic: reasoning with 'sort of'",
          "text": "Classic logic only allows true or false. But real life often involves 'sort of' — a room can be 'somewhat warm', not strictly hot or cold. Fuzzy logic allows a statement to be partly true, using values between 0 and 1 instead of just 0 or 1. This makes it useful for systems like air conditioners or washing machines that must make smooth decisions instead of abrupt on/off switches."
        },
        {
          "heading": "How a single neuron works",
          "text": "A neural network is built from many simple units called neurons. Each artificial neuron takes several numeric inputs, multiplies each by a weight (showing how important that input is), adds them up, and passes the result through a function that decides the neuron's output. A network learns by adjusting these weights so its outputs get closer to the correct answers, over many examples."
        }
      ],
      "links": [
        {
          "label": "Fuzzy logic — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Fuzzy_logic"
        },
        {
          "label": "Artificial neural network — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)"
        }
      ]
    },
    "questions": [
      {
        "q": "What problem does fuzzy logic help solve that classic true/false logic struggles with?",
        "options": [
          "Storing very large numbers",
          "Representing statements that are 'partly true', like 'somewhat warm'",
          "Making programs run faster",
          "Connecting to the internet"
        ],
        "answer": 1,
        "explain": "Fuzzy logic allows degrees of truth between 0 and 1, letting a system reason smoothly about statements like 'the room is somewhat warm' instead of forcing a strict true/false answer.",
        "theory": {
          "points": [
            "Classic logic: only true (1) or false (0)",
            "Fuzzy logic: any value between 0 and 1 (partial truth)",
            "Used in control systems needing smooth, gradual decisions"
          ],
          "code": null
        }
      },
      {
        "q": "What does a single artificial neuron basically do?",
        "options": [
          "Stores an entire database",
          "Combines weighted inputs and produces one output",
          "Runs the whole operating system",
          "Only stores images"
        ],
        "answer": 1,
        "explain": "A neuron multiplies each input by a weight, sums the results, and passes the sum through a function to produce its output. A whole network is built from many such neurons connected together.",
        "theory": {
          "points": [
            "Neuron = weighted sum of inputs + activation function",
            "Weights are adjusted during training to improve accuracy",
            "Many neurons connected in layers form a neural network"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 23,
    "name": "Intelligent Control Systems and Knowledge Bases",
    "competence": "Bachelor",
    "tags": [
      "expert systems",
      "knowledge base",
      "inference"
    ],
    "reading": {
      "competences": [
        "Name the two main parts of an expert system",
        "Explain the difference between forward and backward chaining",
        "Understand what a knowledge base stores"
      ],
      "sections": [
        {
          "heading": "The two parts of an expert system",
          "text": "An expert system has two main parts: a knowledge base, which stores facts and rules written down by human experts (for example, 'IF fever AND cough THEN suspect flu'), and an inference engine, which applies those rules to specific situations to reach conclusions. This structure separates 'what we know' from 'how we reason about it', so experts can update the knowledge without touching how the reasoning works."
        },
        {
          "heading": "Forward chaining vs backward chaining",
          "text": "Forward chaining starts from known facts and applies rules step by step to see what new facts follow, useful for monitoring systems that react to incoming data. Backward chaining starts from a goal (a hypothesis to prove) and works backward, checking which facts would be needed to support it — useful for diagnosis, where you start from a suspected conclusion and look for supporting evidence."
        }
      ],
      "links": [
        {
          "label": "Expert system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Expert_system"
        },
        {
          "label": "Inference engine — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Inference_engine"
        }
      ]
    },
    "questions": [
      {
        "q": "What are the two main parts of an expert system?",
        "options": [
          "A database and a web server",
          "A knowledge base and an inference engine",
          "A compiler and a linker",
          "A CPU and a GPU"
        ],
        "answer": 1,
        "explain": "The knowledge base stores facts and rules, while the inference engine applies those rules to reach conclusions for specific situations. Separating them lets experts update knowledge without rewriting the reasoning logic.",
        "theory": {
          "points": [
            "Knowledge base = facts and IF-THEN rules",
            "Inference engine = the reasoning process that applies the rules",
            "This separation makes expert systems easier to maintain"
          ],
          "code": null
        }
      },
      {
        "q": "A medical diagnosis system starts from a suspected disease and checks which symptoms would need to be present to support it. Which reasoning method is this?",
        "options": [
          "Forward chaining",
          "Backward chaining",
          "Random guessing",
          "Neither"
        ],
        "answer": 1,
        "explain": "Backward chaining starts from a goal or hypothesis (the suspected disease) and works backward to check whether the supporting facts (symptoms) actually hold — a natural fit for diagnosis tasks.",
        "theory": {
          "points": [
            "Forward chaining: facts → new conclusions (data-driven)",
            "Backward chaining: goal → needed facts (goal-driven)",
            "Diagnosis problems often use backward chaining"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 24,
    "name": "Data Mining and Intelligent Data Analysis",
    "competence": "Bachelor",
    "tags": [
      "classification",
      "clustering",
      "patterns"
    ],
    "reading": {
      "competences": [
        "Explain the difference between classification and clustering",
        "Give an example task for each",
        "Understand what data mining is generally trying to find"
      ],
      "sections": [
        {
          "heading": "Finding patterns in data",
          "text": "Data mining is the process of finding useful patterns in large amounts of data — patterns that would be too hard for a person to spot by simply looking at rows in a spreadsheet. It's used to answer questions like 'which customers are likely to stop using our service?' or 'which products tend to be bought together?'."
        },
        {
          "heading": "Classification vs clustering",
          "text": "Classification predicts a known category for new data, using labelled examples to learn from — for example, predicting whether an email is 'spam' or 'not spam', where past emails were already labelled by humans. Clustering finds natural groups in data without any predefined labels — for example, grouping customers into segments based on similar buying behaviour, without knowing the group names in advance. Classification needs labelled training data; clustering does not."
        }
      ],
      "links": [
        {
          "label": "Data mining — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Data_mining"
        },
        {
          "label": "Cluster analysis — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Cluster_analysis"
        }
      ]
    },
    "questions": [
      {
        "q": "Predicting whether a customer will churn (leave the service) using past labelled examples is an example of:",
        "options": [
          "Clustering",
          "Classification",
          "Data cleaning only",
          "Compilation"
        ],
        "answer": 1,
        "explain": "Because past examples are already labelled ('churned' or 'stayed'), this is a classification task — the model learns from labelled data to predict a category for new customers.",
        "theory": {
          "points": [
            "Classification: predicts a known category, needs labelled training examples",
            "Clustering: finds groups without predefined labels",
            "Choosing the right technique depends on whether you have labelled data"
          ],
          "code": null
        }
      },
      {
        "q": "Grouping customers into segments based on similar purchase behaviour, without knowing the segment names in advance, is an example of:",
        "options": [
          "Classification",
          "Clustering",
          "Sorting alphabetically",
          "Compiling"
        ],
        "answer": 1,
        "explain": "Since there are no predefined labels for the groups, this task discovers structure in the data on its own — the definition of clustering.",
        "theory": {
          "points": [
            "Clustering groups similar items together without labels",
            "The 'meaning' of each cluster is interpreted afterward by a human",
            "Common uses: customer segmentation, anomaly detection"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 25,
    "name": "Project Management Basics",
    "competence": "Bachelor",
    "tags": [
      "Agile",
      "Waterfall",
      "project constraints"
    ],
    "reading": {
      "competences": [
        "Explain the scope-time-cost trade-off",
        "Describe a core Agile principle",
        "Compare Agile and Waterfall approaches"
      ],
      "sections": [
        {
          "heading": "The project constraints triangle",
          "text": "Every project balances three constraints: scope (what will be delivered), time (the deadline), and cost (the budget). Changing one usually forces a change in another — adding scope without adding time or budget usually reduces quality, or requires cutting something else. A good project manager makes these trade-offs explicit instead of pretending all three can be fixed at once without consequence."
        },
        {
          "heading": "Agile vs Waterfall",
          "text": "Waterfall plans a project fully upfront and moves through stages once, in order: requirements, design, build, test, release. It works well when requirements are stable and well understood. Agile instead delivers work in short, repeated cycles (sprints), gathering feedback and adjusting the plan along the way — better suited to projects where requirements are likely to change or aren't fully clear at the start."
        }
      ],
      "links": [
        {
          "label": "Project management triangle — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Project_management_triangle"
        },
        {
          "label": "Agile software development — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Agile_software_development"
        }
      ]
    },
    "questions": [
      {
        "q": "A client asks to add new features without extending the deadline or the budget. What is the likely consequence?",
        "options": [
          "Nothing changes, it's always possible",
          "Something must give — usually quality suffers or other features must be dropped",
          "The team automatically works faster with no trade-off",
          "The deadline extends itself"
        ],
        "answer": 1,
        "explain": "Scope, time, and cost are connected. Increasing scope without adjusting time or cost usually forces a trade-off elsewhere — commonly a drop in quality or cutting other planned work.",
        "theory": {
          "points": [
            "Scope, time, and cost are the three project constraints",
            "Changing one usually affects at least one other",
            "Making trade-offs explicit avoids silent quality loss"
          ],
          "code": null
        }
      },
      {
        "q": "Which situation is Agile development better suited for, compared to Waterfall?",
        "options": [
          "A project with completely fixed, unchanging requirements",
          "A project where requirements are likely to change as the team learns more",
          "A project with no deadline at all",
          "Agile is never better than Waterfall"
        ],
        "answer": 1,
        "explain": "Agile delivers work in short cycles with regular feedback, making it easier to adapt when requirements change. Waterfall, planned fully upfront, struggles when requirements shift after the plan is fixed.",
        "theory": {
          "points": [
            "Waterfall: plan fully upfront, move through stages once",
            "Agile: short cycles, frequent feedback, adapt as you go",
            "Neither approach is universally better — it depends on how stable requirements are"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 26,
    "name": "Innovation and Entrepreneurship for IT Startups",
    "competence": "Master",
    "tags": [
      "MVP",
      "startup",
      "business model"
    ],
    "reading": {
      "competences": [
        "Explain what an MVP is and why it's built first",
        "Name the key blocks of a business model canvas",
        "Understand the goal of early customer validation"
      ],
      "sections": [
        {
          "heading": "Minimum Viable Product",
          "text": "An MVP (Minimum Viable Product) is the simplest version of a product that still lets you test your core idea with real users. The goal is not to build a small, incomplete product for its own sake — it's to learn as fast and cheaply as possible whether people actually want what you're building, before investing months into features nobody needs."
        },
        {
          "heading": "Business model canvas",
          "text": "A business model canvas is a one-page tool for planning a business, breaking it into blocks: value proposition (what problem you solve), customer segments (who you solve it for), revenue streams (how you make money), and key resources/partners (what you need to deliver). Filling it out forces you to think through the whole business, not just the product itself."
        }
      ],
      "links": [
        {
          "label": "Minimum viable product — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Minimum_viable_product"
        },
        {
          "label": "Business Model Canvas — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Business_Model_Canvas"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main purpose of building an MVP?",
        "options": [
          "To build the final polished product on the first try",
          "To learn quickly and cheaply whether real users want the core idea",
          "To make the product look impressive to investors only",
          "To avoid ever talking to customers"
        ],
        "answer": 1,
        "explain": "An MVP exists to test assumptions with real users as fast and cheaply as possible, so you learn whether to continue, pivot, or stop before investing heavily in a full product.",
        "theory": {
          "points": [
            "MVP = smallest version that still tests the core value proposition",
            "Goal: fast, cheap learning, not a finished product",
            "Feedback from an MVP guides what to build next"
          ],
          "code": null
        }
      },
      {
        "q": "In a business model canvas, what does the 'value proposition' block describe?",
        "options": [
          "The office address of the company",
          "The problem you solve and the value you offer customers",
          "The programming language used",
          "The company's tax rate"
        ],
        "answer": 1,
        "explain": "The value proposition block answers: what problem are we solving, and why would a customer choose us over an alternative? It's the core of the whole business model.",
        "theory": {
          "points": [
            "Value proposition: what problem you solve, for whom",
            "Customer segments: who your customers actually are",
            "Revenue streams: how the business makes money"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 27,
    "name": "Formal and Computational Intelligence Methods for Systems Research",
    "competence": "Master",
    "tags": [
      "formal methods",
      "simulation",
      "modelling"
    ],
    "reading": {
      "competences": [
        "Explain the benefit of formal verification",
        "Understand when simulation is preferred over analytical modelling",
        "Recognise computational intelligence methods (fuzzy, neural, evolutionary) at a research level"
      ],
      "sections": [
        {
          "heading": "Formal verification vs testing",
          "text": "Testing checks a system on specific example inputs and can only show the presence of bugs, not their absence — you can never test every possible input. Formal verification instead proves mathematically that a property holds for all possible inputs, which is much stronger, but is usually more expensive and only practical for the parts of a system where being wrong would be very costly, like flight-control software."
        },
        {
          "heading": "Simulation vs analytical models",
          "text": "An analytical model gives an exact mathematical answer directly from a formula, but many real systems are too complex for such a formula to exist or be solvable. A simulation instead runs a computer model of the system many times, often with randomness, and studies the results statistically. Simulation is preferred when the system is too complex, non-linear, or unpredictable for a clean analytical solution."
        }
      ],
      "links": [
        {
          "label": "Formal verification — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Formal_verification"
        },
        {
          "label": "Computer simulation — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Computer_simulation"
        }
      ]
    },
    "questions": [
      {
        "q": "Why is formal verification considered stronger than testing?",
        "options": [
          "It is always faster to perform",
          "It proves a property holds for all possible inputs, not just the tested cases",
          "It requires no mathematical knowledge",
          "It replaces the need for a specification"
        ],
        "answer": 1,
        "explain": "Testing can only confirm behaviour on the specific inputs you tried. Formal verification mathematically proves a property is true for every possible input, giving much stronger guarantees — at a higher cost of effort.",
        "theory": {
          "points": [
            "Testing: checks specific examples, can find bugs but not prove their absence",
            "Formal verification: mathematically proves a property for all cases",
            "Used where failure is very costly (safety-critical systems)"
          ],
          "code": null
        }
      },
      {
        "q": "When is simulation usually preferred over an analytical (formula-based) model?",
        "options": [
          "When the system is simple enough to solve exactly with a formula",
          "When the system is too complex or unpredictable for a clean mathematical solution",
          "Simulation is never useful in research",
          "Only when no computer is available"
        ],
        "answer": 1,
        "explain": "Simulation runs a model repeatedly, often with randomness, to study behaviour statistically — a practical choice when the system is too complex, non-linear, or uncertain for an exact formula.",
        "theory": {
          "points": [
            "Analytical model: exact formula-based answer",
            "Simulation: repeated runs, statistical analysis of results",
            "Complex, uncertain systems favour simulation"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 28,
    "name": "Requirements and Business Analysis for Software Systems",
    "competence": "Master",
    "tags": [
      "stakeholder analysis",
      "traceability",
      "prioritization"
    ],
    "reading": {
      "competences": [
        "Explain why requirements traceability matters",
        "Describe a technique for prioritizing requirements",
        "Understand the purpose of stakeholder analysis"
      ],
      "sections": [
        {
          "heading": "Traceability: connecting requirements to the system",
          "text": "Requirements traceability means keeping a clear link between each requirement, the design decisions that address it, the code that implements it, and the tests that verify it. Without traceability, when a requirement changes, nobody can quickly find everything affected — leading to missed updates and hidden bugs. Traceability makes changes safer and audits (like regulatory compliance checks) much easier."
        },
        {
          "heading": "Prioritizing requirements: MoSCoW",
          "text": "Not all requirements are equally important, and time is always limited. MoSCoW is one common prioritization technique that sorts requirements into Must have (essential), Should have (important but not vital), Could have (nice to have), and Won't have this time (explicitly deferred). This forces stakeholders to agree openly on trade-offs instead of silently disagreeing about what 'important' means."
        }
      ],
      "links": [
        {
          "label": "Requirements traceability — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Requirements_traceability"
        },
        {
          "label": "MoSCoW method — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/MoSCoW_method"
        }
      ]
    },
    "questions": [
      {
        "q": "Why does requirements traceability matter?",
        "options": [
          "It makes the requirements document look longer",
          "It lets you quickly find everything affected when a requirement changes",
          "It is only useful for marketing purposes",
          "It replaces the need for testing"
        ],
        "answer": 1,
        "explain": "Traceability links a requirement to its design, code, and tests. When the requirement changes, you can find and update everything connected to it instead of missing something and introducing hidden bugs.",
        "theory": {
          "points": [
            "Traceability links requirement → design → code → test",
            "Missing traceability makes change impact hard to assess",
            "Important for audits and regulated industries"
          ],
          "code": null
        }
      },
      {
        "q": "In the MoSCoW prioritization technique, what does 'Must have' mean?",
        "options": [
          "A feature that is nice but optional",
          "An essential requirement, without which the project fails",
          "A requirement explicitly excluded from this release",
          "A requirement no one has discussed yet"
        ],
        "answer": 1,
        "explain": "'Must have' marks requirements that are essential — the project is considered unsuccessful without them. 'Should have', 'Could have', and 'Won't have this time' represent decreasing priority.",
        "theory": {
          "points": [
            "Must have: essential, non-negotiable",
            "Should have: important, but project can succeed without it",
            "Could have / Won't have: lower priority, explicitly deferred"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 29,
    "name": "Advanced Software and Intelligent Systems Architecture",
    "competence": "Master",
    "tags": [
      "quality attributes",
      "ADR",
      "scalability"
    ],
    "reading": {
      "competences": [
        "Define architecture quality attributes like scalability and maintainability",
        "Explain the purpose of an Architecture Decision Record (ADR)",
        "Understand that architecture decisions are trade-offs, not universal 'best' answers"
      ],
      "sections": [
        {
          "heading": "Quality attributes shape architecture",
          "text": "Architecture decisions are driven by quality attributes — non-functional needs like scalability (can it handle growth?), maintainability (can it be changed safely later?), and performance (is it fast enough?). Different systems prioritise these differently: a banking system prioritises security and reliability, while a prototype app might prioritise speed of development instead. There is no universally 'correct' architecture — only one that fits the priorities of a specific system."
        },
        {
          "heading": "Recording why, not just what",
          "text": "An Architecture Decision Record (ADR) is a short document that captures one important architecture decision: what was decided, what alternatives were considered, and why this option was chosen over the others. Months later, when someone asks 'why did we choose this database?', an ADR gives the answer instead of relying on memory or guesswork, and helps avoid repeating debates that were already settled."
        }
      ],
      "links": [
        {
          "label": "Software quality — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Software_quality"
        },
        {
          "label": "Architectural decision — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Architectural_pattern"
        }
      ]
    },
    "questions": [
      {
        "q": "Why might two well-designed systems have very different architectures?",
        "options": [
          "One of them must be badly designed",
          "Different systems prioritise different quality attributes based on their needs",
          "Architecture is always identical for every system",
          "Only the programming language matters"
        ],
        "answer": 1,
        "explain": "A system optimised for security and reliability (like banking software) looks very different from one optimised for fast iteration (like an early-stage prototype), because their priorities among quality attributes differ.",
        "theory": {
          "points": [
            "Quality attributes: scalability, maintainability, performance, security, etc.",
            "Priorities differ by system context and goals",
            "There is no single 'best' architecture — only trade-offs suited to a purpose"
          ],
          "code": null
        }
      },
      {
        "q": "What is the main purpose of an Architecture Decision Record (ADR)?",
        "options": [
          "To record what was decided, the alternatives considered, and why the choice was made",
          "To replace the need for code comments entirely",
          "To describe the company's holiday policy",
          "To store user passwords"
        ],
        "answer": 0,
        "explain": "An ADR preserves the reasoning behind an important architectural choice, so future team members understand not just what was built, but why — avoiding wasted time re-debating settled decisions.",
        "theory": {
          "points": [
            "ADR captures decision + alternatives + reasoning",
            "Prevents 'why did we do this?' confusion later",
            "Usually short — one decision per document"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 30,
    "name": "Advanced Project Management in Software Engineering",
    "competence": "Master",
    "tags": [
      "risk management",
      "critical path",
      "resource planning"
    ],
    "reading": {
      "competences": [
        "Describe the first step in risk management",
        "Explain what the critical path of a project represents",
        "Understand why resource allocation affects the schedule"
      ],
      "sections": [
        {
          "heading": "Managing risk before it happens",
          "text": "Risk management starts with identification — listing what could go wrong (a key developer leaving, a vendor delay, an unclear requirement). Only after risks are identified can you assess how likely and how damaging each one is, and decide how to respond: avoid it, reduce it, transfer it (like insurance), or accept it. Skipping identification means you can only react to problems, never prepare for them."
        },
        {
          "heading": "The critical path",
          "text": "In a project made of many tasks with dependencies, the critical path is the longest sequence of dependent tasks from start to finish — it determines the minimum possible project duration. Delaying any task on the critical path delays the whole project; delaying a task NOT on the critical path (if there's spare time, called slack) might not affect the deadline at all. Knowing the critical path tells a manager exactly where delays are dangerous."
        }
      ],
      "links": [
        {
          "label": "Risk management — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Risk_management"
        },
        {
          "label": "Critical path method — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Critical_path_method"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the first step in a typical risk management process?",
        "options": [
          "Immediately buy insurance for everything",
          "Identify what could go wrong",
          "Ignore risks until they happen",
          "Fire the project team"
        ],
        "answer": 1,
        "explain": "You cannot assess or respond to a risk you haven't identified. Risk management always starts by systematically listing potential risks, before assessing their likelihood and impact.",
        "theory": {
          "points": [
            "Step 1: Identify risks",
            "Step 2: Assess likelihood and impact",
            "Step 3: Decide a response (avoid, reduce, transfer, accept)"
          ],
          "code": null
        }
      },
      {
        "q": "A task is NOT on the critical path and has 3 days of slack. What happens if it's delayed by 2 days?",
        "options": [
          "The whole project is automatically delayed by 2 days",
          "The project deadline is likely unaffected, since the task has slack",
          "The task must be cancelled",
          "The critical path changes to include this task automatically"
        ],
        "answer": 1,
        "explain": "Slack means a task can be delayed by that amount without affecting the project's overall deadline. A 2-day delay on a task with 3 days of slack still leaves 1 day of slack — the deadline is unaffected.",
        "theory": {
          "points": [
            "Critical path = longest chain of dependent tasks, determines minimum project duration",
            "Delays on the critical path delay the whole project",
            "Slack = how much a non-critical task can slip without affecting the deadline"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 31,
    "name": "Software and Intelligent Systems Lifecycle Methodology",
    "competence": "Master",
    "tags": [
      "waterfall",
      "spiral",
      "agile",
      "methodology selection"
    ],
    "reading": {
      "competences": [
        "Explain what the spiral model emphasises",
        "Identify when Waterfall is still an appropriate choice",
        "Compare lifecycle methodologies by risk and flexibility"
      ],
      "sections": [
        {
          "heading": "The spiral model: risk-driven iteration",
          "text": "The spiral model combines iterative development with a strong focus on risk analysis: each cycle (loop of the spiral) plans, identifies and analyses risks, builds a piece of the system, and gets it reviewed before starting the next cycle. It's especially suited to large, high-risk projects, where discovering a fundamental problem early — through repeated risk analysis — is far cheaper than discovering it after full development."
        },
        {
          "heading": "When Waterfall still makes sense",
          "text": "Despite being less flexible than Agile, Waterfall remains appropriate when requirements are genuinely stable and well understood, when regulatory or contractual reasons require a full upfront plan, or for projects with a fixed, well-defined scope where an iterative approach would add overhead without benefit — for example, replacing a legacy system with an already fully specified equivalent."
        }
      ],
      "links": [
        {
          "label": "Spiral model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Spiral_model"
        },
        {
          "label": "Waterfall model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Waterfall_model"
        }
      ]
    },
    "questions": [
      {
        "q": "What does the spiral model emphasise more than a simple iterative model?",
        "options": [
          "Ignoring risks to move faster",
          "Repeated, explicit risk analysis at each cycle",
          "Never allowing any changes after the first cycle",
          "Skipping planning entirely"
        ],
        "answer": 1,
        "explain": "The spiral model's defining feature is that each cycle includes deliberate risk analysis before building further — making it well suited to large or uncertain projects where catching a fundamental problem early is critical.",
        "theory": {
          "points": [
            "Each loop: plan → analyse risk → build → review",
            "Well suited to large, high-risk, or poorly understood projects",
            "More overhead than simple iterative or Agile approaches"
          ],
          "code": null
        }
      },
      {
        "q": "In which situation is the Waterfall model still a reasonable choice?",
        "options": [
          "When requirements are expected to change constantly",
          "When requirements are stable, well understood, and a regulatory process requires a full upfront plan",
          "Waterfall is never a reasonable choice anymore",
          "Only for very small hobby projects"
        ],
        "answer": 1,
        "explain": "Waterfall works well when the scope is genuinely fixed and understood in advance — for example, projects bound by regulatory documentation requirements, where a full upfront plan is expected and requirements are unlikely to shift.",
        "theory": {
          "points": [
            "Waterfall fits stable, well-understood requirements",
            "Agile/spiral fit uncertain or evolving requirements",
            "Methodology choice should match the nature of the project, not fashion"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 32,
    "name": "Quality Management for Software and Intelligent Systems",
    "competence": "Master",
    "tags": [
      "ISO 25010",
      "metrics",
      "quality standards"
    ],
    "reading": {
      "competences": [
        "Name what a quality standard like ISO/IEC 25010 covers",
        "Give an example of a software quality metric",
        "Understand why quality is measured, not just assumed"
      ],
      "sections": [
        {
          "heading": "Standardising what 'quality' means",
          "text": "'Quality' is vague unless it's broken down into concrete characteristics. ISO/IEC 25010 defines a standard set of software quality characteristics, including functional suitability, performance efficiency, reliability, security, maintainability, and portability. Using a shared standard lets teams communicate precisely about which kind of quality they mean, instead of arguing past each other with a single fuzzy word."
        },
        {
          "heading": "Measuring quality with metrics",
          "text": "A quality metric turns an abstract characteristic into a measurable number. Defect density (number of bugs found per thousand lines of code) is a common reliability metric. Cyclomatic complexity (roughly, how many independent paths through a function exist) is a common maintainability metric — higher complexity usually means the code is harder to understand and test. Metrics let teams track quality over time and compare objectively, instead of relying only on opinions."
        }
      ],
      "links": [
        {
          "label": "ISO/IEC 25010 — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/ISO/IEC_25010"
        },
        {
          "label": "Software metric — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Software_metric"
        }
      ]
    },
    "questions": [
      {
        "q": "What does a standard like ISO/IEC 25010 mainly provide?",
        "options": [
          "A single programming language for all software",
          "A shared, defined set of software quality characteristics",
          "A list of banned software libraries",
          "A pricing model for software"
        ],
        "answer": 1,
        "explain": "ISO/IEC 25010 breaks the vague word 'quality' into specific, agreed characteristics like reliability, security, and maintainability, so teams can discuss and evaluate quality precisely rather than subjectively.",
        "theory": {
          "points": [
            "Quality characteristics include: functionality, performance, reliability, security, maintainability, portability",
            "A shared standard prevents miscommunication about 'quality'",
            "Each characteristic can be assessed with specific metrics"
          ],
          "code": null
        }
      },
      {
        "q": "What does defect density measure?",
        "options": [
          "How fast the software runs",
          "The number of bugs found per amount of code (e.g. per 1,000 lines)",
          "The number of developers on the team",
          "How many users the software has"
        ],
        "answer": 1,
        "explain": "Defect density is a reliability metric that normalises bug counts by code size, letting teams compare quality across modules or releases of different sizes fairly.",
        "theory": {
          "points": [
            "Defect density = defects found / size of code (often per KLOC)",
            "Cyclomatic complexity measures how many independent paths a function has",
            "Metrics enable objective tracking of quality over time"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 33,
    "name": "Intelligent Decision Support Systems",
    "competence": "Master",
    "tags": [
      "DSS",
      "multi-criteria decisions",
      "WSM"
    ],
    "reading": {
      "competences": [
        "Explain the main purpose of a Decision Support System",
        "Describe the basic idea of the Weighted Sum Model (WSM)",
        "Understand why multi-criteria decisions need structured methods"
      ],
      "sections": [
        {
          "heading": "What a Decision Support System does",
          "text": "A Decision Support System (DSS) does not make decisions on its own — it helps a human decision-maker by organising data, running models, and presenting options clearly, especially when a decision involves many factors that are hard to weigh mentally at once. A good DSS makes the trade-offs behind a decision visible, rather than hiding them inside a single opaque recommendation."
        },
        {
          "heading": "Weighted Sum Model — combining several criteria",
          "text": "When choosing between options that differ on several criteria (cost, quality, delivery time), the Weighted Sum Model gives each criterion a weight reflecting its importance, scores each option on each criterion, multiplies score by weight, and adds these up to get one overall score per option. This turns a complicated, multi-dimensional comparison into a single ranked list, while keeping the reasoning behind it fully transparent."
        }
      ],
      "links": [
        {
          "label": "Decision support system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Decision_support_system"
        },
        {
          "label": "Weighted sum model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Weighted_sum_model"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main role of a Decision Support System?",
        "options": [
          "To replace the human decision-maker entirely",
          "To organise data and models to help a human make a better-informed decision",
          "To only store historical data with no analysis",
          "To automatically execute every decision without review"
        ],
        "answer": 1,
        "explain": "A DSS supports, rather than replaces, human judgment. It organises relevant data and models so the decision-maker can see options and trade-offs clearly, especially when many factors are involved.",
        "theory": {
          "points": [
            "DSS = tool that supports, not replaces, human decisions",
            "Especially useful for decisions with many competing factors",
            "Makes trade-offs visible rather than hidden"
          ],
          "code": null
        }
      },
      {
        "q": "In the Weighted Sum Model, what happens to each option's scores on different criteria?",
        "options": [
          "They are ignored except for the highest one",
          "Each score is multiplied by the criterion's weight, then summed to get one overall score",
          "Only the cheapest option is automatically chosen",
          "Scores are averaged without weights"
        ],
        "answer": 1,
        "explain": "WSM combines multiple criteria into a single comparable number by weighting each criterion by its importance, multiplying by the option's score on that criterion, and summing across all criteria.",
        "theory": {
          "points": [
            "Each criterion gets a weight reflecting importance",
            "Overall score = sum of (weight × score) for each criterion",
            "Options can then be ranked by their overall score"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 34,
    "name": "Software and Technologies for Intelligent Systems",
    "competence": "Master",
    "tags": [
      "ontology",
      "knowledge representation",
      "tools"
    ],
    "reading": {
      "competences": [
        "Explain what an ontology represents",
        "Describe the purpose of a knowledge-modelling tool",
        "Understand why representing knowledge formally helps intelligent systems"
      ],
      "sections": [
        {
          "heading": "Ontologies: modelling what things mean",
          "text": "An ontology is a formal description of the concepts in a domain and the relationships between them — for example, in medicine, an ontology might define that 'flu' is a type of 'disease', which 'has symptom' 'fever'. Representing knowledge this way lets software reason about meaning, not just match text — for example, recognising that a search for 'illness' should also return results about 'flu', because the ontology defines that relationship."
        },
        {
          "heading": "Tools for building intelligent systems",
          "text": "Specialised tools exist to build and manage knowledge-based systems without writing everything from scratch. Tools like Protégé let researchers build and edit ontologies visually, and rule-engine tools let developers define and test inference rules. Using these tools speeds up development and reduces errors compared to writing knowledge representation code by hand."
        }
      ],
      "links": [
        {
          "label": "Ontology (information science) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Ontology_(information_science)"
        },
        {
          "label": "Protégé (software) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Prot%C3%A9g%C3%A9_(software)"
        }
      ]
    },
    "questions": [
      {
        "q": "What does an ontology represent in an intelligent system?",
        "options": [
          "Only the visual design of an application",
          "The concepts of a domain and the relationships between them",
          "A list of random test data",
          "The server's network configuration"
        ],
        "answer": 1,
        "explain": "An ontology formally defines concepts and how they relate ('flu is a type of disease', 'flu has symptom fever'), letting software reason about meaning rather than just matching keywords.",
        "theory": {
          "points": [
            "Ontology = concepts + relationships in a domain",
            "Enables reasoning about meaning, not just text matching",
            "Widely used in medical, legal, and scientific knowledge systems"
          ],
          "code": null
        }
      },
      {
        "q": "What is the benefit of using a tool like Protégé to build an ontology?",
        "options": [
          "It removes the need to think about the domain at all",
          "It lets researchers build and edit ontologies visually, speeding up development",
          "It only works for spreadsheets",
          "It replaces the need for any knowledge modelling"
        ],
        "answer": 1,
        "explain": "Specialised tools provide a visual, structured way to define concepts and relationships, reducing errors and effort compared to hand-writing knowledge representation code.",
        "theory": {
          "points": [
            "Protégé: visual ontology-building tool",
            "Rule engines: define and test inference rules",
            "Tools reduce manual effort and errors in knowledge modelling"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 35,
    "name": "Mathematics for Scientific Research",
    "competence": "Master",
    "tags": [
      "hypothesis testing",
      "p-value",
      "statistics"
    ],
    "reading": {
      "competences": [
        "Explain what a null hypothesis represents",
        "Interpret a p-value correctly",
        "Understand why statistical significance is not the same as practical importance"
      ],
      "sections": [
        {
          "heading": "The null hypothesis",
          "text": "In hypothesis testing, the null hypothesis is a default statement of 'no effect' or 'no difference' — for example, 'this new algorithm is no faster than the old one'. The researcher collects data and checks whether it's unlikely enough under this default assumption to reject it in favour of the alternative (the new algorithm IS faster). This structure protects against seeing a pattern in data that's really just random chance."
        },
        {
          "heading": "What a p-value actually tells you",
          "text": "The p-value is the probability of seeing data at least as extreme as what you observed, IF the null hypothesis were true. A small p-value (commonly below 0.05) suggests the observed result would be unlikely under 'no effect', giving evidence against the null hypothesis. A p-value does NOT tell you the probability that your hypothesis is true, and a statistically significant result is not automatically a practically important one — a tiny, meaningless difference can still be 'statistically significant' with enough data."
        }
      ],
      "links": [
        {
          "label": "Statistical hypothesis testing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Statistical_hypothesis_testing"
        },
        {
          "label": "P-value — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/P-value"
        }
      ]
    },
    "questions": [
      {
        "q": "What does the null hypothesis typically represent?",
        "options": [
          "The result the researcher hopes to prove",
          "A default assumption of no effect or no difference",
          "A guaranteed true statement",
          "The final conclusion of the study"
        ],
        "answer": 1,
        "explain": "The null hypothesis is the cautious default ('no difference', 'no effect'). The researcher looks for enough evidence in the data to reject this default in favour of an alternative hypothesis.",
        "theory": {
          "points": [
            "Null hypothesis: default 'no effect' assumption",
            "Alternative hypothesis: what the researcher suspects instead",
            "Data must provide enough evidence to reject the null hypothesis"
          ],
          "code": null
        }
      },
      {
        "q": "A study reports p = 0.03. What is the correct interpretation?",
        "options": [
          "There is a 97% chance the hypothesis is true",
          "If the null hypothesis were true, data this extreme would occur about 3% of the time",
          "The effect is definitely large and important",
          "The study is automatically wrong"
        ],
        "answer": 1,
        "explain": "A p-value is a conditional probability: assuming the null hypothesis is true, it's the chance of seeing data this extreme or more. It says nothing directly about the probability the hypothesis itself is true, and nothing about practical importance.",
        "theory": {
          "points": [
            "p-value ≠ probability the hypothesis is true",
            "Small p-value = data unlikely under 'no effect'",
            "Statistical significance ≠ practical importance"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 36,
    "name": "Big Data Analysis Methods",
    "competence": "Master",
    "tags": [
      "big data",
      "distributed processing",
      "3 Vs"
    ],
    "reading": {
      "competences": [
        "Explain the '3 Vs' of Big Data",
        "Understand why distributed processing frameworks are needed",
        "Recognise when a dataset genuinely requires 'Big Data' tools"
      ],
      "sections": [
        {
          "heading": "The 3 Vs of Big Data",
          "text": "Big Data is often described using three characteristics: Volume (very large amount of data), Velocity (data arriving fast, sometimes continuously), and Variety (many different data formats — text, images, logs, sensor readings). A dataset that is simply large but fits comfortably on one computer and doesn't need to be processed constantly may not really need 'Big Data' tools at all — the term describes a specific set of challenges, not just 'a lot of data'."
        },
        {
          "heading": "Why distributed processing is needed",
          "text": "When data is too large to fit in one machine's memory, or arrives too fast to process on one machine, frameworks like Hadoop and Spark split the work across many machines, each processing a portion of the data in parallel, then combine the results. This lets organisations process datasets far larger than any single computer could handle, but it introduces coordination challenges — like making sure partial failures don't corrupt the final result."
        }
      ],
      "links": [
        {
          "label": "Big data — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Big_data"
        },
        {
          "label": "Apache Spark — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Apache_Spark"
        }
      ]
    },
    "questions": [
      {
        "q": "What do the '3 Vs' of Big Data stand for?",
        "options": [
          "Value, Version, Vendor",
          "Volume, Velocity, Variety",
          "Visual, Verbal, Verified",
          "Virtual, Vertical, Vector"
        ],
        "answer": 1,
        "explain": "Volume (amount), Velocity (speed of arrival), and Variety (different formats) are the classic three characteristics used to describe what makes data 'Big Data' rather than just 'a lot of rows in a spreadsheet'.",
        "theory": {
          "points": [
            "Volume: how much data",
            "Velocity: how fast it arrives / must be processed",
            "Variety: how many different formats or sources"
          ],
          "code": null
        }
      },
      {
        "q": "Why do frameworks like Hadoop and Spark split work across many machines?",
        "options": [
          "Because a single machine can't hold or process the data fast enough alone",
          "To make the code harder to write, for fun",
          "Because a single machine is always cheaper",
          "It's purely a marketing choice with no technical reason"
        ],
        "answer": 0,
        "explain": "When data exceeds one machine's memory or processing speed, splitting the work across many machines (running in parallel) is the practical way to process it in reasonable time.",
        "theory": {
          "points": [
            "Distributed processing splits data and work across many machines",
            "Enables handling datasets larger than any single machine",
            "Adds coordination challenges (failures, combining partial results)"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 37,
    "name": "Fundamentals of Research Methodology",
    "competence": "Master",
    "tags": [
      "research question",
      "citations",
      "methodology"
    ],
    "reading": {
      "competences": [
        "Describe a trait of a good research question",
        "Explain why citing sources properly matters",
        "Understand the general structure of a research paper"
      ],
      "sections": [
        {
          "heading": "What makes a research question good",
          "text": "A good research question is specific, answerable with evidence, and not already obviously settled. 'Does adding more RAM always make software faster?' is too broad and vague. 'Does increasing available RAM from 8GB to 16GB reduce response time for this specific web application under moderate load?' is specific enough to design a real experiment around, and gives a clear way to know when you have an answer."
        },
        {
          "heading": "Why citations matter",
          "text": "Citing sources gives credit for ideas that are not your own, lets readers verify your claims by checking the original source, and shows that your work builds on — rather than ignores — existing research. Failing to cite properly, even by accident, can be seen as academic misconduct, and undermines the trust readers place in your work."
        }
      ],
      "links": [
        {
          "label": "Research question — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Research_question"
        },
        {
          "label": "Citation — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Citation"
        }
      ]
    },
    "questions": [
      {
        "q": "Which trait makes a research question good?",
        "options": [
          "It is broad enough to mean almost anything",
          "It is specific and answerable through evidence",
          "It already has an obvious, universally known answer",
          "It cannot be tested at all"
        ],
        "answer": 1,
        "explain": "A specific, answerable question tells you exactly what to measure and how you'll know if you've found an answer. Vague or already-settled questions don't lead to meaningful research.",
        "theory": {
          "points": [
            "Specific questions guide a clear method",
            "Answerable means evidence can actually resolve it",
            "Avoid questions that are too broad or already well established"
          ],
          "code": null
        }
      },
      {
        "q": "Why is proper citation important in research writing?",
        "options": [
          "It has no real importance",
          "It gives credit for others' ideas and lets readers verify claims",
          "It is only required for very long papers",
          "It replaces the need for your own analysis"
        ],
        "answer": 1,
        "explain": "Citations acknowledge where ideas or data came from, allow readers to check the original source, and show how your work relates to and builds on existing research — skipping this can be considered academic misconduct.",
        "theory": {
          "points": [
            "Citations credit original authors",
            "They let readers verify and follow up on claims",
            "Missing citations can be treated as plagiarism, even if unintentional"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 38,
    "name": "Current Research Directions in Software Engineering",
    "competence": "Master",
    "tags": [
      "trends",
      "AI-assisted engineering",
      "low-code"
    ],
    "reading": {
      "competences": [
        "Give an example of an AI-assisted software engineering trend",
        "Name a reliable way to track current research trends",
        "Understand why staying current matters in a fast-moving field"
      ],
      "sections": [
        {
          "heading": "AI is changing how software gets built",
          "text": "AI-assisted software engineering is a fast-growing area: tools now help generate code, suggest fixes for bugs, and even help design test cases, based on patterns learned from large amounts of existing code. This doesn't remove the need for engineers to understand what they're building — it changes the kind of work engineers spend their time on, shifting more attention toward reviewing, verifying, and directing AI-generated work rather than typing every line by hand."
        },
        {
          "heading": "Tracking trends reliably",
          "text": "The most reliable way to follow research trends is through peer-reviewed journals and conferences in your field, where new ideas are checked by other experts before publication. Following well-known conferences (in software engineering: ICSE, FSE) and staying alert to reproducible, well-cited papers is much more reliable than following social media hype, which often overstates early or unverified results."
        }
      ],
      "links": [
        {
          "label": "AI-assisted software development — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Artificial_intelligence_in_software_development"
        },
        {
          "label": "Peer review — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Peer_review"
        }
      ]
    },
    "questions": [
      {
        "q": "How is AI changing the day-to-day work of software engineers?",
        "options": [
          "It has completely removed the need for engineers",
          "It shifts more time toward reviewing and directing AI-assisted work, alongside writing code",
          "It has no effect on software engineering",
          "It only affects graphic design"
        ],
        "answer": 1,
        "explain": "AI tools help with code generation, bug fixing, and testing, but engineers still need to understand, review, and verify what's produced — the balance of work shifts rather than disappearing.",
        "theory": {
          "points": [
            "AI tools assist with code, bug fixing, and test generation",
            "Human review and verification remain essential",
            "The skill mix engineers need is evolving, not vanishing"
          ],
          "code": null
        }
      },
      {
        "q": "What is a more reliable way to track current research trends than following social media hype?",
        "options": [
          "Peer-reviewed journals and established conferences in the field",
          "Random unverified blog posts",
          "Guessing based on personal opinion",
          "Ignoring new research entirely"
        ],
        "answer": 0,
        "explain": "Peer-reviewed venues involve expert review before publication, making them far more reliable than informal or unverified sources, which often exaggerate early or unproven results.",
        "theory": {
          "points": [
            "Peer review adds a layer of expert scrutiny before publication",
            "Established conferences (e.g. ICSE, FSE) are trusted venues in software engineering",
            "Social media can spread unverified or exaggerated claims quickly"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 39,
    "name": "Python for Data Science and Artificial Intelligence",
    "competence": "Elective",
    "tags": [
      "Python",
      "Pandas",
      "TensorFlow"
    ],
    "reading": {
      "competences": [
        "Explain what a Pandas DataFrame is used for",
        "Understand why data is split into training and test sets",
        "Recognise Python's role across data analysis, text, vision, and chatbot tasks"
      ],
      "sections": [
        {
          "heading": "Python's data toolkit",
          "text": "Python became the leading language for data work largely because of a few key libraries: NumPy handles fast numeric arrays, Pandas organises data into labelled tables (DataFrames) similar to spreadsheets, and Matplotlib draws charts. Together they let you load messy real-world data, clean it, and explore it with just a few lines of code, instead of writing everything from scratch."
        },
        {
          "heading": "From data to a trained model",
          "text": "Building a machine-learning model with libraries like Scikit-learn, TensorFlow, or Keras usually follows the same pattern: split your data into a training set (used to teach the model) and a test set (used to check how well it performs on data it has never seen). This same core workflow extends to more specialised tasks — analysing text (Text Mining), recognising images (computer vision), and building chatbots — all built on the same foundation of Python plus data."
        }
      ],
      "links": [
        {
          "label": "pandas documentation",
          "url": "https://pandas.pydata.org/docs/"
        },
        {
          "label": "Scikit-learn — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Scikit-learn"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a Pandas DataFrame mainly used for?",
        "options": [
          "Drawing 3D games",
          "Organising and analysing tabular data, like a spreadsheet in code",
          "Compiling C++ code",
          "Sending emails"
        ],
        "answer": 1,
        "explain": "A DataFrame is Pandas' core structure: a labelled table of rows and columns, which makes loading, filtering, and analysing real-world data much easier than working with plain lists.",
        "theory": {
          "points": [
            "DataFrame = table with labelled rows and columns",
            "NumPy handles fast numeric array operations underneath",
            "Matplotlib is commonly used to visualise the data afterward"
          ],
          "code": "<span class=\"kw\">import</span> pandas <span class=\"kw\">as</span> pd\ndf = pd.<span class=\"fn\">read_csv</span>(<span class=\"st\">\"data.csv\"</span>)\nprint(df.head())"
        }
      },
      {
        "q": "Why do you split data into a training set and a test set before building a model?",
        "options": [
          "To make the file smaller",
          "To check how well the model performs on data it has never seen before",
          "It is not necessary, it's just a tradition",
          "To make training faster only"
        ],
        "answer": 1,
        "explain": "If you test a model only on data it was trained on, it can look artificially accurate because it may have simply memorised the answers. Testing on unseen data gives an honest estimate of how the model will perform in the real world.",
        "theory": {
          "points": [
            "Training set: used to teach the model",
            "Test set: used to honestly evaluate the model afterward",
            "A model that does well only on training data is called 'overfit'"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 40,
    "name": "Startup and Business Development for IT",
    "competence": "Elective",
    "tags": [
      "startup",
      "marketing",
      "no-code"
    ],
    "reading": {
      "competences": [
        "Explain a method for validating a startup idea",
        "Describe the benefit of low-code/no-code prototyping",
        "Understand the basics of business analytics for a young company"
      ],
      "sections": [
        {
          "heading": "Validating an idea before building it",
          "text": "Before writing production code, a smart founder tests whether an idea solves a real problem people will pay for. Customer interviews — talking directly to potential users about their current problems and habits — are one of the cheapest and fastest ways to validate or kill an idea, long before spending months building something nobody wants."
        },
        {
          "heading": "Prototyping without full development",
          "text": "Low-code and no-code tools let you build a working prototype by connecting pre-built visual blocks instead of writing all the code by hand. This is much faster for testing an idea early, though it usually trades away flexibility — as a product grows and needs custom features, teams often move from no-code tools to traditional development."
        }
      ],
      "links": [
        {
          "label": "Customer development — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Customer_development"
        },
        {
          "label": "Low-code development platform — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Low-code_development_platform"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a cheap, fast way to validate whether a startup idea solves a real problem?",
        "options": [
          "Build the full product first, then ask users",
          "Talk directly to potential customers about their current problems and habits",
          "Guess based on personal opinion only",
          "Wait for competitors to prove it first"
        ],
        "answer": 1,
        "explain": "Customer interviews reveal whether a problem is real and painful enough that people would actually change behaviour or pay for a solution — without the cost of building anything yet.",
        "theory": {
          "points": [
            "Idea validation happens before heavy investment, not after",
            "Customer interviews are cheap and fast compared to building a product",
            "The goal is to learn, even if the answer is 'this idea doesn't work'"
          ],
          "code": null
        }
      },
      {
        "q": "What is a key benefit of low-code/no-code tools for an early-stage startup?",
        "options": [
          "They guarantee the final product will need no further changes",
          "They let you build and test a working prototype faster, without writing all the code by hand",
          "They are always cheaper than traditional development at every stage",
          "They remove the need to think about the business model"
        ],
        "answer": 1,
        "explain": "No-code tools speed up early testing by letting you assemble a working prototype from visual blocks. As the product matures and needs custom functionality, teams often transition to traditional coding.",
        "theory": {
          "points": [
            "Low-code/no-code trades some flexibility for speed",
            "Good for early validation, less suited to complex, custom products",
            "Many startups migrate to custom code as they scale"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 41,
    "name": "Databases, Data Warehouses and Web Development",
    "competence": "Elective",
    "tags": [
      "OLTP",
      "OLAP",
      "fullstack"
    ],
    "reading": {
      "competences": [
        "Explain the difference between OLTP and OLAP databases",
        "Identify the three layers of a fullstack web application",
        "Understand why a data warehouse is separate from a regular operational database"
      ],
      "sections": [
        {
          "heading": "OLTP vs OLAP",
          "text": "An OLTP (Online Transaction Processing) database is optimised for many small, fast operations — like recording one order at a time in a shop. An OLAP (Online Analytical Processing) database, often called a data warehouse, is optimised for large, complex queries that summarise huge amounts of historical data — like 'total sales by region for the last 3 years'. Using the operational OLTP database for heavy analytics would slow down the live system, which is why data is usually copied into a separate OLAP warehouse for reporting."
        },
        {
          "heading": "Fullstack: frontend, backend, database",
          "text": "A fullstack web application has three connected layers: the frontend (what the user sees and interacts with in the browser), the backend (server logic that processes requests and enforces rules), and the database (where data is stored persistently). A fullstack developer works across all three layers, understanding how a user's click travels from the browser, through the server, to the database, and back."
        }
      ],
      "links": [
        {
          "label": "Online transaction processing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Online_transaction_processing"
        },
        {
          "label": "Data warehouse — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Data_warehouse"
        }
      ]
    },
    "questions": [
      {
        "q": "Why is a separate data warehouse (OLAP) typically used instead of running heavy reports directly on the live operational (OLTP) database?",
        "options": [
          "Because OLTP databases cannot store numbers",
          "Because heavy analytical queries would slow down the live system handling daily transactions",
          "There is no real reason, it's just tradition",
          "Because data warehouses are always free"
        ],
        "answer": 1,
        "explain": "OLTP databases are tuned for fast, small, frequent operations. Running large analytical queries against them directly competes for the same resources and can slow down or lock the live system — so historical data is copied into a separate warehouse built for that purpose.",
        "theory": {
          "points": [
            "OLTP: many small, fast transactions (day-to-day operations)",
            "OLAP/warehouse: large analytical queries over historical data",
            "Keeping them separate protects live system performance"
          ],
          "code": null
        }
      },
      {
        "q": "In a fullstack web application, which layer stores data persistently?",
        "options": [
          "The frontend",
          "The backend logic only",
          "The database",
          "The web browser cache only"
        ],
        "answer": 2,
        "explain": "The database layer is responsible for persistently storing data. The frontend displays it, and the backend processes requests and applies business rules before reading or writing to the database.",
        "theory": {
          "points": [
            "Frontend: what the user sees and interacts with",
            "Backend: server-side logic and rules",
            "Database: persistent data storage"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 42,
    "name": "IT Team Leadership and Project Practicum",
    "competence": "Elective",
    "tags": [
      "leadership",
      "Scrum roles",
      "teamwork"
    ],
    "reading": {
      "competences": [
        "Describe a leadership style example (servant leadership)",
        "Explain the role of a Scrum Master",
        "Understand why team dynamics affect project outcomes"
      ],
      "sections": [
        {
          "heading": "Servant leadership in IT teams",
          "text": "Servant leadership flips the usual hierarchy: instead of directing every action, the leader focuses on removing obstacles and supporting the team so they can do their best work. In software teams, this often looks like a lead developer clearing blockers, protecting the team's focus time, and making decisions that serve the team's ability to deliver, rather than simply issuing top-down orders."
        },
        {
          "heading": "Roles in a real project team",
          "text": "In a Scrum-based project, a Scrum Master's role is to facilitate the process — running short daily meetings, removing obstacles, and protecting the team from disruptions — rather than assigning tasks directly. This is different from a traditional project manager role. Working in a real practicum project makes these roles concrete: you experience how communication gaps, unclear ownership, or missing facilitation can slow a team down even when everyone is technically skilled."
        }
      ],
      "links": [
        {
          "label": "Servant leadership — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Servant_leadership"
        },
        {
          "label": "Scrum (software development) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Scrum_(software_development)"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the core idea of servant leadership?",
        "options": [
          "The leader gives orders and expects obedience without discussion",
          "The leader focuses on removing obstacles and supporting the team",
          "There is no leader at all",
          "The leader only writes code, never manages anyone"
        ],
        "answer": 1,
        "explain": "Servant leadership reverses the typical top-down model: the leader's main job is enabling the team's success by clearing blockers and supporting their work, rather than micromanaging every task.",
        "theory": {
          "points": [
            "Traditional leadership: directs tasks top-down",
            "Servant leadership: removes obstacles, supports the team",
            "Both styles exist in real organisations; context determines which fits better"
          ],
          "code": null
        }
      },
      {
        "q": "What does a Scrum Master primarily do?",
        "options": [
          "Assigns every task to every team member directly",
          "Facilitates the process, runs meetings, and removes obstacles for the team",
          "Writes all the code for the project",
          "Sets the company's overall budget"
        ],
        "answer": 1,
        "explain": "The Scrum Master is a facilitator, not a traditional boss — their job is to keep the Scrum process running smoothly (meetings, obstacle removal) so the development team can focus on delivering work.",
        "theory": {
          "points": [
            "Scrum Master: facilitates process, removes obstacles",
            "Product Owner: decides priorities and what gets built",
            "Development team: builds the product"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 43,
    "name": "Cybersecurity and Artificial Intelligence",
    "competence": "Elective",
    "tags": [
      "ethical hacking",
      "AI security",
      "threat detection"
    ],
    "reading": {
      "competences": [
        "Explain the legal boundary that separates ethical hacking from illegal hacking",
        "Describe how AI can help detect security threats",
        "Understand a basic security risk introduced by AI systems"
      ],
      "sections": [
        {
          "heading": "Ethical hacking: same skills, explicit permission",
          "text": "Ethical hacking uses the same techniques as malicious attackers — probing systems for weaknesses — but with one crucial difference: explicit, documented permission from the system's owner. An ethical hacker (penetration tester) reports vulnerabilities so they can be fixed, instead of exploiting them. Doing the exact same actions without permission is illegal, regardless of good intentions."
        },
        {
          "heading": "AI as a security tool — and a security risk",
          "text": "AI models can help security teams by learning what 'normal' network activity looks like and flagging unusual patterns that might indicate an attack, often faster than a human watching logs manually. But AI systems introduce new risks too: an attacker can sometimes craft specially designed inputs (adversarial examples) to fool an AI model into making a wrong decision, which is a growing area of security research."
        }
      ],
      "links": [
        {
          "label": "Penetration test — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Penetration_test"
        },
        {
          "label": "Adversarial machine learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Adversarial_machine_learning"
        }
      ]
    },
    "questions": [
      {
        "q": "What legally separates ethical hacking from illegal hacking, when the techniques used are the same?",
        "options": [
          "Nothing — they are the same thing",
          "Explicit, documented permission from the system owner",
          "Ethical hackers use different tools entirely",
          "Ethical hacking is always done for free"
        ],
        "answer": 1,
        "explain": "The techniques can be identical, but ethical hacking requires clear, documented authorisation from the system's owner beforehand. Without that permission, the exact same actions are illegal.",
        "theory": {
          "points": [
            "Ethical hacking = authorised testing, reported responsibly",
            "Same actions without permission are illegal, regardless of intent",
            "Always requires a signed agreement (scope of engagement) beforehand"
          ],
          "code": null
        }
      },
      {
        "q": "How can AI help a security team detect threats?",
        "options": [
          "By learning normal activity patterns and flagging unusual deviations",
          "By making all systems automatically unhackable",
          "AI has no role in security",
          "By replacing the need for any human oversight"
        ],
        "answer": 0,
        "explain": "AI models trained on normal system behaviour can flag anomalies that might indicate an attack — often faster than manual log review — though results still need human judgment, and AI models themselves can be targeted by attackers.",
        "theory": {
          "points": [
            "AI can detect anomalies faster than manual review",
            "AI models can be fooled by specially crafted adversarial inputs",
            "AI supports, but doesn't replace, human security judgment"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 44,
    "name": "Programming Languages and Data Collection Basics",
    "competence": "Elective",
    "tags": [
      "Python",
      "Java",
      "data collection"
    ],
    "reading": {
      "competences": [
        "Explain the difference between statically and dynamically typed languages",
        "Understand why data cleaning is necessary before analysis",
        "Compare choosing Python vs Java for a beginner project"
      ],
      "sections": [
        {
          "heading": "Static vs dynamic typing",
          "text": "In a statically typed language like Java, you must declare a variable's type (int, String) and the compiler checks types before the program runs, catching many mistakes early. In a dynamically typed language like Python, a variable's type is decided while the program runs, and can even change — this is more flexible and often faster to write, but some type errors only show up when that specific line of code actually runs."
        },
        {
          "heading": "Why raw data needs cleaning",
          "text": "Real-world data collected from surveys, logs, or sensors is rarely ready to analyse directly — it usually contains missing values, duplicate entries, inconsistent formats (like '2024-01-01' vs '01/01/2024'), and outright errors. Data cleaning fixes or removes these problems before analysis, because even a good analysis method will produce wrong or misleading results if it's run on dirty data."
        }
      ],
      "links": [
        {
          "label": "Type system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Type_system"
        },
        {
          "label": "Data cleansing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Data_cleansing"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a key difference between Java (statically typed) and Python (dynamically typed)?",
        "options": [
          "Java checks variable types before running the program; Python decides types while it runs",
          "Python cannot use variables at all",
          "Java is always dynamically typed too",
          "There is no meaningful difference"
        ],
        "answer": 0,
        "explain": "Static typing (Java) catches many type mistakes at compile time, before the program runs. Dynamic typing (Python) is more flexible but some type errors only appear when that line actually executes.",
        "theory": {
          "points": [
            "Static typing: type checked before running (compile time)",
            "Dynamic typing: type checked while running (run time)",
            "Static typing catches more errors early; dynamic typing is faster to write"
          ],
          "code": null
        }
      },
      {
        "q": "Why is data cleaning usually necessary before analysis?",
        "options": [
          "Raw data is always perfect and ready to use",
          "Real-world data often has missing values, duplicates, and inconsistent formats that would distort results",
          "Cleaning data makes the file smaller only",
          "It is an optional step with no real effect"
        ],
        "answer": 1,
        "explain": "Even the best analysis method produces misleading results if applied to dirty data. Cleaning removes or fixes missing values, duplicates, and inconsistent formats so the analysis reflects reality accurately.",
        "theory": {
          "points": [
            "Common issues: missing values, duplicates, inconsistent formats",
            "'Garbage in, garbage out' — bad data gives bad results, regardless of method",
            "Cleaning is usually the most time-consuming step in a data project"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 45,
    "name": "Advanced Programming and Probabilistic Models",
    "competence": "Elective",
    "tags": [
      "generics",
      "collections",
      "Bayesian models"
    ],
    "reading": {
      "competences": [
        "Explain the benefit of generic collections",
        "Describe the basic idea of a Bayesian probabilistic model",
        "Understand how advanced language features reduce bugs"
      ],
      "sections": [
        {
          "heading": "Generics: type-safe reusable code",
          "text": "A generic collection, like List<String> in Java, lets you write one reusable structure that works with any type, while still catching type mistakes at compile time — trying to put a number into a List<String> is caught before the program even runs. Without generics, you'd either duplicate code for each type, or lose that safety check and risk runtime errors."
        },
        {
          "heading": "Bayesian models: updating beliefs with evidence",
          "text": "A Bayesian model starts with a prior belief (an initial probability estimate) and updates it as new evidence arrives, producing a posterior belief. For example, a spam filter might start assuming an email has a 10% chance of being spam, then update that estimate sharply upward after seeing the word 'lottery' in the subject line — this ability to formally combine prior knowledge with new evidence is the core idea behind Bayesian reasoning."
        }
      ],
      "links": [
        {
          "label": "Generic programming — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Generic_programming"
        },
        {
          "label": "Bayesian inference — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Bayesian_inference"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main benefit of a generic collection like List<String>?",
        "options": [
          "It works with any type while still catching type mistakes at compile time",
          "It removes the need for any type checking ever",
          "It only works with numbers",
          "It makes the program run in a different language"
        ],
        "answer": 0,
        "explain": "Generics let you write reusable, type-safe code: the compiler enforces that only the declared type (like String) goes into the collection, catching mistakes early instead of at runtime.",
        "theory": {
          "points": [
            "Generics avoid duplicating code for each type",
            "Type safety is checked at compile time, before running",
            "Common in modern statically typed languages like Java, C#"
          ],
          "code": "List&lt;String&gt; names = <span class=\"kw\">new</span> ArrayList&lt;&gt;();\nnames.add(<span class=\"st\">\"Anna\"</span>);\nnames.add(<span class=\"nm\">5</span>);  <span class=\"cm\">// compile-time error</span>"
        }
      },
      {
        "q": "In a Bayesian model, what happens to a prior belief when new evidence arrives?",
        "options": [
          "It is thrown away and ignored",
          "It is updated, combining the prior belief with the new evidence to form a posterior belief",
          "It stays exactly the same no matter what",
          "It becomes irrelevant to probability calculations"
        ],
        "answer": 1,
        "explain": "Bayesian reasoning formally combines an initial estimate (prior) with new evidence to produce an updated estimate (posterior) — this is what lets a spam filter, for example, sharply revise its estimate after seeing a suspicious word.",
        "theory": {
          "points": [
            "Prior: initial probability estimate before evidence",
            "Posterior: updated estimate after combining prior with evidence",
            "Used in spam filters, medical diagnosis, and many AI systems"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 46,
    "name": "Web Frameworks and Fuzzy Logic Systems",
    "competence": "Elective",
    "tags": [
      "frameworks",
      "fuzzy logic",
      "web apps"
    ],
    "reading": {
      "competences": [
        "Explain what a web framework provides that raw code doesn't",
        "Describe the idea of a membership function in fuzzy logic",
        "Understand when fuzzy logic is preferred over precise rules"
      ],
      "sections": [
        {
          "heading": "What a web framework saves you from writing",
          "text": "A web framework (like Django for Python or Spring for Java) provides ready-made solutions for common needs — routing URLs to code, handling forms, connecting to databases, and structuring your project — so developers don't rebuild these basics for every new project. This lets teams focus on what's unique to their application, instead of reinventing standard web plumbing every time."
        },
        {
          "heading": "Fuzzy logic and membership functions",
          "text": "In fuzzy logic, a membership function describes how strongly something belongs to a fuzzy category — for example, a temperature of 22°C might belong to 'warm' with strength 0.7 and to 'hot' with strength 0.2 at the same time, instead of being forced into exactly one category. This lets control systems (like an air conditioner) make smooth, gradual adjustments instead of abrupt on/off switching."
        }
      ],
      "links": [
        {
          "label": "Web framework — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Web_framework"
        },
        {
          "label": "Fuzzy logic — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Fuzzy_logic"
        }
      ]
    },
    "questions": [
      {
        "q": "What does a web framework mainly save a developer from doing?",
        "options": [
          "Rebuilding common web plumbing (routing, forms, database access) from scratch each project",
          "Writing any code at all",
          "Learning a programming language",
          "Designing the visual look of the site"
        ],
        "answer": 0,
        "explain": "Frameworks provide ready, tested solutions to problems almost every web app faces — like URL routing and database connections — so developers spend their time on what's unique to their application instead.",
        "theory": {
          "points": [
            "Frameworks provide reusable structure for common tasks",
            "Examples: Django (Python), Spring (Java), Express (Node.js)",
            "Using a framework speeds up development and reduces bugs in common plumbing"
          ],
          "code": null
        }
      },
      {
        "q": "In fuzzy logic, what does a membership function describe?",
        "options": [
          "Whether a user is logged in or not",
          "How strongly a value belongs to a fuzzy category, as a matter of degree",
          "The speed of a database query",
          "The exact price of a product"
        ],
        "answer": 1,
        "explain": "A membership function assigns a degree (between 0 and 1) of how much a value belongs to a category, allowing something to be 'partly warm and partly hot' instead of forcing a single, rigid label.",
        "theory": {
          "points": [
            "Membership function assigns a degree of belonging (0 to 1)",
            "A value can partially belong to more than one fuzzy category",
            "Used for smooth, gradual control decisions instead of rigid rules"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 47,
    "name": "Modern Web Development Frameworks",
    "competence": "Elective",
    "tags": [
      "SPA",
      "Node.js",
      "JavaScript"
    ],
    "reading": {
      "competences": [
        "Explain the benefit of a Single Page Application (SPA)",
        "Describe what Node.js allows JavaScript to do",
        "Understand the trade-off of building a SPA"
      ],
      "sections": [
        {
          "heading": "Single Page Applications",
          "text": "A traditional website reloads the whole page from the server every time you click a link. A Single Page Application (SPA) loads once, then uses JavaScript to update only the parts of the page that change, without a full reload — making the app feel faster and smoother, similar to using a desktop app. The trade-off is more complex JavaScript code and, without care, a slower initial page load."
        },
        {
          "heading": "JavaScript on the server: Node.js",
          "text": "JavaScript was originally built to run only inside a browser. Node.js changed that by letting JavaScript run on a server, handling requests, talking to databases, and serving data — just like Java or Python could. This means a developer can use one language (JavaScript) for both the frontend and the backend of a web application, which many teams find simplifies development and hiring."
        }
      ],
      "links": [
        {
          "label": "Single-page application — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Single-page_application"
        },
        {
          "label": "Node.js — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Node.js"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main benefit of a Single Page Application (SPA)?",
        "options": [
          "It never needs JavaScript",
          "It updates only the changed parts of the page, feeling faster and smoother than full page reloads",
          "It always loads faster than any traditional website",
          "It works only offline"
        ],
        "answer": 1,
        "explain": "By updating only the parts of the page that actually change, a SPA avoids the delay of reloading the entire page for every action, giving a smoother, app-like feel — though this adds JavaScript complexity.",
        "theory": {
          "points": [
            "Traditional site: full page reload on every navigation",
            "SPA: loads once, updates dynamically with JavaScript",
            "Trade-off: smoother experience, more complex frontend code"
          ],
          "code": null
        }
      },
      {
        "q": "What does Node.js allow JavaScript to do that it couldn't do originally?",
        "options": [
          "Run inside a spreadsheet",
          "Run on a server, handling requests and databases like a backend language",
          "Draw 3D graphics only",
          "Replace HTML entirely"
        ],
        "answer": 1,
        "explain": "JavaScript was built for browsers only. Node.js provides a runtime that lets JavaScript run outside the browser — on a server — handling backend tasks like an API or database connection, previously the job of languages like Java or Python.",
        "theory": {
          "points": [
            "Before Node.js, JavaScript ran only in browsers",
            "Node.js lets JavaScript run as backend/server code",
            "Enables using one language across frontend and backend"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 48,
    "name": "Data Warehousing, Business Intelligence and Big Data",
    "competence": "Elective",
    "tags": [
      "ETL",
      "BI dashboards",
      "KPI"
    ],
    "reading": {
      "competences": [
        "Name the three steps of an ETL process",
        "Explain the purpose of a KPI on a BI dashboard",
        "Understand how Big Data technologies connect to BI"
      ],
      "sections": [
        {
          "heading": "ETL: getting data ready for analysis",
          "text": "ETL stands for Extract, Transform, Load: Extract pulls data from source systems (like a sales database), Transform cleans and reshapes it into a consistent format, and Load puts the final result into a data warehouse ready for analysis. This process runs regularly (often nightly) to keep the warehouse up to date without disturbing the live operational systems."
        },
        {
          "heading": "KPIs and dashboards",
          "text": "A KPI (Key Performance Indicator) is a specific, measurable number chosen to track progress toward a goal — like 'monthly active users' or 'average delivery time'. A BI dashboard displays KPIs visually, often with colour-coded thresholds (green/yellow/red), so managers can spot problems at a glance instead of digging through raw data tables. Choosing the right KPIs — not too many, and genuinely tied to real goals — is what makes a dashboard useful rather than just decorative."
        }
      ],
      "links": [
        {
          "label": "Extract, transform, load — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Extract,_transform,_load"
        },
        {
          "label": "Performance indicator — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Performance_indicator"
        }
      ]
    },
    "questions": [
      {
        "q": "What does the 'T' in ETL stand for, and what does it do?",
        "options": [
          "Transfer — moving files between folders",
          "Transform — cleaning and reshaping data into a consistent format",
          "Test — checking software for bugs",
          "Track — monitoring server uptime"
        ],
        "answer": 1,
        "explain": "In ETL, Transform is the step where raw extracted data is cleaned, reformatted, and made consistent before being loaded into the warehouse — without this step, inconsistent or messy data would corrupt analysis.",
        "theory": {
          "points": [
            "Extract: pull data from source systems",
            "Transform: clean and reshape into a consistent format",
            "Load: place the ready data into the warehouse"
          ],
          "code": null
        }
      },
      {
        "q": "Why does a BI dashboard use KPIs with colour-coded thresholds instead of showing raw data tables?",
        "options": [
          "To make the dashboard prettier with no functional purpose",
          "So managers can spot problems and progress at a glance, without digging through raw data",
          "Colour has no real function on a dashboard",
          "To hide the actual numbers from managers"
        ],
        "answer": 1,
        "explain": "KPIs with visual thresholds turn large amounts of raw data into a quick, at-a-glance signal — a manager can instantly see whether a metric is on track (green) or needs attention (red), without manually analysing tables.",
        "theory": {
          "points": [
            "KPI: a specific, measurable indicator tied to a goal",
            "Dashboards visualise KPIs for fast interpretation",
            "Too many KPIs, or poorly chosen ones, reduce a dashboard's usefulness"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 49,
    "name": "Machine Learning and Neural Networks Basics",
    "competence": "Elective",
    "tags": [
      "supervised learning",
      "unsupervised learning",
      "hidden layers"
    ],
    "reading": {
      "competences": [
        "Give an example each of supervised and unsupervised learning",
        "Explain what a hidden layer does in a neural network",
        "Understand the general idea of training a model"
      ],
      "sections": [
        {
          "heading": "Supervised vs unsupervised learning",
          "text": "Supervised learning trains a model using labelled examples — inputs paired with known correct answers, like emails already marked 'spam' or 'not spam'. The model learns to predict the label for new, unseen inputs. Unsupervised learning works with unlabelled data, looking for structure or patterns on its own — like grouping customers into segments without anyone telling the model what the segments should be."
        },
        {
          "heading": "What a hidden layer does",
          "text": "A neural network has an input layer (raw data goes in), one or more hidden layers (where the network processes and combines information), and an output layer (the final prediction). Hidden layers let the network learn increasingly abstract features — for example, in image recognition, early hidden layers might detect edges, while later ones combine edges into shapes, and eventually into recognisable objects."
        }
      ],
      "links": [
        {
          "label": "Supervised learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Supervised_learning"
        },
        {
          "label": "Neural network (machine learning) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)"
        }
      ]
    },
    "questions": [
      {
        "q": "Which is an example of unsupervised learning?",
        "options": [
          "Predicting spam vs not-spam using emails already labelled by humans",
          "Grouping customers into segments without any predefined labels",
          "Comparing two numbers with an if statement",
          "Compiling a Java program"
        ],
        "answer": 1,
        "explain": "Unsupervised learning finds structure in data without predefined labels. Grouping customers by similarity, with no one telling the model what the groups should be, is a classic unsupervised (clustering) task.",
        "theory": {
          "points": [
            "Supervised learning: needs labelled examples (input + correct answer)",
            "Unsupervised learning: finds patterns without labels",
            "Choosing which to use depends on whether labelled data is available"
          ],
          "code": null
        }
      },
      {
        "q": "What is the general role of hidden layers in a neural network?",
        "options": [
          "They store the final answer only",
          "They process and combine information, learning increasingly abstract features",
          "They connect the computer to the internet",
          "They have no real function"
        ],
        "answer": 1,
        "explain": "Hidden layers sit between input and output, transforming raw data step by step into more abstract, useful representations — like detecting edges first, then shapes, then whole objects in an image.",
        "theory": {
          "points": [
            "Input layer: raw data enters",
            "Hidden layer(s): process and combine features",
            "Output layer: produces the final prediction"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 50,
    "name": "Databases and Web-Oriented Systems",
    "competence": "Elective",
    "tags": [
      "normalization",
      "REST API",
      "web systems"
    ],
    "reading": {
      "competences": [
        "Explain the purpose of database normalization",
        "Describe what 'stateless' means for a REST API",
        "Understand how web-oriented systems connect databases to users"
      ],
      "sections": [
        {
          "heading": "Why normalize a database",
          "text": "Normalization organises data to avoid storing the same information in multiple places. Without it, updating a customer's address might require changing it in ten different rows — and missing even one creates inconsistent data. Normalization splits data into related tables (like Customers and Orders, linked by a customer ID) so each fact is stored exactly once, making updates safe and consistent."
        },
        {
          "heading": "REST APIs: stateless communication",
          "text": "A REST API lets applications communicate over the web using standard HTTP methods (GET to read, POST to create, and so on). A key REST principle is 'stateless': each request must contain all the information needed to process it — the server doesn't remember anything about previous requests from that client. This makes REST APIs easier to scale, because any server in a group can handle any request, without needing to share memory of past interactions."
        }
      ],
      "links": [
        {
          "label": "Database normalization — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Database_normalization"
        },
        {
          "label": "Representational state transfer — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/REST"
        }
      ]
    },
    "questions": [
      {
        "q": "What problem does database normalization mainly prevent?",
        "options": [
          "Slow internet connections",
          "The same fact being stored in multiple places, causing inconsistent updates",
          "Programs running out of memory",
          "Users forgetting their passwords"
        ],
        "answer": 1,
        "explain": "Without normalization, the same piece of data (like a customer's address) can be duplicated across many rows. If you update it in one place but not another, the data becomes inconsistent — normalization prevents this by storing each fact once.",
        "theory": {
          "points": [
            "Normalization splits data into related tables to avoid duplication",
            "Each fact should ideally be stored in exactly one place",
            "Trade-off: normalized data sometimes needs more joins to read"
          ],
          "code": null
        }
      },
      {
        "q": "What does it mean for a REST API to be 'stateless'?",
        "options": [
          "The server remembers everything about every past request",
          "Each request contains all information needed; the server doesn't rely on memory of previous requests",
          "The API never returns any data",
          "It only works over a local network"
        ],
        "answer": 1,
        "explain": "Statelessness means every request is self-contained — the server doesn't need to recall anything from earlier requests. This makes it easy to distribute requests across many servers, since any server can handle any request.",
        "theory": {
          "points": [
            "Stateless: each request is independent and self-contained",
            "Makes horizontal scaling (adding more servers) easier",
            "Common HTTP methods: GET, POST, PUT, DELETE"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 51,
    "name": "Data Mining and Machine Learning Methods",
    "competence": "Elective",
    "tags": [
      "association rules",
      "precision",
      "recall"
    ],
    "reading": {
      "competences": [
        "Explain association rule mining with a market-basket example",
        "Distinguish precision from recall",
        "Understand why a single accuracy number can be misleading"
      ],
      "sections": [
        {
          "heading": "Market-basket analysis",
          "text": "Association rule mining looks for items that frequently appear together in transactions — the classic example is discovering that customers who buy bread often also buy butter. A store can use this to decide product placement or recommendations. The strength of a rule is usually measured by how often it holds true (confidence) and how common the pattern is overall (support)."
        },
        {
          "heading": "Precision and recall — two different kinds of 'correct'",
          "text": "Precision asks: of everything the model flagged as positive (like 'spam'), how many were actually correct? Recall asks: of everything that was actually positive, how many did the model successfully catch? A spam filter with high precision but low recall rarely makes false accusations but misses a lot of real spam. A model with high recall but low precision catches almost all spam but also wrongly flags many normal emails. Which one matters more depends on the cost of each type of mistake."
        }
      ],
      "links": [
        {
          "label": "Association rule learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Association_rule_learning"
        },
        {
          "label": "Precision and recall — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Precision_and_recall"
        }
      ]
    },
    "questions": [
      {
        "q": "A grocery store finds that customers who buy diapers frequently also buy baby wipes. What kind of analysis discovered this?",
        "options": [
          "Classification",
          "Association rule mining",
          "Formal verification",
          "Load testing"
        ],
        "answer": 1,
        "explain": "Finding items that frequently occur together in transactions is the core task of association rule mining, often used for product placement and recommendation systems.",
        "theory": {
          "points": [
            "Association rules find 'if A then often B' patterns in transaction data",
            "Support: how common the pattern is overall",
            "Confidence: how reliably the rule holds when A occurs"
          ],
          "code": null
        }
      },
      {
        "q": "A spam filter catches only 40% of real spam, but every email it flags as spam really is spam. What describes this filter?",
        "options": [
          "High precision, low recall",
          "High recall, low precision",
          "Both precision and recall are low",
          "Both precision and recall are high"
        ],
        "answer": 0,
        "explain": "The filter is never wrong when it flags something (high precision), but it misses most real spam (low recall, since it only catches 40% of actual spam cases).",
        "theory": {
          "points": [
            "Precision: of flagged positives, how many were correct",
            "Recall: of actual positives, how many were caught",
            "The right balance depends on which type of mistake is more costly"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 52,
    "name": "Designing and Securing Intelligent Systems",
    "competence": "Elective",
    "tags": [
      "system design",
      "AI security",
      "adversarial attacks"
    ],
    "reading": {
      "competences": [
        "Name the first step in designing an intelligent system",
        "Explain what an adversarial attack is",
        "Understand why intelligent systems need security considered from the start"
      ],
      "sections": [
        {
          "heading": "Starting an intelligent system design",
          "text": "Before choosing an algorithm or a model type, designing an intelligent system starts with clearly defining the problem: what decision or prediction is needed, what data is available, and how the system's output will actually be used. Jumping straight to picking a fancy model without this groundwork often produces something technically impressive but practically useless."
        },
        {
          "heading": "Adversarial attacks on AI models",
          "text": "An adversarial attack crafts input specifically designed to fool an AI model into a wrong output — for example, adding carefully calculated, nearly invisible noise to an image so a human still sees a 'cat' but the model confidently predicts 'dog'. This shows that AI models don't 'understand' images the way humans do; they respond to statistical patterns, which can be deliberately exploited. Designing secure intelligent systems means considering this risk from the start, not adding it as an afterthought."
        }
      ],
      "links": [
        {
          "label": "Systems design — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Systems_design"
        },
        {
          "label": "Adversarial machine learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Adversarial_machine_learning"
        }
      ]
    },
    "questions": [
      {
        "q": "What should come first when designing an intelligent system?",
        "options": [
          "Choosing the most advanced model available",
          "Clearly defining the problem, available data, and how the output will be used",
          "Writing the final report",
          "Deploying to production immediately"
        ],
        "answer": 1,
        "explain": "Without a clear understanding of the actual problem and how results will be used, even a technically advanced model can end up solving the wrong problem or producing outputs nobody can act on.",
        "theory": {
          "points": [
            "Design starts with the problem, not the algorithm",
            "Understanding available data shapes what's realistically possible",
            "How output will be used affects what 'good enough' means"
          ],
          "code": null
        }
      },
      {
        "q": "What is an adversarial attack on an AI model?",
        "options": [
          "A normal software bug found during testing",
          "Input specifically crafted to fool the model into a wrong output",
          "A slow network connection",
          "A missing software update"
        ],
        "answer": 1,
        "explain": "Adversarial attacks deliberately exploit how a model responds to statistical patterns rather than true understanding — small, carefully designed changes to input can cause confidently wrong predictions.",
        "theory": {
          "points": [
            "Adversarial examples: crafted inputs designed to fool a model",
            "Shows models rely on statistical patterns, not human-like understanding",
            "Security for AI systems should be considered during design, not only after deployment"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 53,
    "name": "Business Intelligence Technologies",
    "competence": "Elective",
    "tags": [
      "BI architecture",
      "KPI thresholds",
      "data warehouse"
    ],
    "reading": {
      "competences": [
        "Name the main components of a BI architecture",
        "Explain the purpose of threshold-based KPI monitoring",
        "Understand how BI turns raw data into decisions"
      ],
      "sections": [
        {
          "heading": "The components of a BI system",
          "text": "A Business Intelligence system typically has three connected parts: an ETL process that collects and prepares data, a data warehouse that stores the prepared data in a structure built for analysis, and dashboards or reports that present the results visually to decision-makers. Each piece depends on the one before it — poor data preparation leads to unreliable dashboards, no matter how good the visuals look."
        },
        {
          "heading": "Threshold-based KPI monitoring",
          "text": "Instead of asking managers to interpret raw numbers every time, a threshold-based dashboard defines clear boundaries in advance — for example, 'green if delivery time under 2 days, yellow if 2-4 days, red if over 4 days'. This turns a number into an immediate, unambiguous signal, and can also trigger alerts automatically when a KPI crosses into a concerning range, without anyone needing to actively check the dashboard."
        }
      ],
      "links": [
        {
          "label": "Business intelligence — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Business_intelligence"
        },
        {
          "label": "Dashboard (business) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Dashboard_(business)"
        }
      ]
    },
    "questions": [
      {
        "q": "What are the three main connected components of a typical BI system?",
        "options": [
          "Frontend, backend, database",
          "ETL process, data warehouse, dashboards/reports",
          "CPU, memory, storage",
          "Client, server, network"
        ],
        "answer": 1,
        "explain": "A BI system prepares data (ETL), stores it in an analysis-ready structure (data warehouse), and presents insights visually (dashboards/reports). Weakness at any stage — especially data preparation — undermines the whole system.",
        "theory": {
          "points": [
            "ETL: extract, transform, load data",
            "Data warehouse: stores analysis-ready data",
            "Dashboards/reports: present insights to decision-makers"
          ],
          "code": null
        }
      },
      {
        "q": "What is the main benefit of a threshold-based KPI dashboard?",
        "options": [
          "It hides numbers from managers",
          "It turns raw numbers into a clear, immediate signal (e.g. green/yellow/red) and can trigger automatic alerts",
          "It removes the need to collect data at all",
          "It only works for financial data"
        ],
        "answer": 1,
        "explain": "By defining acceptable ranges in advance, a threshold-based dashboard turns interpretation into an instant visual signal, and can proactively alert people when a metric crosses into a concerning range.",
        "theory": {
          "points": [
            "Thresholds define what counts as good, acceptable, or bad",
            "Colour-coding gives an instant visual read",
            "Automatic alerts reduce the need for constant manual monitoring"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 54,
    "name": "Team Communication and Innovation Management",
    "competence": "Elective",
    "tags": [
      "team communication",
      "innovation funnel"
    ],
    "reading": {
      "competences": [
        "Name a common barrier to team communication",
        "Describe the general idea of an innovation funnel",
        "Understand why not every idea should reach implementation"
      ],
      "sections": [
        {
          "heading": "Barriers to team communication",
          "text": "A common barrier in technical teams is assumed shared context — one person explains a problem assuming everyone already understands the background, leaving others confused but hesitant to ask. This is especially common in remote or cross-functional teams where people have different backgrounds. Explicitly stating assumptions and encouraging questions early reduces costly misunderstandings discovered much later."
        },
        {
          "heading": "The innovation funnel",
          "text": "An innovation funnel describes how many raw ideas gradually narrow down to a few that actually get built: idea generation produces many rough ideas, screening filters out weak ones early and cheaply, development refines the surviving ideas, and only a small number reach full implementation. Most ideas are meant to be filtered out — the funnel's purpose isn't to protect every idea, but to avoid wasting resources on the ones unlikely to succeed."
        }
      ],
      "links": [
        {
          "label": "Team communication — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Team"
        },
        {
          "label": "Innovation management — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Innovation_management"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a common communication barrier in technical teams?",
        "options": [
          "Too much documentation",
          "Assuming everyone shares the same background context, leaving others confused but hesitant to ask",
          "Speaking too clearly",
          "Meeting too rarely is never a problem"
        ],
        "answer": 1,
        "explain": "When someone explains something assuming shared background knowledge, listeners without that context often stay confused rather than admit it, leading to misunderstandings that surface much later, at higher cost.",
        "theory": {
          "points": [
            "Assumed shared context is a frequent, often invisible barrier",
            "Explicit assumptions reduce misunderstanding",
            "Especially important in remote or cross-functional teams"
          ],
          "code": null
        }
      },
      {
        "q": "What is the purpose of an innovation funnel narrowing many ideas down to a few?",
        "options": [
          "To make sure every single idea gets built eventually",
          "To filter out weak ideas early and cheaply, focusing resources on the strongest ones",
          "To slow down all innovation on purpose",
          "It has no real purpose"
        ],
        "answer": 1,
        "explain": "Most raw ideas won't succeed. The funnel is designed to screen out weaker ideas as early and cheaply as possible, so resources concentrate on developing the ideas most likely to succeed.",
        "theory": {
          "points": [
            "Idea generation → screening → development → implementation",
            "Filtering out weak ideas early saves resources",
            "Not every idea is meant to survive the funnel"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 55,
    "name": "Cloud, Distributed and Parallel Computing",
    "competence": "Elective",
    "tags": [
      "parallel computing",
      "elasticity",
      "distributed"
    ],
    "reading": {
      "competences": [
        "Explain the difference between parallel and distributed computing",
        "Describe what elasticity means in cloud computing",
        "Understand why splitting work across cores or machines speeds things up"
      ],
      "sections": [
        {
          "heading": "Parallel vs distributed computing",
          "text": "Parallel computing splits one task into pieces that run at the same time, usually on multiple cores of the same computer, sharing the same memory. Distributed computing splits work across separate computers connected by a network, each with its own memory, coordinating by sending messages. Parallel computing focuses on speeding up one machine's work; distributed computing focuses on combining the resources of many machines, often to handle scale a single machine could never reach."
        },
        {
          "heading": "Elasticity in the cloud",
          "text": "Elasticity means a cloud system can automatically add more resources (like servers) when demand increases, and remove them when demand drops — so you pay roughly for what you actually use, rather than owning enough hardware for your absolute peak load all year round. This is a major reason cloud computing is attractive for services with unpredictable or seasonal traffic, like online shops during a big sale."
        }
      ],
      "links": [
        {
          "label": "Parallel computing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Parallel_computing"
        },
        {
          "label": "Cloud computing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Cloud_computing"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the key difference between parallel and distributed computing?",
        "options": [
          "There is no difference",
          "Parallel computing shares memory on one machine; distributed computing coordinates separate machines over a network",
          "Distributed computing only works on one CPU core",
          "Parallel computing requires the internet"
        ],
        "answer": 1,
        "explain": "Parallel computing typically runs tasks on multiple cores of a single machine sharing memory directly. Distributed computing coordinates entirely separate machines, each with their own memory, communicating via network messages.",
        "theory": {
          "points": [
            "Parallel: multiple cores, shared memory, one machine",
            "Distributed: multiple machines, separate memory, network communication",
            "Both aim to do more work by splitting it up, but at different scales"
          ],
          "code": null
        }
      },
      {
        "q": "What does 'elasticity' mean in cloud computing?",
        "options": [
          "The cloud provider guarantees zero downtime forever",
          "Resources automatically scale up or down based on demand",
          "Data is stored on physical tape only",
          "Servers never need updates"
        ],
        "answer": 1,
        "explain": "Elasticity lets a cloud system add resources when demand rises and remove them when it falls, so organisations pay roughly for what they use instead of over-provisioning hardware for rare peak loads.",
        "theory": {
          "points": [
            "Elasticity: automatic scaling up and down with demand",
            "Avoids paying for unused capacity most of the time",
            "Especially valuable for unpredictable or seasonal traffic"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 56,
    "name": "Blockchain and AI-Based Solution Design",
    "competence": "Elective",
    "tags": [
      "blockchain",
      "ledger",
      "AI frameworks"
    ],
    "reading": {
      "competences": [
        "Explain what 'immutability' means for a blockchain",
        "Name criteria for choosing an AI framework for a project",
        "Understand the basic idea of a decentralized ledger"
      ],
      "sections": [
        {
          "heading": "Blockchain: an append-only, shared ledger",
          "text": "A blockchain is a chain of blocks, each containing data and a cryptographic link to the previous block, distributed across many participants instead of stored on one central server. Immutability means that once a block is added and confirmed, changing it would require also changing every block after it, across a majority of copies held by different participants — making tampering with old records extremely difficult, though not mathematically impossible in every design."
        },
        {
          "heading": "Choosing an AI framework",
          "text": "Picking a framework (like TensorFlow, PyTorch, or Scikit-learn) for an AI project depends on several practical factors: the type of task (deep learning vs classical machine learning), team familiarity (a team's existing skills matter more than a framework's theoretical benchmarks), community support and documentation, and how the model will eventually be deployed. There's no single 'best' framework — the right choice matches the specific project's needs and constraints."
        }
      ],
      "links": [
        {
          "label": "Blockchain — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Blockchain"
        },
        {
          "label": "TensorFlow — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/TensorFlow"
        }
      ]
    },
    "questions": [
      {
        "q": "What does 'immutability' mean for a blockchain?",
        "options": [
          "Data can be freely edited by anyone at any time",
          "Once a block is confirmed, changing it would require changing every block after it across many copies, making tampering very difficult",
          "The blockchain has no data at all",
          "Only one person can ever access the blockchain"
        ],
        "answer": 1,
        "explain": "Because each block links cryptographically to the one before it, and copies are distributed across many participants, altering old data would require redoing that work across a majority of the network — a very high barrier to tampering.",
        "theory": {
          "points": [
            "Each block links to the previous one cryptographically",
            "Copies are distributed across many participants (decentralized)",
            "Immutability makes tampering with historical records very difficult"
          ],
          "code": null
        }
      },
      {
        "q": "What is a reasonable factor to consider when choosing an AI framework for a project?",
        "options": [
          "Only the framework's name popularity on social media",
          "The type of task, team familiarity, community support, and deployment needs",
          "The framework must always be the newest one released",
          "Framework choice never actually matters"
        ],
        "answer": 1,
        "explain": "Practical factors — what kind of task you're solving, how comfortable your team already is with a tool, available documentation and community help, and how you'll deploy the result — matter far more than chasing the newest or most hyped option.",
        "theory": {
          "points": [
            "Match framework to task type (deep learning vs classical ML)",
            "Team familiarity often outweighs marginal performance differences",
            "Deployment requirements can rule out certain frameworks"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 57,
    "name": "DevOps and CI/CD Technologies",
    "competence": "Elective",
    "tags": [
      "DevOps culture",
      "automation",
      "pipelines"
    ],
    "reading": {
      "competences": [
        "Explain the main goal of DevOps culture",
        "Describe a benefit of an automated deployment pipeline",
        "Understand why collaboration between development and operations matters"
      ],
      "sections": [
        {
          "heading": "DevOps: breaking down the wall",
          "text": "Traditionally, development teams built software and operations teams ran it — often with limited communication, leading to blame when things went wrong ('it worked on my machine' vs 'ops broke it in production'). DevOps is a culture and set of practices that brings these teams closer together, sharing responsibility for both building and running software reliably, often supported by automation that makes releases faster and less risky."
        },
        {
          "heading": "Why automate the pipeline",
          "text": "An automated deployment pipeline runs the same tested steps every time code is released — build, test, package, deploy — removing manual, error-prone steps that a tired human might skip or get wrong under pressure. This consistency means releases become routine and low-risk events instead of stressful, rare occasions, which in turn lets teams release smaller changes more often, catching problems earlier."
        }
      ],
      "links": [
        {
          "label": "DevOps — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/DevOps"
        },
        {
          "label": "Continuous integration — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Continuous_integration"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the main goal of DevOps culture?",
        "options": [
          "To keep development and operations teams completely separate",
          "To bring development and operations closer together, sharing responsibility for reliable software delivery",
          "To remove the need for testing",
          "To eliminate the operations team entirely"
        ],
        "answer": 1,
        "explain": "DevOps addresses the traditional gap between building software (dev) and running it (ops) by encouraging shared responsibility, better communication, and automation — reducing blame and improving reliability.",
        "theory": {
          "points": [
            "Traditional split: dev builds, ops runs, limited communication",
            "DevOps: shared responsibility across both",
            "Automation supports faster, more reliable releases"
          ],
          "code": null
        }
      },
      {
        "q": "What is a key benefit of automating a deployment pipeline?",
        "options": [
          "It removes the need for any code at all",
          "It runs the same tested steps consistently every time, reducing manual, error-prone work",
          "It guarantees the software will never have bugs",
          "It makes releases happen less often on purpose"
        ],
        "answer": 1,
        "explain": "Automation ensures every release follows the same reliable steps, removing the risk of a manual step being skipped or done incorrectly under time pressure — making frequent, smaller releases practical and less risky.",
        "theory": {
          "points": [
            "Automated pipelines run build, test, package, deploy consistently",
            "Reduces human error in repetitive release steps",
            "Enables smaller, more frequent, lower-risk releases"
          ],
          "code": null
        }
      }
    ]
  },
  {
    "id": 58,
    "name": "Data Visualization, Simulation and Decision Analysis",
    "competence": "Elective",
    "tags": [
      "visualization",
      "simulation",
      "decision analysis"
    ],
    "reading": {
      "competences": [
        "Choose an appropriate chart type for showing a trend over time",
        "Explain a benefit of simulation compared to a real-world experiment",
        "Understand the purpose of decision analysis under uncertainty"
      ],
      "sections": [
        {
          "heading": "Choosing the right chart",
          "text": "A line chart is best for showing how a value changes over time, since it clearly reveals trends and direction. A bar chart is better for comparing distinct categories at a single point in time, like sales by region this month. Using the wrong chart type — like a pie chart for 20 categories — can hide the actual pattern in the data or actively mislead the viewer, even if the underlying numbers are correct."
        },
        {
          "heading": "Why simulate instead of experiment",
          "text": "Testing a new factory layout, a new traffic light pattern, or a new hospital scheduling system in the real world can be slow, expensive, and risky if it fails. A simulation lets you model the system in software and test many scenarios quickly and safely — including extreme or rare situations that would be dangerous or impractical to create in reality — before committing resources to build the real thing."
        }
      ],
      "links": [
        {
          "label": "Data visualization — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Data_visualization"
        },
        {
          "label": "Computer simulation — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Computer_simulation"
        }
      ]
    },
    "questions": [
      {
        "q": "You want to show how monthly website visitors changed over the past two years. Which chart type fits best?",
        "options": [
          "Pie chart",
          "Line chart",
          "A single number with no chart",
          "Word cloud"
        ],
        "answer": 1,
        "explain": "A line chart clearly shows how a value changes over time, making trends and direction easy to see — exactly what's needed for tracking visitors across many months.",
        "theory": {
          "points": [
            "Line chart: trends over time",
            "Bar chart: comparing distinct categories",
            "Pie chart: only works well for a few parts of a whole"
          ],
          "code": null
        }
      },
      {
        "q": "Why might an engineer simulate a new hospital scheduling system instead of testing it directly in a real hospital?",
        "options": [
          "Simulation is always less accurate and pointless",
          "Simulation is faster, cheaper, and safer, and can test rare or extreme scenarios without real-world risk",
          "Real-world testing is always cheaper",
          "Hospitals never need scheduling systems"
        ],
        "answer": 1,
        "explain": "A software simulation can run many scenarios — including rare or extreme cases — quickly and without risking patient care, letting the design be refined before any real-world rollout.",
        "theory": {
          "points": [
            "Simulation avoids the cost and risk of real-world testing",
            "Can explore extreme or rare scenarios safely",
            "Results still need validation against reality before full trust"
          ],
          "code": null
        }
      }
    ]
  }
];
