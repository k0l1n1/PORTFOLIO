import type {
  AboutContent,
  Achievement,
  HeadingParts,
  SkillGroup,
  TimelineEntry,
} from "@/types/portfolio";

export const aboutContent: AboutContent = {
  heading: {
    prefix: "I BUILD THINGS THAT ARE",
    emphasis: "USEFUL",
    suffix: ", HONEST AND A LITTLE AHEAD OF THEIR TIME.",
  },
  paragraphs: [
    "I am Kolin Biju Kulangara — a developer, AI enthusiast and creative technologist. I study engineering and spend most of my time turning ideas into working products: tools that solve real problems and feel good to use.",
    "My schooling gave me a strong focus on academic excellence and personal growth. I took part in many activities that built my confidence, discipline and teamwork. Problem-solving became my favourite subject, and that deep interest in technical work led me to engineering.",
    "Today I work across software development, artificial intelligence and product design. I care about clarity: clean code, simple interfaces and decisions that serve the person on the other side of the screen. I prototype fast, test early and refine until the result is genuinely useful and a little innovative.",
  ],
  facts: [
    {
      term: "FOCUS",
      detail: "Software development, artificial intelligence and creative technology.",
    },
    {
      term: "APPROACH",
      detail: "Understand the problem first. Build small, build useful, then refine.",
    },
    {
      term: "INTERESTS",
      detail: "AI, media authenticity, fitness technology, video intelligence and mobility.",
    },
  ],
  figureCaption: ["KOLIN BIJU KULANGARA", "PORTFOLIO — 2026"],
};

export const projectsHeading: HeadingParts = {
  prefix: "SELECTED",
  emphasis: "WORK",
};

export const projectsIntro =
  "Four projects across AI, desktop software and platform design. Each one started with a real problem worth solving.";

export const skillsHeading: HeadingParts = {
  prefix: "TOOLS &",
  emphasis: "CAPABILITIES",
};

export const skillsIntro = "Only what I actually use. No progress bars, no invented percentages.";

export const skillGroups: readonly SkillGroup[] = [
  {
    category: "PROGRAMMING LANGUAGES",
    items: ["Python", "JavaScript", "Java"],
  },
  {
    category: "FRONTEND DEVELOPMENT",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    category: "AI & MACHINE LEARNING",
    items: ["Deepfake Detection", "Video Analysis", "Python"],
  },
  {
    category: "DESKTOP DEVELOPMENT",
    items: ["Java Swing"],
  },
  {
    category: "DEVELOPMENT TOOLS",
    items: ["Git", "GitHub", "Formspree"],
  },
  {
    category: "HUMAN SKILLS",
    items: ["Leadership", "Communication", "Teamwork", "Problem Solving"],
  },
];

export const experienceHeading: HeadingParts = {
  prefix: "EDUCATION &",
  emphasis: "JOURNEY",
};

export const experienceIntro =
  "The path so far — from school to engineering, and from first programs to AI products.";

export const timeline: readonly TimelineEntry[] = [
  {
    year: "2025 — 2029",
    title: "B.Tech Engineering",
    description: "ST Joseph College of Engineering and Technology",
    tag: "DEGREE",
  },
  {
    year: "2026",
    title: "HackAthena '26 2.0",
    description:
      "Team Control Alt Defeat — built an AI-powered deepfake detection project for the hackathon.",
    tag: "HACKATHON",
  },
  {
    year: "2025",
    title: "Higher Secondary",
    description: "Labour India Public School",
    tag: "SCHOOL",
  },
  {
    year: "BUILDING",
    title: "Projects & Practice",
    description:
      "HexGuard / VerifEye, Peakcut, Personal Gain Tracking System, Integrated Mobility System — plus smaller builds like this portfolio and a basic calculator.",
    tag: "SELF-DIRECTED",
  },
];

export const achievement: Achievement = {
  eyebrow: ["HACKATHON", "HACKATHENA '26 2.0"],
  rank: "05",
  rankSuffix: "TH",
  rankLabel: "PLACE",
  rankDetail: "OUT OF 34 TEAMS",
  meta: [
    { key: "TEAM", value: "Control Alt Defeat" },
    { key: "PROJECT", value: "AI-Powered Deepfake Detection" },
    {
      key: "RELATED WORK",
      link: { href: "#project-hexguard", label: "HexGuard / VerifEye ↗" },
    },
  ],
};

export const contactHeading: HeadingParts = {
  prefix: "LET'S CREATE SOMETHING",
  emphasis: "EXTRAORDINARY.",
};
