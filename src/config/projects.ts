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
      "A Java Swing desktop application for fitness and health tracking — workouts, goals, nutrition, water, sleep, analytics and a coach hub, backed by Supabase.",
    tags: ["Java", "Java Swing", "Supabase", "Desktop"],
    visual: { kind: "gain", tag: "PERSONAL FITNESS & HEALTH" },
    caseStudyId: "case-gain",
    githubUrl: "https://github.com/k0l1n1/PersonalGainTrackingSystem",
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
  {
    id: "project-clipmax",
    num: "05",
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
  {
    id: "project-millet",
    num: "06",
    kind: "FOOD DELIVERY PLATFORM",
    title: { lead: "MILLET CAFE" },
    description:
      "An organic food delivery platform for ordering millet bowls, ragi wraps and healthy meals — with live order tracking, kitchen, courier and admin dashboards.",
    tags: ["Next.js", "TypeScript", "Supabase", "Razorpay"],
    visual: { kind: "millet", tag: "ORGANIC FOOD DELIVERY PLATFORM" },
    caseStudyId: "case-millet",
    githubUrl: "https://github.com/k0l1n1/Delivery_Application",
    liveUrl: "https://delivery-application-omega.vercel.app",
    flip: true,
  },
  {
    id: "project-brightloop",
    num: "07",
    kind: "SAAS PLATFORM",
    title: { lead: "BRIGHTLOOP", tail: "ODOO" },
    description:
      "A subscription management SaaS for Brightloop Software — three-tier role access, automated recurring billing, PDF invoices and an OpenAI help copilot.",
    tags: ["React", "Node.js", "Supabase", "OpenAI"],
    visual: { kind: "brightloop", tag: "SUBSCRIPTION MANAGEMENT SAAS" },
    caseStudyId: "case-brightloop",
    githubUrl: "https://github.com/k0l1n1/Odoo",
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
    liveUrl: null,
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
        body: "A modular MVC codebase with a FlatLaf dark theme, Supabase PostgreSQL with GoTrue Auth and row-level security, non-blocking SwingWorker calls, an offline demo mode and a jpackage build script for a portable Windows app.",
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
    liveUrl: null,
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
    liveUrl: null,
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
    liveUrl: null,
    showContactCta: false,
  },
  {
    id: "case-clipmax",
    num: "05",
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
    liveUrl: null,
    showContactCta: false,
  },
  {
    id: "case-millet",
    num: "06",
    kind: "FOOD DELIVERY PLATFORM — CASE STUDY",
    title: "MILLET CAFE",
    lead: "Organic and wholesome food delivery platform for millet bowls, ragi wraps, bajra burgers and cold-pressed brews.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "Campus food ordering has to work for four groups at once: customers, kitchen staff, delivery couriers and platform admins. Separate tools make orders slow and hard to track.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "Millet Cafe is a full-stack web app with four portals: menu and ordering, kitchen manager, delivery courier and platform admin. Orders move from kitchen ticket to doorstep or desk delivery with live tracking.",
      },
      {
        kind: "text",
        title: "TECH STACK",
        body: "Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS on the front. Razorpay handles UPI and card payments, Supabase PostgreSQL stores the data with a local fallback, and a vector route map shows courier telemetry.",
      },
      {
        kind: "list",
        title: "FEATURES",
        items: [
          "Menu with categories, veg-only filter and search",
          "Cart, Razorpay checkout and real-time order tracking",
          "Kitchen, courier and admin dashboards",
          "Promo coupons, audit log and payout records",
        ],
      },
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Razorpay", "Tailwind CSS"],
    githubUrl: "https://github.com/k0l1n1/Delivery_Application",
    liveUrl: "https://delivery-application-omega.vercel.app",
    showContactCta: false,
  },
  {
    id: "case-brightloop",
    num: "07",
    kind: "SAAS PLATFORM — CASE STUDY",
    title: "BRIGHTLOOP / ODOO",
    lead: "Subscription management system for Brightloop Software, with a three-tier role hierarchy and an OpenAI help copilot.",
    blocks: [
      {
        kind: "text",
        title: "THE PROBLEM",
        body: "Software companies need one place to manage plans, customers, recurring invoices and payments — without losing control of who can change what.",
      },
      {
        kind: "text",
        title: "THE SOLUTION",
        body: "Brightloop automates the subscription lifecycle for customers, staff and administrators. Each role gets its own dashboard, and every price, invoice and payment is standardised in Indian Rupees.",
      },
      {
        kind: "text",
        title: "TECH STACK",
        body: "React 18, Vite 5 and Tailwind CSS on the frontend; an Express REST API with JWT auth, PDFKit, Node-Cron and the OpenAI SDK on the backend; Supabase PostgreSQL for data with a zero-setup local fallback.",
      },
      {
        kind: "list",
        title: "FEATURES",
        items: [
          "Three-tier role access: admin, staff and customer",
          "Admin-only plan discounts and staff management",
          "Automated renewals and server-side PDF invoices",
          "OpenAI gpt-4o-mini help copilot for customers",
        ],
      },
    ],
    tags: ["React", "Node.js", "Supabase", "OpenAI", "Express"],
    githubUrl: "https://github.com/k0l1n1/Odoo",
    liveUrl: null,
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
