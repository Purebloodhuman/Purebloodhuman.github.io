const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export interface CourseworkItem {
  name: string;
  track: string;
  level: number;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const profile = {
  name: "Min Khant",
  role: "Software Engineering Student & Full-Stack Developer",
  location: "Singapore",
  availability: "Available for Software Engineering Internships · Singapore",
  heroSummary:
    "Designing and building reliable full-stack web applications, REST APIs, and practical AI tools with clean engineering.",
  aboutParagraphs: [
    "I am a Year 2 Information Technology student at Singapore Polytechnic specialising in Software Engineering (GPA 3.81/4.00). My work focuses on full-stack web development, relational database design, and automated software testing.",
    "Across academic and personal builds, I work with JavaScript, TypeScript, React, Node.js, Express, and SQL databases—and integrate AI-assisted workflows and LLM APIs where they meaningfully improve speed, maintainability, and user experience. I am currently seeking a Software Engineering or Full-Stack IT internship in Singapore.",
  ],
  principles: [
    {
      label: "01",
      title: "Clean Full-Stack Architecture",
      description:
        "Structured REST APIs, normalized relational schemas, JWT authentication, and clear separation of concerns.",
    },
    {
      label: "02",
      title: "Quality & Automated Verification",
      description:
        "Testing API contracts with Postman, end-to-end flows with Playwright, and debugging systematically in Agile sprints.",
    },
    {
      label: "03",
      title: "Pragmatic AI Engineering",
      description:
        "Combining LLM APIs like Google Gemini with caching, batching, and list virtualization for responsive real-world apps.",
    },
  ],
  education: {
    institution: "Singapore Polytechnic",
    location: "Singapore",
    diploma: "Diploma in Information Technology",
    specialisation: "Software Engineering",
    year: "Year 2 Student",
    gpa: "3.81 / 4.00",
    coursework: [
      { name: "Web Application Dev", track: "Full-Stack", level: 95 },
      { name: "Software Engineering", track: "Architecture", level: 92 },
      { name: "Database Management", track: "MySQL / SQL", level: 90 },
      { name: "Software Testing & Agile", track: "QA & Scrum", level: 88 },
    ] satisfies CourseworkItem[],
  },
  skillGroups: [
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "SQL", "HTML", "CSS"],
    },
    {
      category: "Frameworks & Web",
      items: ["React.js", "Next.js", "Vite", "Node.js", "Express.js", "FastAPI", "Django", "Tailwind CSS", "REST APIs"],
    },
    {
      category: "Databases",
      items: ["MySQL", "PostgreSQL"],
    },
    {
      category: "Tools & Testing",
      items: ["Git", "GitHub", "VS Code", "Postman", "Playwright", "Vitest", "pytest"],
    },
    {
      category: "Engineering Practices",
      items: [
        "Agile / Scrum",
        "Software Testing",
        "Debugging",
        "Database Design",
        "AI-Assisted Development",
      ],
    },
  ] satisfies SkillGroup[],
  email: "kmin36543@gmail.com",
  resumePath: `${basePath}/Min_Khant_Resume.pdf`,
  socials: {
    github: "https://github.com/Purebloodhuman",
    githubHandle: "Purebloodhuman",
    linkedin: "https://www.linkedin.com/in/minkhantmk/",
    linkedinHandle: "in/minkhantmk",
  },
};
