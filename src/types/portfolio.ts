export type SectionId =
  "hero" | "about" | "projects" | "skills" | "experience" | "achievements" | "contact";

export type NavSectionId = Exclude<SectionId, "hero">;

export interface NavItem {
  readonly id: NavSectionId;
  readonly num: string;
  readonly label: string;
}

export type SocialPlatform = "github" | "linkedin" | "instagram" | "x";

export interface SocialLink {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly href: string;
}

export interface HeadingParts {
  readonly prefix: string;
  readonly emphasis: string;
  readonly suffix?: string;
}

export interface AboutFact {
  readonly term: string;
  readonly detail: string;
}

export interface AboutContent {
  readonly heading: HeadingParts;
  readonly paragraphs: readonly string[];
  readonly facts: readonly AboutFact[];
  readonly figureCaption: readonly [string, string];
}

export type ProjectVisualKind =
  "hexguard" | "gain" | "peakcut" | "mobility" | "clipmax" | "millet" | "brightloop";

export interface ProjectTitle {
  readonly lead: string;
  readonly tail?: string;
}

export interface Project {
  readonly id: string;
  readonly num: string;
  readonly kind: string;
  readonly title: ProjectTitle;
  readonly description: string;
  readonly tags: readonly string[];
  readonly visual: {
    readonly kind: ProjectVisualKind;
    readonly tag: string;
  };
  readonly caseStudyId: string;
  readonly githubUrl: string;
  readonly liveUrl: string | null;
  readonly flip: boolean;
}

export type CaseStudyBlock =
  | { readonly kind: "text"; readonly title: string; readonly body: string }
  | { readonly kind: "list"; readonly title: string; readonly items: readonly string[] };

export interface CaseStudy {
  readonly id: string;
  readonly num: string;
  readonly kind: string;
  readonly title: string;
  readonly lead: string;
  readonly blocks: readonly CaseStudyBlock[];
  readonly tags: readonly string[];
  readonly githubUrl: string;
  readonly liveUrl: string | null;
  readonly showContactCta: boolean;
}

export interface EarlierProject {
  readonly name: string;
  readonly meta: string;
  readonly href?: string;
}

export interface SkillGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface TimelineEntry {
  readonly year: string;
  readonly title: string;
  readonly description: string;
  readonly tag: string;
}

export interface AchievementMeta {
  readonly key: string;
  readonly value?: string;
  readonly link?: {
    readonly href: string;
    readonly label: string;
  };
}

export interface Achievement {
  readonly eyebrow: readonly [string, string];
  readonly rank: string;
  readonly rankSuffix: string;
  readonly rankLabel: string;
  readonly rankDetail: string;
  readonly meta: readonly AchievementMeta[];
}
