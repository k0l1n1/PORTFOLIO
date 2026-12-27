import type { CaseStudy, EarlierProject, Project } from "@/types/portfolio";

export const projects: readonly Project[] = [
  {
    id: "project-hexguard",
    num: "01",
    kind: "AI PLATFORM",
    title: { lead: "HEXGUARD", tail: "VERIFEYE" },
    description:
      "Our team placed 5th out of 34 at HackAthena ’26 with a Python prototype that flags possible deepfakes for review.",
    tags: ["AI", "Deepfake Detection", "Media Authenticity", "Python"],
    visual: { kind: "hexguard", tag: "AI-POWERED DEEPFAKE DETECTION" },
    caseStudyId: "case-hexguard",
    githubUrl: null,
    liveUrl: null,
    flip: false,
  },
  {
    id: "project-gain",
    num: "02",
    kind: "DESKTOP APPLICATION",
    title: { lead: "PERSONAL GAIN TRACKING SYSTEM" },
    description:
      "A Java Swing desktop application for fitness and health tracking — workouts, goals, nutrition, water, sleep, analytics and a coach hub, backed by Supabase.",
    tags: ["Java", "Java Swing", "Supabase", "Desktop"],
    visual: { kind: "gain", tag: "PERSONAL FITNESS & HEALTH" },
    caseStudyId: "case-gain",
    githubUrl: "https://github.com/k0l1n1/PersonalGainTrackingSystem",
    liveUrl: null,
    flip: true,
  },
  {
    id: "project-clipmax",
    num: "03",
    kind: "AI VIDEO TOOL",
    title: { lead: "CLIP-MAX" },
    description:
      "An autonomous clip creator for Twitch and YouTube live streams. It watches live chat for hype spikes, cuts vertical 9:16 clips with FFmpeg and adds Whisper subtitles automatically.",
    tags: ["Python", "Whisper", "FFmpeg", "Live Streams"],
    visual: { kind: "clipmax", tag: "AUTONOMOUS LIVE STREAM CLIPS" },
    caseStudyId: "case-clipmax",
    githubUrl: "https://github.com/k0l1n1/Clip-Max",
    liveUrl: null,
    flip: false,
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
        body: "Our prototype analyzes media for signs of manipulation. A flag gives the reviewer a reason to check the source and look for the original recording. The model alone cannot establish authenticity.",
      },
      {
        kind: "text",
        title: "HACKATHON",
        body: "Presented as an AI-powered deepfake detection project at HackAthena '26 2.0 with team Control Alt Defeat — 5th place out of 34 teams.",
      },
      {
        kind: "list",
        title: "WHAT I WOULD TEST NEXT",
        items: [
          "Measure false alarms on authentic media alongside missed deepfakes.",
          "Compare results before and after social media compression.",
          "Check whether the detector generalizes to unfamiliar generators.",
        ],
      },
    ],
    tags: ["AI", "Deepfake Detection", "Media Authenticity", "Python"],
    githubUrl: null,
    showContactCta: true,
  },
  {
    id: "case-gain",
    num: "02",
    kind: "DESKTOP APPLICATION — CASE STUDY",
    title: "PERSONAL GAIN TRACKING SYSTEM",
    lead: "Java Swing desktop application for personal fitness and health tracking, backed by Supabase.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "Fitness and health progress is easy to lose track of. Notes on paper or in different apps make it hard to see what is working over time.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "A focused desktop tool built with Java Swing. One dashboard records workouts, goals, body measurements, nutrition, water and sleep, with JFreeChart trends, CSV export and a coach hub for trainers and students.",
      },
      {
        kind: "text",
        title: "ARCHITECTURE",
        body: "SwingWorker runs database calls off the interface thread so the dashboard stays responsive. Supabase handles sign-in and PostgreSQL row-level security. Offline demo mode lets visitors explore sample data without cloud credentials.",
      },
      {
        kind: "list",
        title: "FEATURES",
        items: [
          "Workout log with stopwatch and MET calorie estimates",
          "Goals, BMI, body measurements and progress charts",
          "Nutrition, hydration and sleep tracking",
          "Coach hub, achievement badges and CSV reports",
        ],
      },
    ],
    tags: ["Java", "Java Swing", "Supabase", "FlatLaf", "JFreeChart", "Desktop"],
    githubUrl: "https://github.com/k0l1n1/PersonalGainTrackingSystem",
    showContactCta: false,
  },
  {
    id: "case-clipmax",
    num: "03",
    kind: "AI VIDEO TOOL — CASE STUDY",
    title: "CLIP-MAX",
    lead: "Autonomous clip creator for Twitch and YouTube Live, triggered by live chat hype spikes.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "The best moments on a live stream last a few seconds, and clipping them by hand means watching the whole broadcast or scrubbing hours of recording.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "Clip-Max records the stream, listens to live chat in real time and detects hype spikes when message velocity jumps far above the rolling 3-minute median. It then cuts the moment into a vertical 9:16 clip ready for Shorts, Reels and TikTok.",
      },
      {
        kind: "text",
        title: "HOW IT WORKS",
        body: "Streamlink records the broadcast, Twitch IRC and YouTube live chat feed the spike detector, FFmpeg cuts 20 seconds before and 10 seconds after each spike, and OpenAI Whisper writes synced .srt subtitles. A local web studio shows chat frequency, clips and download buttons.",
      },
      {
        kind: "list",
        title: "FEATURES",
        items: [
          "Twitch and YouTube Live support",
          "Spike detection in 10-second chat buckets",
          "9:16 clips with Whisper subtitles",
          'Manual "Cut Clip Now" and web dashboard',
        ],
      },
    ],
    tags: ["Python", "Whisper", "FFmpeg", "Live Streams"],
    githubUrl: "https://github.com/k0l1n1/Clip-Max",
    showContactCta: false,
  },
];

export const earlierProjects: readonly EarlierProject[] = [
  {
    name: "Portfolio Website",
    meta: "NEXT.JS / TYPESCRIPT",
    href: "https://k0l1n1.github.io/PORTFOLIO/",
  },
  {
    name: "Basic Calculator",
    meta: "FUNDAMENTALS",
    href: "https://k0l1n1.github.io/BASIC-CALCULATOR/",
  },
  {
    name: "Average Mark Calculator",
    meta: "MINI TOOL",
    href: "https://k0l1n1.github.io/MARK-AVERAGE-/avg%20mark%20calculator.html",
  },
  { name: "Ongoing Website Creation", meta: "IN PROGRESS" },
];
