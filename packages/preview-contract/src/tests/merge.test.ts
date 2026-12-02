import { describe, expect, it } from "vitest";
import type { PortfolioContent } from "../content";
import { applyPreviewChange, isPreviewMessage } from "../change";

const image = {
  id: "media-1",
  url: "http://localhost/image.webp",
  alt: "Image",
  width: 1200,
  height: 800,
};

const baseContent: PortfolioContent = {
  site: {
    defaultTitle: "Title",
    titleTemplate: "%s — Vince",
    description: "Description",
    siteName: "Site",
    openGraphTitle: "Open Graph",
    openGraphDescription: "Description",
    twitterTitle: "Twitter",
    twitterDescription: "Description",
  },
  profile: {
    displayName: "Vince",
    wordmark: "VINCE®",
    title: "Developer",
    location: "Worldwide",
    availability: "Available",
    email: "hello@example.com",
    practiceYear: 2026,
    heroFirstLine: "First",
    heroSecondLine: "Second",
    heroAccentLine: "Accent",
    heroIntroduction: "Intro",
    biography: "Bio",
    disciplines: [],
    heroImage: image,
    socialLinks: [],
  },
  sections: [],
  navigation: [],
  sectionNavigation: [],
  projects: [],
  experiments: [],
  technologyGroups: [],
  hobbies: [],
};

describe("preview changes", () => {
  it("replaces profile fields without mutating the saved content", () => {
    const nextContent = applyPreviewChange(baseContent, {
      kind: "profile",
      values: { ...baseContent.profile, displayName: "Modified" },
    });

    expect(nextContent.profile.displayName).toBe("Modified");
    expect(baseContent.profile.displayName).toBe("Vince");
  });

  it("inserts new collection content and sorts by sort order", () => {
    const nextContent = applyPreviewChange(baseContent, {
      kind: "technology-group",
      values: {
        id: "group-1",
        slug: "interface",
        title: "Interface",
        description: "Description",
        technologies: ["React"],
        status: "DRAFT",
        sortOrder: 0,
      },
    });

    expect(nextContent.technologyGroups).toHaveLength(1);
    expect(baseContent.technologyGroups).toHaveLength(0);
  });

  it("accepts only versioned preview messages", () => {
    expect(
      isPreviewMessage({
        channel: "portfolio-preview",
        version: 1,
        type: "ready",
      }),
    ).toBe(true);
    expect(
      isPreviewMessage({ channel: "other", version: 1, type: "ready" }),
    ).toBe(false);
  });
});
