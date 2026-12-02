import { describe, expect, it } from "vitest";
import type {
  ProjectFieldsFragment,
  SectionFieldsFragment,
} from "@/graphql/generated/graphql";
import {
  toProjectPreview,
  toSectionPreview,
} from "@/lib/preview-mappers";

describe("CMS preview mappers", () => {
  it("maps GraphQL section keys into the shared preview contract", () => {
    const section = toSectionPreview({
      key: "ABOUT",
      chapter: "02",
      navigationLabel: "About",
      navigationDescription: "Profile",
      sectionNavigationLabel: "Profile",
      sectionNavigationDescription: "Profile",
      showInPrimaryNav: true,
      primaryNavPosition: 0,
      eyebrow: "Profile",
      title: "One person.",
      accentTitle: "A studio mindset.",
      description: "Description",
      supportingTitle: "Support",
      supportingText: "Supporting text",
      secondaryTitle: "Approach",
      secondaryText: "Approach text",
      primaryActionLabel: "Action",
      primaryActionHref: "#work",
      secondaryActionLabel: "Secondary",
      secondaryActionHref: "#about",
      artworkLabel: "Artwork",
      artworkText: "Artwork text",
      footerText: "Footer",
      updatedAt: "2026-11-28T00:00:00.000Z",
    } as unknown as SectionFieldsFragment);

    expect(section.key).toBe("about");
    expect(section.primaryNavPosition).toBe(0);
  });

  it("maps project gallery alt overrides for unsaved preview comparison", () => {
    const media = {
      id: "media-1",
      url: "http://localhost/image.webp",
      alt: "Base alt",
      width: 1200,
      height: 800,
    };

    const project = toProjectPreview({
      id: "project-1",
      slug: "project-one",
      title: "Project One",
      year: 2026,
      category: "Concept",
      summary: "Summary",
      role: "Design",
      services: ["Design"],
      technologies: ["Next.js"],
      coverImage: media,
      gallery: [
        {
          id: "gallery-1",
          altText: "Override alt",
          sortOrder: 0,
          media,
        },
      ],
      challenge: "Challenge",
      approach: "Approach",
      outcome: "Outcome",
      liveUrl: null,
      sourceUrl: null,
      seoTitle: null,
      seoDescription: null,
      isFeatured: true,
      status: "PUBLISHED",
      publishedAt: null,
      sortOrder: 0,
      updatedAt: "2026-11-28T00:00:00.000Z",
    } as unknown as ProjectFieldsFragment);

    expect(project.gallery[0]?.alt).toBe("Override alt");
    expect(project.year).toBe("2026");
  });
});
