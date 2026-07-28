// ═══════════════════════════════════════════════════════════════════════
// SE&MIT Badges — COURSE CONTENT
//
// This is the ONLY file you need to edit to add, remove, or modify a course.
// Everything content-related lives here: name, tags, competence label,
// preparatory reading (competences / sections / further-reading links),
// and every quiz question (theory block, options, answer, explanation).
//
// Schema for one course:
// {
//   id:  <number>            unique, stable — used in URLs/certificates
//   name: <string>           displayed everywhere
//   competence: <string>     shown as the badge/pill label (e.g. "General Competence")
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
    "competence": "General Competence",
    "tags": [
      "C++",
      "algorithms",
      "OOP"
    ],
    "reading": {
      "competences": [
        "Write correct, memory-safe C++ programs using pointers and references",
        "Apply core OOP principles: encapsulation, inheritance, polymorphism",
        "Choose appropriate control structures and recursive solutions",
        "Reason about time and space complexity of basic algorithms"
      ],
      "sections": [
        {
          "heading": "Why pointers still matter",
          "text": "Even in an era of garbage-collected languages, understanding pointers and references is what lets you reason about how memory actually behaves. A pointer is a variable that stores an address and can be reseated or set to null; a reference is a permanent alias bound at initialisation. Confusing the two is one of the most common sources of undefined behaviour in production C++ code, so this distinction is worth internalising before you touch a single line of the quiz."
        },
        {
          "heading": "Encapsulation is a design decision, not a keyword",
          "text": "Marking a field private does nothing on its own — the value comes from designing a minimal, intention-revealing public interface that hides representation details. Classes that leak internal state force every caller to depend on implementation choices that should have stayed private, which is exactly the coupling encapsulation exists to prevent."
        },
        {
          "heading": "Recursion as decomposition",
          "text": "A recursive function is only correct if it has a well-defined base case and each recursive call moves strictly closer to it. Before writing recursive code, state the base case explicitly and verify that the recursive step reduces the problem size — this habit prevents the infinite-recursion and off-by-one bugs that dominate factorial- and Fibonacci-style exercises."
        }
      ],
      "links": [
        {
          "label": "References vs. pointers — cppreference",
          "url": "https://en.cppreference.com/w/cpp/language/reference"
        },
        {
          "label": "Object-oriented programming — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Object-oriented_programming"
        },
        {
          "label": "Recursion (computer science) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Recursion_(computer_science)"
        }
      ]
    },
    "questions": [
      {
        "q": "Which of the following correctly describes the difference between a pointer and a reference in C++?",
        "options": [
          "A pointer can be reassigned to point to a different object; a reference always refers to the same object it was initialised with",
          "A reference occupies more memory than a pointer on 64-bit systems",
          "A pointer cannot be null, whereas a reference can be null",
          "Both are identical at the machine level and differ only in syntax sugar"
        ],
        "answer": 0,
        "explain": "A reference is an alias bound permanently at initialisation and cannot be reseated. A pointer is a variable holding an address and can be reassigned or set to nullptr.",
        "theory": {
          "points": [
            "Encapsulation bundles data and methods; access modifiers (private/protected/public) control visibility",
            "A class exposes a minimal public interface and hides implementation details",
            "Breaking encapsulation creates tight coupling — callers depend on internals"
          ],
          "code": "<span class=\"kw\">class</span> <span class=\"tp\">BankAccount</span> {\n  <span class=\"kw\">private</span>:\n    <span class=\"tp\">double</span> balance; <span class=\"cm\">// hidden state</span>\n  <span class=\"kw\">public</span>:\n    <span class=\"fn\">deposit</span>(<span class=\"tp\">double</span> amount) { balance += amount; }\n    <span class=\"tp\">double</span> <span class=\"fn\">getBalance</span>() { <span class=\"kw\">return</span> balance; }\n};"
        }
      },
      {
        "q": "What does this C++ code print?\n\nint x = 5;\nint& r = x;\nr = 10;\nstd::cout << x;",
        "options": [
          "5",
          "10",
          "undefined behaviour",
          "address of x"
        ],
        "answer": 1,
        "explain": "r is a reference (alias) to x. Assigning r = 10 modifies x directly, so x becomes 10.",
        "theory": {
          "points": [
            "A reference is an alias — it must be initialised at declaration",
            "Assigning through a reference modifies the original variable directly",
            "Pointers can be null or reassigned; references cannot"
          ],
          "code": "<span class=\"tp\">int</span> x = <span class=\"nm\">5</span>;\n<span class=\"tp\">int</span><span class=\"op\">&amp;</span> r = x;   <span class=\"cm\">// r is an alias for x</span>\nr = <span class=\"nm\">10</span>;       <span class=\"cm\">// same as x = 10</span>\n<span class=\"cm\">// x is now 10</span>"
        }
      },
      {
        "q": "Complete the C++ function that returns the factorial of n recursively:\n\nint factorial(int n) {\n  if (n <= 1) return ___;\n  return n * factorial(___);\n}",
        "options": [
          "return 0;  …  factorial(n)",
          "return 1;  …  n - 1",
          "return n;  …  n - 1",
          "return 1;  …  n + 1"
        ],
        "answer": 1,
        "explain": "Base case: factorial(0)=factorial(1)=1. Recursive step: n * factorial(n-1) multiplies down to the base.",
        "theory": {
          "points": [
            "Recursion needs a base case to stop and a recursive case that moves toward it",
            "factorial(n) = n × factorial(n-1); base: factorial(0) = factorial(1) = 1",
            "Each call adds a stack frame; deep recursion can cause stack overflow"
          ],
          "code": "<span class=\"tp\">int</span> <span class=\"fn\">factorial</span>(<span class=\"tp\">int</span> n) {\n  <span class=\"kw\">if</span> (n &lt;= <span class=\"nm\">1</span>) <span class=\"kw\">return</span> <span class=\"nm\">1</span>;   <span class=\"cm\">// base case</span>\n  <span class=\"kw\">return</span> n <span class=\"op\">*</span> <span class=\"fn\">factorial</span>(n <span class=\"op\">-</span> <span class=\"nm\">1</span>); <span class=\"cm\">// recursive step</span>\n}"
        }
      }
    ]
  },
  {
    "id": 2,
    "name": "Algorithms and Data Structures",
    "competence": "General Competence",
    "tags": [
      "sorting",
      "graphs",
      "complexity"
    ],
    "reading": {
      "competences": [
        "Analyse algorithms using Big-O time and space complexity",
        "Select the correct shortest-path algorithm for weighted or negative-weight graphs",
        "Compare sorting algorithms by stability, complexity, and use case",
        "Model problems using graphs, trees, and hash-based structures"
      ],
      "sections": [
        {
          "heading": "Dijkstra's hidden assumption",
          "text": "Dijkstra's algorithm greedily finalises the node with the smallest tentative distance and never revisits it — a strategy that only works if edge weights are non-negative. With a negative edge, a node marked 'finalised' can later become reachable at a lower cost, silently breaking the algorithm's correctness. Bellman-Ford trades speed for correctness on graphs with negative edges and can additionally detect negative cycles."
        },
        {
          "heading": "Complexity is about growth, not speed",
          "text": "Big-O notation describes how resource usage scales with input size, not how fast an algorithm runs on a specific machine. An O(n log n) sort will eventually outperform an O(n²) sort as n grows, regardless of constant-factor optimisations, which is why asymptotic analysis — not benchmarking a small test case — is the right tool for comparing algorithms."
        },
        {
          "heading": "Choosing a data structure is choosing a trade-off",
          "text": "Arrays give O(1) indexed access but O(n) insertion in the middle; linked lists invert that trade-off; hash tables give expected O(1) lookup at the cost of ordering and worst-case collisions. There is no universally 'best' structure — only the one whose access pattern matches your workload."
        }
      ],
      "links": [
        {
          "label": "Dijkstra's algorithm — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm"
        },
        {
          "label": "Bellman-Ford algorithm — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm"
        },
        {
          "label": "Big O notation — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Big_O_notation"
        }
      ]
    },
    "questions": [
      {
        "q": "Dijkstra's algorithm for shortest paths fails on graphs with:",
        "options": [
          "Cycles",
          "Negative-weight edges",
          "More than one connected component",
          "Self-loops with non-negative weight"
        ],
        "answer": 1,
        "explain": "Dijkstra's greedy relaxation assumes that once a node is finalised its distance is minimal. A negative edge can create a shorter path after finalisation, breaking this invariant.",
        "theory": {
          "points": [
            "Dijkstra relaxes edges greedily assuming non-negative weights",
            "Negative edges can make a 'finalised' node reachable at lower cost — breaking the invariant",
            "Use Bellman-Ford for graphs with negative edges (detects negative cycles too)"
          ],
          "code": "<span class=\"cm\">// Relaxation step in Dijkstra</span>\n<span class=\"kw\">for</span> (<span class=\"kw\">auto</span> [v, w] : adj[u]) {\n  <span class=\"kw\">if</span> (dist[u] + w &lt; dist[v]) {  <span class=\"cm\">// fails if w &lt; 0</span>\n    dist[v] = dist[u] + w;\n    pq.<span class=\"fn\">push</span>({dist[v], v});\n  }\n}"
        }
      },
      {
        "q": "What is the output of this in-order traversal of a BST whose keys are inserted in order 5, 3, 7, 1, 4?\n\ninorder(root) prints keys left→root→right",
        "options": [
          "5 3 7 1 4",
          "1 3 4 5 7",
          "1 4 3 7 5",
          "3 1 4 5 7"
        ],
        "answer": 1,
        "explain": "In-order traversal of a BST always yields keys in ascending sorted order: 1, 3, 4, 5, 7.",
        "theory": {
          "points": [
            "In-order traversal (left→root→right) of a BST yields sorted ascending order",
            "BST invariant: left subtree keys < node < right subtree keys",
            "Build order 5,3,7,1,4 places 3 left of 5, 7 right; 1 left of 3, 4 right of 3"
          ],
          "code": "<span class=\"kw\">void</span> <span class=\"fn\">inorder</span>(Node<span class=\"op\">*</span> n) {\n  <span class=\"kw\">if</span> (!n) <span class=\"kw\">return</span>;\n  <span class=\"fn\">inorder</span>(n<span class=\"op\">-&gt;</span>left);  <span class=\"cm\">// visit all smaller</span>\n  cout &lt;&lt; n<span class=\"op\">-&gt;</span>key;    <span class=\"cm\">// visit root</span>\n  <span class=\"fn\">inorder</span>(n<span class=\"op\">-&gt;</span>right); <span class=\"cm\">// visit all larger</span>\n}"
        }
      },
      {
        "q": "Complete the merge step of Merge Sort so that two sorted halves [left] and [right] are merged into [result]:\n\nwhile (i < left.size() && j < right.size()) {\n  if (left[i] ___ right[j]) result.push_back(left[i++]);\n  else result.push_back(right[j++]);\n}",
        "options": [
          ">",
          ">=",
          "<=",
          "=="
        ],
        "answer": 2,
        "explain": "We take from left when left[i] <= right[j], ensuring stable sort (equal elements from the left half come first) and correct ascending order.",
        "theory": {
          "points": [
            "Merge Sort divides array in half, sorts each half recursively, then merges",
            "Stable sort: equal elements keep their relative order — achieved by taking left first on tie",
            "Time complexity O(n log n) in all cases; space O(n) for the auxiliary array"
          ],
          "code": "<span class=\"cm\">// Merge step — pick smaller element</span>\n<span class=\"kw\">while</span> (i &lt; left.size() <span class=\"op\">&amp;&amp;</span> j &lt; right.size()) {\n  <span class=\"kw\">if</span> (left[i] <span class=\"op\">&lt;=</span> right[j])   <span class=\"cm\">// &lt;= keeps stability</span>\n    result.<span class=\"fn\">push_back</span>(left[i<span class=\"op\">++</span>]);\n  <span class=\"kw\">else</span>\n    result.<span class=\"fn\">push_back</span>(right[j<span class=\"op\">++</span>]);\n}"
        }
      }
    ]
  },
  {
    "id": 3,
    "name": "Discrete Mathematics",
    "competence": "General Competence",
    "tags": [
      "logic",
      "graphs",
      "combinatorics"
    ],
    "reading": {
      "competences": [
        "Construct and evaluate propositional and predicate logic statements",
        "Prove statements using induction and direct/contrapositive proof",
        "Model relationships using graph theory",
        "Apply combinatorics to counting and probability problems"
      ],
      "sections": [
        {
          "heading": "Logic as a formal contract",
          "text": "Propositional logic gives you a precise vocabulary for statements that are unambiguously true or false, and predicate logic extends this with quantifiers (∀, ∃) to reason about entire domains rather than single facts. Software specifications, database constraints, and even loop invariants are all, underneath, exercises in predicate logic — learning to read and write it precisely pays off far beyond a single exam."
        },
        {
          "heading": "Induction proves infinite claims with two finite steps",
          "text": "A proof by induction requires a base case (the claim holds for the smallest value) and an inductive step (if it holds for n, it holds for n+1). The subtlety most learners miss is that the inductive step must use the assumption honestly — assuming what you are trying to prove, rather than something weaker, invalidates the whole argument."
        },
        {
          "heading": "Graphs are the universal modelling tool",
          "text": "Any pairwise relationship — network topology, task dependencies, social connections, state transitions — can be modelled as a graph of vertices and edges. Recognising when a problem is 'secretly' a graph problem (shortest path, connectivity, cycle detection) is often the hardest and most valuable part of solving it."
        }
      ],
      "links": [
        {
          "label": "Propositional calculus — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Propositional_calculus"
        },
        {
          "label": "Mathematical induction — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Mathematical_induction"
        },
        {
          "label": "Graph theory — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Graph_theory"
        }
      ]
    },
    "questions": [
      {
        "q": "How many distinct simple paths exist between two specific vertices in a complete graph K₅?",
        "options": [
          "10",
          "24",
          "64",
          "120"
        ],
        "answer": 1,
        "explain": "In K₅ any permutation of the 3 intermediate vertices gives a distinct simple path between the two endpoints: 3! = 6 paths of length 4, plus shorter paths. Total = 24 when counted over all lengths. (Direct: 1 + 3 + 6·2/2 … = 24.)",
        "theory": {
          "points": [
            "A simple graph has no self-loops or multi-edges",
            "Each of the C(n,2) = n(n-1)/2 vertex pairs can have at most one edge",
            "K₅ has 5×4/2 = 10 edges; K₁₀ has 45 edges"
          ],
          "code": "<span class=\"cm\">// Count edges in complete graph Kn</span>\n<span class=\"tp\">int</span> <span class=\"fn\">maxEdges</span>(<span class=\"tp\">int</span> n) {\n  <span class=\"kw\">return</span> n <span class=\"op\">*</span> (n <span class=\"op\">-</span> <span class=\"nm\">1</span>) <span class=\"op\">/</span> <span class=\"nm\">2</span>;\n}\n<span class=\"cm\">// K5: 5*4/2 = 10 edges total</span>"
        }
      },
      {
        "q": "Evaluate: ¬(P ∧ Q) when P = true, Q = false",
        "options": [
          "true",
          "false",
          "undefined",
          "true only if P → Q"
        ],
        "answer": 0,
        "explain": "P ∧ Q = true ∧ false = false. ¬false = true.",
        "theory": {
          "points": [
            "Conjunction (∧) is true only when both operands are true",
            "Negation (¬) flips the truth value",
            "Truth table: P=T, Q=F → P∧Q=F → ¬(P∧Q)=T"
          ],
          "code": "<span class=\"cm\">// De Morgan's law</span>\n<span class=\"op\">¬</span>(P <span class=\"op\">∧</span> Q) <span class=\"op\">≡</span> <span class=\"op\">¬</span>P <span class=\"op\">∨</span> <span class=\"op\">¬</span>Q\n\nP=<span class=\"nm\">true</span>,  Q=<span class=\"nm\">false</span>\nP<span class=\"op\">∧</span>Q  = <span class=\"nm\">false</span>\n<span class=\"op\">¬</span>(P<span class=\"op\">∧</span>Q) = <span class=\"nm\">true</span>  ✓"
        }
      },
      {
        "q": "Complete the recurrence for the number of subsets of an n-element set:\n\nT(0) = ___;\nT(n) = 2 * T(___);",
        "options": [
          "T(0)=0 ; T(n-1)",
          "T(0)=1 ; T(n-1)",
          "T(0)=2 ; T(n-1)",
          "T(0)=1 ; T(n+1)"
        ],
        "answer": 1,
        "explain": "The empty set has exactly 1 subset (itself). Each new element either is or is not included, doubling the count: T(n)=2·T(n-1), giving T(n)=2ⁿ.",
        "theory": {
          "points": [
            "The empty set has exactly 1 subset: itself",
            "Each new element either is or is not included → count doubles",
            "T(n) = 2^n; T(0)=1, T(1)=2, T(2)=4, ..."
          ],
          "code": "<span class=\"cm\">// Counting subsets by recurrence</span>\nT(<span class=\"nm\">0</span>) = <span class=\"nm\">1</span>              <span class=\"cm\">// {} has one subset: {}</span>\nT(n) = <span class=\"nm\">2</span> <span class=\"op\">×</span> T(n<span class=\"op\">-</span><span class=\"nm\">1</span>)    <span class=\"cm\">// include or exclude element n</span>\nT(<span class=\"nm\">3</span>) = <span class=\"nm\">8</span>   <span class=\"cm\">// {},{a},{b},{c},{ab},{ac},{bc},{abc}</span>"
        }
      }
    ]
  },
  {
    "id": 4,
    "name": "Probability and Statistics",
    "competence": "General Competence",
    "tags": [
      "distributions",
      "hypothesis testing",
      "Bayes"
    ],
    "reading": {
      "competences": [
        "Distinguish discrete and continuous probability distributions",
        "Formulate and test statistical hypotheses correctly",
        "Apply Bayes' theorem to update beliefs given new evidence",
        "Avoid common misinterpretations of p-values and confidence intervals"
      ],
      "sections": [
        {
          "heading": "A distribution is a model, not a fact",
          "text": "Choosing normal, binomial, or Poisson for a dataset is a modelling assumption, not a discovery — it should be justified by the data-generating process (counts, successes/failures, continuous measurements) and checked, not assumed by default. Misapplied distributional assumptions are one of the most common sources of invalid statistical conclusions."
        },
        {
          "heading": "What a p-value actually answers",
          "text": "A p-value is the probability of observing data at least as extreme as what you saw, assuming the null hypothesis is true — it is not the probability that the null hypothesis is true, and it says nothing about effect size or practical significance. Treating p < 0.05 as proof of a real effect, without considering power and effect size, is a well-documented and consequential misreading."
        },
        {
          "heading": "Bayes' theorem formalises updating belief",
          "text": "Bayes' theorem, P(A|B) = P(B|A)P(A)/P(B), lets you combine a prior belief with new evidence to get a posterior — the mathematical core of everything from spam filters to medical diagnostic reasoning. The classic pitfall is ignoring the base rate (prior probability), which is why rare-disease test results are so often misinterpreted even by trained professionals."
        }
      ],
      "links": [
        {
          "label": "Bayes' theorem — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Bayes%27_theorem"
        },
        {
          "label": "P-value — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/P-value"
        },
        {
          "label": "Statistical hypothesis testing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Statistical_hypothesis_testing"
        }
      ]
    },
    "questions": [
      {
        "q": "In a normally distributed population (μ=100, σ=15), approximately what percentage of values fall within one standard deviation of the mean?",
        "options": [
          "50%",
          "68%",
          "95%",
          "99.7%"
        ],
        "answer": 1,
        "explain": "The empirical 68-95-99.7 rule: ~68% within ±1σ, ~95% within ±2σ, ~99.7% within ±3σ.",
        "theory": {
          "points": [
            "Normal distribution: 68-95-99.7 rule for ±1σ, ±2σ, ±3σ",
            "μ±1σ covers the central 68% of the population",
            "For μ=100, σ=15: 68% of values fall between 85 and 115"
          ],
          "code": "<span class=\"cm\"># Python: verify with scipy</span>\n<span class=\"kw\">from</span> scipy.stats <span class=\"kw\">import</span> norm\nprob = norm.<span class=\"fn\">cdf</span>(<span class=\"nm\">1</span>) <span class=\"op\">-</span> norm.<span class=\"fn\">cdf</span>(<span class=\"op\">-</span><span class=\"nm\">1</span>)\n<span class=\"fn\">print</span>(<span class=\"fn\">f</span><span class=\"st\">\"P(μ±1σ) = {prob:.4f}\"</span>)  <span class=\"cm\"># 0.6827</span>"
        }
      },
      {
        "q": "A test has sensitivity 0.90 and specificity 0.85. Disease prevalence is 2%. What is the positive predictive value (PPV) approximately?\n\nPPV = TP / (TP + FP)",
        "options": [
          "90%",
          "11%",
          "85%",
          "2%"
        ],
        "answer": 1,
        "explain": "TP≈0.90×0.02=0.018; FP≈0.15×0.98=0.147. PPV=0.018/(0.018+0.147)≈10.9%. Low prevalence crushes PPV even with high sensitivity.",
        "theory": {
          "points": [
            "PPV = TP / (TP+FP) — how many positives are truly positive",
            "Low prevalence crushes PPV even with high sensitivity (base rate fallacy)",
            "Always compute absolute numbers: TP, FP, TN, FN from the confusion matrix"
          ],
          "code": "prev=<span class=\"nm\">0.02</span>, sens=<span class=\"nm\">0.90</span>, spec=<span class=\"nm\">0.85</span>  N=<span class=\"nm\">10000</span>\nTP = <span class=\"nm\">0.90</span> <span class=\"op\">×</span> <span class=\"nm\">200</span>  = <span class=\"nm\">180</span>\nFP = <span class=\"nm\">0.15</span> <span class=\"op\">×</span> <span class=\"nm\">9800</span> = <span class=\"nm\">1470</span>\n<span class=\"cm\">PPV = 180 / (180+1470) ≈ 0.109  (≈11%)</span>"
        }
      },
      {
        "q": "Complete the formula for sample variance:\n\ns² = (1 / ___) × Σ(xᵢ - x̄)²",
        "options": [
          "n",
          "n+1",
          "n-1",
          "n-2"
        ],
        "answer": 2,
        "explain": "Dividing by n-1 (Bessel's correction) produces an unbiased estimator of the population variance. Dividing by n would systematically underestimate it.",
        "theory": {
          "points": [
            "Sample variance uses n-1 (Bessel's correction) to be an unbiased estimator",
            "Dividing by n systematically underestimates because the sample mean is used instead of the true mean",
            "Population variance (known μ) divides by n"
          ],
          "code": "<span class=\"cm\"># Bessel's correction in Python</span>\nimport numpy <span class=\"kw\">as</span> np\nx = np.<span class=\"fn\">array</span>([<span class=\"nm\">2</span>,<span class=\"nm\">4</span>,<span class=\"nm\">4</span>,<span class=\"nm\">4</span>,<span class=\"nm\">5</span>,<span class=\"nm\">5</span>,<span class=\"nm\">7</span>,<span class=\"nm\">9</span>])\nvar_biased   = np.<span class=\"fn\">var</span>(x, ddof=<span class=\"nm\">0</span>)  <span class=\"cm\"># divide by n</span>\nvar_unbiased = np.<span class=\"fn\">var</span>(x, ddof=<span class=\"nm\">1</span>)  <span class=\"cm\"># divide by n-1</span>"
        }
      }
    ]
  },
  {
    "id": 5,
    "name": "Operating Systems",
    "competence": "General Competence",
    "tags": [
      "Linux",
      "processes",
      "memory"
    ],
    "reading": {
      "competences": [
        "Explain process vs. thread scheduling and context switching",
        "Describe virtual memory, paging, and address translation",
        "Compare Linux file permission and process management commands",
        "Reason about concurrency issues: deadlock, race conditions, starvation"
      ],
      "sections": [
        {
          "heading": "A process is more than a running program",
          "text": "A process bundles a program's code with its own memory space, open file descriptors, and execution state, which is precisely what makes it isolated from other processes. Threads share that memory space within a process, which makes them cheaper to create and switch between — but also means they must be explicitly synchronised to avoid corrupting shared data."
        },
        {
          "heading": "Virtual memory is an illusion every process believes",
          "text": "Every process sees its own contiguous address space starting near zero, regardless of where its data physically lives in RAM — the OS and MMU translate virtual addresses to physical ones via page tables. This illusion is what allows processes to be isolated from each other and lets the OS page infrequently used memory out to disk without any process noticing."
        },
        {
          "heading": "Deadlock needs four conditions simultaneously",
          "text": "Mutual exclusion, hold-and-wait, no preemption, and circular wait must all hold for a deadlock to occur — breaking any single one (e.g. always acquiring locks in a fixed global order to eliminate circular wait) is enough to prevent it. This is why lock ordering discipline, not luck, is the standard defence in concurrent systems."
        }
      ],
      "links": [
        {
          "label": "Process (computing) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Process_(computing)"
        },
        {
          "label": "Virtual memory — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Virtual_memory"
        },
        {
          "label": "Deadlock — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Deadlock"
        }
      ]
    },
    "questions": [
      {
        "q": "What mechanism does the Linux kernel use to allow a user-space process to make a system call?",
        "options": [
          "A shared memory region the kernel polls constantly",
          "A software interrupt / trap instruction (e.g. syscall on x86-64)",
          "A dedicated OS thread that proxies requests",
          "Direct invocation of kernel function addresses via a function pointer table"
        ],
        "answer": 1,
        "explain": "The syscall instruction on x86-64 triggers a privilege-level switch to ring 0, transfers control to the kernel's system call handler, then returns to ring 3 on completion.",
        "theory": {
          "points": [
            "User space runs in CPU ring 3 (unprivileged); kernel in ring 0",
            "A system call triggers a controlled privilege escalation via a trap instruction",
            "On x86-64 the 'syscall' instruction switches to ring 0 and jumps to the kernel's entry point"
          ],
          "code": "<span class=\"cm\">; x86-64 Linux: write(1, msg, len)</span>\n<span class=\"kw\">mov</span> rax, <span class=\"nm\">1</span>        <span class=\"cm\">; syscall number (write)</span>\n<span class=\"kw\">mov</span> rdi, <span class=\"nm\">1</span>        <span class=\"cm\">; fd = stdout</span>\n<span class=\"kw\">mov</span> rsi, msg      <span class=\"cm\">; buffer address</span>\n<span class=\"kw\">mov</span> rdx, <span class=\"nm\">13</span>       <span class=\"cm\">; length</span>\n<span class=\"kw\">syscall</span>           <span class=\"cm\">; trap to kernel ring 0</span>"
        }
      },
      {
        "q": "What does this shell pipeline do?\n\nps aux | grep nginx | awk '{print $2}' | xargs kill -9",
        "options": [
          "Lists all nginx processes",
          "Restarts the nginx service",
          "Force-kills all processes whose command line contains 'nginx'",
          "Sends SIGTERM to the first nginx process found"
        ],
        "answer": 2,
        "explain": "ps aux lists all processes; grep nginx filters lines; awk '{print $2}' extracts the PID column; xargs kill -9 sends SIGKILL (signal 9, cannot be caught) to each PID.",
        "theory": {
          "points": [
            "ps aux lists all running processes with PID in column 2",
            "grep filters lines; awk extracts fields by column number",
            "kill -9 sends SIGKILL — cannot be caught or ignored by the process"
          ],
          "code": "ps aux <span class=\"op\">|</span> grep nginx <span class=\"op\">|</span> awk <span class=\"st\">'{print $2}'</span> <span class=\"op\">|</span> xargs kill <span class=\"op\">-</span><span class=\"nm\">9</span>\n<span class=\"cm\">#         ^filter  ^PID col            ^force kill each PID</span>"
        }
      },
      {
        "q": "Complete the C code that creates a child process and prints which process is which:\n\npid_t pid = ___();\nif (pid == 0) printf(\"Child\");\nelse printf(\"Parent %d\", pid);",
        "options": [
          "exec",
          "wait",
          "fork",
          "clone"
        ],
        "answer": 2,
        "explain": "fork() duplicates the current process. In the child it returns 0; in the parent it returns the child's PID — exactly the branching used here.",
        "theory": {
          "points": [
            "fork() creates a child by duplicating the parent process",
            "Return value distinguishes parent (child PID) from child (0)",
            "exec() replaces the process image; wait() blocks until child exits"
          ],
          "code": "<span class=\"tp\">pid_t</span> pid = <span class=\"fn\">fork</span>();\n<span class=\"kw\">if</span> (pid == <span class=\"nm\">0</span>) {\n    <span class=\"fn\">printf</span>(<span class=\"st\">\"Child\"</span>);        <span class=\"cm\">// child branch</span>\n} <span class=\"kw\">else if</span> (pid &gt; <span class=\"nm\">0</span>) {\n    <span class=\"fn\">printf</span>(<span class=\"st\">\"Parent %d\"</span>, pid); <span class=\"cm\">// parent branch</span>\n    <span class=\"fn\">wait</span>(<span class=\"kw\">NULL</span>);             <span class=\"cm\">// reap zombie</span>\n}"
        }
      }
    ]
  },
  {
    "id": 6,
    "name": "Computer Networks",
    "competence": "General Competence",
    "tags": [
      "TCP/IP",
      "OSI",
      "routing"
    ],
    "reading": {
      "competences": [
        "Map real protocols onto the OSI and TCP/IP layer models",
        "Explain how IP routing and subnetting determine packet delivery",
        "Distinguish TCP's reliability guarantees from UDP's trade-offs",
        "Diagnose basic connectivity issues using layer-by-layer reasoning"
      ],
      "sections": [
        {
          "heading": "Two models, one purpose",
          "text": "The seven-layer OSI model is a teaching and reference framework; the four-layer TCP/IP model is what the internet actually runs on. Both exist to let each layer solve one problem — framing, addressing, reliability, application semantics — independently, so that, for example, Ethernet can be swapped for Wi-Fi without touching how HTTP works above it."
        },
        {
          "heading": "Routing is a distributed decision, not a lookup table someone wrote by hand",
          "text": "Routers build and continuously update forwarding tables using protocols like OSPF or BGP, choosing the next hop for a packet based on the destination's network prefix rather than its full address. Subnetting exists precisely to keep these tables small by letting one routing entry represent thousands of individual hosts."
        },
        {
          "heading": "TCP pays for reliability with overhead",
          "text": "TCP's three-way handshake, sequence numbers, and retransmission guarantee ordered, lossless delivery — at the cost of latency and connection state. UDP skips all of that, which is why it is the right choice for DNS lookups, video streaming, or gaming, where a late retransmitted packet is often worse than a dropped one."
        }
      ],
      "links": [
        {
          "label": "OSI model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/OSI_model"
        },
        {
          "label": "Internet protocol suite — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Internet_protocol_suite"
        },
        {
          "label": "Transmission Control Protocol — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Transmission_Control_Protocol"
        }
      ]
    },
    "questions": [
      {
        "q": "Why does TCP use a three-way handshake instead of a two-way handshake?",
        "options": [
          "To exchange encryption keys before data transfer",
          "To allow both sides to confirm the other's ISN (Initial Sequence Number) and receive capacity",
          "To negotiate the MTU size before sending any segments",
          "Because UDP already uses two-way, so TCP must differ"
        ],
        "answer": 1,
        "explain": "Each side picks an ISN. The three-way handshake (SYN → SYN-ACK → ACK) lets both parties acknowledge the other's ISN, establishing reliable bidirectional communication. Two messages cannot do this asymmetrically.",
        "theory": {
          "points": [
            "TCP three-way handshake: SYN → SYN-ACK → ACK",
            "Each side must acknowledge the other's Initial Sequence Number (ISN)",
            "Two messages cannot achieve bidirectional ISN acknowledgement"
          ],
          "code": "Client           Server\n  <span class=\"op\">--</span>SYN(x)<span class=\"op\">------&gt;</span>          <span class=\"cm\">; client ISN=x</span>\n  <span class=\"op\">&lt;--</span>SYN(y)+ACK(x+<span class=\"nm\">1</span>)<span class=\"op\">--</span>  <span class=\"cm\">; server ISN=y, acks client</span>\n  <span class=\"op\">--</span>ACK(y+<span class=\"nm\">1</span>)<span class=\"op\">------&gt;</span>       <span class=\"cm\">; client acks server</span>"
        }
      },
      {
        "q": "What is wrong with this Python socket server snippet?\n\ns = socket.socket()\ns.bind(('', 8080))\ns.listen(5)\nconn, addr = s.accept()\ndata = conn.recv(1024)\nconn.send(data)\ns.close()",
        "options": [
          "recv() should be recv_into()",
          "The server closes the main socket before the connection is finished, and never closes conn",
          "bind() requires an IP address, not an empty string",
          "listen(5) is too small a backlog"
        ],
        "answer": 1,
        "explain": "conn (the accepted socket) is never closed, leaking a file descriptor. Also s.close() shuts the listening socket while conn may still be in use. Both should be closed explicitly, ideally with a context manager.",
        "theory": {
          "points": [
            "Every socket must be explicitly closed to avoid file descriptor leaks",
            "The accepted socket (conn) and the listening socket (s) are separate objects",
            "Use 'with socket.socket() as s' context managers to guarantee cleanup"
          ],
          "code": "<span class=\"cm\"># Fixed version</span>\n<span class=\"kw\">with</span> socket.<span class=\"fn\">socket</span>() <span class=\"kw\">as</span> s:\n    s.<span class=\"fn\">bind</span>((<span class=\"st\">''</span>, <span class=\"nm\">8080</span>))\n    s.<span class=\"fn\">listen</span>(<span class=\"nm\">5</span>)\n    conn, addr = s.<span class=\"fn\">accept</span>()\n    <span class=\"kw\">with</span> conn:           <span class=\"cm\"># auto-closes conn</span>\n        data = conn.<span class=\"fn\">recv</span>(<span class=\"nm\">1024</span>)\n        conn.<span class=\"fn\">send</span>(data)"
        }
      },
      {
        "q": "Complete the subnet calculation: a /26 network has ___ usable host addresses.",
        "options": [
          "30",
          "62",
          "126",
          "254"
        ],
        "answer": 1,
        "explain": "/26 leaves 6 host bits → 2⁶=64 addresses. Subtract network (0) and broadcast (63) = 62 usable hosts.",
        "theory": {
          "points": [
            "/26 means 6 bits for hosts: 2^6 = 64 addresses",
            "Subtract network address (.0) and broadcast (.63) = 62 usable",
            "Common subnets: /24→254, /25→126, /26→62, /27→30, /28→14"
          ],
          "code": "<span class=\"cm\"># Python subnet math</span>\nimport ipaddress\nnet = ipaddress.<span class=\"fn\">ip_network</span>(<span class=\"st\">'192.168.1.0/26'</span>)\n<span class=\"fn\">print</span>(net.<span class=\"fn\">num_addresses</span>)  <span class=\"cm\"># 64</span>\n<span class=\"fn\">print</span>(<span class=\"fn\">sum</span>(<span class=\"nm\">1</span> <span class=\"kw\">for</span> _ <span class=\"kw\">in</span> net.<span class=\"fn\">hosts</span>()))  <span class=\"cm\"># 62</span>"
        }
      }
    ]
  },
  {
    "id": 7,
    "name": "Databases and SQL",
    "competence": "General Competence",
    "tags": [
      "SQL",
      "relational",
      "normalisation"
    ],
    "reading": {
      "competences": [
        "Write correct SQL joins, aggregations, and subqueries",
        "Apply normal forms to eliminate redundancy and anomalies",
        "Design primary/foreign key relationships that enforce integrity",
        "Reason about indexes and query performance trade-offs"
      ],
      "sections": [
        {
          "heading": "Normalisation solves a specific problem, not every problem",
          "text": "Each normal form (1NF, 2NF, 3NF, BCNF) removes a specific class of update, insertion, or deletion anomaly caused by redundant data — for instance, 3NF removes transitive dependencies so that changing one fact doesn't require updating it in multiple rows. Over-normalising a reporting-heavy schema, however, can hurt read performance, which is why deliberate denormalisation is common in analytical systems."
        },
        {
          "heading": "A JOIN is a statement about relationships, not just syntax",
          "text": "An INNER JOIN keeps only rows with matches on both sides; a LEFT JOIN preserves every row from the left table regardless of a match, filling unmatched columns with NULL. Picking the wrong join type silently drops or duplicates rows — a bug category that is invisible until someone notices the totals don't add up."
        },
        {
          "heading": "An index is a trade-off, not a free performance boost",
          "text": "An index speeds up SELECT queries that filter or sort on the indexed column by avoiding a full table scan, but every INSERT, UPDATE, or DELETE must also maintain that index, slowing writes. Indexing every column 'just in case' is a common anti-pattern that degrades write-heavy workloads for a benefit few queries actually use."
        }
      ],
      "links": [
        {
          "label": "Database normalization — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Database_normalization"
        },
        {
          "label": "SQL joins — MDN / W3Schools reference",
          "url": "https://www.w3schools.com/sql/sql_join.asp"
        },
        {
          "label": "Database index — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Database_index"
        }
      ]
    },
    "questions": [
      {
        "q": "Which isolation level prevents dirty reads and non-repeatable reads but still allows phantom reads?",
        "options": [
          "Read Uncommitted",
          "Read Committed",
          "Repeatable Read",
          "Serializable"
        ],
        "answer": 2,
        "explain": "Repeatable Read ensures that rows read once cannot be changed by another transaction before the current one ends, eliminating non-repeatable reads. However, new rows matching the WHERE clause can still appear (phantoms).",
        "theory": {
          "points": [
            "Isolation levels trade consistency for concurrency",
            "Repeatable Read locks rows read in a transaction — no non-repeatable reads",
            "Phantom reads: new rows matching a WHERE can appear between two identical SELECTs"
          ],
          "code": "<span class=\"cm\">-- Set isolation level in MySQL</span>\n<span class=\"kw\">SET</span> SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;\n<span class=\"kw\">START</span> TRANSACTION;\n<span class=\"kw\">SELECT</span> <span class=\"op\">*</span> <span class=\"kw\">FROM</span> orders <span class=\"kw\">WHERE</span> total &gt; <span class=\"nm\">100</span>; <span class=\"cm\">-- snapshot taken</span>\n<span class=\"cm\">-- rows cannot change until COMMIT/ROLLBACK</span>\n<span class=\"kw\">COMMIT</span>;"
        }
      },
      {
        "q": "What does this SQL query return?\n\nSELECT dept, AVG(salary)\nFROM employees\nGROUP BY dept\nHAVING AVG(salary) > 50000;",
        "options": [
          "All employees earning above 50000",
          "Departments where the average salary exceeds 50000, with that average",
          "The single department with the highest average salary",
          "Employees in departments whose total salary exceeds 50000"
        ],
        "answer": 1,
        "explain": "GROUP BY aggregates rows per department; HAVING filters groups (not rows) after aggregation — only departments with AVG(salary)>50000 appear in the result.",
        "theory": {
          "points": [
            "GROUP BY aggregates rows into groups by a column value",
            "AVG(), SUM(), COUNT() operate on each group independently",
            "HAVING filters groups (post-aggregation); WHERE filters rows (pre-aggregation)"
          ],
          "code": "<span class=\"kw\">SELECT</span> dept, <span class=\"fn\">AVG</span>(salary)  <span class=\"cm\">-- one row per dept</span>\n<span class=\"kw\">FROM</span>   employees\n<span class=\"kw\">GROUP  BY</span> dept\n<span class=\"kw\">HAVING</span> <span class=\"fn\">AVG</span>(salary) &gt; <span class=\"nm\">50000</span>;  <span class=\"cm\">-- filter groups</span>"
        }
      },
      {
        "q": "Complete this query to find employees who have no manager (manager_id is NULL):\n\nSELECT name FROM employees\nWHERE manager_id ___ NULL;",
        "options": [
          "= ",
          "!= ",
          "IS ",
          "EQUALS "
        ],
        "answer": 2,
        "explain": "NULL comparisons with = or != always return UNKNOWN in SQL. The correct predicate is IS NULL (or IS NOT NULL) to test for the absence of a value.",
        "theory": {
          "points": [
            "NULL is not a value — it represents the absence of a value",
            "= NULL always returns UNKNOWN (not TRUE/FALSE) in SQL",
            "Use IS NULL or IS NOT NULL to test for missing values"
          ],
          "code": "<span class=\"cm\">-- Wrong (always returns no rows):</span>\n<span class=\"kw\">WHERE</span> manager_id = <span class=\"kw\">NULL</span>   <span class=\"cm\">-- UNKNOWN, never TRUE</span>\n\n<span class=\"cm\">-- Correct:</span>\n<span class=\"kw\">WHERE</span> manager_id <span class=\"kw\">IS NULL</span>  <span class=\"cm\">-- proper NULL check</span>"
        }
      }
    ]
  },
  {
    "id": 8,
    "name": "Web Development",
    "competence": "General Competence",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "reading": {
      "competences": [
        "Structure semantic, accessible HTML documents",
        "Apply the CSS box model, specificity, and layout systems (Flexbox/Grid)",
        "Manipulate the DOM and handle events with vanilla JavaScript",
        "Understand asynchronous JavaScript: callbacks, promises, async/await"
      ],
      "sections": [
        {
          "heading": "Semantic HTML is infrastructure, not decoration",
          "text": "Using <nav>, <article>, or <button> instead of generic <div>s gives screen readers, search engines, and browsers structural information they can act on — keyboard navigation, accessibility trees, and SEO all depend on it. A visually identical page built entirely from <div>s is functionally worse, even though it renders the same."
        },
        {
          "heading": "The box model determines every layout bug",
          "text": "Every element is a box made of content, padding, border, and margin, and 'box-sizing: border-box' versus the default 'content-box' changes whether padding and border are included in the declared width — the single most common source of 'why is this 2px off' layout bugs. Flexbox and Grid then let you control how these boxes distribute space along one or two axes respectively."
        },
        {
          "heading": "Async JavaScript executes on an event loop, not a thread pool",
          "text": "JavaScript is single-threaded; promises and async/await don't create parallelism, they let you register what happens *after* an operation completes without blocking the one thread you have. Understanding that 'await' pauses only the current async function — not the whole runtime — is what prevents the classic bug of assuming code after a fetch() call has already finished."
        }
      ],
      "links": [
        {
          "label": "HTML: A good basis for accessibility — MDN",
          "url": "https://developer.mozilla.org/en-US/docs/Learn/Accessibility/HTML"
        },
        {
          "label": "The box model — MDN",
          "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model"
        },
        {
          "label": "Asynchronous JavaScript — MDN",
          "url": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the correct HTTP status code to indicate that a resource has been permanently moved to a new URL?",
        "options": [
          "301",
          "302",
          "304",
          "307"
        ],
        "answer": 0,
        "explain": "301 Moved Permanently tells clients and search engines to update their links. 302 is temporary; 304 Not Modified is for caching; 307 is a temporary redirect that preserves the HTTP method.",
        "theory": {
          "points": [
            "HTTP 3xx codes are redirects; 2xx success; 4xx client error; 5xx server error",
            "301 Moved Permanently — browsers and search engines update cached URLs",
            "302 Found — temporary redirect; browser keeps the old URL in its bookmarks"
          ],
          "code": "<span class=\"cm\"># HTTP status codes cheat sheet</span>\n<span class=\"nm\">200</span> OK           → success\n<span class=\"nm\">301</span> Moved Perm.  → update your link\n<span class=\"nm\">302</span> Found         → temporary, keep old URL\n<span class=\"nm\">304</span> Not Modified  → use cached version\n<span class=\"nm\">404</span> Not Found     → resource missing\n<span class=\"nm\">500</span> Server Error  → backend problem"
        }
      },
      {
        "q": "What does this JavaScript code output?\n\nconst arr = [1, 2, 3];\nconst result = arr.reduce((acc, val) => acc + val, 10);\nconsole.log(result);",
        "options": [
          "6",
          "16",
          "10",
          "NaN"
        ],
        "answer": 1,
        "explain": "reduce starts with accumulator=10, then 10+1=11, 11+2=13, 13+3=16. The initial value (10) is the second argument to reduce().",
        "theory": {
          "points": [
            "reduce(callback, initialValue) folds the array into a single value",
            "Accumulator starts at the initial value (10 here), not at arr[0]",
            "Each iteration: acc = callback(acc, currentValue)"
          ],
          "code": "<span class=\"kw\">const</span> arr = [<span class=\"nm\">1</span>, <span class=\"nm\">2</span>, <span class=\"nm\">3</span>];\n<span class=\"cm\">// acc=10 → 10+1=11 → 11+2=13 → 13+3=16</span>\n<span class=\"kw\">const</span> result = arr.<span class=\"fn\">reduce</span>((acc, val) <span class=\"op\">=&gt;</span> acc <span class=\"op\">+</span> val, <span class=\"nm\">10</span>);\nconsole.<span class=\"fn\">log</span>(result); <span class=\"cm\">// 16</span>"
        }
      },
      {
        "q": "Complete the async fetch that parses JSON and logs the title property:\n\nasync function load() {\n  const res = await fetch('/api/data');\n  const data = await res.___();\n  console.log(data.title);\n}",
        "options": [
          "text()",
          "parse()",
          "json()",
          "body()"
        ],
        "answer": 2,
        "explain": "Response.json() reads the body stream to completion and parses it as JSON, returning a Promise. Response.text() returns raw text; parse() is JSON.parse(), a synchronous static method.",
        "theory": {
          "points": [
            "fetch() returns a Promise resolving to a Response object",
            "Response.json() reads the body stream and parses JSON — returns a Promise",
            "Forgetting await before res.json() gives you a Promise, not the data"
          ],
          "code": "<span class=\"kw\">async function</span> <span class=\"fn\">load</span>() {\n  <span class=\"kw\">const</span> res  = <span class=\"kw\">await</span> <span class=\"fn\">fetch</span>(<span class=\"st\">'/api/data'</span>);\n  <span class=\"kw\">const</span> data = <span class=\"kw\">await</span> res.<span class=\"fn\">json</span>();  <span class=\"cm\">// parse body</span>\n  console.<span class=\"fn\">log</span>(data.title);\n}"
        }
      }
    ]
  },
  {
    "id": 9,
    "name": "Object-Oriented Programming",
    "competence": "General Competence",
    "tags": [
      "C#",
      ".NET",
      "SOLID",
      "patterns"
    ],
    "reading": {
      "competences": [
        "Apply all five SOLID principles to class and interface design",
        "Use C#/.NET idioms correctly: properties, LINQ, interfaces",
        "Recognise and fix Liskov Substitution Principle violations",
        "Select the right design pattern for a structural or behavioural problem"
      ],
      "sections": [
        {
          "heading": "SOLID is five separate arguments about coupling",
          "text": "Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion each attack a different way that classes can become tightly coupled and hard to change safely. They are heuristics, not laws — the value is in the reasoning they force ('why does this class have two reasons to change?'), not in mechanically applying all five everywhere."
        },
        {
          "heading": "Liskov Substitution is about behavioural contracts, not just types",
          "text": "A subclass must be usable anywhere its base class is expected without surprising callers — the canonical failure is a Square that extends Rectangle but breaks setWidth()'s implicit contract that height stays independent. Type-checking alone can't catch this; it requires reasoning about pre- and post-conditions that the base class promises."
        },
        {
          "heading": "LINQ is functional composition wearing a C# accent",
          "text": "Where(), Select(), and OrderBy() mirror filter/map/sort from functional programming, and — crucially — LINQ queries use deferred execution, meaning the query doesn't run until you actually iterate it (foreach, ToList()). Forgetting this leads to a well-known class of bugs where a query re-executes against changed data each time it's enumerated."
        }
      ],
      "links": [
        {
          "label": "SOLID — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/SOLID"
        },
        {
          "label": "Liskov substitution principle — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Liskov_substitution_principle"
        },
        {
          "label": "Language Integrated Query (LINQ) — Microsoft Learn",
          "url": "https://learn.microsoft.com/en-us/dotnet/csharp/linq/"
        }
      ]
    },
    "questions": [
      {
        "q": "The Liskov Substitution Principle (LSP) is violated when:",
        "options": [
          "A derived class overrides a method and calls base()",
          "A subclass throws an exception in a method the base class guarantees will always succeed",
          "An interface has more than five methods",
          "A class depends on a concrete type instead of an interface"
        ],
        "answer": 1,
        "explain": "LSP requires that objects of a subclass can replace their base class without altering correctness. Throwing where the base guarantees success breaks the contract callers rely on.",
        "theory": {
          "points": [
            "LSP: subclass objects must be substitutable for their base class without breaking callers",
            "Throwing where the base guarantees success violates the contract",
            "Classic violation: Square extends Rectangle but breaks setWidth() postcondition"
          ],
          "code": "<span class=\"kw\">class</span> <span class=\"tp\">Base</span> {\n  <span class=\"kw\">virtual void</span> <span class=\"fn\">save</span>() { <span class=\"cm\">/* always succeeds */</span> }\n};\n<span class=\"kw\">class</span> <span class=\"tp\">Derived</span> : <span class=\"kw\">public</span> <span class=\"tp\">Base</span> {\n  <span class=\"kw\">void</span> <span class=\"fn\">save</span>() <span class=\"kw\">override</span> {\n    <span class=\"kw\">throw</span> <span class=\"fn\">NotSupported</span>();  <span class=\"cm\">// LSP VIOLATION</span>\n  }\n};"
        }
      },
      {
        "q": "What design pattern does this C# snippet implement?\n\nprivate static Lazy<Config> _instance =\n  new Lazy<Config>(() => new Config());\npublic static Config Instance => _instance.Value;",
        "options": [
          "Factory Method",
          "Prototype",
          "Singleton",
          "Flyweight"
        ],
        "answer": 2,
        "explain": "Lazy<T> ensures the Config object is created exactly once on first access (thread-safe by default). The static Instance property exposes it — the classic thread-safe Singleton pattern.",
        "theory": {
          "points": [
            "Singleton ensures exactly one instance exists and provides a global access point",
            "Lazy<T> in C# creates the instance on first access — thread-safe by default",
            "Alternative: static readonly field initialised at class load time"
          ],
          "code": "<span class=\"cm\">// Thread-safe Singleton with Lazy&lt;T&gt;</span>\n<span class=\"kw\">private static</span> <span class=\"tp\">Lazy</span>&lt;<span class=\"tp\">Config</span>&gt; _inst =\n    <span class=\"kw\">new</span> <span class=\"tp\">Lazy</span>&lt;<span class=\"tp\">Config</span>&gt;(() <span class=\"op\">=&gt;</span> <span class=\"kw\">new</span> <span class=\"fn\">Config</span>());\n<span class=\"kw\">public static</span> <span class=\"tp\">Config</span> Instance <span class=\"op\">=&gt;</span> _inst.Value;"
        }
      },
      {
        "q": "Complete the C# LINQ query that selects names of active users sorted alphabetically:\n\nvar names = users\n  .Where(u => u.IsActive)\n  .___(u => u.Name)\n  .OrderBy(n => n);",
        "options": [
          "Select",
          "Filter",
          "Map",
          "Project"
        ],
        "answer": 0,
        "explain": "Select() is the LINQ projection operator, equivalent to map() in other languages. It transforms each element: here extracting u.Name from each User object.",
        "theory": {
          "points": [
            "LINQ Select() projects each element — equivalent to map() in functional languages",
            "Where() filters (like filter()); OrderBy() sorts; GroupBy() groups",
            "Deferred execution: the query runs only when iterated (foreach, ToList, etc.)"
          ],
          "code": "<span class=\"kw\">var</span> names = users\n    .<span class=\"fn\">Where</span>(u <span class=\"op\">=&gt;</span> u.IsActive)      <span class=\"cm\">// filter</span>\n    .<span class=\"fn\">Select</span>(u <span class=\"op\">=&gt;</span> u.Name)        <span class=\"cm\">// project</span>\n    .<span class=\"fn\">OrderBy</span>(n <span class=\"op\">=&gt;</span> n)           <span class=\"cm\">// sort A-Z</span>\n    .<span class=\"fn\">ToList</span>();                  <span class=\"cm\">// execute</span>"
        }
      }
    ]
  },
  {
    "id": 10,
    "name": "Software Architecture and Design",
    "competence": "General Competence",
    "tags": [
      "UML",
      "ArchiMate",
      "design patterns"
    ],
    "reading": {
      "competences": [
        "Read and produce standard UML diagrams (class, sequence, component)",
        "Model enterprise architecture layers using ArchiMate notation",
        "Apply GoF design patterns to recurring structural problems",
        "Evaluate architectural trade-offs: coupling, cohesion, scalability"
      ],
      "sections": [
        {
          "heading": "UML diagrams answer different questions",
          "text": "A class diagram describes static structure — what exists and how it relates; a sequence diagram describes dynamic behaviour — the order in which objects exchange messages over time. Picking the wrong diagram type for the question you're trying to answer (e.g. using a class diagram to explain a runtime workflow) is a common source of confusing documentation."
        },
        {
          "heading": "ArchiMate separates business, application, and technology layers on purpose",
          "text": "By modelling business processes, application components, and technology infrastructure as distinct but connected layers, ArchiMate lets architects trace how a strategic business goal is actually realised down to specific servers and services — and, just as importantly, trace the impact of a technology change back up to the business capabilities it affects."
        },
        {
          "heading": "A pattern is a name for a trade-off, not a solution to copy blindly",
          "text": "The Gang of Four patterns (Strategy, Observer, Factory, Decorator, and others) codify recurring solutions to recurring structural problems, but each comes with a cost — usually extra indirection. Applying a pattern where the problem it solves doesn't actually exist is over-engineering, not good design."
        }
      ],
      "links": [
        {
          "label": "Unified Modeling Language — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Unified_Modeling_Language"
        },
        {
          "label": "ArchiMate — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/ArchiMate"
        },
        {
          "label": "Design Patterns (Gang of Four) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Design_Patterns"
        }
      ]
    },
    "questions": [
      {
        "q": "In the Hexagonal Architecture (Ports & Adapters), what is the purpose of a 'port'?",
        "options": [
          "A network port used for microservice communication",
          "An interface that defines how the application core communicates with the outside world",
          "A concrete implementation of a database adapter",
          "A deployment descriptor for containerised services"
        ],
        "answer": 1,
        "explain": "A port is a technology-agnostic interface on the boundary of the application core. Adapters implement ports for specific technologies (HTTP, SQL, etc.), keeping the core free of infrastructure concerns.",
        "theory": {
          "points": [
            "Hexagonal Architecture (Ports & Adapters) isolates the domain core from infrastructure",
            "Ports = technology-agnostic interfaces on the domain boundary",
            "Adapters = concrete implementations (HTTP controller, SQL repository, CLI)"
          ],
          "code": "<span class=\"cm\">// Port (interface in domain core)</span>\n<span class=\"kw\">interface</span> <span class=\"tp\">IUserRepository</span> {\n    <span class=\"tp\">User</span> <span class=\"fn\">FindById</span>(<span class=\"tp\">int</span> id);\n}\n<span class=\"cm\">// Adapter (infrastructure detail)</span>\n<span class=\"kw\">class</span> <span class=\"tp\">SqlUserRepository</span> : <span class=\"tp\">IUserRepository</span> {\n    <span class=\"kw\">public</span> <span class=\"tp\">User</span> <span class=\"fn\">FindById</span>(<span class=\"tp\">int</span> id) { <span class=\"cm\">/* SQL ... */</span> }\n}"
        }
      },
      {
        "q": "What UML relationship does this code express?\n\nclass Engine { };\nclass Car {\n  Engine engine;  // member variable\n};",
        "options": [
          "Dependency",
          "Realisation",
          "Aggregation",
          "Composition"
        ],
        "answer": 3,
        "explain": "Engine is stored as a value member inside Car — it is created and destroyed with Car. This whole-part relationship with ownership is Composition (filled diamond in UML), not Aggregation (hollow diamond, independent lifetimes).",
        "theory": {
          "points": [
            "Composition: the part cannot exist independently of the whole (filled diamond ◆)",
            "Aggregation: the part can exist independently (hollow diamond ◇)",
            "Member variable by value = composition; by pointer/reference = aggregation"
          ],
          "code": "<span class=\"kw\">class</span> <span class=\"tp\">Engine</span> {};          <span class=\"cm\">// part</span>\n<span class=\"kw\">class</span> <span class=\"tp\">Car</span> {\n    <span class=\"tp\">Engine</span> engine;         <span class=\"cm\">// COMPOSITION: Engine lives and dies with Car</span>\n};\n<span class=\"kw\">class</span> <span class=\"tp\">Team</span> {\n    <span class=\"tp\">Player</span><span class=\"op\">*</span> players[<span class=\"nm\">11</span>]; <span class=\"cm\">// AGGREGATION: Players exist independently</span>\n};"
        }
      },
      {
        "q": "Complete the Observer pattern so the subject notifies all subscribers:\n\nvoid Subject::notify() {\n  for (auto& obs : _observers)\n    obs->___(_state);\n}",
        "options": [
          "subscribe(",
          "register(",
          "update(",
          "attach("
        ],
        "answer": 2,
        "explain": "The Observer interface exposes update() (sometimes onNotify()). The subject calls it on every registered observer, passing the new state. subscribe/attach/register are methods used to add observers, not to notify them.",
        "theory": {
          "points": [
            "Observer (Pub/Sub): subject maintains a list of observers and notifies all on state change",
            "Observers implement a common interface (usually update())",
            "Decouples the subject from concrete observers — open/closed principle"
          ],
          "code": "<span class=\"kw\">struct</span> <span class=\"tp\">Observer</span> { <span class=\"kw\">virtual void</span> <span class=\"fn\">update</span>(<span class=\"tp\">int</span> s) = <span class=\"nm\">0</span>; };\n<span class=\"kw\">class</span> <span class=\"tp\">Subject</span> {\n    vector&lt;<span class=\"tp\">Observer</span><span class=\"op\">*</span>&gt; _obs;\n    <span class=\"tp\">int</span> _state;\n    <span class=\"kw\">void</span> <span class=\"fn\">notify</span>() {\n        <span class=\"kw\">for</span> (<span class=\"kw\">auto</span><span class=\"op\">&amp;</span> o : _obs)\n            o<span class=\"op\">-&gt;</span><span class=\"fn\">update</span>(_state); <span class=\"cm\">// ← fill this</span>\n    }\n};"
        }
      }
    ]
  },
  {
    "id": 11,
    "name": "Requirements Engineering",
    "competence": "General Competence",
    "tags": [
      "BABoK",
      "Jira",
      "user stories"
    ],
    "reading": {
      "competences": [
        "Elicit and write testable functional and non-functional requirements",
        "Structure user stories with clear acceptance criteria",
        "Apply BABoK techniques for requirements analysis and validation",
        "Manage requirements traceability using tools like Jira"
      ],
      "sections": [
        {
          "heading": "An untestable requirement is not a requirement",
          "text": "'The system should be fast' gives a tester nothing to check against; '95th-percentile response time under 200ms at 500 concurrent users' does. Every non-functional requirement needs a measurable threshold, or it will be interpreted differently by every stakeholder who reads it — and satisfied by none of them consistently."
        },
        {
          "heading": "A user story is a placeholder for a conversation",
          "text": "The 'As a [role], I want [goal], so that [benefit]' format deliberately leaves out implementation detail — its job is to trigger a conversation with acceptance criteria, not to be a complete specification on its own. Teams that treat the one-liner as the whole requirement end up building the literal words instead of the underlying need."
        },
        {
          "heading": "Traceability protects against silent scope drift",
          "text": "Linking each requirement to its source (stakeholder, business goal) and its downstream artefacts (design, test case) lets you answer 'why does this exist' and 'what breaks if I remove it' at any point in the project. Without traceability, requirements accumulate that nobody can justify — and nobody feels safe deleting."
        }
      ],
      "links": [
        {
          "label": "Requirements engineering — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Requirements_engineering"
        },
        {
          "label": "User story — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/User_story"
        },
        {
          "label": "A Guide to the Business Analysis Body of Knowledge — IIBA",
          "url": "https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/"
        }
      ]
    },
    "questions": [
      {
        "q": "Which technique is most effective at surfacing hidden assumptions early in requirements elicitation?",
        "options": [
          "Sending stakeholders a written questionnaire",
          "Prototyping and walking stakeholders through the UI",
          "Reading the existing system documentation",
          "Holding a formal sign-off meeting"
        ],
        "answer": 1,
        "explain": "Prototypes make abstract requirements concrete. Stakeholders can react to something tangible, revealing assumptions and contradictions that written questions miss.",
        "theory": {
          "points": [
            "Prototyping externalises implicit assumptions — stakeholders react to something concrete",
            "Paper prototypes catch UI logic errors before any code is written",
            "Iterative prototyping + feedback = requirements convergence"
          ],
          "code": "<span class=\"cm\">// Elicitation technique effectiveness (approximate)</span>\nPrototyping     → uncovers 60-80% of hidden assumptions\nQuestionnaires  → uncovers 20-40%\nDocumentation   → misses dynamic/contextual needs\nObservation     → best for tacit knowledge"
        }
      },
      {
        "q": "A product owner writes: 'The system shall be fast.' Why is this requirement problematic?\n\nPick the most precise reason.",
        "options": [
          "It is written in the wrong template format",
          "It is not atomic — it mixes two concerns",
          "It is non-verifiable: no measurable criterion distinguishes fast from slow",
          "It belongs in the system design document, not the requirements"
        ],
        "answer": 2,
        "explain": "A requirement must be testable. 'Fast' has no metric — a tester cannot determine pass/fail. It should specify a measurable threshold, e.g. '95th-percentile response time < 200 ms under 500 concurrent users'.",
        "theory": {
          "points": [
            "A verifiable requirement has a measurable acceptance criterion",
            "Non-functional requirements must specify metric, threshold, and measurement context",
            "SMART: Specific, Measurable, Achievable, Relevant, Time-bound"
          ],
          "code": "<span class=\"cm\">// Bad vs Good requirement</span>\n<span class=\"op\">✗</span> <span class=\"st\">\"The system shall be fast\"</span>\n<span class=\"op\">✓</span> <span class=\"st\">\"95th-percentile API response &lt; 200ms</span>\n   <span class=\"st\">under 500 concurrent users on 4-core server\"</span>\n<span class=\"cm\">//  ^metric    ^threshold  ^conditions</span>"
        }
      },
      {
        "q": "Complete the acceptance criterion for a login story in Gherkin:\n\nScenario: Failed login\n  Given a registered user\n  When they enter a wrong password\n  ___ they see 'Invalid credentials'",
        "options": [
          "Given",
          "When",
          "Then",
          "And"
        ],
        "answer": 2,
        "explain": "Gherkin structure: Given (context) → When (action) → Then (expected outcome). The observable result of the action is always introduced by Then.",
        "theory": {
          "points": [
            "Gherkin: Given (context) → When (action) → Then (observable outcome)",
            "'And' extends the previous step type; 'But' is a negative And",
            "Scenarios are machine-parseable by Cucumber/SpecFlow"
          ],
          "code": "<span class=\"st\">Scenario:</span> Failed login\n  <span class=\"kw\">Given</span> a registered user with email <span class=\"st\">\"user@example.com\"</span>\n  <span class=\"kw\">When</span>  they enter an incorrect password\n  <span class=\"kw\">Then</span>  they see the error <span class=\"st\">\"Invalid credentials\"</span>\n  <span class=\"kw\">And</span>   the account is not locked after 1 attempt"
        }
      }
    ]
  },
  {
    "id": 12,
    "name": "Software Testing and Quality",
    "competence": "General Competence",
    "tags": [
      "unit testing",
      "TDD",
      "ISTQB"
    ],
    "reading": {
      "competences": [
        "Apply the Red-Green-Refactor TDD cycle correctly",
        "Write isolated unit tests that avoid the Assertion Roulette anti-pattern",
        "Interpret mutation testing scores versus code coverage",
        "Distinguish ISTQB test levels and their respective goals"
      ],
      "sections": [
        {
          "heading": "Red-Green-Refactor is a discipline, not a suggestion",
          "text": "Writing a failing test *before* the implementation (Red) proves the test actually exercises new behaviour — a test that passes before any code exists is testing nothing. Only once all tests are green should you refactor, and refactoring should never change behaviour and structure in the same step, or you lose the ability to isolate what broke."
        },
        {
          "heading": "Coverage tells you what ran, not what was actually verified",
          "text": "100% line coverage only means every line executed at least once during testing — it says nothing about whether the assertions would catch a real bug. Mutation testing addresses this gap directly: it injects small code faults ('mutants') and checks whether your suite actually fails on them, revealing coverage that exists but doesn't verify anything meaningful."
        },
        {
          "heading": "One assertion failure should never hide another",
          "text": "A test with multiple unrelated assertions stops at the first failure, silently hiding whether the later ones would have passed or failed — the 'Assertion Roulette' anti-pattern. Splitting unrelated checks into separate test cases (or using parametrised [TestCase] attributes) keeps failures independently diagnosable."
        }
      ],
      "links": [
        {
          "label": "Test-driven development — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Test-driven_development"
        },
        {
          "label": "Mutation testing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Mutation_testing"
        },
        {
          "label": "ISTQB Certified Tester syllabi",
          "url": "https://www.istqb.org/certifications/certified-tester-foundation-level"
        }
      ]
    },
    "questions": [
      {
        "q": "Mutation testing measures:",
        "options": [
          "How fast the test suite runs",
          "The percentage of lines executed by tests",
          "How many artificially introduced code faults the test suite detects",
          "The number of integration test failures per release"
        ],
        "answer": 2,
        "explain": "A mutation tool injects small code changes (mutants). Tests that fail on a mutant kill it. A high mutation score means the suite catches subtle bugs, revealing gaps that line coverage misses.",
        "theory": {
          "points": [
            "Mutation testing inserts small faults (mutants) and checks if tests kill them",
            "Mutation score = killed mutants / total mutants",
            "Common operators: AOR (arithmetic), ROR (relational), ABS (absolute value insertion)"
          ],
          "code": "<span class=\"cm\">// Original code</span>\n<span class=\"kw\">if</span> (x &gt; <span class=\"nm\">0</span>) doSomething();\n<span class=\"cm\">// Mutants generated:</span>\n<span class=\"kw\">if</span> (x &gt;= <span class=\"nm\">0</span>) ...  <span class=\"cm\">// ROR mutation</span>\n<span class=\"kw\">if</span> (x &lt;  <span class=\"nm\">0</span>) ...  <span class=\"cm\">// ROR mutation</span>\n<span class=\"kw\">if</span> (x &gt;  <span class=\"nm\">1</span>) ...  <span class=\"cm\">// AOR mutation</span>"
        }
      },
      {
        "q": "What is wrong with this NUnit test?\n\n[Test]\npublic void Add_Returns_Sum() {\n  var calc = new Calculator();\n  Assert.AreEqual(5, calc.Add(2, 3));\n  Assert.AreEqual(0, calc.Add(-1, 1));\n  Assert.AreEqual(100, calc.Add(50, 50));\n}",
        "options": [
          "AreEqual arguments are in the wrong order",
          "The test has multiple assertions — if the first fails, the others are never evaluated, hiding information",
          "Calculator must be mocked",
          "NUnit does not support integer assertions"
        ],
        "answer": 1,
        "explain": "A test with multiple unrelated assertions is an anti-pattern ('Assertion Roulette'). The first failure aborts the test, hiding whether the later cases pass or fail. Each case should be its own [Test] or use [TestCase].",
        "theory": {
          "points": [
            "One test should verify one behaviour — follow the Arrange-Act-Assert pattern",
            "Multiple assertions = 'Assertion Roulette' anti-pattern",
            "Use [TestCase] or parameterised tests for multiple input/output pairs"
          ],
          "code": "<span class=\"cm\">// Better: one assertion per test method</span>\n[<span class=\"tp\">TestCase</span>(<span class=\"nm\">2</span>, <span class=\"nm\">3</span>, <span class=\"nm\">5</span>)]\n[<span class=\"tp\">TestCase</span>(<span class=\"op\">-</span><span class=\"nm\">1</span>, <span class=\"nm\">1</span>, <span class=\"nm\">0</span>)]\n[<span class=\"tp\">TestCase</span>(<span class=\"nm\">50</span>, <span class=\"nm\">50</span>, <span class=\"nm\">100</span>)]\n<span class=\"kw\">public void</span> <span class=\"fn\">Add_Returns_Sum</span>(<span class=\"tp\">int</span> a, <span class=\"tp\">int</span> b, <span class=\"tp\">int</span> expected) {\n    Assert.<span class=\"fn\">AreEqual</span>(expected, <span class=\"kw\">new</span> <span class=\"fn\">Calculator</span>().<span class=\"fn\">Add</span>(a, b));\n}"
        }
      },
      {
        "q": "Complete the TDD cycle order:\n\n1. Write a ___ test\n2. Run it — it must ___\n3. Write the minimum code to make it ___\n4. ___",
        "options": [
          "passing / pass / fail / ship",
          "failing / fail / pass / refactor",
          "integration / compile / pass / deploy",
          "unit / pass / compile / commit"
        ],
        "answer": 1,
        "explain": "Red-Green-Refactor: write a failing test (Red), make it pass with minimal code (Green), then clean up without breaking it (Refactor). The failing-first step confirms the test actually exercises new behaviour.",
        "theory": {
          "points": [
            "Red-Green-Refactor: failing test → minimal code to pass → clean up",
            "A failing test before implementation confirms the test is actually testing something",
            "Refactor only when all tests are green — never change behaviour and structure simultaneously"
          ],
          "code": "<span class=\"cm\">// TDD cycle for a simple adder</span>\n<span class=\"cm\">// 1. RED: write failing test</span>\nAssert.<span class=\"fn\">AreEqual</span>(<span class=\"nm\">5</span>, <span class=\"fn\">Add</span>(<span class=\"nm\">2</span>,<span class=\"nm\">3</span>));  <span class=\"cm\">// fails: Add doesn't exist</span>\n<span class=\"cm\">// 2. GREEN: minimal implementation</span>\n<span class=\"tp\">int</span> <span class=\"fn\">Add</span>(<span class=\"tp\">int</span> a, <span class=\"tp\">int</span> b) { <span class=\"kw\">return</span> a+b; }  <span class=\"cm\">// passes</span>\n<span class=\"cm\">// 3. REFACTOR: improve without breaking tests</span>"
        }
      }
    ]
  },
  {
    "id": 13,
    "name": "CI/CD and DevOps",
    "competence": "General Competence",
    "tags": [
      "Docker",
      "GitHub Actions",
      "pipelines"
    ],
    "reading": {
      "competences": [
        "Design a multi-stage CI/CD pipeline with correct job dependencies",
        "Containerise applications reproducibly using Docker",
        "Configure GitHub Actions / GitLab CI conditional job execution",
        "Interpret DORA metrics to evaluate delivery performance"
      ],
      "sections": [
        {
          "heading": "A pipeline stage is a gate, not just a grouping",
          "text": "CI/CD stages run sequentially, and by default a stage only starts once every job in the previous stage has succeeded — this is what turns 'build → test → deploy' from a checklist into an actual safety mechanism. Understanding 'when: on_success' versus 'when: always' versus 'when: manual' is the difference between a pipeline that protects production and one that deploys broken builds."
        },
        {
          "heading": "A container image is a promise about the environment",
          "text": "Docker packages an application with its exact dependencies, so 'it works on my machine' stops being a meaningful excuse — the same image runs identically in CI, staging, and production. The trade-off is that image layers, base image choice, and build caching now become things you actively manage rather than ignore."
        },
        {
          "heading": "DORA metrics measure delivery capability, not individual effort",
          "text": "Deployment frequency, lead time for changes, mean time to restore, and change failure rate together describe how safely and quickly a team can ship — elite performers deploy multiple times a day with lead times under an hour. These metrics matter because they correlate with organisational performance far more reliably than lines of code or story points."
        }
      ],
      "links": [
        {
          "label": "Docker overview — Docker Docs",
          "url": "https://docs.docker.com/get-started/docker-overview/"
        },
        {
          "label": "CI/CD — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/CI/CD"
        },
        {
          "label": "DORA — Accelerate State of DevOps research",
          "url": "https://dora.dev/"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the key difference between a Docker image and a Docker container?",
        "options": [
          "Images run on Linux only; containers are cross-platform",
          "An image is an immutable read-only template; a container is a running instance of an image with a writable layer",
          "Containers are stored in a registry; images run on the host",
          "An image includes the OS kernel; a container does not"
        ],
        "answer": 1,
        "explain": "Images are layered, read-only file-system snapshots. docker run adds a writable container layer on top. Multiple containers can share the same image without copying it.",
        "theory": {
          "points": [
            "An image is a read-only layered filesystem snapshot stored in a registry",
            "A container is a running (or stopped) instance with a writable top layer",
            "Multiple containers share the same image layers without duplication"
          ],
          "code": "<span class=\"cm\"># Image vs Container lifecycle</span>\ndocker <span class=\"fn\">build</span> <span class=\"op\">-t</span> myapp .      <span class=\"cm\"># create image</span>\ndocker <span class=\"fn\">run</span>   myapp            <span class=\"cm\"># create+start container</span>\ndocker <span class=\"fn\">ps</span>                     <span class=\"cm\"># list running containers</span>\ndocker <span class=\"fn\">images</span>                 <span class=\"cm\"># list local images</span>"
        }
      },
      {
        "q": "What does this Dockerfile instruction do?\n\nRUN apt-get update && apt-get install -y curl \\\n  && rm -rf /var/lib/apt/lists/*",
        "options": [
          "Installs curl then removes it to save space",
          "Installs curl and cleans the apt cache in the same layer to minimise image size",
          "Updates the base image and purges old packages",
          "Creates a curl alias and disables apt auto-updates"
        ],
        "answer": 1,
        "explain": "Each RUN creates a new image layer. Chaining update, install, and cache cleanup in one RUN ensures the apt cache is not committed to the layer, keeping the image smaller. Cleaning in a separate RUN would save nothing.",
        "theory": {
          "points": [
            "Each RUN creates a new read-only layer — cleaning in a separate RUN saves nothing",
            "Chain update+install+cleanup in one RUN to keep the layer small",
            "Use --no-install-recommends to skip optional packages"
          ],
          "code": "<span class=\"cm\"># Bad: cleanup is in a separate layer (saves nothing)</span>\n<span class=\"kw\">RUN</span> apt-get update <span class=\"op\">&amp;&amp;</span> apt-get install <span class=\"op\">-y</span> curl\n<span class=\"kw\">RUN</span> rm <span class=\"op\">-rf</span> /var/lib/apt/lists/<span class=\"op\">*</span>  <span class=\"cm\"># too late!</span>\n<span class=\"cm\"># Good: one layer, stays small</span>\n<span class=\"kw\">RUN</span> apt-get update <span class=\"op\">&amp;&amp;</span> apt-get install <span class=\"op\">-y</span> curl \\\n    <span class=\"op\">&amp;&amp;</span> rm <span class=\"op\">-rf</span> /var/lib/apt/lists/<span class=\"op\">*</span>"
        }
      },
      {
        "q": "Complete the GitHub Actions step that runs tests only on pushes to main:\n\non:\n  push:\n    branches: [___]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm test",
        "options": [
          "'*'",
          "main",
          "develop",
          "'**'"
        ],
        "answer": 1,
        "explain": "branches: [main] restricts the trigger to pushes targeting the main branch. '*' would match all branches; '**' matches all branches including those with slashes.",
        "theory": {
          "points": [
            "'branches: [main]' restricts the trigger to pushes to the main branch only",
            "'*' matches all branches; '**' matches branches with slashes (feature/x)",
            "Combine with 'paths:' to trigger only when specific files change"
          ],
          "code": "<span class=\"kw\">on</span>:\n  <span class=\"fn\">push</span>:\n    branches: [<span class=\"st\">main</span>]       <span class=\"cm\"># only main</span>\n  <span class=\"fn\">pull_request</span>:\n    branches: [<span class=\"st\">main</span>]       <span class=\"cm\"># PRs targeting main</span>\n<span class=\"kw\">jobs</span>:\n  <span class=\"fn\">test</span>:\n    <span class=\"fn\">runs-on</span>: ubuntu-latest"
        }
      }
    ]
  },
  {
    "id": 14,
    "name": "Cybersecurity Fundamentals",
    "competence": "General Competence",
    "tags": [
      "OWASP",
      "NIST",
      "ethical hacking"
    ],
    "reading": {
      "competences": [
        "Recognise OWASP Top 10 vulnerability classes in real code",
        "Apply NIST framework principles to risk assessment",
        "Understand the ethical and legal boundaries of penetration testing",
        "Explain common attack vectors: XSS, injection, CSRF"
      ],
      "sections": [
        {
          "heading": "The OWASP Top 10 is a list of consequences, not just bugs",
          "text": "Each entry — injection, broken access control, cryptographic failures — represents a category where a single unvalidated assumption about user input compounds into a full compromise. Learning the list matters less than internalising the underlying pattern: never trust data that crosses a trust boundary without validating it on the side that enforces security."
        },
        {
          "heading": "XSS turns your own site against your users",
          "text": "A cross-site scripting vulnerability lets an attacker inject script that executes in another user's browser under your site's origin — stealing session cookies, redirecting logins, or silently exfiltrating data, all while appearing to come from a trusted source. Proper output encoding at the point of rendering, not just input filtering, is what actually closes this class of bug."
        },
        {
          "heading": "Ethical hacking requires explicit authorisation, always",
          "text": "The single line separating a penetration test from a criminal offence is documented, scoped, written authorisation from the system owner — intent or good outcome does not substitute for it. NIST's risk-management framework exists precisely to formalise this: identify, protect, detect, respond, recover, applied within an authorised, auditable process."
        }
      ],
      "links": [
        {
          "label": "OWASP Top 10",
          "url": "https://owasp.org/www-project-top-ten/"
        },
        {
          "label": "Cross-site scripting — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Cross-site_scripting"
        },
        {
          "label": "NIST Cybersecurity Framework",
          "url": "https://www.nist.gov/cyberframework"
        }
      ]
    },
    "questions": [
      {
        "q": "A Cross-Site Request Forgery (CSRF) attack exploits:",
        "options": [
          "A missing Content-Security-Policy header that allows inline scripts",
          "The browser's automatic inclusion of credentials (cookies) in cross-origin requests",
          "An XSS vulnerability that injects a redirect into the login page",
          "An unpatched server-side deserialization flaw"
        ],
        "answer": 1,
        "explain": "Browsers attach cookies to every request to an origin, including those initiated by malicious third-party pages. CSRF tricks an authenticated user's browser into making an unwanted state-changing request. CSRF tokens or SameSite cookies break the attack.",
        "theory": {
          "points": [
            "CSRF exploits the browser's automatic cookie attachment to any request to an origin",
            "The attacker's page makes the authenticated user's browser fire a state-changing request",
            "Mitigations: CSRF token (synchroniser pattern), SameSite=Strict/Lax cookie attribute"
          ],
          "code": "<span class=\"cm\">&lt;!-- Attacker's malicious page --&gt;</span>\n<span class=\"kw\">&lt;form</span> action=<span class=\"st\">\"https://bank.com/transfer\"</span> method=<span class=\"st\">\"POST\"</span><span class=\"kw\">&gt;</span>\n  <span class=\"kw\">&lt;input</span> name=<span class=\"st\">\"to\"</span> value=<span class=\"st\">\"attacker\"</span><span class=\"kw\">/&gt;</span>\n  <span class=\"kw\">&lt;input</span> name=<span class=\"st\">\"amount\"</span> value=<span class=\"st\">\"10000\"</span><span class=\"kw\">/&gt;</span>\n<span class=\"kw\">&lt;/form&gt;</span>\n<span class=\"cm\">&lt;!-- auto-submitted; browser sends session cookie --&gt;</span>"
        }
      },
      {
        "q": "What vulnerability does this Python code contain?\n\nname = request.args.get('name')\nquery = 'SELECT * FROM users WHERE name = \\'' + name + '\\''\ndb.execute(query)",
        "options": [
          "Command injection",
          "Path traversal",
          "SQL injection",
          "XML external entity (XXE)"
        ],
        "answer": 2,
        "explain": "String concatenation of user input into SQL allows an attacker to inject SQL syntax (e.g. name = ' OR '1'='1). The fix is a parameterised query: db.execute('SELECT * FROM users WHERE name = ?', (name,)).",
        "theory": {
          "points": [
            "String concatenation of user input into SQL = classic injection vulnerability",
            "Parameterised queries (prepared statements) separate code from data at the protocol level",
            "ORM frameworks use parameterised queries by default"
          ],
          "code": "<span class=\"cm\"># Vulnerable</span>\nquery = <span class=\"st\">'SELECT * FROM users WHERE name = \\'</span> + name + <span class=\"st\">'\\'</span>\n<span class=\"cm\"># Attack: name = \"' OR '1'='1\"  → returns all rows</span>\n\n<span class=\"cm\"># Fixed — parameterised query</span>\ndb.<span class=\"fn\">execute</span>(<span class=\"st\">'SELECT * FROM users WHERE name = ?'</span>, (name,))"
        }
      },
      {
        "q": "Complete the OpenSSL command that generates a 2048-bit RSA private key and a self-signed certificate valid for 365 days:\n\nopenssl req -x509 -newkey rsa:___ -keyout key.pem -out cert.pem -days ___",
        "options": [
          "1024 / 90",
          "2048 / 365",
          "4096 / 30",
          "2048 / 3650"
        ],
        "answer": 1,
        "explain": "rsa:2048 produces a 2048-bit key (current minimum recommendation). -days 365 sets the validity period. The -x509 flag creates a self-signed cert instead of a CSR.",
        "theory": {
          "points": [
            "RSA 2048-bit is the current minimum recommended key size",
            "Self-signed certs are useful for internal testing; production needs a trusted CA",
            "openssl req -x509 creates a certificate (not a CSR); -newkey generates a key pair"
          ],
          "code": "<span class=\"cm\"># Generate self-signed cert (dev use)</span>\nopenssl req <span class=\"op\">-x509</span> <span class=\"op\">-newkey</span> rsa:<span class=\"nm\">2048</span> \\\n  <span class=\"op\">-keyout</span> key.pem <span class=\"op\">-out</span> cert.pem \\\n  <span class=\"op\">-days</span> <span class=\"nm\">365</span> <span class=\"op\">-nodes</span>   <span class=\"cm\"># -nodes = no passphrase</span>"
        }
      }
    ]
  },
  {
    "id": 15,
    "name": "Project Management",
    "competence": "General Competence",
    "tags": [
      "PMBoK",
      "Scrum",
      "Agile"
    ],
    "reading": {
      "competences": [
        "Apply PMBoK process groups to real project phases",
        "Run Scrum ceremonies with correct roles and artefacts",
        "Distinguish Agile values from specific Agile frameworks",
        "Manage scope, schedule, and risk trade-offs explicitly"
      ],
      "sections": [
        {
          "heading": "PMBoK's process groups aren't a rigid sequence",
          "text": "Initiating, Planning, Executing, Monitoring & Controlling, and Closing overlap and repeat throughout a project rather than running once each in order — planning, for instance, continues throughout execution as new information emerges. Treating them as a single linear pass is a common misreading that leads to plans nobody updates."
        },
        {
          "heading": "Scrum roles exist to separate concerns, not to create hierarchy",
          "text": "The Product Owner owns *what* gets built and in what order; the Scrum Master owns the process and removes impediments; the Development Team owns *how* it gets built. Collapsing these roles — a common shortcut in small teams — quietly removes the checks that keep scope, process, and delivery from being controlled by the same person."
        },
        {
          "heading": "Agile is a set of values; Scrum and Kanban are implementations of them",
          "text": "The Agile Manifesto's four value statements (individuals over processes, working software over documentation, and so on) don't mandate any specific ceremony — Scrum's sprints and Kanban's continuous flow are two different, valid ways of honouring the same underlying values. Conflating 'doing Scrum' with 'being Agile' misses this distinction entirely."
        }
      ],
      "links": [
        {
          "label": "Project Management Body of Knowledge — PMI",
          "url": "https://www.pmi.org/pmbok-guide-standards"
        },
        {
          "label": "Scrum (software development) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Scrum_(software_development)"
        },
        {
          "label": "Manifesto for Agile Software Development",
          "url": "https://agilemanifesto.org/"
        }
      ]
    },
    "questions": [
      {
        "q": "In Scrum, if the Product Owner changes a Sprint Goal mid-Sprint, the Scrum Master should:",
        "options": [
          "Accept the change and update the Sprint Backlog immediately",
          "Escalate to the project sponsor for approval",
          "Protect the team by explaining that Sprint Goals are fixed; changes can be added to the Product Backlog for the next Sprint",
          "Cancel the current Sprint and start planning a new one"
        ],
        "answer": 2,
        "explain": "The Sprint Goal is a commitment for the Sprint duration. The Scrum Master's responsibility is to protect the team from external interference. Legitimate urgent changes are addressed by cancelling the Sprint only in extreme cases — not by mid-Sprint scope creep.",
        "theory": {
          "points": [
            "Sprint Goals are immutable for the Sprint duration — they are a commitment",
            "Product Owner may negotiate scope within the Sprint but not change the Goal unilaterally",
            "If the Goal becomes obsolete the PO can cancel the Sprint (rare)"
          ],
          "code": "<span class=\"cm\">Sprint Goal (commitment for this Sprint):</span>\n  <span class=\"st\">\"Users can browse and filter the product catalogue\"</span>\n\n<span class=\"cm\">Mid-Sprint change request from PO:</span>\n  → Add to Product Backlog\n  → Plan for next Sprint\n  → Do NOT inject into current Sprint"
        }
      },
      {
        "q": "A project has EV = 800, AC = 1000, PV = 900. What is the Cost Performance Index (CPI)?",
        "options": [
          "0.80",
          "0.89",
          "1.00",
          "1.25"
        ],
        "answer": 0,
        "explain": "CPI = EV / AC = 800 / 1000 = 0.80. A CPI < 1 means the project is over-budget — only 80 cents of value is delivered per dollar spent. SPI = EV/PV = 800/900 ≈ 0.89 (also behind schedule).",
        "theory": {
          "points": [
            "EV = Earned Value (budgeted cost of work performed)",
            "AC = Actual Cost; PV = Planned Value",
            "CPI < 1 → over budget; SPI < 1 → behind schedule"
          ],
          "code": "EV = <span class=\"nm\">800</span>   PV = <span class=\"nm\">900</span>   AC = <span class=\"nm\">1000</span>\n\nCPI = EV <span class=\"op\">/</span> AC = <span class=\"nm\">800</span><span class=\"op\">/</span><span class=\"nm\">1000</span> = <span class=\"nm\">0.80</span>  <span class=\"cm\">← over-budget</span>\nSPI = EV <span class=\"op\">/</span> PV = <span class=\"nm\">800</span><span class=\"op\">/</span><span class=\"nm\">900</span>  = <span class=\"nm\">0.89</span>  <span class=\"cm\">← behind schedule</span>\nEAC = BAC <span class=\"op\">/</span> CPI            <span class=\"cm\">← estimate at completion</span>"
        }
      },
      {
        "q": "Complete the formula for the Estimate at Completion (EAC) assuming current CPI will continue:\n\nEAC = ___ / ___",
        "options": [
          "BAC / CPI",
          "EV / AC",
          "BAC - EV",
          "PV / SPI"
        ],
        "answer": 0,
        "explain": "EAC = BAC / CPI is the most common formula when past performance is expected to continue. BAC (Budget at Completion) is the total planned budget; dividing by CPI adjusts for spending efficiency.",
        "theory": {
          "points": [
            "EAC = BAC / CPI assumes past efficiency continues throughout the project",
            "Alternative: EAC = AC + ETC (if remaining work is re-estimated from scratch)",
            "BAC = total planned budget (sum of all baseline cost estimates)"
          ],
          "code": "BAC = <span class=\"nm\">10000</span>   CPI = <span class=\"nm\">0.80</span>\n\nEAC = BAC <span class=\"op\">/</span> CPI\n    = <span class=\"nm\">10000</span> <span class=\"op\">/</span> <span class=\"nm\">0.80</span>\n    = <span class=\"nm\">12500</span>   <span class=\"cm\">← project will cost $12,500</span>\n\nVariance at Completion (VAC) = BAC <span class=\"op\">-</span> EAC = <span class=\"op\">-</span><span class=\"nm\">2500</span>"
        }
      }
    ]
  },
  {
    "id": 16,
    "name": "Software Development Lifecycle",
    "competence": "General Competence",
    "tags": [
      "RUP",
      "Agile",
      "CMMI",
      "RAD"
    ],
    "reading": {
      "competences": [
        "Compare RUP, RAD, and Agile lifecycle models by phase structure",
        "Map CMMI maturity levels to organisational process discipline",
        "Choose an SDLC model appropriate to project risk and requirements volatility",
        "Explain iterative vs. sequential development trade-offs"
      ],
      "sections": [
        {
          "heading": "No SDLC model is universally correct",
          "text": "Waterfall-style sequential models suit projects with stable, well-understood requirements; RUP's iterative phases (Inception, Elaboration, Construction, Transition) suit projects that need architectural risk resolved early; RAD prioritises speed via prototyping when requirements are still being discovered. Picking a lifecycle model is a risk-management decision, not a matter of preference or fashion."
        },
        {
          "heading": "CMMI measures process maturity, not product quality directly",
          "text": "The five CMMI levels — from ad hoc (Initial) to continuously optimising (Optimizing) — describe how consistently and measurably an organisation performs its processes, on the theory that mature processes produce more predictable, higher-quality outcomes over time. A team can be at a low maturity level and still ship a good product once — CMMI is about repeatability, not a single success."
        },
        {
          "heading": "Iteration trades big upfront commitment for early feedback",
          "text": "Sequential models commit to a full specification before any code is written, minimising rework only if that specification turns out to be correct. Iterative models deliver working increments early specifically to surface wrong assumptions while they are still cheap to fix — the trade-off is accepting less upfront predictability in exchange for lower risk of building the wrong thing."
        }
      ],
      "links": [
        {
          "label": "Rational Unified Process — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Rational_Unified_Process"
        },
        {
          "label": "Capability Maturity Model Integration — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Capability_Maturity_Model_Integration"
        },
        {
          "label": "Software development process — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Software_development_process"
        }
      ]
    },
    "questions": [
      {
        "q": "The key difference between Scrum and Kanban is:",
        "options": [
          "Scrum uses a Kanban board; Kanban does not",
          "Scrum has fixed-length Sprints with defined roles and events; Kanban is flow-based with no prescribed iterations",
          "Kanban requires a Product Backlog; Scrum does not",
          "Scrum is for software only; Kanban works for any industry"
        ],
        "answer": 1,
        "explain": "Scrum imposes a time-box (Sprint), defined roles (PO, SM, Dev), and ceremonies. Kanban limits WIP and optimises continuous flow without fixed iterations or mandatory roles.",
        "theory": {
          "points": [
            "Scrum: fixed Sprints (1-4 wks), defined roles (PO/SM/Dev), prescribed ceremonies",
            "Kanban: continuous flow, WIP limits, no mandatory iterations or roles",
            "Both use a visual board but with different constraints and cadences"
          ],
          "code": "<span class=\"cm\">Scrum           vs          Kanban</span>\n─────────────────────────────────────\nSprint (fixed)      Flow (continuous)\nVelocity            Throughput / cycle time\nSprint backlog      WIP limits\nRetro every Sprint  Improve continuously\nDefined roles       No mandatory roles"
        }
      },
      {
        "q": "What does this .gitlab-ci.yml stage sequence enforce?\n\nstages:\n  - build\n  - test\n  - deploy\n\ndeploy:\n  stage: deploy\n  when: on_success",
        "options": [
          "Deployment runs in parallel with testing",
          "Deployment only runs if all build and test jobs succeeded",
          "Deployment is triggered manually",
          "The pipeline skips testing if the build fails"
        ],
        "answer": 1,
        "explain": "GitLab CI runs stages sequentially; a stage starts only when the previous one passes. when: on_success (the default) means deploy executes only if all jobs in earlier stages succeeded.",
        "theory": {
          "points": [
            "GitLab CI stages run sequentially; a stage starts only when all previous jobs pass",
            "'when: on_success' (default) means run only if all upstream jobs succeeded",
            "'when: always' runs even on failure; 'when: manual' requires human trigger"
          ],
          "code": "<span class=\"kw\">stages</span>: [build, test, deploy]\n\n<span class=\"fn\">deploy</span>:\n  <span class=\"kw\">stage</span>: deploy\n  <span class=\"kw\">when</span>: on_success   <span class=\"cm\"># default — only if build+test passed</span>\n  <span class=\"kw\">script</span>:\n    - <span class=\"fn\">./deploy.sh</span>"
        }
      },
      {
        "q": "Complete the DevOps metric: the time from a code commit to running in production is called ___ lead time.\n\nA common target for high-performing teams is less than ___.",
        "options": [
          "deployment / one month",
          "change / one hour",
          "build / one day",
          "release / one week"
        ],
        "answer": 1,
        "explain": "Change lead time (commit-to-production) is one of the four DORA metrics. Elite performers achieve < 1 hour; high performers < 1 day. Reducing it requires automation across the entire pipeline.",
        "theory": {
          "points": [
            "DORA metrics: Deployment Frequency, Lead Time for Changes, MTTR, Change Failure Rate",
            "Elite performers: lead time < 1 hour, deploy multiple times per day",
            "Reducing lead time requires automation from commit to production"
          ],
          "code": "<span class=\"cm\">DORA Elite Performance Benchmarks (2023)</span>\nDeployment Frequency    → multiple/day\nLead Time for Changes   → &lt; 1 hour\nChange Failure Rate     → 0–5%\nMean Time to Restore    → &lt; 1 hour"
        }
      }
    ]
  },
  {
    "id": 17,
    "name": "Mathematical Modelling and Systems Analysis",
    "competence": "General Competence",
    "tags": [
      "AnyLogic",
      "simulation",
      "differential equations"
    ],
    "reading": {
      "competences": [
        "Formulate real-world processes as differential-equation models",
        "Build discrete-event and agent-based simulations in AnyLogic",
        "Validate a simulation model against observed system behaviour",
        "Identify when a system requires stochastic vs. deterministic modelling"
      ],
      "sections": [
        {
          "heading": "A model is a deliberate simplification, judged by fitness for purpose",
          "text": "Every mathematical model discards detail — the question is never 'is this model complete' but 'does it capture the mechanism that matters for the decision at hand'. A model good enough to forecast queue lengths may be entirely wrong for forecasting cost, because it was never built to capture cost drivers in the first place."
        },
        {
          "heading": "Differential equations describe rates, then you integrate to get states",
          "text": "Most systems dynamics models start by writing down how a quantity changes (its rate of change, dx/dt) as a function of current state — population growth, cooling, epidemic spread — and only then solve or simulate to find the quantity itself over time. This 'rate-first' way of thinking is the core modelling skill the mathematics is built on top of."
        },
        {
          "heading": "Validation is comparing the model to reality, not to your expectations",
          "text": "A simulation is validated when its output matches independently observed data under known conditions — not when it produces results that feel plausible. Skipping this step and trusting a model because its logic seems sound is how systematic modelling errors go undetected until a real-world decision based on them fails."
        }
      ],
      "links": [
        {
          "label": "Mathematical model — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Mathematical_model"
        },
        {
          "label": "System dynamics — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/System_dynamics"
        },
        {
          "label": "AnyLogic — modelling method documentation",
          "url": "https://www.anylogic.com/resources/"
        }
      ]
    },
    "questions": [
      {
        "q": "In system dynamics, a positive (reinforcing) feedback loop:",
        "options": [
          "Always stabilises the system toward an equilibrium",
          "Amplifies change — growth accelerates growth, or decline accelerates decline",
          "Counteracts deviation and restores balance",
          "Only occurs in physical systems, not in social or business models"
        ],
        "answer": 1,
        "explain": "Reinforcing loops amplify their own cause. Classic examples: compound interest, viral spread, population growth. They produce exponential behaviour. Balancing (negative) loops seek equilibrium.",
        "theory": {
          "points": [
            "Reinforcing (positive) feedback: A → B → A; amplifies change exponentially",
            "Balancing (negative) feedback: seeks a goal, counteracts deviation",
            "Real systems combine both; tipping points occur when reinforcing loops dominate"
          ],
          "code": "<span class=\"cm\">Reinforcing loop example: viral growth</span>\nUsers → Word of mouth → New Users → Users\n\ndU<span class=\"op\">/</span>dt = k <span class=\"op\">×</span> U   <span class=\"cm\">→ exponential: U(t) = U₀·eᵏᵗ</span>\n\n<span class=\"cm\">Balancing loop example: thermostat</span>\nTemperature → Heater OFF → Temperature"
        }
      },
      {
        "q": "An SIR epidemic model uses three compartments. What does the equation dI/dt = βSI − γI mean?\n\n(S=Susceptible, I=Infected, R=Recovered, β=transmission rate, γ=recovery rate)",
        "options": [
          "Infected individuals increase at rate β and decrease by the total population",
          "New infections (βSI) add to the infected pool; recoveries (γI) remove from it",
          "The infection rate β equals the recovery rate γ at equilibrium",
          "I grows logistically with carrying capacity γ/β"
        ],
        "answer": 1,
        "explain": "βSI is the mass-action term: each infected person contacts susceptibles at rate β. γI is proportional recovery. dI/dt > 0 when βS > γ, i.e. R₀ = βS/γ > 1 — the epidemic grows.",
        "theory": {
          "points": [
            "SIR model: Susceptible → Infected → Recovered",
            "dS/dt = -βSI (susceptibles lost to infection)",
            "R₀ = β/γ × S₀; epidemic grows when R₀ > 1"
          ],
          "code": "<span class=\"cm\">SIR differential equations</span>\ndS<span class=\"op\">/</span>dt = <span class=\"op\">-</span>β<span class=\"op\">·</span>S<span class=\"op\">·</span>I\ndI<span class=\"op\">/</span>dt = β<span class=\"op\">·</span>S<span class=\"op\">·</span>I <span class=\"op\">-</span> γ<span class=\"op\">·</span>I   <span class=\"cm\">← new infections minus recoveries</span>\ndR<span class=\"op\">/</span>dt = γ<span class=\"op\">·</span>I\n\n<span class=\"cm\">R₀ = β·S₀/γ; epidemic grows if R₀ &gt; 1</span>"
        }
      },
      {
        "q": "Complete the Euler integration step for dN/dt = r·N, starting from N₀=100, r=0.1, Δt=1:\n\nN(1) = N(0) + Δt × ___",
        "options": [
          "r",
          "r·N(0)",
          "r/N(0)",
          "N(0)/r"
        ],
        "answer": 1,
        "explain": "Euler's method: N(t+Δt) = N(t) + Δt·f(t,N). Here f = r·N, so N(1) = 100 + 1×(0.1×100) = 110. Each step multiplies by (1+rΔt).",
        "theory": {
          "points": [
            "Euler's method: N(t+Δt) = N(t) + Δt·f(t,N) — simplest ODE integrator",
            "Error accumulates each step; use RK4 for better accuracy",
            "For dN/dt=rN: exact = N₀·eʳᵗ; Euler = N₀·(1+rΔt)ᵗ/Δᵗ"
          ],
          "code": "<span class=\"cm\"># Euler integration of dN/dt = r·N</span>\nN, r, dt = <span class=\"nm\">100</span>, <span class=\"nm\">0.1</span>, <span class=\"nm\">1.0</span>\n<span class=\"kw\">for</span> _ <span class=\"kw\">in</span> <span class=\"fn\">range</span>(<span class=\"nm\">5</span>):\n    N = N + dt <span class=\"op\">*</span> r <span class=\"op\">*</span> N   <span class=\"cm\"># N(t+Δt) = N + Δt·rN</span>\n    <span class=\"fn\">print</span>(<span class=\"fn\">f</span><span class=\"st\">\"N={N:.1f}\"</span>)  <span class=\"cm\"># 110, 121, 133.1, ...</span>"
        }
      }
    ]
  },
  {
    "id": 18,
    "name": "Decision Support Systems",
    "competence": "General Competence",
    "tags": [
      "AHP",
      "MCDM",
      "fuzzy",
      "optimisation"
    ],
    "reading": {
      "competences": [
        "Compute AHP pairwise-comparison priorities and consistency ratios",
        "Apply multi-criteria decision-making (MCDM) methods to rank alternatives",
        "Model imprecise criteria using fuzzy sets",
        "Formulate optimisation problems with explicit objective functions and constraints"
      ],
      "sections": [
        {
          "heading": "AHP turns subjective judgement into a checkable number",
          "text": "The Analytic Hierarchy Process asks decision-makers to compare criteria pairwise on a 1–9 scale, derives priority weights from the resulting matrix, and then computes a Consistency Ratio to check whether those judgements were logically coherent. A CR at or above 0.10 means the pairwise comparisons contradict each other enough that the derived weights shouldn't be trusted without revision."
        },
        {
          "heading": "MCDM methods disagree by design — that's informative, not a flaw",
          "text": "AHP, TOPSIS, and ELECTRE each aggregate multiple criteria into a ranking using different mathematical assumptions about trade-offs, so it is normal — and diagnostically useful — for them to rank the same alternatives differently. Running more than one method and comparing results is a standard way to test how sensitive a decision is to methodological choice."
        },
        {
          "heading": "Fuzzy logic models the vagueness that binary criteria hide",
          "text": "Where classical logic forces a value to be either 'high' or 'not high', fuzzy sets let it belong to 'high' with degree 0.7 and 'medium' with degree 0.3 simultaneously — which matches how criteria like 'risk' or 'quality' are actually judged in practice. This is why fuzzy MCDM variants exist: they preserve the ambiguity that a hard threshold would otherwise erase."
        }
      ],
      "links": [
        {
          "label": "Analytic hierarchy process — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Analytic_hierarchy_process"
        },
        {
          "label": "Multiple-criteria decision analysis — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Multiple-criteria_decision_analysis"
        },
        {
          "label": "Fuzzy set — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Fuzzy_set"
        }
      ]
    },
    "questions": [
      {
        "q": "In AHP, a Consistency Ratio (CR) above 0.10 indicates:",
        "options": [
          "The criteria weights are perfectly consistent",
          "The pairwise comparison matrix contains contradictory judgements and should be revised",
          "The number of criteria is too large for the model",
          "The alternative scores are out of the 1–9 scale"
        ],
        "answer": 1,
        "explain": "CR = CI/RI where CI is the Consistency Index and RI is random index for that matrix size. CR > 0.10 signals that the expert's pairwise judgements are too inconsistent to trust; elicitation should be repeated.",
        "theory": {
          "points": [
            "AHP collects pairwise judgements on a 1–9 scale (1=equal, 9=extremely more important)",
            "CR = CI / RI; CI = (λmax - n)/(n-1)",
            "CR < 0.10 is acceptable; CR ≥ 0.10 requires revision"
          ],
          "code": "<span class=\"cm\">AHP Consistency Check</span>\n<span class=\"nm\">n</span> = <span class=\"nm\">3</span> criteria\nλmax = <span class=\"nm\">3.05</span>\nCI = (λmax <span class=\"op\">-</span> n) <span class=\"op\">/</span> (n<span class=\"op\">-</span><span class=\"nm\">1</span>) = (<span class=\"nm\">3.05</span><span class=\"op\">-</span><span class=\"nm\">3</span>)<span class=\"op\">/</span><span class=\"nm\">2</span> = <span class=\"nm\">0.025</span>\nRI[<span class=\"nm\">3</span>] = <span class=\"nm\">0.58</span>\nCR = CI<span class=\"op\">/</span>RI = <span class=\"nm\">0.025</span><span class=\"op\">/</span><span class=\"nm\">0.58</span> = <span class=\"nm\">0.043</span>  <span class=\"cm\">← OK (&lt;0.10)</span>"
        }
      },
      {
        "q": "A fuzzy membership function μ(x) = max(0, min(1, (x-2)/3)) represents:\n\nWhat is μ(5)?",
        "options": [
          "0",
          "0.5",
          "1",
          "3"
        ],
        "answer": 2,
        "explain": "μ(5) = max(0, min(1, (5-2)/3)) = max(0, min(1, 1)) = 1. This is a left-shoulder ramp: 0 for x≤2, linearly rising to 1 at x=5, then staying 1.",
        "theory": {
          "points": [
            "A fuzzy membership function maps a crisp value to a degree [0,1]",
            "Linear ramp: μ(x) = max(0, min(1, (x-a)/(b-a)))",
            "min() clamps to ≤1; max() clamps to ≥0"
          ],
          "code": "<span class=\"cm\"># Ramp membership function</span>\n<span class=\"kw\">def</span> <span class=\"fn\">mu</span>(x, a=<span class=\"nm\">2</span>, b=<span class=\"nm\">5</span>):\n    <span class=\"kw\">return</span> <span class=\"fn\">max</span>(<span class=\"nm\">0</span>, <span class=\"fn\">min</span>(<span class=\"nm\">1</span>, (x<span class=\"op\">-</span>a)<span class=\"op\">/</span>(b<span class=\"op\">-</span>a)))\n\n<span class=\"fn\">print</span>(<span class=\"fn\">mu</span>(<span class=\"nm\">2</span>))  <span class=\"cm\"># 0.0 (fully out)</span>\n<span class=\"fn\">print</span>(<span class=\"fn\">mu</span>(<span class=\"nm\">3.5</span>)) <span class=\"cm\"># 0.5 (midpoint)</span>\n<span class=\"fn\">print</span>(<span class=\"fn\">mu</span>(<span class=\"nm\">5</span>))  <span class=\"cm\"># 1.0 (fully in)</span>"
        }
      },
      {
        "q": "Complete the Weighted Sum Model formula for alternative score:\n\nS = Σ( ___ × ___ )",
        "options": [
          "weight / performance",
          "weight × performance rating",
          "rank × criterion",
          "benefit / cost"
        ],
        "answer": 1,
        "explain": "WSM score = Σ wⱼ·rᵢⱼ where wⱼ is the weight of criterion j and rᵢⱼ is alternative i's rating on criterion j. Weights must sum to 1; higher score indicates a better alternative.",
        "theory": {
          "points": [
            "WSM score = Σ wⱼ·rᵢⱼ over all criteria j",
            "Weights must sum to 1; ratings are typically normalised to [0,1] or [1,10]",
            "WSM assumes linear value trade-offs (no synergy between criteria)"
          ],
          "code": "<span class=\"cm\">Criteria: Cost (w=0.4), Speed (w=0.35), Quality (w=0.25)</span>\nAlternative A: ratings [<span class=\"nm\">8</span>, <span class=\"nm\">6</span>, <span class=\"nm\">9</span>]\nS(A) = <span class=\"nm\">0.4</span><span class=\"op\">×</span><span class=\"nm\">8</span> + <span class=\"nm\">0.35</span><span class=\"op\">×</span><span class=\"nm\">6</span> + <span class=\"nm\">0.25</span><span class=\"op\">×</span><span class=\"nm\">9</span>\n     = <span class=\"nm\">3.2</span> + <span class=\"nm\">2.1</span> + <span class=\"nm\">2.25</span> = <span class=\"nm\">7.55</span>"
        }
      }
    ]
  },
  {
    "id": 19,
    "name": "Artificial Intelligence",
    "competence": "General Competence",
    "tags": [
      "search",
      "knowledge",
      "expert systems",
      "CLIPS"
    ],
    "reading": {
      "competences": [
        "Compare uninformed and heuristic search strategies",
        "Represent knowledge using rules and semantic structures",
        "Build simple expert systems using forward/backward chaining",
        "Explain the limits of symbolic AI versus learning-based approaches"
      ],
      "sections": [
        {
          "heading": "Search is the substrate under 'intelligent' behaviour",
          "text": "Many classical AI problems — pathfinding, planning, game playing — reduce to searching a state space, and the difference between uninformed search (BFS, DFS) and heuristic search (A*) is whether you have domain knowledge that estimates distance to the goal. A* is optimal only if its heuristic never overestimates the true cost — an admissible heuristic — which is a precise mathematical condition, not a vague notion of 'good guess'."
        },
        {
          "heading": "Expert systems encode judgement as explicit rules",
          "text": "A rule-based expert system (built in something like CLIPS) represents domain knowledge as IF-THEN rules and uses an inference engine to chain them — forward chaining reasons from known facts toward conclusions, backward chaining starts from a hypothesis and searches for supporting facts. The system's 'intelligence' is entirely as good as the rules a human expert encoded, which is both its strength (explainability) and its ceiling."
        },
        {
          "heading": "Symbolic AI and learning-based AI answer different questions",
          "text": "Symbolic, rule-based systems reason explicitly and can explain their conclusions but struggle with tasks that resist clean rules (vision, language ambiguity); learned models handle exactly those messy tasks well but are comparatively opaque about why they reached a conclusion. Modern AI systems increasingly combine both, using each where it has the advantage."
        }
      ],
      "links": [
        {
          "label": "A* search algorithm — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/A*_search_algorithm"
        },
        {
          "label": "Expert system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Expert_system"
        },
        {
          "label": "Symbolic artificial intelligence — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Symbolic_artificial_intelligence"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the key property of an admissible heuristic in A* search?",
        "options": [
          "It must be consistent (monotone)",
          "It must never overestimate the true cost to the goal",
          "It must be computed in O(1) time",
          "It must equal zero at the goal node"
        ],
        "answer": 1,
        "explain": "Admissibility (h(n) ≤ h*(n) for all n) guarantees A* finds the optimal path. Consistency is a stronger property that implies admissibility and avoids re-opening nodes; admissibility alone is sufficient for optimality.",
        "theory": {
          "points": [
            "Admissible heuristic: h(n) ≤ h*(n) — never overestimates",
            "A* with admissible heuristic is guaranteed to find the optimal path",
            "Manhattan distance is admissible for grid problems; Euclidean is admissible too"
          ],
          "code": "<span class=\"cm\">A* with Manhattan distance heuristic</span>\nh(n) = |n.x <span class=\"op\">-</span> goal.x| + |n.y <span class=\"op\">-</span> goal.y|\n\n<span class=\"cm\">f(n) = g(n) + h(n)</span>\n<span class=\"cm\">g(n) = cost from start to n (known)</span>\n<span class=\"cm\">h(n) = estimated cost from n to goal</span>\n<span class=\"cm\">f(n) = estimated total path cost</span>"
        }
      },
      {
        "q": "What does this CLIPS rule do?\n\n(defrule fire-alarm\n  (temperature ?t&:(> ?t 80))\n  (smoke detected)\n=>\n  (assert (alarm on)))",
        "options": [
          "Sets temperature to 80 and activates smoke detection",
          "Fires whenever temperature exceeds 80 AND smoke is detected, then adds the fact (alarm on) to working memory",
          "Retracts the temperature fact when it exceeds 80",
          "Loops until temperature drops below 80"
        ],
        "answer": 1,
        "explain": "The LHS pattern matches any temperature fact where ?t>80 and a (smoke detected) fact. When both match, the RHS asserts (alarm on) into working memory, potentially activating further rules.",
        "theory": {
          "points": [
            "CLIPS uses a Rete algorithm for efficient pattern matching",
            "The LHS (left-hand side) specifies facts to match; the RHS asserts/retracts facts",
            "?t is a wildcard variable; &:(...) is a field constraint"
          ],
          "code": "(defrule fire-alarm\n  <span class=\"cm\">; LHS: match conditions</span>\n  (temperature ?t<span class=\"op\">&amp;</span>:(> ?t <span class=\"nm\">80</span>))  <span class=\"cm\">; ?t bound to actual value</span>\n  (smoke detected)\n<span class=\"op\">=&gt;</span>\n  <span class=\"cm\">; RHS: actions</span>\n  (assert (alarm on)))          <span class=\"cm\">; add new fact</span>"
        }
      },
      {
        "q": "Complete the minimax value for the MAX node:\n\nfunction minimax(node, isMax):\n  if leaf: return evaluate(node)\n  if isMax:\n    return ___(minimax(child, false) for child in node.children)\n  else:\n    return ___(minimax(child, true) for child in node.children)",
        "options": [
          "sum / min",
          "max / min",
          "min / max",
          "max / max"
        ],
        "answer": 1,
        "explain": "MAX player picks the child with the highest value (max); MIN player picks the child with the lowest value (min). Together they simulate optimal play from both sides.",
        "theory": {
          "points": [
            "Minimax assumes both players play optimally",
            "MAX chooses the child with the highest value; MIN chooses the lowest",
            "Alpha-beta pruning skips branches that cannot affect the result"
          ],
          "code": "<span class=\"kw\">def</span> <span class=\"fn\">minimax</span>(node, is_max):\n    <span class=\"kw\">if</span> node.is_leaf(): <span class=\"kw\">return</span> <span class=\"fn\">evaluate</span>(node)\n    values = [<span class=\"fn\">minimax</span>(c, <span class=\"kw\">not</span> is_max) <span class=\"kw\">for</span> c <span class=\"kw\">in</span> node.children]\n    <span class=\"kw\">return</span> <span class=\"fn\">max</span>(values) <span class=\"kw\">if</span> is_max <span class=\"kw\">else</span> <span class=\"fn\">min</span>(values)"
        }
      }
    ]
  },
  {
    "id": 20,
    "name": "Machine Learning",
    "competence": "General Competence",
    "tags": [
      "scikit-learn",
      "supervised",
      "unsupervised",
      "neural networks"
    ],
    "reading": {
      "competences": [
        "Distinguish supervised, unsupervised, and reinforcement learning problems",
        "Diagnose overfitting and underfitting using train/validation curves",
        "Select appropriate models and metrics for classification vs. regression",
        "Explain how a basic neural network learns via backpropagation"
      ],
      "sections": [
        {
          "heading": "The learning paradigm determines the whole pipeline",
          "text": "Supervised learning needs labelled data and optimises against a known target; unsupervised learning finds structure (clusters, components) without labels; reinforcement learning learns from reward signals through interaction with an environment. Picking the wrong paradigm for your data — trying to force a clustering problem into supervised classification, for instance — makes every downstream step harder for no benefit."
        },
        {
          "heading": "Overfitting is memorising noise, not learning the pattern",
          "text": "A model that fits training data far better than validation data has learned quirks specific to that training sample rather than the general relationship you actually care about. Regularisation, more data, and simpler model architectures are three different levers for the same underlying fix: making the model generalise instead of memorise."
        },
        {
          "heading": "Backpropagation is the chain rule, applied layer by layer",
          "text": "A neural network learns by computing how much each weight contributed to the final prediction error and adjusting it proportionally — mechanically, this is just repeated application of the calculus chain rule from the output layer backward to the input. Understanding this demystifies neural networks considerably: there is no learning 'magic', just gradient descent guided by calculus."
        }
      ],
      "links": [
        {
          "label": "Supervised learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Supervised_learning"
        },
        {
          "label": "Overfitting — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Overfitting"
        },
        {
          "label": "Backpropagation — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Backpropagation"
        }
      ]
    },
    "questions": [
      {
        "q": "What problem does batch normalisation solve in deep neural networks?",
        "options": [
          "It prevents gradient explosion by clipping weight magnitudes",
          "It reduces internal covariate shift by normalising layer inputs, stabilising and accelerating training",
          "It increases sparsity by zeroing small activations",
          "It prevents overfitting by randomly dropping feature maps"
        ],
        "answer": 1,
        "explain": "Internal covariate shift — changing input distributions to each layer during training — forces subsequent layers to continuously adapt. BatchNorm normalises activations per mini-batch, reducing this shift and allowing higher learning rates.",
        "theory": {
          "points": [
            "Internal covariate shift: distribution of layer inputs changes during training",
            "BatchNorm normalises: x̂ = (x-μ)/σ, then scales/shifts: y = γx̂+β",
            "Allows higher learning rates, reduces sensitivity to initialisation"
          ],
          "code": "<span class=\"cm\"># PyTorch BatchNorm layer</span>\nimport torch.nn <span class=\"kw\">as</span> nn\nmodel = nn.<span class=\"fn\">Sequential</span>(\n    nn.<span class=\"fn\">Linear</span>(<span class=\"nm\">128</span>, <span class=\"nm\">64</span>),\n    nn.<span class=\"fn\">BatchNorm1d</span>(<span class=\"nm\">64</span>),  <span class=\"cm\"># normalise then learn γ,β</span>\n    nn.<span class=\"fn\">ReLU</span>(),\n)"
        }
      },
      {
        "q": "What does this scikit-learn pipeline do?\n\npipe = Pipeline([\n  ('scaler', StandardScaler()),\n  ('pca', PCA(n_components=10)),\n  ('clf', LogisticRegression())\n])\npipe.fit(X_train, y_train)",
        "options": [
          "Scales, reduces dimensions to 10 components, then trains a logistic classifier — all fitted only on X_train",
          "Applies PCA before scaling, losing the mean-centering guarantee",
          "Fits the scaler on the full dataset including the test set, causing data leakage",
          "Runs cross-validation automatically across all steps"
        ],
        "answer": 0,
        "explain": "Pipeline chains transformers and an estimator. fit() calls fit_transform() on each transformer and fit() on the final estimator, using only X_train. This prevents data leakage from the test set during preprocessing.",
        "theory": {
          "points": [
            "sklearn Pipeline chains preprocessing steps and a final estimator",
            "fit() is called only on training data — no data leakage",
            "predict() automatically applies the same transforms to new data"
          ],
          "code": "<span class=\"kw\">from</span> sklearn.pipeline <span class=\"kw\">import</span> Pipeline\npipe = <span class=\"fn\">Pipeline</span>([\n    (<span class=\"st\">'scaler'</span>, <span class=\"fn\">StandardScaler</span>()),  <span class=\"cm\"># fit on X_train only</span>\n    (<span class=\"st\">'pca'</span>,    <span class=\"fn\">PCA</span>(n_components=<span class=\"nm\">10</span>)), <span class=\"cm\"># then reduce dims</span>\n    (<span class=\"st\">'clf'</span>,    <span class=\"fn\">LogisticRegression</span>()) <span class=\"cm\"># then classify</span>\n])\npipe.<span class=\"fn\">fit</span>(X_train, y_train)   <span class=\"cm\"># single call, no leakage</span>"
        }
      },
      {
        "q": "Complete the gradient descent weight update rule:\n\nw = w - ___ × ∂L/∂w",
        "options": [
          "loss",
          "epoch",
          "learning_rate",
          "batch_size"
        ],
        "answer": 2,
        "explain": "w ← w − α · ∂L/∂w, where α (learning_rate) controls the step size. Too large → divergence; too small → slow convergence. The gradient ∂L/∂w gives the direction of steepest ascent; subtracting it descends the loss.",
        "theory": {
          "points": [
            "Gradient descent: move weights opposite to the gradient of the loss",
            "Learning rate α controls step size — too large diverges, too small converges slowly",
            "SGD (stochastic) uses one sample; Mini-batch uses a small batch; Adam adapts α per weight"
          ],
          "code": "<span class=\"cm\"># Gradient descent update</span>\n<span class=\"kw\">for</span> epoch <span class=\"kw\">in</span> <span class=\"fn\">range</span>(num_epochs):\n    loss = <span class=\"fn\">compute_loss</span>(model, X, y)\n    loss.<span class=\"fn\">backward</span>()          <span class=\"cm\"># compute ∂L/∂w for all w</span>\n    <span class=\"kw\">with</span> torch.no_grad():\n        w <span class=\"op\">-=</span> lr <span class=\"op\">*</span> w.grad    <span class=\"cm\"># w = w - α·∂L/∂w</span>\n    w.grad.<span class=\"fn\">zero_</span>()          <span class=\"cm\"># clear for next iteration</span>"
        }
      }
    ]
  },
  {
    "id": 21,
    "name": "Computational Intelligence",
    "competence": "General Competence",
    "tags": [
      "fuzzy logic",
      "ANN",
      "evolutionary computing"
    ],
    "reading": {
      "competences": [
        "Design fuzzy inference systems with membership functions and rule bases",
        "Explain how artificial neural networks approximate nonlinear functions",
        "Apply evolutionary operators: selection, crossover, mutation",
        "Compare computational intelligence methods to classical optimisation"
      ],
      "sections": [
        {
          "heading": "Fuzzy inference reasons in degrees, then defuzzifies to a decision",
          "text": "A fuzzy system fires multiple rules simultaneously with different membership degrees (input is '70% hot, 30% warm'), combines their outputs, and then defuzzifies — collapsing the fuzzy result back into one crisp control value. This is precisely why fuzzy controllers handle boundary conditions gracefully where hard-threshold rule systems produce abrupt, unstable switching."
        },
        {
          "heading": "Evolutionary algorithms search by surviving, not by calculating gradients",
          "text": "A genetic algorithm maintains a population of candidate solutions, selects fitter individuals to reproduce, applies crossover and mutation to generate variation, and repeats — no derivative or gradient of the objective function is required at any step. This makes evolutionary methods useful precisely where the search space is discontinuous, noisy, or the objective function can't be differentiated."
        },
        {
          "heading": "Elitism is a deliberate exception to random selection",
          "text": "Most genetic algorithm variants copy the single fittest individual unchanged into the next generation, bypassing crossover and mutation for that one solution — this guarantees the best-found solution is never accidentally lost to random variation, at a small cost to population diversity."
        }
      ],
      "links": [
        {
          "label": "Fuzzy control system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Fuzzy_control_system"
        },
        {
          "label": "Genetic algorithm — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Genetic_algorithm"
        },
        {
          "label": "Artificial neural network — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)"
        }
      ]
    },
    "questions": [
      {
        "q": "In a genetic algorithm, the crossover operator:",
        "options": [
          "Randomly flips bits in a chromosome to introduce new genetic material",
          "Combines parts of two parent chromosomes to create offspring",
          "Selects the fittest individual to reproduce unchanged",
          "Evaluates the fitness of a candidate solution"
        ],
        "answer": 1,
        "explain": "Crossover (recombination) swaps segments between two parent chromosomes at one or more cut points, exploring the search space by mixing existing building blocks. Mutation independently flips bits to introduce novelty.",
        "theory": {
          "points": [
            "Genetic Algorithm: Selection → Crossover → Mutation → Fitness evaluation",
            "Crossover explores the search space; mutation maintains diversity",
            "Common crossover: single-point, two-point, uniform"
          ],
          "code": "<span class=\"cm\">parent1: 1 0 1 | 1 0 0 1</span>\n<span class=\"cm\">parent2: 0 1 0 | 0 1 1 0</span>\n<span class=\"cm\">             ↑ crossover point</span>\n<span class=\"cm\">child1:  1 0 1   0 1 1 0   (head of p1 + tail of p2)</span>\n<span class=\"cm\">child2:  0 1 0   1 0 0 1   (head of p2 + tail of p1)</span>"
        }
      },
      {
        "q": "What activation function is used here, and what is its main disadvantage?\n\ndef activate(x):\n  return 1 / (1 + math.exp(-x))",
        "options": [
          "ReLU — dying ReLU problem for negative inputs",
          "Sigmoid — vanishing gradient for very large or very small inputs",
          "Tanh — output range not centred on zero",
          "Softmax — only valid for output layers with more than two classes"
        ],
        "answer": 1,
        "explain": "This is the sigmoid function σ(x) = 1/(1+e⁻ˣ). Its gradient approaches 0 for large |x|, causing vanishing gradients in deep networks — earlier layers receive near-zero updates and learn very slowly.",
        "theory": {
          "points": [
            "Sigmoid σ(x)=1/(1+e⁻ˣ); output (0,1); gradient ≤ 0.25",
            "Vanishing gradient: σ'(x)→0 for |x|>4; deep layers starve of gradient",
            "ReLU avoids vanishing gradient but suffers dying ReLU (neurons stuck at 0)"
          ],
          "code": "<span class=\"kw\">import</span> math\n<span class=\"kw\">def</span> <span class=\"fn\">sigmoid</span>(x): <span class=\"kw\">return</span> <span class=\"nm\">1</span> <span class=\"op\">/</span> (<span class=\"nm\">1</span> + math.<span class=\"fn\">exp</span>(<span class=\"op\">-</span>x))\n<span class=\"kw\">def</span> <span class=\"fn\">sigmoid_grad</span>(x):\n    s = <span class=\"fn\">sigmoid</span>(x)\n    <span class=\"kw\">return</span> s <span class=\"op\">*</span> (<span class=\"nm\">1</span> <span class=\"op\">-</span> s)   <span class=\"cm\"># max 0.25 at x=0</span>\n<span class=\"fn\">print</span>(<span class=\"fn\">sigmoid_grad</span>(<span class=\"nm\">10</span>))  <span class=\"cm\"># ≈ 0.0000454 — vanishing</span>"
        }
      },
      {
        "q": "Complete the fuzzy rule that controls a heater:\n\nIF temperature IS ___ THEN heating IS high\n\nChoose the linguistically correct antecedent:",
        "options": [
          "hot",
          "warm",
          "cold",
          "moderate"
        ],
        "answer": 2,
        "explain": "A heater should output high power when the temperature is cold. Hot → low heating; warm → medium; cold → high. Fuzzy rules mirror linguistic human reasoning about control.",
        "theory": {
          "points": [
            "Fuzzy rules mirror linguistic human reasoning: IF condition THEN action",
            "Antecedent uses linguistic terms (cold/warm/hot) from membership functions",
            "Output (heating level) is inferred via Mamdani or Sugeno inference"
          ],
          "code": "<span class=\"cm\">Fuzzy rules for heater control:</span>\n<span class=\"kw\">IF</span> temperature <span class=\"kw\">IS</span> cold   <span class=\"kw\">THEN</span> heating <span class=\"kw\">IS</span> high\n<span class=\"kw\">IF</span> temperature <span class=\"kw\">IS</span> warm   <span class=\"kw\">THEN</span> heating <span class=\"kw\">IS</span> medium\n<span class=\"kw\">IF</span> temperature <span class=\"kw\">IS</span> hot    <span class=\"kw\">THEN</span> heating <span class=\"kw\">IS</span> low\n\n<span class=\"cm\"># crisp output via centroid defuzzification</span>"
        }
      }
    ]
  },
  {
    "id": 22,
    "name": "Data Mining and Text Analysis",
    "competence": "General Competence",
    "tags": [
      "Weka",
      "NLP",
      "classification",
      "clustering"
    ],
    "reading": {
      "competences": [
        "Apply classification and clustering algorithms in Weka",
        "Preprocess text for NLP: tokenisation, stemming, stop-word removal",
        "Distinguish supervised classification from unsupervised clustering goals",
        "Evaluate mining results using precision, recall, and cluster cohesion"
      ],
      "sections": [
        {
          "heading": "Clustering finds structure; classification confirms a hypothesis",
          "text": "Clustering groups similar records without knowing beforehand how many groups exist or what they represent — it's exploratory. Classification, by contrast, requires labelled training examples and predicts a known category for new data — it's confirmatory. Choosing between them is fundamentally a question of whether you already know the categories you're looking for."
        },
        {
          "heading": "Text has to become numbers before any algorithm can touch it",
          "text": "Tokenisation splits text into units, stemming or lemmatisation reduces words to a common root, and stop-word removal strips high-frequency, low-information words (the, is, and) — all before a document can be represented as a numeric vector (bag-of-words, TF-IDF, or embeddings). Skipping or misconfiguring any step biases every downstream mining result."
        },
        {
          "heading": "A high accuracy number can still describe a useless model",
          "text": "On an imbalanced dataset (99% of examples in one class), a model that always predicts the majority class achieves 99% accuracy while catching zero minority cases — which is exactly why precision, recall, and F1 exist as complements to accuracy, especially for classification tasks like fraud or spam detection where the rare class is the one that matters."
        }
      ],
      "links": [
        {
          "label": "Weka (machine learning) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Weka_(software)"
        },
        {
          "label": "Natural language processing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Natural_language_processing"
        },
        {
          "label": "Precision and recall — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Precision_and_recall"
        }
      ]
    },
    "questions": [
      {
        "q": "The k-means algorithm is sensitive to:",
        "options": [
          "The number of features (adding more always improves clustering)",
          "The initial centroid positions — poor initialisation can lead to suboptimal local minima",
          "The order in which data points are presented during the E-step",
          "The data type: it cannot handle numerical features"
        ],
        "answer": 1,
        "explain": "k-means minimises within-cluster variance but is not convex — different random initialisations can converge to different local optima. k-means++ mitigates this by spreading initial centroids probabilistically.",
        "theory": {
          "points": [
            "k-means converges to a local minimum — initialization matters",
            "k-means++ spreads initial centroids: first random, each next proportional to distance²",
            "WCSS (within-cluster sum of squares) is the objective function minimised"
          ],
          "code": "<span class=\"kw\">from</span> sklearn.cluster <span class=\"kw\">import</span> KMeans\nkm = <span class=\"fn\">KMeans</span>(n_clusters=<span class=\"nm\">3</span>, init=<span class=\"st\">'k-means++'</span>, n_init=<span class=\"nm\">10</span>)\n<span class=\"cm\"># n_init=10: run 10 times with different seeds,</span>\n<span class=\"cm\"># keep the result with lowest WCSS</span>\nkm.<span class=\"fn\">fit</span>(X)\nlabels = km.labels_"
        }
      },
      {
        "q": "What does this Python code compute?\n\nfrom collections import Counter\ntokens = ['cat','dog','cat','fish','dog','cat']\ntf = {w: c/len(tokens) for w,c in Counter(tokens).items()}\nprint(tf['cat'])",
        "options": [
          "3",
          "0.5",
          "2",
          "0.33"
        ],
        "answer": 1,
        "explain": "Counter({'cat':3,...}). tf['cat'] = 3/6 = 0.5. Term Frequency normalises raw count by document length to make documents of different sizes comparable.",
        "theory": {
          "points": [
            "TF = (count of term in doc) / (total tokens in doc)",
            "TF normalises for document length, allowing fair comparison",
            "Counter() counts occurrences; dividing by len(tokens) gives the relative frequency"
          ],
          "code": "<span class=\"kw\">from</span> collections <span class=\"kw\">import</span> Counter\ntokens = [<span class=\"st\">'cat'</span>,<span class=\"st\">'dog'</span>,<span class=\"st\">'cat'</span>,<span class=\"st\">'fish'</span>,<span class=\"st\">'dog'</span>,<span class=\"st\">'cat'</span>]\ncounts = <span class=\"fn\">Counter</span>(tokens)  <span class=\"cm\"># {'cat':3,'dog':2,'fish':1}</span>\ntf = {w: c<span class=\"op\">/</span><span class=\"fn\">len</span>(tokens) <span class=\"kw\">for</span> w,c <span class=\"kw\">in</span> counts.<span class=\"fn\">items</span>()}\n<span class=\"cm\"># tf['cat'] = 3/6 = 0.5</span>"
        }
      },
      {
        "q": "Complete the cosine similarity formula between two vectors A and B:\n\ncos(θ) = (A · B) / (||A|| × ___)",
        "options": [
          "||A||",
          "||B||",
          "||A+B||",
          "len(A)"
        ],
        "answer": 1,
        "explain": "Cosine similarity = dot product divided by the product of the two L2 norms. It measures the angle between vectors, ignoring magnitude — useful for comparing text documents of different lengths.",
        "theory": {
          "points": [
            "Cosine similarity measures angle between vectors, not magnitude",
            "Range [0,1] for non-negative vectors (text); range [-1,1] in general",
            "Useful for text: a long document and a short one on the same topic score high"
          ],
          "code": "<span class=\"kw\">import</span> numpy <span class=\"kw\">as</span> np\n<span class=\"kw\">def</span> <span class=\"fn\">cosine_sim</span>(a, b):\n    <span class=\"kw\">return</span> np.<span class=\"fn\">dot</span>(a, b) <span class=\"op\">/</span> (np.<span class=\"fn\">linalg</span>.<span class=\"fn\">norm</span>(a) <span class=\"op\">*</span> np.<span class=\"fn\">linalg</span>.<span class=\"fn\">norm</span>(b))\n\na, b = np.<span class=\"fn\">array</span>([<span class=\"nm\">1</span>,<span class=\"nm\">2</span>,<span class=\"nm\">3</span>]), np.<span class=\"fn\">array</span>([<span class=\"nm\">4</span>,<span class=\"nm\">5</span>,<span class=\"nm\">6</span>])\n<span class=\"fn\">print</span>(<span class=\"fn\">cosine_sim</span>(a,b))  <span class=\"cm\"># 0.9746</span>"
        }
      }
    ]
  },
  {
    "id": 23,
    "name": "Big Data Technologies",
    "competence": "General Competence",
    "tags": [
      "Apache Spark",
      "Hadoop",
      "streaming"
    ],
    "reading": {
      "competences": [
        "Explain the distributed processing model behind Apache Spark and Hadoop",
        "Distinguish batch processing from stream processing use cases",
        "Reason about data partitioning and shuffle costs in distributed jobs",
        "Describe HDFS's replication strategy for fault tolerance"
      ],
      "sections": [
        {
          "heading": "Big data problems are distributed-systems problems first",
          "text": "Hadoop's MapReduce and Spark's RDD/DataFrame model both exist to solve the same underlying constraint: a dataset too large for one machine's memory or disk must be split across many machines, processed in parallel, and recombined — while tolerating individual machine failures without losing the whole job. Every architectural choice in these frameworks traces back to that constraint."
        },
        {
          "heading": "Spark's speed advantage comes from staying in memory",
          "text": "Where classical MapReduce writes intermediate results to disk between every stage, Spark keeps data in memory across operations via its RDD abstraction, which is why iterative workloads (machine learning, graph algorithms) run dramatically faster on Spark. The trade-off is that in-memory data is more fragile — Spark tracks lineage precisely so it can recompute lost partitions after a node failure."
        },
        {
          "heading": "Batch and stream processing answer 'when do you need the answer'",
          "text": "Batch processing (classic Hadoop/Spark jobs) processes a complete, bounded dataset and is appropriate when latency of hours is acceptable; stream processing (Spark Streaming, Kafka-based pipelines) processes unbounded data as it arrives, trading some accuracy and complexity for near-real-time results. Choosing the wrong paradigm for the latency requirement is a common and expensive big-data architecture mistake."
        }
      ],
      "links": [
        {
          "label": "Apache Spark — official documentation",
          "url": "https://spark.apache.org/docs/latest/"
        },
        {
          "label": "Apache Hadoop — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Apache_Hadoop"
        },
        {
          "label": "MapReduce — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/MapReduce"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the purpose of the Parquet file format in a big data pipeline?",
        "options": [
          "It stores data in XML for maximum interoperability",
          "It is a columnar storage format that enables efficient compression and predicate pushdown for analytical queries",
          "It replaces HDFS by providing its own distributed file storage",
          "It is a streaming format that appends records in real time"
        ],
        "answer": 1,
        "explain": "Parquet stores data column-by-column, so queries reading only a few columns skip irrelevant data entirely. Combined with statistics per row group (min/max), engines push filters down to skip entire blocks — dramatically reducing I/O.",
        "theory": {
          "points": [
            "Parquet is columnar: all values of column A are stored together",
            "Column compression is very effective (same type, high locality)",
            "Predicate pushdown: read only row groups that could satisfy WHERE"
          ],
          "code": "<span class=\"cm\"># Write and read Parquet in Python</span>\nimport pandas <span class=\"kw\">as</span> pd\ndf = pd.<span class=\"fn\">read_parquet</span>(<span class=\"st\">'sales.parquet'</span>,\n    columns=[<span class=\"st\">'date'</span>, <span class=\"st\">'amount'</span>],   <span class=\"cm\"># column pruning</span>\n    filters=[(<span class=\"st\">'amount'</span>, <span class=\"st\">'&gt;'</span>, <span class=\"nm\">1000</span>)]) <span class=\"cm\"># pushdown</span>"
        }
      },
      {
        "q": "What does this PySpark code compute?\n\nrdd = sc.parallelize([1,2,3,4,5])\nresult = rdd.filter(lambda x: x%2==0).map(lambda x: x**2).collect()\nprint(result)",
        "options": [
          "[1,4,9,16,25]",
          "[4,16]",
          "[2,4]",
          "[1,9,25]"
        ],
        "answer": 1,
        "explain": "filter(x%2==0) keeps [2,4]; map(x**2) transforms to [4,16]; collect() brings results to the driver. Spark evaluates lazily — the pipeline runs only at collect().",
        "theory": {
          "points": [
            "Spark is lazy: transformations build a DAG; actions trigger execution",
            "filter() and map() are narrow transformations (no shuffle)",
            "collect() brings all data to the driver — avoid on large RDDs"
          ],
          "code": "rdd = sc.<span class=\"fn\">parallelize</span>([<span class=\"nm\">1</span>,<span class=\"nm\">2</span>,<span class=\"nm\">3</span>,<span class=\"nm\">4</span>,<span class=\"nm\">5</span>])\n<span class=\"cm\"># lazy: no work done yet</span>\nstep1 = rdd.<span class=\"fn\">filter</span>(<span class=\"kw\">lambda</span> x: x<span class=\"op\">%</span><span class=\"nm\">2</span>==<span class=\"nm\">0</span>) <span class=\"cm\"># [2, 4]</span>\nstep2 = step1.<span class=\"fn\">map</span>(<span class=\"kw\">lambda</span> x: x<span class=\"op\">**</span><span class=\"nm\">2</span>)    <span class=\"cm\"># [4, 16]</span>\nresult = step2.<span class=\"fn\">collect</span>()             <span class=\"cm\"># ACTION — runs DAG</span>"
        }
      },
      {
        "q": "Complete the Spark structured streaming query that writes a real-time word count to the console:\n\nquery = wordCounts\\\n  .writeStream\\\n  .outputMode(___)\\\n  .format('console')\\\n  .start()",
        "options": [
          "\"append\"",
          "\"complete\"",
          "\"update\"",
          "\"batch\""
        ],
        "answer": 1,
        "explain": "\"complete\" re-outputs the full aggregated result table each trigger — necessary for a running word count where every batch changes all totals. \"append\" only works when rows are never updated; \"update\" emits only changed rows.",
        "theory": {
          "points": [
            "'complete' mode: full result table re-sent each trigger (needed for aggregates)",
            "'append' mode: only new rows (for sources that never update old rows)",
            "'update' mode: only rows changed since last trigger"
          ],
          "code": "<span class=\"cm\"># Streaming word count — needs 'complete'</span>\nquery = wordCounts \\\n    .<span class=\"fn\">writeStream</span> \\\n    .<span class=\"fn\">outputMode</span>(<span class=\"st\">\"complete\"</span>) <span class=\"cm\"># entire count table each batch</span>\n    .<span class=\"fn\">format</span>(<span class=\"st\">\"console\"</span>) \\\n    .<span class=\"fn\">start</span>()"
        }
      }
    ]
  },
  {
    "id": 24,
    "name": "Business Intelligence",
    "competence": "General Competence",
    "tags": [
      "Power BI",
      "OLAP",
      "data warehouse"
    ],
    "reading": {
      "competences": [
        "Design star-schema data warehouses for analytical queries",
        "Build OLAP cubes and interpret drill-down/roll-up operations",
        "Create effective BI dashboards using threshold-based visual design",
        "Write DAX measures that avoid double-counting aggregation errors"
      ],
      "sections": [
        {
          "heading": "A data warehouse is optimised for reading, not writing",
          "text": "Unlike a transactional (OLTP) database normalised to avoid update anomalies, a data warehouse's star schema deliberately denormalises around a central fact table surrounded by dimension tables, because analytical queries need to scan and aggregate large volumes fast, not process single-row transactions safely. Applying OLTP normalisation habits to a warehouse schema is a common and costly design mistake."
        },
        {
          "heading": "A dashboard's job is to trigger a decision, not display data",
          "text": "Threshold-based dashboard design — colour-coding a KPI red, amber, or green against a defined target — works because it answers 'does this need my attention' at a glance, before the viewer has processed a single number. A dashboard full of accurate charts that doesn't make the answer to that question obvious has failed its actual purpose, however precise the underlying data is."
        },
        {
          "heading": "Aggregation over related tables can silently double-count",
          "text": "Summing a measure across a join without first deduplicating at the right grain — the classic SUMX(SUMMARIZE(...)) pattern in DAX exists specifically to fix this — produces numbers that are wrong by a multiple of how many related rows each record joined against. This class of bug is dangerous precisely because the dashboard still renders a plausible-looking, confidently wrong number."
        }
      ],
      "links": [
        {
          "label": "Star schema — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Star_schema"
        },
        {
          "label": "OLAP — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Online_analytical_processing"
        },
        {
          "label": "DAX overview — Microsoft Learn",
          "url": "https://learn.microsoft.com/en-us/dax/dax-overview"
        }
      ]
    },
    "questions": [
      {
        "q": "In a star schema, fact tables contain:",
        "options": [
          "Descriptive attributes such as product name and customer address",
          "Numeric measures and foreign keys to dimension tables",
          "The date dimension hierarchy only",
          "Pre-aggregated summary rows to speed up queries"
        ],
        "answer": 1,
        "explain": "Fact tables store measurable business events (sales amount, quantity, duration) as numeric measures, plus foreign keys linking to dimension tables that hold descriptive context. This separation enables efficient aggregation.",
        "theory": {
          "points": [
            "Star schema: one central fact table surrounded by dimension tables",
            "Fact table: numeric measures + foreign keys (thin rows, many rows)",
            "Dimension table: descriptive attributes (wide rows, fewer rows)"
          ],
          "code": "<span class=\"cm\">Star schema example</span>\nFact_Sales: sale_id, date_key, product_key, customer_key,\n            amount, quantity       <span class=\"cm\">← measures</span>\nDim_Date:   date_key, year, quarter, month, day\nDim_Product: product_key, name, category, price"
        }
      },
      {
        "q": "What does this DAX measure return in Power BI?\n\nRunning Total = CALCULATE(SUM(Sales[Amount]),\n  FILTER(ALL(Calendar[Date]),\n    Calendar[Date] <= MAX(Calendar[Date])))",
        "options": [
          "Total sales for the current month only",
          "A cumulative sum of sales up to and including the currently selected date",
          "Average sales across all dates",
          "Sales filtered to exclude the current date"
        ],
        "answer": 1,
        "explain": "FILTER(ALL(Calendar[Date]), ...<= MAX(Date)) removes the report filter on Date and replaces it with 'all dates up to the max visible date', producing a running total that grows as time progresses.",
        "theory": {
          "points": [
            "CALCULATE modifies the filter context of a DAX expression",
            "ALL() removes existing filters on the column",
            "MAX(Calendar[Date]) returns the latest date visible in the current filter"
          ],
          "code": "Running Total =\n<span class=\"fn\">CALCULATE</span>(\n    <span class=\"fn\">SUM</span>(Sales[Amount]),\n    <span class=\"fn\">FILTER</span>(\n        <span class=\"fn\">ALL</span>(Calendar[Date]),      <span class=\"cm\">// remove date filter</span>\n        Calendar[Date] &lt;= <span class=\"fn\">MAX</span>(Calendar[Date])  <span class=\"cm\">// up to current</span>\n    )\n)"
        }
      },
      {
        "q": "Complete the ETL step that loads only new or changed rows from a source table (incremental load):\n\nINSERT INTO warehouse.sales\nSELECT * FROM source.sales\nWHERE updated_at ___ (SELECT MAX(updated_at) FROM warehouse.sales);",
        "options": [
          "<",
          "=",
          ">",
          "!="
        ],
        "answer": 2,
        "explain": "updated_at > MAX(warehouse updated_at) selects only rows modified after the last load, implementing a high-watermark incremental strategy. This avoids reloading the full table on every ETL run.",
        "theory": {
          "points": [
            "High-watermark: track last loaded timestamp, load only newer rows",
            "Requires an updated_at column indexed for performance",
            "Full load alternatives: truncate-and-reload (simple but expensive)"
          ],
          "code": "<span class=\"cm\">-- Incremental load (high-watermark)</span>\nINSERT INTO warehouse.sales\nSELECT <span class=\"op\">*</span> FROM source.sales\nWHERE updated_at <span class=\"op\">&gt;</span> (<span class=\"kw\">SELECT</span> <span class=\"fn\">MAX</span>(updated_at)\n                     FROM warehouse.sales);"
        }
      }
    ]
  },
  {
    "id": 25,
    "name": "Cloud Computing",
    "competence": "General Competence",
    "tags": [
      "Azure",
      "AWS",
      "IaaS",
      "PaaS",
      "SaaS"
    ],
    "reading": {
      "competences": [
        "Distinguish IaaS, PaaS, and SaaS by responsibility boundary",
        "Compare core Azure and AWS service categories",
        "Explain elastic scaling and its cost implications",
        "Reason about cloud availability, redundancy, and shared responsibility"
      ],
      "sections": [
        {
          "heading": "IaaS, PaaS, and SaaS differ by what you stop managing",
          "text": "IaaS hands you raw virtual machines and networking — you manage the OS upward; PaaS manages the OS and runtime — you manage only your application and data; SaaS manages everything — you just use the software. Moving up this stack trades control for reduced operational burden, which is a genuine trade-off, not a strictly better option in every case."
        },
        {
          "heading": "Elastic scaling only saves money if it actually scales down",
          "text": "The core economic promise of the cloud is paying for capacity you use rather than capacity you provisioned for peak load — but this only pays off if autoscaling policies actually shrink resources during low demand, not just grow them during spikes. Misconfigured autoscaling that only scales up is a common way cloud costs quietly exceed on-premises alternatives."
        },
        {
          "heading": "The shared responsibility model is a contract, not a technical detail",
          "text": "Cloud providers secure the infrastructure 'of' the cloud (physical data centres, hypervisor); customers remain responsible for security 'in' the cloud — access controls, data encryption, patched application code. A remarkable share of real-world cloud security incidents trace back to customers assuming the provider covered something that was, contractually, always their responsibility."
        }
      ],
      "links": [
        {
          "label": "Cloud computing — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Cloud_computing"
        },
        {
          "label": "AWS shared responsibility model",
          "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
        },
        {
          "label": "Azure fundamentals — service models",
          "url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/"
        }
      ]
    },
    "questions": [
      {
        "q": "What is the purpose of an Auto Scaling Group in cloud infrastructure?",
        "options": [
          "To automatically apply OS patches to virtual machines",
          "To dynamically add or remove compute instances based on load, maintaining availability and controlling cost",
          "To replicate data across geographic regions for disaster recovery",
          "To load-balance requests at the DNS level"
        ],
        "answer": 1,
        "explain": "An Auto Scaling Group monitors metrics (CPU, request queue depth, custom) and launches or terminates instances to match demand. Scale-out handles traffic spikes; scale-in avoids paying for idle capacity.",
        "theory": {
          "points": [
            "Auto Scaling Group: desired capacity, min, max — scales between min and max",
            "Scale-out: add instances when CloudWatch metric breaches upper threshold",
            "Scale-in: remove instances when load drops, reducing cost"
          ],
          "code": "<span class=\"cm\"># AWS Auto Scaling Group (CDK/Terraform concept)</span>\nasg:\n  min_size:         <span class=\"nm\">2</span>   <span class=\"cm\"># always at least 2</span>\n  max_size:         <span class=\"nm\">20</span>  <span class=\"cm\"># burst capacity</span>\n  desired_capacity: <span class=\"nm\">4</span>   <span class=\"cm\"># normal baseline</span>\n  scale_out_on: CPUUtilization &gt; <span class=\"nm\">70</span>%\n  scale_in_on:  CPUUtilization &lt; <span class=\"nm\">30</span>%"
        }
      },
      {
        "q": "What does this Terraform snippet create?\n\nresource \"aws_s3_bucket\" \"logs\" {\n  bucket = \"my-app-logs\"\n  acl    = \"private\"\n  versioning { enabled = true }\n}",
        "options": [
          "An EC2 instance with an attached log volume",
          "A private S3 bucket named 'my-app-logs' with versioning enabled",
          "An IAM policy granting read access to S3",
          "A CloudWatch log group"
        ],
        "answer": 1,
        "explain": "The aws_s3_bucket resource creates an S3 bucket. acl='private' blocks public access; versioning.enabled=true keeps all object versions, enabling recovery from accidental deletes or overwrites.",
        "theory": {
          "points": [
            "Terraform: infrastructure as code — declare desired state, provider reconciles",
            "S3 bucket: globally unique name, region-specific, fine-grained IAM access control",
            "versioning=true retains every object version — enables recovery from deletes"
          ],
          "code": "resource <span class=\"st\">\"aws_s3_bucket\"</span> <span class=\"st\">\"logs\"</span> {\n  bucket = <span class=\"st\">\"my-app-logs\"</span>        <span class=\"cm\"># globally unique</span>\n  acl    = <span class=\"st\">\"private\"</span>           <span class=\"cm\"># no public access</span>\n  versioning { enabled = <span class=\"nm\">true</span> }  <span class=\"cm\"># keep all versions</span>\n}"
        }
      },
      {
        "q": "Complete the Azure CLI command that deploys a container image to Azure Container Instances:\n\naz container create \\\n  --resource-group myRG \\\n  --name myapp \\\n  --image myregistry.azurecr.io/app:latest \\\n  --dns-name-label myapp-dns \\\n  --ports ___",
        "options": [
          "22",
          "3306",
          "80",
          "443"
        ],
        "answer": 2,
        "explain": "Port 80 is the standard HTTP port for a web application container. The --ports flag exposes that port publicly. HTTPS (443) would also be common but requires a TLS certificate; 22 is SSH; 3306 is MySQL.",
        "theory": {
          "points": [
            "ACI (Azure Container Instances): serverless containers, pay per second",
            "--dns-name-label creates a public FQDN: <label>.<region>.azurecontainer.io",
            "Port 80 is HTTP; 443 HTTPS (requires TLS cert); 22 SSH; 3306 MySQL"
          ],
          "code": "az container create \\\n  <span class=\"op\">--</span>resource-group myRG \\\n  <span class=\"op\">--</span>name myapp \\\n  <span class=\"op\">--</span>image myregistry.azurecr.io<span class=\"op\">/</span>app:latest \\\n  <span class=\"op\">--</span>dns-name-label myapp-dns \\\n  <span class=\"op\">--</span>ports <span class=\"nm\">80</span>    <span class=\"cm\"># expose HTTP</span>"
        }
      }
    ]
  },
  {
    "id": 26,
    "name": "Distributed and Parallel Computing",
    "competence": "General Competence",
    "tags": [
      "MPI",
      "OpenMP",
      "CAP theorem"
    ],
    "reading": {
      "competences": [
        "Explain the CAP theorem's trade-offs for distributed data stores",
        "Distinguish shared-memory (OpenMP) from message-passing (MPI) parallelism",
        "Reason about speedup limits using Amdahl's law",
        "Identify race conditions and synchronisation needs in parallel code"
      ],
      "sections": [
        {
          "heading": "CAP forces a choice, not a wish list",
          "text": "During a network partition, a distributed system must choose between Consistency (every read sees the latest write) and Availability (every request gets a response) — it cannot guarantee both simultaneously alongside Partition tolerance, which is itself non-optional in any real distributed system. Systems don't 'solve' CAP; they make an explicit, documented choice about which guarantee to sacrifice under partition."
        },
        {
          "heading": "MPI and OpenMP parallelise at different scales for a reason",
          "text": "OpenMP parallelises within a single machine's shared memory using threads — cheap communication, limited by one machine's core count; MPI parallelises across many machines with no shared memory, communicating explicitly via message passing — scales further but pays a real communication cost per message. Choosing between them is a decision about whether your problem fits on one machine or needs a cluster."
        },
        {
          "heading": "Amdahl's law puts a hard ceiling on parallel speedup",
          "text": "If a fraction of your program is inherently sequential, no amount of additional processors can speed up that portion — the maximum possible speedup is bounded by 1 divided by that sequential fraction, no matter how many cores you throw at the rest. This is why profiling to find and reduce the sequential bottleneck is usually more valuable than simply adding more parallel workers."
        }
      ],
      "links": [
        {
          "label": "CAP theorem — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/CAP_theorem"
        },
        {
          "label": "Message Passing Interface — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Message_Passing_Interface"
        },
        {
          "label": "Amdahl's law — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Amdahl%27s_law"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a race condition in concurrent programming?",
        "options": [
          "A deadlock where two threads wait on each other's locks indefinitely",
          "A situation where the program outcome depends on the non-deterministic timing of thread execution",
          "A thread starved of CPU time because higher-priority threads run continuously",
          "An exception thrown when two threads attempt to allocate memory simultaneously"
        ],
        "answer": 1,
        "explain": "A race condition occurs when multiple threads access shared state without synchronisation and the result depends on scheduling order. It is non-deterministic and often intermittent, making it hard to reproduce and debug.",
        "theory": {
          "points": [
            "Race condition: outcome depends on thread scheduling order",
            "Root cause: unsynchronised access to shared mutable state",
            "Prevention: mutex/lock, atomic operations, immutable data, message passing"
          ],
          "code": "<span class=\"cm\">// Race condition example (C++)</span>\n<span class=\"tp\">int</span> counter = <span class=\"nm\">0</span>; <span class=\"cm\">// shared</span>\n<span class=\"kw\">void</span> <span class=\"fn\">increment</span>() { counter++; } <span class=\"cm\">// not atomic!</span>\n<span class=\"cm\">// Fix: use std::atomic or std::mutex</span>\nstd::atomic&lt;<span class=\"tp\">int</span>&gt; counter{<span class=\"nm\">0</span>};\n<span class=\"kw\">void</span> <span class=\"fn\">increment</span>() { counter.<span class=\"fn\">fetch_add</span>(<span class=\"nm\">1</span>); }"
        }
      },
      {
        "q": "What does this OpenMP code compute?\n\n#pragma omp parallel for reduction(+:sum)\nfor (int i = 0; i < N; i++)\n    sum += a[i];",
        "options": [
          "Computes partial sums in parallel but does not combine them",
          "Computes the total sum of array a[] correctly using a parallel reduction",
          "Causes a race condition because sum is shared",
          "Runs only on a single thread because reduction is not supported"
        ],
        "answer": 1,
        "explain": "The reduction(+:sum) clause creates a private copy of sum for each thread, accumulates locally, then combines all private copies with + at the end — producing the correct global sum without a race condition.",
        "theory": {
          "points": [
            "reduction(+:sum): private copy per thread, combined at end with +",
            "Without reduction: sum is shared → race condition",
            "Other reduction operators: -, *, &&, ||, max, min"
          ],
          "code": "<span class=\"tp\">int</span> sum = <span class=\"nm\">0</span>;\n#pragma omp parallel <span class=\"kw\">for</span> reduction(+:sum)\n<span class=\"kw\">for</span> (<span class=\"tp\">int</span> i = <span class=\"nm\">0</span>; i &lt; N; i++)\n    sum += a[i];   <span class=\"cm\">// each thread has private sum</span>\n                   <span class=\"cm\">// totals combined at join</span>"
        }
      },
      {
        "q": "Complete the MPI send/receive pair:\n\nif (rank == 0) {\n    MPI_Send(&data, 1, MPI_INT, 1, 0, MPI_COMM_WORLD);\n} else if (rank == 1) {\n    MPI_Recv(&data, 1, MPI_INT, ___, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);\n}",
        "options": [
          "1",
          "MPI_ANY_SOURCE",
          "0",
          "rank-1"
        ],
        "answer": 2,
        "explain": "MPI_Recv specifies the source rank. Process 1 receives from process 0, so source = 0. Using MPI_ANY_SOURCE would work too, but matching the explicit sender (0) is clearer and safer in this paired pattern.",
        "theory": {
          "points": [
            "MPI_Send(buf, count, type, dest, tag, comm) — blocking send",
            "MPI_Recv(buf, count, type, source, tag, comm, status) — blocking receive",
            "source must match the sender's rank; MPI_ANY_SOURCE accepts from any rank"
          ],
          "code": "<span class=\"cm\">// MPI ping-pong between rank 0 and rank 1</span>\n<span class=\"kw\">if</span> (rank == <span class=\"nm\">0</span>)\n    <span class=\"fn\">MPI_Send</span>(<span class=\"op\">&amp;</span>data, <span class=\"nm\">1</span>, MPI_INT, <span class=\"nm\">1</span>, <span class=\"nm\">0</span>, MPI_COMM_WORLD);\n<span class=\"kw\">else if</span> (rank == <span class=\"nm\">1</span>)\n    <span class=\"fn\">MPI_Recv</span>(<span class=\"op\">&amp;</span>data, <span class=\"nm\">1</span>, MPI_INT, <span class=\"nm\">0</span>, <span class=\"nm\">0</span>,  <span class=\"cm\">// source = 0</span>\n             MPI_COMM_WORLD, MPI_STATUS_IGNORE);"
        }
      }
    ]
  },
  {
    "id": 27,
    "name": "Python for Data Science",
    "competence": "General Competence",
    "tags": [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "scikit-learn"
    ],
    "reading": {
      "competences": [
        "Perform vectorised array operations efficiently with NumPy",
        "Clean, filter, and reshape tabular data using Pandas",
        "Build clear exploratory visualisations with Matplotlib",
        "Apply scikit-learn's fit/predict API to a basic ML workflow"
      ],
      "sections": [
        {
          "heading": "Vectorisation is why NumPy is fast, and looping defeats it",
          "text": "NumPy operations run compiled C loops under the hood across an entire array at once; writing a Python for-loop over array elements reintroduces the interpreter overhead NumPy exists to avoid, often making code 10–100x slower for no readability benefit. Learning to express computation as whole-array operations, rather than element-by-element loops, is the single highest-leverage Python data-science skill."
        },
        {
          "heading": "A DataFrame operation either copies or mutates — knowing which matters",
          "text": "Pandas methods sometimes return a new DataFrame and sometimes modify one in place depending on the 'inplace' parameter and method used, and chained indexing (df[df.x>0]['y'] = ...) can silently fail to modify the original data at all — the infamous SettingWithCopyWarning. Understanding when you're working with a view versus a copy prevents a whole category of 'my changes didn't save' bugs."
        },
        {
          "heading": "scikit-learn's fit/predict split encodes the train/test discipline structurally",
          "text": "Every estimator exposes .fit() to learn parameters from training data and .predict() to apply them to new data — a design that makes it structurally awkward to accidentally let test data leak into training, since the two steps are separate calls, often on separate splits of data. This API consistency is also what lets you swap one model for another with a one-line change."
        }
      ],
      "links": [
        {
          "label": "NumPy: the absolute basics",
          "url": "https://numpy.org/doc/stable/user/absolute_beginners.html"
        },
        {
          "label": "10 minutes to pandas",
          "url": "https://pandas.pydata.org/docs/user_guide/10min.html"
        },
        {
          "label": "scikit-learn: getting started",
          "url": "https://scikit-learn.org/stable/getting_started.html"
        }
      ]
    },
    "questions": [
      {
        "q": "What is broadcasting in NumPy?",
        "options": [
          "Sending array data to multiple processes simultaneously",
          "A rule that allows arithmetic operations between arrays of different shapes by virtually expanding the smaller array",
          "A method for distributing GPU memory across multiple cores",
          "Converting an array to a Python list for iteration"
        ],
        "answer": 1,
        "explain": "NumPy broadcasting stretches dimensions of size 1 to match the other array, enabling element-wise operations without copying data. E.g., a (3,4) array + a (1,4) array works because the (1,4) is broadcast to (3,4).",
        "theory": {
          "points": [
            "Broadcasting: dimensions of size 1 are stretched to match the other array",
            "No data is copied — it is a virtual expansion at computation time",
            "Rule: align shapes from the right; 1 is compatible with any size"
          ],
          "code": "import numpy <span class=\"kw\">as</span> np\nA = np.<span class=\"fn\">array</span>([[<span class=\"nm\">1</span>,<span class=\"nm\">2</span>,<span class=\"nm\">3</span>],[<span class=\"nm\">4</span>,<span class=\"nm\">5</span>,<span class=\"nm\">6</span>]])  <span class=\"cm\"># shape (2,3)</span>\nb = np.<span class=\"fn\">array</span>([<span class=\"nm\">10</span>,<span class=\"nm\">20</span>,<span class=\"nm\">30</span>])             <span class=\"cm\"># shape (3,)</span>\n<span class=\"fn\">print</span>(A + b)  <span class=\"cm\"># broadcast b to (2,3)</span>\n<span class=\"cm\"># [[11,22,33],[14,25,36]]</span>"
        }
      },
      {
        "q": "What does this Pandas code output?\n\nimport pandas as pd\ndf = pd.DataFrame({'A':[1,2,None,4],'B':[5,None,7,8]})\nprint(df.dropna().shape)",
        "options": [
          "(4, 2)",
          "(3, 2)",
          "(2, 2)",
          "(4, 1)"
        ],
        "answer": 2,
        "explain": "dropna() by default removes any row containing at least one NaN. Row 1 (index 2) has None in A; row 2 (index 1) has None in B — both are dropped, leaving 2 rows: shape (2, 2).",
        "theory": {
          "points": [
            "dropna() removes rows (or cols) that contain any NaN by default",
            "Rows with NaN in ANY column are dropped; use subset= to restrict",
            "shape returns (nrows, ncols) as a tuple"
          ],
          "code": "import pandas <span class=\"kw\">as</span> pd\ndf = pd.<span class=\"fn\">DataFrame</span>({<span class=\"st\">'A'</span>:[<span class=\"nm\">1</span>,<span class=\"nm\">2</span>,<span class=\"kw\">None</span>,<span class=\"nm\">4</span>],<span class=\"st\">'B'</span>:[<span class=\"nm\">5</span>,<span class=\"kw\">None</span>,<span class=\"nm\">7</span>,<span class=\"nm\">8</span>]})\n<span class=\"cm\">#   A     B</span>\n<span class=\"cm\"># 0  1.0   5.0  ✓</span>\n<span class=\"cm\"># 1  2.0   NaN  ✗ dropped</span>\n<span class=\"cm\"># 2  NaN   7.0  ✗ dropped</span>\n<span class=\"cm\"># 3  4.0   8.0  ✓</span>\n<span class=\"fn\">print</span>(df.<span class=\"fn\">dropna</span>().<span class=\"fn\">shape</span>)  <span class=\"cm\"># (2, 2)</span>"
        }
      },
      {
        "q": "Complete the scikit-learn code that trains a model and evaluates accuracy on the test set:\n\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score\n\nmodel = RandomForestClassifier(n_estimators=100)\nmodel.___(X_train, y_train)\ny_pred = model.___(X_test)\nprint(accuracy_score(y_test, y_pred))",
        "options": [
          "transform / predict_proba",
          "fit / predict",
          "fit_transform / transform",
          "train / score"
        ],
        "answer": 1,
        "explain": "Scikit-learn estimators follow the fit/predict API: fit(X,y) trains the model; predict(X) returns class labels. fit_transform() is for transformers (preprocessing); score() computes accuracy but doesn't return predictions.",
        "theory": {
          "points": [
            "fit() learns from training data; predict() applies learned model to new data",
            "Pipeline.fit() calls fit_transform() on each transformer then fit() on the estimator",
            "score() computes accuracy but returns a scalar, not predictions"
          ],
          "code": "model = <span class=\"fn\">RandomForestClassifier</span>(n_estimators=<span class=\"nm\">100</span>)\nmodel.<span class=\"fn\">fit</span>(X_train, y_train)   <span class=\"cm\"># learn from training data</span>\ny_pred = model.<span class=\"fn\">predict</span>(X_test) <span class=\"cm\"># apply to new data</span>\nacc = <span class=\"fn\">accuracy_score</span>(y_test, y_pred)\n<span class=\"fn\">print</span>(<span class=\"fn\">f</span><span class=\"st\">\"Accuracy: {acc:.3f}\"</span>)"
        }
      }
    ]
  },
  {
    "id": 28,
    "name": "Cybersecurity and AI",
    "competence": "General Competence",
    "tags": [
      "adversarial ML",
      "IDS",
      "threat detection"
    ],
    "reading": {
      "competences": [
        "Explain how adversarial examples exploit ML model weaknesses",
        "Distinguish signature-based from anomaly-based intrusion detection",
        "Apply statistical outlier detection (z-score) to security telemetry",
        "Reason about the dual use of AI for both attack and defence"
      ],
      "sections": [
        {
          "heading": "Adversarial examples exploit geometry, not obvious flaws",
          "text": "A small, often visually imperceptible perturbation to an input can flip a model's classification with high confidence, because high-dimensional decision boundaries can sit surprisingly close to normal-looking inputs — this isn't a 'bug' in the traditional sense but a structural property of how these models generalise. It means a model can be highly accurate on clean test data and still be trivially fooled by an adversary who knows its weaknesses."
        },
        {
          "heading": "Signature-based and anomaly-based detection trade false negatives for false positives",
          "text": "Signature-based intrusion detection matches known attack patterns precisely — low false positives, but blind to anything novel; anomaly-based detection flags deviation from a learned baseline of normal behaviour — catches novel attacks, but at the cost of more false alarms on legitimate but unusual activity. Most production systems combine both to cover each other's blind spots."
        },
        {
          "heading": "Z-scores give outlier detection a principled threshold",
          "text": "Flagging values more than three standard deviations from the mean (|z| > 3) captures roughly 0.3% of data under a normal distribution — a conventional, defensible threshold for security analytics precisely because it's grounded in a known statistical property rather than an arbitrary cutoff someone picked by feel."
        }
      ],
      "links": [
        {
          "label": "Adversarial machine learning — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Adversarial_machine_learning"
        },
        {
          "label": "Intrusion detection system — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Intrusion_detection_system"
        },
        {
          "label": "Standard score (z-score) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Standard_score"
        }
      ]
    },
    "questions": [
      {
        "q": "What is model inversion attack?",
        "options": [
          "Manipulating training data to embed a hidden backdoor triggered by a specific pattern",
          "Using a model's outputs to reconstruct private training data it was trained on",
          "Injecting adversarial examples into the inference pipeline",
          "Extracting the model weights by querying the API repeatedly"
        ],
        "answer": 1,
        "explain": "Model inversion reconstructs training inputs from model outputs. An attacker queries the model and optimises inputs to maximise the confidence of a target class, revealing sensitive training data (e.g. faces from a facial recognition model).",
        "theory": {
          "points": [
            "Model inversion: optimise input to maximise target class confidence",
            "Membership inference: determine if a sample was in the training set",
            "Both are privacy attacks against ML models — not integrity attacks"
          ],
          "code": "<span class=\"cm\"># Model inversion concept</span>\n<span class=\"kw\">def</span> <span class=\"fn\">invert</span>(model, target_class, steps=<span class=\"nm\">1000</span>):\n    x = torch.<span class=\"fn\">randn</span>(<span class=\"nm\">1</span>, *input_shape, requires_grad=<span class=\"nm\">True</span>)\n    opt = <span class=\"fn\">Adam</span>([x], lr=<span class=\"nm\">0.01</span>)\n    <span class=\"kw\">for</span> _ <span class=\"kw\">in</span> <span class=\"fn\">range</span>(steps):\n        loss = <span class=\"op\">-</span>model(x)[target_class]  <span class=\"cm\"># maximise confidence</span>\n        loss.<span class=\"fn\">backward</span>(); opt.<span class=\"fn\">step</span>()\n    <span class=\"kw\">return</span> x"
        }
      },
      {
        "q": "What does FGSM (Fast Gradient Sign Method) compute?\n\nx_adv = x + ε × sign(∇ₓ L(θ, x, y))",
        "options": [
          "A random perturbation bounded by ε",
          "The steepest-ascent perturbation in input space that maximally increases the loss, bounded by ε in L∞ norm",
          "The gradient of the loss with respect to model weights θ",
          "A smoothed version of the input that reduces model uncertainty"
        ],
        "answer": 1,
        "explain": "FGSM moves each input pixel in the direction that increases loss — sign of the gradient w.r.t. input x. Scaling by ε keeps the perturbation imperceptible. It is a one-step attack; PGD iterates this step multiple times.",
        "theory": {
          "points": [
            "FGSM: one-step attack; PGD: multi-step iterative version",
            "sign(∇ₓL) gives the direction of maximum loss increase per unit L∞ change",
            "ε controls the perturbation budget — imperceptible for small values"
          ],
          "code": "<span class=\"cm\"># FGSM in PyTorch</span>\nx.requires_grad = <span class=\"nm\">True</span>\nloss = <span class=\"fn\">criterion</span>(model(x), y)\nloss.<span class=\"fn\">backward</span>()\n\nperturbation = epsilon <span class=\"op\">*</span> x.grad.<span class=\"fn\">data</span>.<span class=\"fn\">sign</span>()  <span class=\"cm\"># sign of ∇ₓL</span>\nx_adv = x + perturbation                      <span class=\"cm\"># adversarial example</span>"
        }
      },
      {
        "q": "Complete the anomaly detection rule using z-score that flags values more than 3 standard deviations from the mean:\n\nimport numpy as np\nz = (x - np.mean(x)) / np.std(x)\nanomalies = x[np.abs(z) ___ 3]",
        "options": [
          "==",
          ">",
          "<",
          ">="
        ],
        "answer": 1,
        "explain": "|z| > 3 selects values more than 3σ from the mean. Under a normal distribution this captures ~0.3% of data — the conventional threshold for outlier detection in network traffic and security analytics.",
        "theory": {
          "points": [
            "Z-score: z = (x - μ) / σ measures how many std deviations from the mean",
            "|z| > 3 flags statistical outliers (~0.3% of normal data)",
            "Common in network traffic, financial fraud, sensor anomaly detection"
          ],
          "code": "import numpy <span class=\"kw\">as</span> np\nx = np.<span class=\"fn\">array</span>([<span class=\"nm\">10</span>,<span class=\"nm\">12</span>,<span class=\"nm\">11</span>,<span class=\"nm\">9</span>,<span class=\"nm\">150</span>,<span class=\"nm\">10</span>])  <span class=\"cm\"># 150 is anomaly</span>\nz = (x <span class=\"op\">-</span> np.<span class=\"fn\">mean</span>(x)) <span class=\"op\">/</span> np.<span class=\"fn\">std</span>(x)\nanom = x[np.<span class=\"fn\">abs</span>(z) <span class=\"op\">&gt;</span> <span class=\"nm\">3</span>]   <span class=\"cm\"># flags 150</span>\n<span class=\"fn\">print</span>(anom)  <span class=\"cm\"># [150]</span>"
        }
      }
    ]
  },
  {
    "id": 29,
    "name": "Innovation and Entrepreneurship",
    "competence": "General Competence",
    "tags": [
      "Lean Startup",
      "Canvas",
      "pitching"
    ],
    "reading": {
      "competences": [
        "Apply the Lean Startup build-measure-learn loop to validate ideas",
        "Construct a Business Model Canvas and a Value Proposition Canvas",
        "Distinguish a strategic pivot from simple failure",
        "Structure and deliver a compelling investor pitch"
      ],
      "sections": [
        {
          "heading": "A pivot is a decision made from evidence, not a euphemism for giving up",
          "text": "In the Lean Startup framework, a pivot is a structured change to one specific element of the business model (customer segment, channel, revenue model) made in response to validated learning from real customer data — it deliberately preserves what's working while changing what isn't. The discipline is in the word 'structured': a pivot without a clear hypothesis about what will change is just improvisation."
        },
        {
          "heading": "The Value Proposition Canvas connects pain to relief explicitly",
          "text": "Rather than starting with a product feature list, the canvas starts from documented customer jobs, pains, and gains, then maps specific pain relievers and gain creators back to them — forcing founders to justify every feature in terms of a customer problem it demonstrably addresses, rather than one they assumed existed."
        },
        {
          "heading": "Build-measure-learn only works if you're measuring the right thing",
          "text": "The loop's value depends entirely on choosing a metric that actually reflects validated learning about customer behaviour (retention, repeat usage) rather than a vanity metric that looks good but doesn't predict whether the business model works (signups, page views). Optimising the build-measure-learn loop around the wrong metric accelerates learning the wrong lesson."
        }
      ],
      "links": [
        {
          "label": "Lean startup — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Lean_startup"
        },
        {
          "label": "Business Model Canvas — Strategyzer",
          "url": "https://www.strategyzer.com/library/the-business-model-canvas"
        },
        {
          "label": "Value proposition canvas — Strategyzer",
          "url": "https://www.strategyzer.com/library/the-value-proposition-canvas"
        }
      ]
    },
    "questions": [
      {
        "q": "What is a 'pivot' in the Lean Startup methodology?",
        "options": [
          "A scheduled quarterly product release",
          "A structured course correction that tests a new hypothesis about the product, strategy, or growth engine",
          "Hiring a new CEO to change company direction",
          "A marketing campaign to reposition the brand"
        ],
        "answer": 1,
        "explain": "A pivot is a deliberate strategy change made in response to validated learning — not a failure. Types include customer segment pivot, platform pivot, and business model pivot. It preserves what is working while changing what is not.",
        "theory": {
          "points": [
            "Pivot types: customer segment, platform, channel, technology, business model",
            "A pivot is NOT failure — it is validated learning applied strategically",
            "Key question: what must remain true for our vision to be achievable?"
          ],
          "code": "<span class=\"cm\">Lean Startup Build-Measure-Learn loop:</span>\n\n        ┌──────────────────┐\n        │      IDEAS       │\n        └────────┬─────────┘\n                 ↓ BUILD (MVP)\n        ┌──────────────────┐\n        │     PRODUCT      │\n        └────────┬─────────┘\n                 ↓ MEASURE\n        ┌──────────────────┐\n        │      DATA        │\n        └────────┬─────────┘\n                 ↓ LEARN → PIVOT or PERSEVERE"
        }
      },
      {
        "q": "A startup's unit economics show CAC = $200 and LTV = $180. What does this indicate?",
        "options": [
          "The business is profitable — LTV covers CAC",
          "The business loses money on each customer acquired and is not sustainable at scale",
          "The churn rate is too high to calculate LTV accurately",
          "The pricing model needs to shift from subscription to one-time"
        ],
        "answer": 1,
        "explain": "LTV < CAC means the company spends more acquiring a customer ($200) than it earns from them ($180). At scale, this destroys capital. Healthy SaaS businesses target LTV:CAC ≥ 3:1.",
        "theory": {
          "points": [
            "LTV (Lifetime Value) = avg revenue per user × avg customer lifetime",
            "CAC (Customer Acquisition Cost) = total sales & marketing spend / new customers",
            "Healthy SaaS: LTV:CAC ≥ 3:1; payback period < 12 months"
          ],
          "code": "<span class=\"cm\">Unit economics calculation</span>\nCAC = $<span class=\"nm\">200</span>          <span class=\"cm\">cost to acquire 1 customer</span>\nARPU = $<span class=\"nm\">30</span>/month    <span class=\"cm\">avg revenue per user</span>\nChurn = <span class=\"nm\">5</span>%/month     <span class=\"cm\">monthly churn rate</span>\nLTV = ARPU <span class=\"op\">/</span> Churn = <span class=\"nm\">30</span><span class=\"op\">/</span><span class=\"nm\">0.05</span> = $<span class=\"nm\">600</span>\nLTV:CAC = <span class=\"nm\">3</span>:1  ← healthy threshold"
        }
      },
      {
        "q": "Complete the Business Model Canvas element: the 'Value Proposition' answers the question:\n\n'What ___ do we solve, or what ___ do we create for customers?'",
        "options": [
          "technology / feature",
          "pain / gain",
          "product / revenue",
          "channel / segment"
        ],
        "answer": 1,
        "explain": "The Value Proposition Canvas frames value as pain relievers (reducing customer problems) and gain creators (delivering desired outcomes). It directly connects to customer jobs-to-be-done.",
        "theory": {
          "points": [
            "Value Proposition Canvas: pains, gains, and jobs-to-be-done of the customer",
            "Pain relievers and gain creators should map directly to customer jobs",
            "The VP fits inside the Business Model Canvas (Customer Segments + VP block)"
          ],
          "code": "<span class=\"cm\">Value Proposition Canvas</span>\n\n  Customer Profile        Value Map\n  ┌─────────────┐    ┌─────────────┐\n  │ Jobs-to-do  │    │ Products/   │\n  │  gains  ◄───┼────┼─ gain       │\n  │  pains  ◄───┼────┼─ pain       │\n  └─────────────┘    │  relievers  │\n                     └─────────────┘"
        }
      }
    ]
  },
  {
    "id": 30,
    "name": "Research Methods in Computing",
    "competence": "General Competence",
    "tags": [
      "scientific writing",
      "statistics",
      "literature review"
    ],
    "reading": {
      "competences": [
        "Structure a scientific paper's argument from hypothesis to conclusion",
        "Apply appropriate statistical tests and report them correctly",
        "Conduct a systematic literature review without bias",
        "Recognise common threats to internal and external validity"
      ],
      "sections": [
        {
          "heading": "A literature review is systematic when its exclusions are explicit",
          "text": "A rigorous review states, in advance, the search terms, databases, and inclusion/exclusion criteria used to select studies — this is what separates a systematic review from an author simply citing papers that support a pre-existing conclusion (confirmation bias dressed up as scholarship). The value of the method is entirely in making the selection process reproducible and auditable by someone else."
        },
        {
          "heading": "The Hawthorne effect threatens conclusions, not just data collection",
          "text": "When participants know they're being observed, their behaviour can change specifically because of that awareness — making it genuinely unclear whether an observed effect came from the intervention being tested or simply from being watched. Designing studies that minimise or account for this (blinding, unobtrusive measurement) is necessary for the conclusion to be about the intervention at all."
        },
        {
          "heading": "The h-index rewards a specific combination, not raw output",
          "text": "A researcher has h-index = h when h of their papers have each been cited at least h times — deliberately balancing productivity against impact in one number, since a huge volume of uncited papers doesn't raise it, and neither does one wildly-cited paper. Understanding what a metric actually optimises for is what stops you from misusing it as a universal quality signal."
        }
      ],
      "links": [
        {
          "label": "Systematic review — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Systematic_review"
        },
        {
          "label": "Hawthorne effect — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Hawthorne_effect"
        },
        {
          "label": "H-index — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/H-index"
        }
      ]
    },
    "questions": [
      {
        "q": "What does a p-value of 0.03 mean in hypothesis testing?",
        "options": [
          "There is a 3% chance the null hypothesis is true",
          "If the null hypothesis were true, there is a 3% probability of observing data at least as extreme as what was obtained",
          "The effect size is 0.03 standard deviations",
          "The experiment should be repeated 97 more times to confirm the result"
        ],
        "answer": 1,
        "explain": "The p-value is the probability of obtaining the observed data (or more extreme) under H₀. It does NOT give the probability that H₀ is true — a common misinterpretation. p < 0.05 is the conventional threshold to reject H₀.",
        "theory": {
          "points": [
            "p-value ≠ P(H₀ is true) — a very common misinterpretation",
            "p < 0.05: if H₀ were true, chance of this data is < 5% — reject H₀",
            "Effect size (Cohen's d) and confidence intervals give more practical information"
          ],
          "code": "<span class=\"kw\">from</span> scipy.stats <span class=\"kw\">import</span> ttest_ind\ngroup_a = [<span class=\"nm\">72</span>, <span class=\"nm\">68</span>, <span class=\"nm\">74</span>, <span class=\"nm\">70</span>, <span class=\"nm\">69</span>]\ngroup_b = [<span class=\"nm\">78</span>, <span class=\"nm\">82</span>, <span class=\"nm\">80</span>, <span class=\"nm\">75</span>, <span class=\"nm\">81</span>]\nt, p = <span class=\"fn\">ttest_ind</span>(group_a, group_b)\n<span class=\"fn\">print</span>(<span class=\"fn\">f</span><span class=\"st\">\"p = {p:.4f}\"</span>)  <span class=\"cm\"># reject H₀ if p &lt; 0.05</span>"
        }
      },
      {
        "q": "Which of the following best describes the purpose of a research threat to validity?\n\n'Participants knew they were being observed and changed their behaviour.'",
        "options": [
          "Selection bias — participants were not chosen randomly",
          "Hawthorne effect — observation itself alters the behaviour being studied, threatening internal validity",
          "Attrition — too many participants dropped out",
          "Publication bias — negative results were not reported"
        ],
        "answer": 1,
        "explain": "The Hawthorne effect is a specific threat to internal validity: participants' awareness of being studied changes their natural behaviour, making it unclear whether observed effects are due to the intervention or the observation itself.",
        "theory": {
          "points": [
            "Internal validity: did the treatment cause the effect (not confounders)?",
            "External validity: do findings generalise beyond this study?",
            "Hawthorne effect is one of many threats to internal validity"
          ],
          "code": "<span class=\"cm\">Common threats to internal validity:</span>\n• Hawthorne effect    — observation changes behaviour\n• Selection bias      — non-random group assignment\n• Maturation          — participants change over time\n• History             — external events affect results\n• Instrumentation     — measurement tool changes\n\n<span class=\"cm\">Mitigation: randomisation, control group, blinding</span>"
        }
      },
      {
        "q": "Complete the citation count formula for the h-index:\n\nA researcher has h-index = h if at least ___ papers have each been cited at least ___ times.",
        "options": [
          "2h / h/2",
          "h / h",
          "h² / 1",
          "h / h²"
        ],
        "answer": 1,
        "explain": "h-index = h means exactly h papers each have ≥ h citations, and the remaining papers each have ≤ h citations. It balances productivity (number of papers) and impact (citation count) in a single number.",
        "theory": {
          "points": [
            "h-index = h: exactly h papers each cited ≥ h times",
            "Adding more papers with 0 citations does not raise the h-index",
            "Alternatives: i10-index (papers with ≥10 cites), g-index (top g papers ≥ g² citations)"
          ],
          "code": "<span class=\"cm\">h-index calculation example</span>\nPapers sorted by citations DESC:\n  <span class=\"nm\">52</span>, <span class=\"nm\">26</span>, <span class=\"nm\">18</span>, <span class=\"nm\">10</span>, <span class=\"nm\">7</span>, <span class=\"nm\">5</span>, <span class=\"nm\">4</span>, <span class=\"nm\">2</span>\n       ↑    ↑    ↑    ↑ ← 4th paper has 10 ≥ 4\n                         5th paper has  7 &lt; 5  STOP\n<span class=\"cm\">h-index = 4</span>"
        }
      }
    ]
  }
];
