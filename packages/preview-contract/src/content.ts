export type SectionKey =
  | "top"
  | "about"
  | "work"
  | "expertise"
  | "lab"
  | "life"
  | "contact";

export type PublishStatus = "DRAFT" | "PUBLISHED";

export interface ImageAsset {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavigationItem {
  label: string;
  href: string;
  sectionKey: SectionKey;
  chapter: string;
  description: string;
}

export interface SectionContent {
  key: SectionKey;
  chapter: string;
  navigationLabel: string;
  navigationDescription: string;
  sectionNavigationLabel: string;
  sectionNavigationDescription: string;
  showInPrimaryNav: boolean;
  primaryNavPosition: number | null;
  eyebrow: string;
  title: string;
  accentTitle: string;
  description: string;
  supportingTitle: string;
  supportingText: string;
  secondaryTitle: string;
  secondaryText: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
  artworkLabel: string;
  artworkText: string;
  footerText: string;
}

export interface SiteSettingsContent {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  siteName: string;
  openGraphTitle: string;
  openGraphDescription: string;
  twitterTitle: string;
  twitterDescription: string;
}

export interface ProfileContent {
  displayName: string;
  wordmark: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  practiceYear: number;
  heroFirstLine: string;
  heroSecondLine: string;
  heroAccentLine: string;
  heroIntroduction: string;
  biography: string;
  disciplines: string[];
  heroImage: ImageAsset;
  socialLinks: Array<{ id: string; label: string; href: string; sortOrder: number }>;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  role: string;
  services: string[];
  technologies: string[];
  coverImage: ImageAsset;
  gallery: Array<ImageAsset & { galleryId: string }>;
  challenge: string;
  approach: string;
  outcome: string;
  liveUrl?: string;
  sourceUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  isFeatured: boolean;
  status: PublishStatus;
  sortOrder: number;
}

export interface CreativeExperiment {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  technologies: string[];
  image: ImageAsset;
  demoUrl?: string;
  sourceUrl?: string;
  status: PublishStatus;
  sortOrder: number;
}

export interface TechnologyGroup {
  id: string;
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  status: PublishStatus;
  sortOrder: number;
}

export interface Hobby {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: ImageAsset;
  status: PublishStatus;
  sortOrder: number;
}

export interface PortfolioContent {
  site: SiteSettingsContent;
  profile: ProfileContent;
  sections: SectionContent[];
  navigation: NavigationItem[];
  sectionNavigation: NavigationItem[];
  projects: ProjectCaseStudy[];
  experiments: CreativeExperiment[];
  technologyGroups: TechnologyGroup[];
  hobbies: Hobby[];
}

export interface SiteShellContent {
  site: SiteSettingsContent;
  profile: ProfileContent;
  navigation: NavigationItem[];
  sectionNavigation: NavigationItem[];
}
