import type {
  CreativeExperiment,
  Hobby,
  ProfileContent,
  ProjectCaseStudy,
  SectionContent,
  SectionKey as SharedSectionKey,
  SiteSettingsContent,
  TechnologyGroup,
} from "@portfolio/preview-contract";
import type {
  ExperimentFieldsFragment,
  HobbyFieldsFragment,
  MediaFieldsFragment,
  ProfileFieldsFragment,
  ProjectFieldsFragment,
  SectionFieldsFragment,
  SectionKey,
  SiteFieldsFragment,
  TechnologyGroupFieldsFragment,
} from "@/graphql/generated/graphql";

const sectionKeyMap: Record<SectionKey, SharedSectionKey> = {
  TOP: "top",
  ABOUT: "about",
  WORK: "work",
  EXPERTISE: "expertise",
  LAB: "lab",
  LIFE: "life",
  CONTACT: "contact",
};

export function toPreviewImage(media: MediaFieldsFragment) {
  return {
    id: media.id,
    url: media.publicUrl,
    alt: media.altText,
    width: media.width,
    height: media.height,
  };
}

export function toProfilePreview(profile: ProfileFieldsFragment): ProfileContent {
  return {
    displayName: profile.displayName,
    wordmark: profile.wordmark,
    title: profile.title,
    location: profile.location,
    availability: profile.availability,
    email: profile.email,
    practiceYear: profile.practiceYear,
    heroFirstLine: profile.heroFirstLine,
    heroSecondLine: profile.heroSecondLine,
    heroAccentLine: profile.heroAccentLine,
    heroIntroduction: profile.heroIntroduction,
    biography: profile.biography,
    disciplines: profile.disciplines,
    heroImage: profile.heroImage,
    socialLinks: profile.socialLinks,
  };
}

export function toSitePreview(site: SiteFieldsFragment): SiteSettingsContent {
  return {
    defaultTitle: site.defaultTitle,
    titleTemplate: site.titleTemplate,
    description: site.description,
    siteName: site.siteName,
    openGraphTitle: site.openGraphTitle,
    openGraphDescription: site.openGraphDescription,
    twitterTitle: site.twitterTitle,
    twitterDescription: site.twitterDescription,
  };
}

export function toSectionPreview(section: SectionFieldsFragment): SectionContent {
  return {
    key: sectionKeyMap[section.key],
    chapter: section.chapter,
    navigationLabel: section.navigationLabel,
    navigationDescription: section.navigationDescription,
    sectionNavigationLabel: section.sectionNavigationLabel,
    sectionNavigationDescription: section.sectionNavigationDescription,
    showInPrimaryNav: section.showInPrimaryNav,
    primaryNavPosition: section.primaryNavPosition ?? null,
    eyebrow: section.eyebrow,
    title: section.title,
    accentTitle: section.accentTitle,
    description: section.description,
    supportingTitle: section.supportingTitle,
    supportingText: section.supportingText,
    secondaryTitle: section.secondaryTitle,
    secondaryText: section.secondaryText,
    primaryActionLabel: section.primaryActionLabel,
    primaryActionHref: section.primaryActionHref,
    secondaryActionLabel: section.secondaryActionLabel,
    secondaryActionHref: section.secondaryActionHref,
    artworkLabel: section.artworkLabel,
    artworkText: section.artworkText,
    footerText: section.footerText,
  };
}

export function toProjectPreview(project: ProjectFieldsFragment): ProjectCaseStudy {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    year: String(project.year),
    category: project.category,
    summary: project.summary,
    role: project.role,
    services: project.services,
    technologies: project.technologies,
    coverImage: project.coverImage,
    gallery: project.gallery.map((galleryImage) => ({
      ...galleryImage.media,
      alt: galleryImage.altText ?? galleryImage.media.alt,
      galleryId: galleryImage.id,
    })),
    challenge: project.challenge,
    approach: project.approach,
    outcome: project.outcome,
    liveUrl: project.liveUrl ?? undefined,
    sourceUrl: project.sourceUrl ?? undefined,
    seoTitle: project.seoTitle ?? undefined,
    seoDescription: project.seoDescription ?? undefined,
    isFeatured: project.isFeatured,
    status: project.status,
    sortOrder: project.sortOrder,
  };
}

export function toExperimentPreview(
  experiment: ExperimentFieldsFragment,
): CreativeExperiment {
  return {
    id: experiment.id,
    slug: experiment.slug,
    title: experiment.title,
    category: experiment.category,
    year: String(experiment.year),
    summary: experiment.summary,
    technologies: experiment.technologies,
    image: experiment.image,
    demoUrl: experiment.demoUrl ?? undefined,
    sourceUrl: experiment.sourceUrl ?? undefined,
    status: experiment.status,
    sortOrder: experiment.sortOrder,
  };
}

export function toTechnologyGroupPreview(
  group: TechnologyGroupFieldsFragment,
): TechnologyGroup {
  return {
    id: group.id,
    slug: group.slug,
    title: group.title,
    description: group.description,
    technologies: group.technologies,
    status: group.status,
    sortOrder: group.sortOrder,
  };
}

export function toHobbyPreview(hobby: HobbyFieldsFragment): Hobby {
  return {
    id: hobby.id,
    slug: hobby.slug,
    title: hobby.title,
    description: hobby.description,
    image: hobby.image,
    status: hobby.status,
    sortOrder: hobby.sortOrder,
  };
}
