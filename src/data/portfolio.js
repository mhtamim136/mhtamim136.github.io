/**
 * Central portfolio content — edit this file to update the site.
 * Keep sensitive credentials out of the repo; only public links here.
 */
export const portfolio = {
  name: 'Murad Hasan Tamim',
  username: '@mhtamim136',
  title: 'CSE Student & AI Researcher',
  bio: 'CSE @ AIUB & AI researcher — exploring machine learning, computer vision, and practical web and desktop applications.',
  about:
    'I am Murad Hasan Tamim, a final-year CSE student at AIUB majoring in Information Systems. Alongside building practical web and desktop applications with Java, C#, PHP, and R, I conduct applied research in machine learning, computer vision, dataset integrity, and AI governance.',
  location: 'Dhaka, Bangladesh',
  institution: 'American International University-Bangladesh',
  education: [
    {
      degree: 'BSc in CSE (Information Systems)',
      institution: 'American International University-Bangladesh (AIUB)',
      url: 'https://www.aiub.edu/',
      duration: '2023 – Present (Expected 2027)',
      detail: 'CGPA 3.85 / 4.00 · 125 credits completed, 15 in progress',
    },
    {
      degree: 'Higher Secondary Certificate (HSC) — Science',
      institution: 'Collectorate School & College, Rangpur',
      url: 'http://cscr.edu.bd/',
      duration: '2022',
      detail: 'GPA 5.00 / 5.00',
    },
    {
      degree: 'Secondary School Certificate (SSC) — Science',
      institution: 'Pirganj Pilot High School, Thakurgaon',
      url: 'https://pphs1907.edu.bd/',
      duration: '2020',
      detail: 'GPA 5.00 / 5.00',
    },
  ],
  certifications: ['IT Essentials (Student Level) — Cisco Networking Academy'],
  currentlyLearning: [
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'Data Mining & Warehousing',
    '.NET',
    'Postman',
  ],
  resumeLink: '/Resume/Resume-MHTamim.pdf',
  githubProfile: 'https://github.com/mhtamim136',

  /** Shown in hero and emphasized in the skills area */
  highlightedSkills: ['C', 'C++', 'Java', 'C#', 'JavaScript', 'PHP'],

  skills: {
    languages: ['C', 'C++', 'Java', 'C#', 'JavaScript', 'R', 'PHP'],
    frontend: ['HTML5', 'CSS3'],
    backend: ['PHP', '.NET Framework'],
    desktop: ['Java Swing', 'OpenGL'],
    database: ['MySQL', 'SQL Server', 'Oracle DB', 'PostgreSQL'],
    concepts: ['OOP', 'DSA', 'Problem Solving', 'Machine Learning'],
  },

  /* Tools beyond code — rendered as a slim strip under the Skills
     grid (plain pills: no project counts, no filter). Grouped so the
     categories carry the meaning; a flat list would mix Arduino with
     LaTeX and say nothing. No IDEs here on purpose: the skill is the
     language, not the editor. */
  tools: {
    devDeploy: ['Git & GitHub', 'Vercel', 'Cloudflare'],
    dataDocs: ['RStudio', 'LaTeX', 'Neon', 'SSMS', 'MATLAB'],
    hardware: ['Arduino', 'Multisim', 'Proteus', 'AutoCAD'],
  },

  /* Curated case-study data, restored from the pre-port backup
     (backup/before-port-2026-11-08). This is the FALLBACK layer for
     Featured Projects: a featured repo's details come first from its
     own `portfolio.json`, then its README, then this array (matched
     by github URL), then the GitHub description. Nothing here is
     rendered on its own anymore — see scripts/featuredDetails.mjs. */
  projects: [
    {
      title: 'IdeaBid – Project Request & Management Platform',
      problem:
        'Managing project requests, proposals, and communication across users, developers, and admins is often fragmented and inefficient.',
      solution:
        'Built a C# Windows Forms application with role-based access to streamline project requests, proposal handling, and transaction tracking in one centralized system.',
      tech: ['C#', 'Windows Forms'],
      live: null,
      github: 'https://github.com/mhtamim136/IdeaBid--Project-Request-Management-Platform',
    },
    {
      title: 'ITFirmHub',
      problem:
        'Small IT firms often lack a centralized system to store and manage firm information, making data access and updates inefficient.',
      solution:
        'Developed a Java Swing-based desktop application that allows users to add, update, search, and manage IT firm details in a structured and user-friendly way.',
      tech: ['Java', 'Swing', 'File Handling'],
      live: null,
      github: 'https://github.com/mhtamim136/ItFirmHub',
    },
    {
      title: 'TeamFlow-Lite Mini Task Tracker',
      problem:
        'Small teams often lack a simple and efficient way to track tasks, deadlines, and individual contributions without using complex project management tools.',
      solution:
        'Developed a lightweight Java-based task management system with CRUD operations, deadline tracking, and progress monitoring, using file-based storage for simplicity and ease of use.',
      tech: ['Java'],
      live: null,
      github: 'https://github.com/mhtamim136/TeamFlow-Lite-Mini-Task-Tracker',
    },
    {
      title: 'Profile Card',
      description:
        'A personal profile card showcasing my information, social links, and quick access to my portfolio and GitHub.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://mhtamim136.github.io/profile-card/',
      github: 'https://github.com/mhtamim136/profile-card',
    },
    {
      title: 'AI Governance Dashboard',
      description:
        'A research-based web dashboard implementing the DCAG framework to evaluate AI governance readiness across policy, institutional, technical, risk, and ethical dimensions.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://mhtamim136.github.io/ai-governance/',
      github: 'https://github.com/mhtamim136/ai-governance',
    },
    {
      title: 'BuyTrust: Your Marketplace for New & Pre-owned Items',
      description:
        'E-commerce system design with Figma UI layouts and core diagrams including use case, activity, sequence, and class.',
      problem:
        'No unified platform for buying and selling both new and pre-owned items, along with issues like trust, fake listings, and high commissions.',
      solution:
        'Designed a secure and user-friendly marketplace concept supporting both new and pre-owned items with verified users, safe transactions, and structured system workflows.',

      tech: ['Figma', 'System Design', 'UML'],
      live: null,
      github: 'https://github.com/mhtamim136/BuyTrust',
    },
  ],

  experience: [
    {
      role: 'Student Researcher',
      company: 'AIUB · Undergraduate Research',
      duration: '2025 – Present',
      points: [
        'Conducting applied research in AI governance, computer vision, medical imaging dataset integrity, and embedded systems',
        'Authored and co-authored 6 conference papers (4 as 1st Author), including 3 accepted/presented and 3 under review',
        'Earned Best Poster Award (2nd Place, Track 4) at ICCTASS 2025, AIUB',
      ],
    },
    {
      role: 'Private Tutor – Programming & Mathematics',
      company: 'Self-employed',
      duration: '2024 – Present',
      points: [
        'Teaching university students Java, Data Structures, and mathematics with focus on fundamentals and problem solving',
      ],
    },
  ],

  /* Research papers — published / presented papers first
     (Evaluating, Predicting, Navigating), then the 3
     under-review submissions (QPAIN, GraNeXt, OCT-C8) below:
     Tamim's order — an employer sees the verified work first.
     Titles, roles and venues copied exactly from the final CV.
     `date` is the conference date: ECCE 2027 is February 2027
     (the official CUET site gives the month only — the Jan 21–23
     dates on a mirror site are not confirmed), QPAIN 2027 is
     31 Mar–3 Apr 2027. `status` is shown only where it is set:
     the 3 new papers are "Under review"; the ICCA paper is
     "Publication forthcoming"; Navigating & Predicting carry no
     status pill (Tamim: no need to say whether they are published —
     their ResearchGate links are his own uploads, not official
     publisher links; official links will be added when he has
     them). `links` is the paper's button list, in display order:
     Navigating carries BOTH the official AIUB student-research
     page and ResearchGate (Tamim's explicit choice, AIUB first),
     Predicting AIUB + ResearchGate, the others none. `award` is
     shown only where it is set: Predicting won the Best Poster
     Award (2nd Place, Track 4) at ICCTASS 2025 — the chip links
     to the official ICCTASS conference page, not to the paper
     page. */
  research: [
    {
      title:
        'Evaluating AI Governance and Regulation in Developing Countries: A Comparative Analysis with a Proposed Framework',
      role: '2nd Author',
      venue: 'ICCA 2026 — 4th International Conference on Computing Advancements, AIUB, Dhaka',
      date: '15–16 Oct 2026',
      status: 'Publication forthcoming',
      repoUrl: 'https://github.com/mhtamim136/ai-governance',
      repoLabel: 'GitHub',
      demoUrl: 'https://mhtamim136.github.io/ai-governance/',
      links: [],
    },
    {
      title:
        'Predicting Sustainable Media Innovation Adoption: Multi-Model Analysis of AI Diffusion in Emerging Markets',
      role: '4th Author',
      venue: 'ICCTASS 2025, AIUB, Dhaka',
      date: 'Dec 2025',
      status: null,
      award: {
        label: 'Best Poster Award · 2nd Place',
        url: 'https://www.aiub.edu/icctass-2025-international-conference-on-challenges-and-trends-in-arts-and-social-sciences-',
      },
      links: [
        {
          label: 'AIUB',
          url: 'https://www.aiub.edu/Files/student-research/Predicting_Sustainable_Media_Innovation_Adoption_Multi-Model_Analysis_of_AI_Diffusion_in_Emerging_Ma.html',
        },
        {
          label: 'ResearchGate',
          url: 'https://www.researchgate.net/publication/398620391_Predicting_Sustainable_Media_Innovation_Adoption_Multi-Model_Analysis_of_AI_Diffusion_in_Emerging_Markets',
        },
      ],
    },
    {
      title:
        'Navigating Academic Pressure and Skill Development: A Study on Coping Mechanisms Among Computer Science and Engineering Students in Bangladesh',
      role: '1st Author & Corresponding Author',
      venue: 'ICSS, Begum Rokeya University, Rangpur',
      date: 'May 2025',
      status: null,
      links: [
        {
          label: 'AIUB',
          url: 'https://www.aiub.edu/Files/student-research/Navigating_Academic_Pressure_and_Skill_Development_A_Study_on_Coping_Mechanisms_Among_Computer_Scien.html',
        },
        {
          label: 'ResearchGate',
          url: 'https://www.researchgate.net/publication/397838805_Navigating_Academic_Pressure_and_Skill_Development_A_Study_on_Coping_Mechanisms_Among_Computer_Science_and_Engineering_Students_in_Bangladesh',
        },
      ],
    },
    {
      title:
        'Reporting-Induced Timing Interference in an Arduino/ESP-01 Gas and Flame Safety Prototype: A Firmware-in-the-Loop Bench Study',
      role: '1st Author',
      venue:
        'QPAIN 2027 — 2027 IEEE 3rd International Conference on Quantum Photonics, Artificial Intelligence and Networking',
      date: '31 Mar–3 Apr 2027',
      status: 'Under review',
      links: [],
    },
    {
      title:
        'GraNeXt: Graph Attention Fusion Network for Occlusion-Robust Joint Rice Leaf Disease Diagnosis and Ordinal Severity Grading',
      role: '1st Author',
      venue:
        'ECCE 2027 — 2027 International Conference on Electrical, Computer and Communication Engineering',
      date: 'Feb 2027',
      status: 'Under review',
      links: [],
    },
    {
      title:
        'Estimating Near-Duplicate Leakage in OCT-C8: Fixed-Model Scoring versus Paired Retraining',
      role: '1st Author',
      venue:
        'ECCE 2027 — 2027 International Conference on Electrical, Computer and Communication Engineering',
      date: 'Feb 2027',
      status: 'Under review',
      repoUrl: 'https://github.com/mhtamim136/oct-c8-near-duplicate-leakage-audit',
      links: [],
    },
  ],

  /* Honors & Awards — the CV's "HONORS AND AWARDS" section, plus the
     Best Poster Award the CV lists on the Predicting paper line.
     Dean's List Honors is the only entry in the CV section; the Best
     Poster Award is the site's other award (its chip already appears
     in Research). `award.url` is the same official ICCTASS page the
     Research chip links to — one award, two places, same link. */
  honors: [
    {
      title: 'Dean’s List Honors',
      issuer: 'American International University-Bangladesh (AIUB)',
      date: 'Fall 2024–2025',
    },
    {
      title: 'Best Poster Award — 2nd Place, Track 4 (Media and Mass Communication)',
      issuer: 'ICCTASS 2025, AIUB, Dhaka',
      date: 'Dec 2025',
      award: {
        label: 'Best Poster Award · 2nd Place',
        url: 'https://www.aiub.edu/icctass-2025-international-conference-on-challenges-and-trends-in-arts-and-social-sciences-',
      },
    },
  ],

  services: [
    {
      title: 'Web interfaces',
      description:
        'Responsive and user-friendly interfaces built with HTML, CSS, and JavaScript, focusing on clean design, usability, and performance.',
      icon: 'layout',
    },
    {
      title: 'Desktop applications',
      description:
        'Java Swing and C# Windows Forms applications with full CRUD functionality and file-based data management.',
      icon: 'monitor',
    },
    {
      title: 'Database & data handling',
      description:
        'Working with Oracle DB and SQL for structured data storage, along with file-based persistence for lightweight systems.',
      icon: 'database',
    },
    {
      title: 'Problem solving',
      description:
        'Designing practical solutions using OOP, structured logic, and efficient workflows for real-world applications.',
      icon: 'brain',
    },
  ],

  contacts: {
    email: 'mhtamim136@gmail.com',
    github: 'https://github.com/mhtamim136',
    researchGate: 'https://www.researchgate.net/profile/Md-Murad-Hasan-4',
    profileCard: 'https://mhtamim136.github.io/profile-card/',
    facebook: 'https://www.facebook.com/mhtamim136/',
    instagram: 'https://www.instagram.com/mhtamim136',
    x: 'https://x.com/mhtamim136',
    discord: 'https://discord.com/users/1148815562080800900',
  },

  nav: [
    { id: 'hero', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'user' },
    { id: 'skills', label: 'Skills', icon: 'code' },
    { id: 'projects', label: 'Projects', icon: 'folder' },
    { id: 'research', label: 'Research', icon: 'book' },
    { id: 'honors', label: 'Honors', icon: 'trophy' },
    { id: 'experience', label: 'Experience', icon: 'timeline' },
    { id: 'services', label: 'What I Build', icon: 'layers' },
    { id: 'contact', label: 'Contact', icon: 'mail' },
  ],
};

export default portfolio;
