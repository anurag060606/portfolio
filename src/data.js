// Edit this file to add or update portfolio entries.
// Project detail fields: slug, t, d, m, category, overview, role, stack, sections, links, images.
// Article detail fields: slug, t, d, m, readTime, content (paragraph/heading/list/image/code blocks).
export const NAV = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["publications", "Publications"],
  ["articles", "Articles"],
  ["volunteering", "Volunteering"],
  ["resume", "Resume"],
];

export const PROJECTS = [
  {
    slug: "hft-acc",
    t: "High Frequency Trading Accelerator on FPGA",
    d: "Built an FPGA-based trading engine that processes market orders and generates trading signals without CPU involvement, achieving sub-microsecond response times with Python-verified accuracy.",
    m: "HFT · FPGA · 2026",
    cover:`${import.meta.env.BASE_URL}/assets/hft.webp`,
    hasDetail: false,

    category: "Hardware / Engineering",
    overview: "",
    role: "Your role and contributions",
    stack: ["Verilog", "FPGA", "Vivado"],
    sections: [
      { heading: "The problem", body: "Describe the problem or motivation behind this project. What were you trying to solve?" },
      { heading: "Design and implementation", body: "Explain the architecture, important design decisions, implementation details, and trade-offs. You can add as many sections as you need." },
      { heading: "Results and learnings", body: "Add measured results, outcomes, challenges, and what you learned. Include only results you have actually verified." },
    ],
    links: [{ label: "GitHub repository", url: "https://github.com/" }],
    images: [],
  },
  {
    slug: "cnn-acc",
    t: "CNN Accelerator for MNIST Digit Classification",
    d: "One or two lines describing what this project does and why it matters. Replace this with your own text.",
    m: "CNN · FPGA · 2026",
    cover:"public/assets/cnn.jpeg",
    hasDetail: false, 

    category: "Software / Engineering",
    overview: "Write a concise overview of this project here.",
    role: "Describe your contribution.",
    stack: ["Python", "React"],
    sections: [
      { heading: "The problem", body: "Describe the problem this project addresses." },
      { heading: "Implementation", body: "Describe how you built it and the key technical decisions." },
      { heading: "Results", body: "Add outcomes and what you learned." },
    ],
    links: [],
    images: [],
  },
  {
    slug: "risc-v",
    t: "Pipelined RISC V processor)",
    d: `Designed a 5 stage pipelined architecture (Fetch, Decode, Execute, Memory, Write Back). Implemented hazard detection and pipeline control to resolve data and control hazards, enabling correct execution of R-, I-, S-, and B-type instructions.`,
    m: "Processors · RTL · 2026",
    cover:"public/assets/riscv.jpeg",
    hasDetail: false,
    category: "Research / Engineering",
    overview: "Write a concise overview of this project here.",
    role: "Describe your contribution.",
    stack: ["C++", "Algorithms"],
    sections: [
      { heading: "The problem", body: "Describe the problem this project addresses." },
      { heading: "Implementation", body: "Describe how you built it and the key technical decisions." },
      { heading: "Results", body: "Add outcomes and what you learned." },
    ],
    links: [],
    images: [],
  },
  {
    slug: "6t-sram",
    t: "6T SRAM Cell",
    d: "One or two lines describing what this project does and why it matters. Replace this with your own text.",
    m: "Memory · Virtuoso · 2025",
    cover:"public/assets/sram6t.jpeg",
    hasDetail: false,
    category: "Research / Engineering",
    overview: "Write a concise overview of this project here.",
    role: "Describe your contribution.",
    stack: ["C++", "Algorithms"],
    sections: [
      { heading: "The problem", body: "Describe the problem this project addresses." },
      { heading: "Implementation", body: "Describe how you built it and the key technical decisions." },
      { heading: "Results", body: "Add outcomes and what you learned." },
    ],
    links: [],
    images: [],
  },
  
];

export const ARTICLES = [
  {
    slug:"vlsi-sota-models",
    t:"What's holding SoTA VLSI Models Back?",
    d:"",
    m:"Dec 2026",
    cover:"public/assets/cnn.jpeg",
    readTime:"10 mins",
    content:[
      {},
      {},

    ]
  },

  {
    slug: "pnr-p-np",
    t: "Placement, Routing and P vs NP",
    d: "About the NP hard nature of VLSI placement and routing, their connection to P vs NP, and how EDA tools make them practically solvable.",
    m: "Nov 2026",
    cover:"public/assets/pnr.png",
    readTime: "5 min read",
    content: [
      { type: "paragraph", text: "The Riemann hypothesis, a millennium problem, has reportedly been solved by a mathematician at Anthropic with help of Claude AI. The proof is undergoing mathematical scrutiny. But there’s another famous millenium problem that has remained unsolved for decades. Surprisingly, problems belonging in this family appear often in Electronics Design Automation. More specifically, placement and routing in VLSI design. However, asking EDA tools like Vivado to place and route designs is essentially asking the computer to solve a problem, which in its general form, is NP hard. And, it does. Kinda." },
      
      { type: "heading", text: "P vs NP" },
      { type: "paragraph", text: `The problem being referred to is P vs NP, one of the seven Millenium Prize Problems. In
        the most simple terms, it asks if a problem whose solution can be verified quickly can also be
        completely solved quickly. A simple analogy is a jigsaw puzzle. Figuring out whether a solved
        jigsaw puzzle is actually valid is an easy task even though solving the jigsaw puzzle is a hard
        task which can take a considerable amount of time.
        This is fundamentally the distinction between P and NP. P is the set of problems that can
        be solved in polynomial time, while NP is the set of problems whose solution can be verified
        in polynomial time. The million dollar question is whether these two classes are actually the
        same. To date, no one has been able to prove that they are, or they aren’t.
        But what does it have to do with chip design?`
      },

      {type:"heading", text:"Everyone gets a place"},
      {type:"paragraph", text:`Logic synthesis results in a netlist which tells which logic cells exist and how they are connected.
        The placement step decides where these cells should physically exist on a chip. Suppose a design
        has 100 logic cells and 100 possible locations where they can be placed. We need to assign a
        location for every cell without overlaps. Elementary combinatorics suggests there can be 100!
        possible ways to assign cells to locations. That is about 9.33 × 10157 arrangements. (Observable
        universe has about 1080 observable atoms.) A lot of these arrangements aren’t physically legal.
        But the point is that the number of possibilities grows very quickly. We still aren’t taking into
        account the goodness of the placement. Connected cells should ideally be placed closer to each
        other to reduce wire length and propagation delay. But moving a cell closer to a connected cell
        might pull it too far from five other cells which are also connected with it. Placing many cells
        in one region will result in congestion, making it even more difficult to route other connections
        later.
        Every placement decision for every cell affects several other decisions which affect several
        other decisions and this goes on.
        Mathematically, this resembles the Quadratic Assignment Problem where interconnected
        objects need to be assigned to physical locations while minimising the cost of their pairwise
        distances. This is a famous NP-hard problem.
        The classic VLSI cell placement problem has also been established as an NP complete
        problem.
        The factorial growth in number of arrangements hints about the size of the search space but
        the the NP hardness follows from mathematical reductions to established hard problems.
        So, we aren’t simply looking for an empty spot for every cell. We’re dealing with a problem
        wherein we must find an arrangement where millions or billions of interconnected components
        need to coexist, subject to several competing constraints.`
      },

      {type:"heading", text:"Everyone gets connected"},
      {type:"paragraph", text:`After all cells are placed, they must be connected. This is routing. Every connection needs
        a physical path through finite available routing tracks. Finding a path for one connection is
        relatively easy and can be realized by ordinary shortest path algorithm. But routing thousands
        of connections simultaneously poses a serious problem. A path that works for one signal might
        occupy the exact routing resources another signal needs. Moving that path solves one problem
        and creates another somewhere else. In 1982, Mark Kramer and Jan van Leeuwen published a
        paper titled Wire-Routing Is NP-Complete where they proved that even a simplified version of
        routing, in which pairs of points on a rectangular grid must be connected without overlapping
        wires, is NP-complete. This problem didn’t even ask for shortest possible wires, the least delay
        or the best power metrics. It simply asked whether all connections can be made without allowing
        wires to overlap. And that is already an NP complete problem.`
      },

      {type:"heading", text:"Doing it like Vivado"},
      {type:"paragraph", text:`But. . .
        If these problems are so difficult, how does Vivado place and route an entire FPGA design?
        It cheats. It doesn’t try every possible arrangement. Doing so would be absurdly impractical
        if even possible. Instead, EDA tools use engineered optimisation algorithms and heuristics to
        find solutions that are good enough for the design’s requirements. For placement, methods
        like graph partitioning, simulated annealing and numerical optimisation were developed over
        decades of research. They help explore the search space intelligently instead of exploring the
        search space exhaustively. For routing, tools use algorithms that search for available paths
        while considering congestion and timing. More often than not, they remove an existing route
        and attempt another one if the current routing prevents a more critical path from meeting its
        timing requirement. This method is known as rip up and route
        Of course, this doesn’t mean Vivado has solved the underlying mathematical problems. It
        does not guarantee globally optimal placement or routing. Instead it finds a ‘good enough’
        practical solution using algorithms that exploit the structure of real designs, and sometimes it
        might fail to meet the required constraints.`
      },

      {type:"heading", text:"For the ones underwhelmed"},
      {type:"paragraph", text:`P vs NP remains unsolved. General placement and routing problems are NP hard. Yet these
        problems are encountered by EDA tools every day.
        This is not a contradiction. NP hardness doesn’t mean every problem of the set is impossible
        to solve efficiently. It just means that we do not have a general efficient algorithm to find the
        optimal answer for every possible problem of the set.And if you know engineering, it rarely gets the luxury of waiting for a perfect solution.
        Approximations, heuristics and clever algorithms have helped engineers find answers that work
        well enough, without having to wait for decades for a perfect solution. And this is one of the
        more interesting things about engineering, we don’t need to solve a problem in the most general
        form to solve a very specific instance of it.
        The Millennium Prize problem remains open. Placement and routing remain NP hard. And
        yet, on clicking Run Implementation on Vivado, another chip gets placed and routed.`
      },
      // { type: "paragraph", text: "Continue the article here. The article page supports headings, paragraphs, lists, images, and code blocks." },
      // { type: "list", items: ["First point or takeaway", "Second point or takeaway", "Third point or takeaway"] },
    ],
  },
  {
    slug: "local-llms-hdl",
    t: "Local LLMs for HDL",
    d: "Piece on local LLMs for HDL and comparing experience with QWEN, DeepSeek, Vance and Bonsai.",
    m: "Nov 2026",
    cover:"public/assets/macstd.jpeg",
    readTime: "5 min read",
    content: [
      
    ],
  },
  {
    slug: "no-finish-lines-in-engineering",
    t: "No Finish Lines in Engineering",
    d: "About the spirit of engineering.",
    m: "Oct 2026",
    cover:"public/assets/nofinish.jpeg",
    readTime: "7 min read",
    content: [
      { type: "heading", text: "Abstract" },
      {type:"paragraph", text:`Must you understand everything to make something? Must you finish what you started for it to matter?
        Engineering asks for neither. Engineers build upon what is already engineered by others, begin wherever they can, and stop whenever their purpose is fulfilled. A rocket need not reach space for an experiment to be worthwhile. Experiments need not end with us. The real beauty of engineering lies not in starting from a starting line and finishing at a finishing line, but in the freedom to carve those lines in the sand with your own finger.
        `
      },
      
      {type:"heading", text:"You don't have to start at the beginning"},
      {type:"paragraph", text:`Technological progress is often illustrated as a ladder. The bottom step represents the simplest
      understanding of the subject, and the top ladder represents mastery. To reach the mastery i.e.
      the top rung, it is assumed, one must climb every rung. But engineering doesn’t always play
      that way.
      You don’t need to understand semiconductor physics to write a C program. You don’t need
      to make a processor to build a computer. You don’t need to derive hundreds of equations of
      electromagnetic waves to design an antenna. You don’t even need to understand how an entire
      rocket works to contribute to making a better one.
      Suppose you want to build a rocket. You can start with a soda bottle, water and compressed
      air. You could study how pressure from the air produces thrust, observe how rocket moves, and
      then tweak configurations that influence it’s flight. You can take weeks to perfect the experi-
      ment and document it, and then you can call it a day. Or you could begin with a model rocket,
      explore more advanced propulsion systems, and break down the maths and physics governing
      it’s trajectory. Going further, you might even try liquid propellants and guidance systems and
      other countless domains involved in making a real rocket.
      Neither choice is inherently more correct. Both exist for different ambitions.
      The erroneous oversimplification is believing that distance between the two determines the
      worth of the work. It doesn’t.
      You can build an ad-hoc model to answer a precise question, or use sophisticated technol-
      ogy to solve a problem you barely need to answer. You can stop when your curiosity is satisfied
      or when the next step demands more than you can invest, and that is when your model has
      served it’s purpose.`
    },

    {type:"heading", text:"You don't need to reach the end"},
    {type:"paragraph", text:
      `
      Even more interestingly, engineering doesn’t even have an universal finish line.
      Consider someone builds a simple water rocket. They might learn about pressure, thrust,
      drag stability, and the relationship between them. They might observe that their observation
      don’t match their calculations. That prompts them to revise their model and test it again,
      giving them a better understanding of the system.
      Eventually, they stop. They haven’t built a rocket. They haven’t revolutionized rocket en-
      gineering. They might never even build another rocket in their life.
      But was their work meaningless?
      No.
      They pursued a question, constructed a model, tested their understanding against reality, and
      learned something from it that they didn’t know before. Their project achieved what they
      wanted it to achieve.
      It’s tempting to judge engineering projects by how closely they resemble industrial products
      or how far they advance an existing technology. But in doing so, we risk confusing fidelity of
      an outcome with the value of process that produced it.
      A prototype can be valuable without being production ready. A simulation can not account for
      all real world effects and still be valuable. An experiment can be worthwhile even if its only
      outcome is a better understanding of why an approach fails.
      The most important thing is to know what your work accomplishes, what it does not, and
      when it’s done serving its purpose.
      There is no obligation to pursue every subject to its epitome. Some times the goal might
      be building a product. Sometimes it might be to test an idea. Sometimes it might be just to
      understand something. The finish line depends on the question you set out to answer.
      `
    },

    {type:"heading", text:"Engineering is not a solo journey"},
    {type:"paragraph", text:
      `Another reason why the idea of a universal finish line is inappropriate - engineered systems are
      rarely the work of a single person.
      Consider a modern processor. Its existence depends on decades of research of semiconduc-
      tor physics, material science, circuits, computer architecture, fabrication, and manufacturing
      processes. Someone working on designing the instruction set doesn’t need to also invent lithog-
      raphy equipment to manufacture it. The engineer working on a circuits doesn’t need to develop
      transistors from scratch.
      Every person works within a body of science that others have created, maintained or extended.
      This is true for every major engineering achievement.
      Someone’s finish line becomes someone else’s starting line.
      A simple soda rocket you build today might be the experiment that helps someone under-
      stand propulsion. Your simulation might give another engineer the background to make a more
      complicated model accounting for other effects you’ve ignored. Your prototype might reveal
      a limitation that someone else works on to overcome. Your documentation of failed attempts might save future researchers weeks of failed experiment.
      In fact, the ability to leave something unanswered behind for another person to improve is
      how engineering has progressed for millenniums.
      Problems are rarely solved in entirety. Instead, they are solved in parts, creating tools for
      solving other parts, and leaving behind knowledge that makes the next attempt easier.
      A finished product might not have a single author in true sense. It is the cumulative result of
      countless people entering the process at different points, who contributed what they could best.`
    },

    {type:"heading", text:"The art of choosing the finish lines"},
    {type:"paragraph", text:
      `All of this shouldn’t influence you to conclude that complexity doesn’t matter, or that a simple
      model is interchangeable with a sophisticated one.
      A soda rocket can’t tell you everything about a rocket. A simulation that ignores an im-
      portant effect might lead to incorrect conclusions. A prototype that works under controlled
      environment might fail in real world. Engineering demands rigor more often than not, because
      reality cares about complexities.
      But does that mean rigor requires us to model everything?
      No.
      It requires us to understand which details matter for the problem we’re trying to tackle.
      A simplified model can suffice one question and be inadequate for other. A rough prototype
      might be enough to establish if an idea is promising, while a real deployment might require
      extensive work to be done on the prototype followed by testing and validation.
      The engineering temperament lies in knowing the difference.
      This is where the freedom to choose your starting and finishing lines meet the responsibil-
      ity to choose your level of sophistication. You can begin where your knowledge, resources and
      objectives allow. You can stop when your work has achieved its purpose. But you need to be
      honest about the distance between what you have built and what you claim it can do.
      There is intrinsic efficiency in this approach.
      Instead of attempting to understand everything, one understands what needs to be under-
      stood. Instead of building the most complicated system possible, you build the simplest one
      that still fits your purpose. And if the question changes, so can the model. You can always go
      further. But you don’t always have to.`
    },

    {type:"heading", text:"Conclusion"},
    {type:"paragraph", text:
      `We are prone to mistake engineering’s capacity for endless improvement as an obligation to
      improve endlessly.
      There will always be a better model, a better circuit, a better simulation, or a better rocket.
      But if one decides that the existence of a better version invalidates the ones before it, then no
      engineering work can ever truly be enough.
      But a project doesn’t have to be the final word on a problem to be a worthwhile contribution
      to its answer.A water rocket is not a failed rocket. A prototype is not a failed product. A simplified model
      is not a failed representation of reality. They are different attempts to accomplish different
      things, at different levels of sophistication, for different purposes.
      Their worth lies not in how better they could be, but in what they actually achieve.
      You can either begin from first principles or stand on years of established work. You can
      build an entire system or contribute a single component. Whatever you leave behind can be-
      come the starting point for someone else.
      The goal of engineering was never to reach the furthest possible point, but to make the next
      point reachable.
      There is no measure of how far a person must go before their work matters. What counts
      is the problem they choose to tackle, the purpose they assign to their work, and the honesty
      with which they expose its limitations.
      After all, a finish line might not always be destination waiting to be reached. It could also
      be boundary we draw around a problem because, for now, we have done what we set out to do.
      And the strength of engineering is that we can always redraw that boundary.
      There are no finish lines in engineering. There’s only places where we choose to stop, and
      places from which someone else can begin.`
    },

    ],
  },
  
  
];

export const JOBS = [
  { org: "Tata Steels", 
    roles: [["Intern", "Incoming"]], 
    img:"public/assets/tslogo.jpg" 
  },
  { org: "Agent IC", 
    roles: [["Agentic AI Intern", "Dec '26 – Present"]],
    img: "public/assets/agenticlogo.jpeg"
  },
  { org: "engirealing", 
    roles: [["Founder", "Nov '26 – Present"]],
    img: "public/assets/engirealing_logo.png"
  },
  { org: "Defence Research and Development Organization", 
    roles: [["Parallel Computing Research Intern", "Jun '26 – Jul '26"]],
    img: "public/assets/drdologo.jpeg"
  },
  //{ org: "Organization Name", roles: [["Role Title", "Month Year – Month Year"], ["Earlier Role", "Month Year – Month Year"]] },
];

export const VOLUNTEERING = [
  {
    org: "engirealing",
    roles: [["Founder", "2026 – Present"]],
    img: "public/assets/engirealing_logo.png"
  },
  {
    org: "Dept. of ECE",
    roles: [["Student Mentor", "2025 - Present"]],
    img: "public/assets/nitjlogo.png"
  },
  {
    org: "GDG Campus",
    roles: [["Core Member", "Nov 2024 – Nov 2026"]],
    img: "public/assets/gdglogo.png"
  },
  
];

export const BACKGROUND = [
  {
    year: "2024 – 2028",
    name: "NIT Jalandhar",
    subtitle: "UG Engineering · Electronics and Communication Engineering",
    img: "public/assets/nitjlogo.png"
  },
];

export const PUBLICATIONS = [
  {
    slug: "dsebsn",
    t: "Design Space Exploration of Bitonic Sorting Networks on FPGA",
    d: `A comparative study of scalable Bitonic Sorting Network architectures for FPGA implementation, investigating the trade-offs between parallelism, hardware efficiency, and timing performance across varying network sizes.`,
    m: "VLSID Conference · 2027",
    authors: ["Anurag Sinha", "Chinmay Deo"],
    venue: "VLSI Dholakpur",
    status: "Under Review",
    links: [
      { label: "Read Paper", url: "https://example.com" },
      { label: "DOI", url: "https://doi.org/example" }
    ]
  },
];