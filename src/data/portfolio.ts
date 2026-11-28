// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Derick Amadeus Budiono",
  firstName: "Derick",
  middleName: "Amadeus",
  lastName: "Budiono",
  role: "Information Systems and Technology Student",
  school: "Institut Teknologi Bandung",
  description:
    "Information Systems and Technology student specializing in Software Development and Data Science. Driven to integrate Artificial Intelligence (AI) to solve complex problems, while actively building a robust foundation in efficient and sustainable Software Engineering & Data Analytics best practices.",
  focus: ["Software Development", "Data Science", "Artificial Intelligence", "Data Analytics"],
  about: [
    "I am an Information Systems and Technology student at Institut Teknologi Bandung specializing in Software Development and Data Science. My passion lies in integrating Artificial Intelligence to solve complex problems while building on efficient, sustainable software engineering and data analytics practices.",
    "Most recently I was a Business Intelligence Analyst Intern at Halodoc, building a rule engine to evaluate an AI health-assistant chatbot and Metabase dashboards on top of complex SQL. Alongside backend development, machine learning and data analysis, I'm always eager to tackle new challenges and expand my technical expertise.",
  ],
};

export const education = {
  school: "Institut Teknologi Bandung",
  degree: "Bachelor of Engineering (BE), Information Systems and Technology",
  date: "2023 – 2027 (expected)",
  credits: { done: 127, total: 144 },
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const coreSkills = [
  "Back-end Development",
  "REST API",
  "IoT",
  "Data Wrangling & Preprocessing",
  "Data Visualization",
  "Exploratory Data Analysis",
  "Machine Learning Algorithms",
  "Deep Learning & Neural Networks",
  "Data Structures",
  "Object-Oriented Programming",
  "Database Management",
];

export const skillGroups = [
  { label: "Core skills", items: coreSkills },
  { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { label: "Data & ML", items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow"] },
  { label: "Web & Mobile", items: ["T3 Stack", "Node.js", "Laravel", "React Native"] },
  { label: "Data & BI", items: ["PostgreSQL", "Metabase", "Excel"] },
  { label: "Tools & Cloud", items: ["Docker", "Azure", "GitHub", "GitLab", "Figma", "PowerPoint"] },
];

export type ExperienceItem = {
  title: string;
  org: string;
  date: string;
  kind: string;
  description?: string;
  highlights?: string[];
  featured?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    title: "Business Intelligence Analyst Intern",
    org: "Halodoc",
    date: "May 2026 – November 2026",
    kind: "Internship",
    featured: true,
    highlights: [
      "Built and iterated a priority-based rule engine (Python) for intent and sub-intent classification of chatbot conversations, supporting evaluation of Halodoc's health assistant chatbot (HILDA).",
      "Diagnosed and resolved rule-engine failure modes (rule conflicts, over-firing rules, ranking issues) that improved tagging accuracy across multiple dataset iterations.",
      "Designed multi-tier accuracy reporting frameworks (Excel & Metabase) to benchmark AI-generated outputs against ground-truth annotations.",
      "Built and maintained Metabase dashboards for business operations, including e-commerce voucher expense monitoring, using complex SQL with multiple CTEs across the data warehouse.",
      "Investigated and resolved data pipeline issues (e.g., query fanout from missing reference keys) and analyzed table grain in an EAV-structured data warehouse to ensure reporting accuracy.",
    ],
  },
  {
    title: "Infrastructure Engineer",
    org: "ITB",
    date: "September 2025 – January 2026, August 2026 – January 2027",
    kind: "Campus",
    description:
      "Maintained the infrastructure for the computational thinking practicum done by the first-year students. Tasked with running some queries and managing database flow.",
  },
  {
    title: "Information Technology Law and Ethics Assistant Lecturer",
    org: "ITB",
    date: "May 2026 – November 2026",
    kind: "Teaching",
    description:
      "Assisting a class of 50+ students in discussions on information technology law and ethics. Assisting lecturers in proctoring exams and assigning tasks to students.",
  },
  {
    title: "Head of Datavidia",
    org: "Arkavidia",
    date: "September 2025 – March 2026",
    kind: "Leadership",
    description:
      "Spearheaded the execution of a national-scale data science competition, overseeing a multi-divisional team to ensure seamless event operations.",
  },
  {
    title: "Backend Developer (Anmategra)",
    org: "Campus Application Project",
    date: "August 2025 – December 2025",
    kind: "Campus",
    description:
      'Became a backend developer for the "Anmategra" application, a campus application for recording student activities. Built with the T3 stack.',
  },
  {
    title: "Computational Thinking Assistant",
    org: "ITB",
    date: "September 2024 – November 2024",
    kind: "Teaching",
    description:
      "Evaluate and make a score for every computational thinking practicum done by 60 class participants. The practicum was conducted 3 times with 3 different modules.",
  },
];

export type Achievement = {
  event: string;
  result: string;
  category: string;
  date: string;
  description: string;
  badge: { top?: string; big: string; bottom: string };
};

export const achievements: Achievement[] = [
  {
    event: "FindIT! 2025",
    result: "3rd Place",
    category: "National · Data Analytics Competition",
    date: "April 2025",
    description:
      "Selected as top 3 among 180+ teams. Collaborated in a team of 3 to build a machine learning model (including EDA and feature engineering) to predict COPPA risk from the given dataset.",
    badge: { big: "3RD", bottom: "Place" },
  },
  {
    event: "ITFest 2024",
    result: "Finalist",
    category: "National · Data Analytics Competition",
    date: "October 2024",
    description:
      "Selected as the top 11 among 200+ teams. Collaborated in a team of 4 to make a data analytics report on the given theme.",
    badge: { top: "Top", big: "11", bottom: "Finalist" },
  },
];

export const stats = [
  { value: String(education.credits.done), label: `of ${education.credits.total} credits` },
  { value: String(experience.length), label: "Roles held" },
  { value: String(achievements.length), label: "National finals" },
];

export type Project = {
  title: string;
  /** Shorter label for the project menu (defaults to title). */
  short?: string;
  type: string;
  description: string;
  tags: string[];
  /** Leave href empty to show the label without a link. */
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Faviloka",
    type: "Desktop App",
    description:
      "Designed and developed a desktop app to facilitate transactions for purchasing travel transportation tickets and booking hotel rooms, with database searches powered by SQL queries.",
    tags: ["Java", "JavaFX", "CSS", "SQLite"],
    links: [{ label: "GitHub", href: "https://github.com/DerickAmadeus/IF2050-2025-K2M-Faviloka" }],
  },
  {
    title: "Spakbor Hills",
    type: "Game",
    description: "Designed and developed a 2D top-down farming simulator game from scratch.",
    tags: ["Java", "Java Swing"],
    links: [{ label: "GitHub", href: "https://github.com/DerickAmadeus/IF2010-Spakbor-Hills" }],
  },
  {
    title: "Mathify",
    type: "Mobile App",
    description:
      "A cross-platform mobile application designed to enhance mathematics learning engagement for first-year students through interactive UI/UX components.",
    tags: ["React Native", "Cross-platform", "UI/UX"],
    links: [{ label: "GitHub", href: "https://github.com/DerickAmadeus/Mathify-Mobile" }],
  },
  {
    title: "Fraud Detection",
    type: "Machine Learning",
    description:
      "A fraud detection machine learning model built from scratch to solve real-world problems using various machine learning models, backed by exploratory data analysis and model tuning.",
    tags: ["Machine Learning", "EDA", "Model Tuning"],
    links: [{ label: "GitHub", href: "https://github.com/DerickAmadeus/TUBES-2-IF3070---Natural-Stupidity-27-" }],
  },
  {
    title: "West Java Agriclimate Analytics",
    short: "Agriclimate",
    type: "Data Analytics",
    description:
      "Analysis of rising basic food commodity prices in West Java, a dashboard correlating prices with external parameters (weather and religious festivals), and a predictive model for price surges in the coming years.",
    tags: ["Data Analysis", "Dashboard", "Predictive Model"],
    links: [{ label: "GitHub", href: "https://github.com/DerickAmadeus/II4013-Kel13-jabar-agriclimate-analytics" }],
  },
  {
    title: "FavFood",
    type: "Web App",
    description:
      "A food e-commerce web app that recommends food based on user preferences and segmentation of other user groups, with an AI chatbot (Gemini model) as a personal assistant for chat-based preferences.",
    tags: ["Recommender", "Segmentation", "Gemini AI"],
    links: [{ label: "GitHub", href: "https://github.com/DerickAmadeus/FavFood" }],
  },
];

export const contactBlurb = {
  lead: "I'm always interested in new opportunities and collaborations.",
  body: "Feel free to reach out if you'd like to work together!",
};

export type Contact = {
  kind: "email" | "campus" | "github" | "phone";
  label: string;
  value: string;
  href: string;
};

export const contacts: Contact[] = [
  { kind: "email", label: "Email", value: "derickamadeus708@gmail.com", href: "mailto:derickamadeus708@gmail.com" },
  { kind: "campus", label: "Campus email", value: "18223090@std.stei.itb.ac.id", href: "mailto:18223090@std.stei.itb.ac.id" },
  { kind: "github", label: "GitHub", value: "DerickAmadeus", href: "https://github.com/DerickAmadeus" },
  { kind: "phone", label: "Phone", value: "081259071822", href: "tel:081259071822" },
];
