import { siteConfig } from "@/config/site";
import type { CaseStudy, EarlierProject, Project } from "@/types/portfolio";

const githubProfileUrl = siteConfig.githubProfileUrl;

export const projects: readonly Project[] = [
  {
    id: "project-hexguard",
    num: "01",
    kind: "AI PLATFORM",
    title: { lead: "HEXGUARD", tail: "VERIFEYE" },
    description:
      "An AI-powered media authenticity and deepfake detection platform. It helps users check whether media can be trusted in a world where synthetic content is everywhere.",
    tags: ["AI", "Deepfake Detection", "Media Authenticity", "Python"],
    visual: { kind: "hexguard", tag: "AI-POWERED DEEPFAKE DETECTION" },
    caseStudyId: "case-hexguard",
    githubUrl: githubProfileUrl,
    liveUrl: null,
    flip: false,
  },
  {
    id: "project-gain",
    num: "02",
    kind: "DESKTOP APPLICATION",
    title: { lead: "PERSONAL GAIN TRACKING SYSTEM" },
    description:
      "A Java Swing desktop application for personal fitness and health tracking. It gives one clear place to record progress and stay consistent with personal goals.",
    tags: ["Java", "Swing", "Desktop", "Fitness Tracking"],
    visual: { kind: "gain", tag: "PERSONAL FITNESS & HEALTH" },
    caseStudyId: "case-gain",
    githubUrl: githubProfileUrl,
    liveUrl: null,
    flip: true,
  },
  {
    id: "project-peakcut",
    num: "03",
    kind: "AI PLATFORM",
    title: { lead: "PEAKCUT" },
    description:
      "An AI-powered video analysis platform that finds the best moments in long footage and clips them into highlights automatically.",
    tags: ["AI", "Video Analysis", "Highlight Clipping", "Python"],
    visual: { kind: "peakcut", tag: "AUTOMATIC HIGHLIGHT CLIPPING" },
    caseStudyId: "case-peakcut",
    githubUrl: githubProfileUrl,
    liveUrl: null,
    flip: false,
  },
  {
    id: "project-mobility",
    num: "04",
    kind: "MOBILITY PLATFORM",
    title: { lead: "INTEGRATED MOBILITY SYSTEM" },
    description:
      "A modern mobility platform that brings transportation and payment integration together in one connected experience.",
    tags: ["Mobility", "Transport", "Payment Integration", "Platform Design"],
    visual: { kind: "mobility", tag: "TRANSPORT & PAYMENT PLATFORM" },
    caseStudyId: "case-mobility",
    githubUrl: githubProfileUrl,
    liveUrl: null,
    flip: true,
  },
];

export const caseStudies: readonly CaseStudy[] = [
  {
    id: "case-hexguard",
    num: "01",
    kind: "AI PLATFORM — CASE STUDY",
    title: "HEXGUARD / VERIFEYE",
    lead: "AI-powered media authenticity and deepfake detection platform.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "AI tools can now generate realistic images, audio and video. It is getting harder to tell real media from synthetic media, and that affects journalism, social platforms and personal trust.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "HexGuard / VerifEye uses AI to analyse media and check its authenticity. It detects deepfakes and gives the user a clear signal on whether a piece of media can be trusted.",
      },
      {
        kind: "text",
        title: "HACKATHON",
        body: "Presented as an AI-powered deepfake detection project at HackAthena '26 2.0 with team Control Alt Defeat — 5th place out of 34 teams.",
      },
      {
        kind: "list",
        title: "FOCUS AREAS",
        items: [
          "Deepfake detection",
          "Media authenticity",
          "Applied AI",
          "Clear, trustworthy results",
        ],
      },
    ],
    tags: ["AI", "Deepfake Detection", "Media Authenticity", "Python"],
    githubUrl: githubProfileUrl,
    showContactCta: true,
  },
  {
    id: "case-gain",
    num: "02",
    kind: "DESKTOP APPLICATION — CASE STUDY",
    title: "PERSONAL GAIN TRACKING SYSTEM",
    lead: "Java Swing desktop application for personal fitness and health tracking.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "Fitness and health progress is easy to lose track of. Notes on paper or in different apps make it hard to see what is working over time.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "A focused desktop tool built with Java Swing. It keeps personal fitness and health records in one place, so progress is easy to record and review.",
      },
      {
        kind: "text",
        title: "WHAT I LEARNED",
        body: "Designing a full desktop interface: layout, forms, data handling and making a tool feel quick and clear for daily use.",
      },
      {
        kind: "list",
        title: "FOCUS AREAS",
        items: [
          "Java Swing interface design",
          "Personal fitness tracking",
          "Health data organisation",
          "Daily usability",
        ],
      },
    ],
    tags: ["Java", "Swing", "Desktop", "Fitness Tracking"],
    githubUrl: githubProfileUrl,
    showContactCta: false,
  },
  {
    id: "case-peakcut",
    num: "03",
    kind: "AI PLATFORM — CASE STUDY",
    title: "PEAKCUT",
    lead: "AI-powered video analysis and automatic highlight clipping.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "Long videos take hours to review and edit. The best moments are hidden inside hours of footage, and finding them by hand is slow.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "Peakcut analyses video with AI, finds the strongest moments and clips them into highlights automatically.",
      },
      {
        kind: "text",
        title: "WHO IT HELPS",
        body: "Creators, editors, students and anyone who needs short, shareable clips from long recordings without manual scrubbing.",
      },
      {
        kind: "list",
        title: "FOCUS AREAS",
        items: [
          "Video analysis with AI",
          "Moment detection",
          "Automatic clipping",
          "Simple output flow",
        ],
      },
    ],
    tags: ["AI", "Video Analysis", "Highlight Clipping", "Python"],
    githubUrl: githubProfileUrl,
    showContactCta: false,
  },
  {
    id: "case-mobility",
    num: "04",
    kind: "MOBILITY PLATFORM — CASE STUDY",
    title: "INTEGRATED MOBILITY SYSTEM",
    lead: "Modern mobility platform with transportation and payment integration.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "Daily travel often means many apps: one to find a ride, another to plan the route and another to pay. Each switch adds friction.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "An integrated mobility system that connects transportation and payment in one platform, so planning, travelling and paying live in the same place.",
      },
      {
        kind: "text",
        title: "WHAT I LEARNED",
        body: "Thinking in systems: how transport options, routes and payment steps connect into one clear user flow.",
      },
      {
        kind: "list",
        title: "FOCUS AREAS",
        items: [
          "Transportation integration",
          "Payment integration",
          "Connected user experience",
          "Platform design",
        ],
      },
    ],
    tags: ["Mobility", "Transport", "Payment Integration", "Platform Design"],
    githubUrl: githubProfileUrl,
    showContactCta: false,
  },
];

export const earlierProjects: readonly EarlierProject[] = [
  { name: "Portfolio Website", meta: "NEXT.JS / TYPESCRIPT" },
  { name: "Basic Calculator", meta: "FUNDAMENTALS" },
  { name: "Ongoing Website Creation", meta: "IN PROGRESS" },
];
