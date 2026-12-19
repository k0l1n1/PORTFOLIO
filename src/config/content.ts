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
    "I am Kolin Biju Kulangara — a developer, AI enthusiast and creative technologist from Palai, Kerala, India. I study engineering at St. Joseph's College of Engineering and Technology, Palai, and spend most of my time turning ideas into working products: tools that solve real problems and feel good to use.",
    "In June 2026 I worked as a Python intern at STEM Robotics Internationals in Kochi. My schooling at Labour India Gurukulam Public School gave me a strong focus on academic excellence and personal growth. I took part in many activities that built my confidence, discipline and teamwork, and problem-solving became my favourite subject.",
    "Today I build across AI, full-stack web platforms and desktop software — from a Java Swing fitness tracker to a food delivery platform and a live-stream clipper. I care about clarity: clean code, simple interfaces and decisions that serve the person on the other side of the screen. I prototype fast, test early and refine until the result is genuinely useful and a little innovative.",
  ],
  facts: [
    {
      term: "BASED IN",
      detail: "Palai, Kerala, India.",
    },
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
  "Seven projects across AI, full-stack web platforms and desktop software. Each one started with a real problem worth solving.";

export const skillsHeading: HeadingParts = {
  prefix: "TOOLS &",
  emphasis: "CAPABILITIES",
};

export const skillsIntro = "Only what I actually use. No progress bars, no invented percentages.";

export const skillGroups: readonly SkillGroup[] = [
  {
    category: "PROGRAMMING LANGUAGES",
    items: ["Python", "JavaScript", "TypeScript", "Java"],
  },
  {
    category: "FRONTEND DEVELOPMENT",
    items: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js"],
  },
  {
    category: "BACKEND & DATA",
    items: ["Node.js", "Express", "Supabase", "PostgreSQL", "REST APIs"],
  },
  {
    category: "AI & MACHINE LEARNING",
    items: ["Deepfake Detection", "Video Analysis", "Whisper Transcription", "OpenAI API"],
  },
  {
    category: "DESKTOP DEVELOPMENT",
    items: ["Java Swing", "FlatLaf", "JFreeChart"],
  },
  {
    category: "DEVELOPMENT TOOLS",
    items: ["Git", "GitHub", "FFmpeg", "Formspree"],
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
  "The path so far — from school to engineering, a Python internship in Kochi, and AI products.";

export const timeline: readonly TimelineEntry[] = [
  {
    year: "2025 — 2029",
    title: "B.Tech Engineering",
    description: "St. Joseph's College of Engineering and Technology, Palai",
    tag: "DEGREE",
  },
  {
    year: "JUN 2026",
    title: "Python Intern",
    description: "STEM Robotics Internationals — Kochi, Kerala, India.",
    tag: "INTERNSHIP",
  },
  {
    year: "2026",
    title: "HackAthena '26 2.0",
    description:
      "Team Control Alt Defeat — built an AI-powered deepfake detection project for the hackathon.",
    tag: "HACKATHON",
  },
  {
    year: "2011 — 2025",
    title: "Higher Secondary",
    description: "Labour India Gurukulam Public School — Computer Science.",
    tag: "SCHOOL",
  },
  {
    year: "BUILDING",
    title: "Projects & Practice",
    description:
      "HexGuard / VerifEye, Personal Gain Tracking System, Peakcut, Clip-Max, Millet Cafe, Brightloop and Integrated Mobility System — plus smaller builds like this portfolio, a basic calculator and an average mark calculator.",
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
