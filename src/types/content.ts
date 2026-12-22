/**
 * Shared content types for the template.
 *
 * Every page reads its data from `src/content/*` and every global setting from
 * `src/config/*`. Content files are plain data: they never import React, so a
 * user can edit them without touching a component.
 */

/** Icon keys available through `src/components/Icon.tsx`. */
export type IconName =
  | "activity"
  | "award"
  | "badge"
  | "book"
  | "bot"
  | "briefcase"
  | "calendar"
  | "code"
  | "crosshair"
  | "download"
  | "file"
  | "file-search"
  | "flag"
  | "folder"
  | "graduation"
  | "hourglass"
  | "laptop"
  | "lock"
  | "mail"
  | "mail-warning"
  | "network"
  | "radar"
  | "search"
  | "shield"
  | "shield-alert"
  | "shield-check"
  | "target"
  | "terminal"
  | "trophy"
  | "user"
  | "users"
  | "wrench";

/* -------------------------------------------------------------------------- */
/* Global configuration                                                       */
/* -------------------------------------------------------------------------- */

/** Sections that can be switched off without deleting any code. */
export interface FeatureFlags {
  about: boolean;
  skills: boolean;
  projects: boolean;
  blog: boolean;
  competitions: boolean;
  uses: boolean;
  now: boolean;
  cv: boolean;
  certifications: boolean;
  contact: boolean;
  rss: boolean;
  terrainBackground: boolean;
}

export interface AuthorConfig {
  /** Display name, e.g. "Your Name". */
  name: string;
  /** Optional nickname shown next to the name. */
  alias?: string;
  /** Optional handle, e.g. a forum or CTF nickname. */
  handle?: string;
  /** Public e-mail address used on the contact page. */
  email?: string;
  /** Path to an avatar in `public/`, e.g. "/avatar.png". Empty shows a monogram. */
  avatar?: string;
  /** One-line biography used in metadata. */
  bio: string;
}

export interface SeoConfig {
  keywords: string[];
  /** Open Graph locale, e.g. "en_US". */
  locale: string;
  twitterCard: "summary" | "summary_large_image";
}

export interface ContactConfig {
  /** Recipient of the contact form. Falls back to the CONTACT_TO_EMAIL env var. */
  toEmail?: string;
  /** Hide the form while keeping the page and its links. */
  showForm: boolean;
}

export interface BlogConfig {
  /** Tags pinned in the writeups navigation bar. */
  featuredTags: { slug: string; label: string }[];
}

export interface SiteConfig {
  /** Short project name, used in titles and the sidebar brand. */
  name: string;
  /** Tagline shown under the brand. */
  tagline: string;
  /** Default page title. */
  title: string;
  /** Default meta description. */
  description: string;
  /** Canonical URL, resolved from NEXT_PUBLIC_SITE_URL when set. */
  url: string;
  /** HTML language attribute, e.g. "en". */
  lang: string;
  author: AuthorConfig;
  seo: SeoConfig;
  contact: ContactConfig;
  blog: BlogConfig;
  features: FeatureFlags;
  /** Optional CV file served from `public/`. The download link is hidden when unset. */
  cvFile?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
  /** Hide the item when the matching feature is disabled. */
  feature?: keyof FeatureFlags;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: IconName | "github" | "linkedin" | "discord";
  /** Optional displayed value, e.g. "github.com/your-username". */
  value?: string;
}

/* -------------------------------------------------------------------------- */
/* Page content                                                               */
/* -------------------------------------------------------------------------- */

export interface LabeledValue {
  label: string;
  value: string;
}

export interface HomeData {
  /** Short label above the hero name. */
  caseLabel: string;
  /** Animated headline typed under the name. */
  headline: string;
  /** Introductory paragraph. */
  bio: string;
  /** Lines typed in the live terminal card. */
  terminalLines: string[];
  /** Small metadata row under the portrait. */
  evidenceMeta: LabeledValue[];
  /** Fields listed in the dossier card. */
  dossierFields: LabeledValue[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  location?: string;
  description?: string;
}

export interface AboutData {
  biography: string;
  /** Optional list of focus areas (red team, blue team, ...). */
  focusAreas: { label: string; description: string }[];
  education: TimelineEntry[];
  experience: TimelineEntry[];
  featuredProject?: { title: string; stamp: string; description: string };
  certificationsNote?: string;
}

export interface Project {
  title: string;
  type: string;
  description: string;
  stack: string[];
  challenge?: string;
  solution?: string;
  github?: string;
  url?: string;
  icon?: IconName;
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  /** Optional Tailwind border classes for the card accent. */
  color?: string;
  skills: string[];
}

export interface ToolGroup {
  title: string;
  icon: IconName;
  color?: string;
  tools: { name: string; note: string }[];
}

export interface NowItem {
  title: string;
  icon: IconName;
  color?: string;
  meta?: string;
  paragraphs: string[];
  tags?: string[];
  link?: { label: string; href: string };
}

export interface CompetitionResult {
  event: string;
  edition: string;
  team?: string;
  solo?: boolean;
  rank: string;
  status: string;
  date: string;
  note: string;
}

export interface CompetitionUpcoming {
  event: string;
  edition: string;
  team?: string;
  date: string;
  note: string;
}

export interface CvCertification {
  name: string;
  full: string;
  status: string;
  active?: boolean;
  note: string;
  href?: string;
}

export interface CvEducation {
  period: string;
  degree: string;
  school: string;
  description?: string;
  thesis?: { title: string; description: string };
}

export interface CvProjectLink {
  name: string;
  type: string;
  href: string;
}

export interface CvSkillGroup {
  title: string;
  icon: IconName;
  skills: string[];
}

export interface CvData {
  headerStamps: string[];
  experience: TimelineEntry[];
  education?: CvEducation;
  certifications: CvCertification[];
  skillGroups: CvSkillGroup[];
  projectLinks: CvProjectLink[];
  /** Optional CTF statistics; hidden when empty. */
  ctfStats?: { totalWriteups: number; platforms: { platform: string; writeups: number }[] };
  ctfCategories?: { category: string; count: number }[];
}

export interface Certification {
  code: string;
  full: string;
  issuer: string;
  date: string;
  summary: string;
  skills: string[];
  verifyUrl?: string;
  verifyLabel?: string;
  /** Optional evidence, relative to public/ (e.g. "/certifications/demo.png"). */
  image?: string;
  pdf?: string;
}
