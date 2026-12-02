import type {
  CreativeExperiment,
  Hobby,
  PortfolioContent,
  ProfileContent,
  ProjectCaseStudy,
  SectionContent,
  SectionKey,
  SiteSettingsContent,
  TechnologyGroup,
} from "./content";

export type PreviewChange =
  | { kind: "profile"; values: ProfileContent }
  | { kind: "site"; values: SiteSettingsContent }
  | { kind: "section"; values: SectionContent; key: SectionKey }
  | { kind: "project"; values: ProjectCaseStudy }
  | { kind: "experiment"; values: CreativeExperiment }
  | { kind: "technology-group"; values: TechnologyGroup }
  | { kind: "hobby"; values: Hobby };

export type PreviewTarget =
  | { kind: "home"; sectionKey?: SectionKey }
  | { kind: "project"; slug: string };

export interface PreviewMessage {
  channel: "portfolio-preview";
  version: 1;
  type: "update" | "reset" | "ready";
  change?: PreviewChange;
}

function sortCollection<T extends { sortOrder: number; id: string }>(
  items: T[],
): T[] {
  return [...items].sort(
    (firstItem, secondItem) =>
      firstItem.sortOrder - secondItem.sortOrder ||
      firstItem.id.localeCompare(secondItem.id),
  );
}

export function applyPreviewChange(
  content: PortfolioContent,
  change: PreviewChange,
): PortfolioContent {
  switch (change.kind) {
    case "profile":
      return { ...content, profile: change.values };
    case "site":
      return { ...content, site: change.values };
    case "section":
      return {
        ...content,
        sections: content.sections.map((section) =>
          section.key === change.key ? change.values : section,
        ),
      };
    case "project":
      return {
        ...content,
        projects: sortCollection([
          ...content.projects.filter(
            (project) => project.id !== change.values.id,
          ),
          change.values,
        ]),
      };
    case "experiment":
      return {
        ...content,
        experiments: sortCollection([
          ...content.experiments.filter(
            (experiment) => experiment.id !== change.values.id,
          ),
          change.values,
        ]),
      };
    case "technology-group":
      return {
        ...content,
        technologyGroups: sortCollection([
          ...content.technologyGroups.filter(
            (group) => group.id !== change.values.id,
          ),
          change.values,
        ]),
      };
    case "hobby":
      return {
        ...content,
        hobbies: sortCollection([
          ...content.hobbies.filter((hobby) => hobby.id !== change.values.id),
          change.values,
        ]),
      };
  }
}

export function isPreviewMessage(value: unknown): value is PreviewMessage {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<PreviewMessage>;
  return (
    candidate.channel === "portfolio-preview" &&
    candidate.version === 1 &&
    (candidate.type === "update" ||
      candidate.type === "reset" ||
      candidate.type === "ready")
  );
}
