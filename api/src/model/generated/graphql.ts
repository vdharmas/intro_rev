export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type AdminUser = {
  __typename?: 'AdminUser';
  createdAt: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastLoginAt?: Maybe<Scalars['DateTime']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type AuthPayload = {
  __typename?: 'AuthPayload';
  expiresAt: Scalars['DateTime']['output'];
  token: Scalars['String']['output'];
  user: AdminUser;
};

export type CompleteMediaUploadInput = {
  altText: Scalars['String']['input'];
  creator?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  license?: InputMaybe<Scalars['String']['input']>;
  sourceUrl?: InputMaybe<Scalars['String']['input']>;
};

export type CreateExperimentInput = {
  category: Scalars['String']['input'];
  demoUrl?: InputMaybe<Scalars['String']['input']>;
  imageId: Scalars['ID']['input'];
  slug: Scalars['String']['input'];
  sourceUrl?: InputMaybe<Scalars['String']['input']>;
  summary: Scalars['String']['input'];
  technologies: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  year: Scalars['Int']['input'];
};

export type CreateHobbyInput = {
  description: Scalars['String']['input'];
  imageId: Scalars['ID']['input'];
  slug: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type CreateMediaUploadInput = {
  fileName: Scalars['String']['input'];
  mimeType: Scalars['String']['input'];
  sizeBytes: Scalars['Int']['input'];
};

export type CreatePreviewGrantInput = {
  contentId?: InputMaybe<Scalars['String']['input']>;
  scope: PreviewScope;
};

export type CreateProjectInput = {
  approach: Scalars['String']['input'];
  category: Scalars['String']['input'];
  challenge: Scalars['String']['input'];
  coverImageId: Scalars['ID']['input'];
  gallery: Array<GalleryImageInput>;
  isFeatured: Scalars['Boolean']['input'];
  liveUrl?: InputMaybe<Scalars['String']['input']>;
  outcome: Scalars['String']['input'];
  role: Scalars['String']['input'];
  seoDescription?: InputMaybe<Scalars['String']['input']>;
  seoTitle?: InputMaybe<Scalars['String']['input']>;
  services: Array<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
  sourceUrl?: InputMaybe<Scalars['String']['input']>;
  summary: Scalars['String']['input'];
  technologies: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  year: Scalars['Int']['input'];
};

export type CreateTechnologyGroupInput = {
  description: Scalars['String']['input'];
  slug: Scalars['String']['input'];
  technologies: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type CreativeExperiment = {
  __typename?: 'CreativeExperiment';
  category: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  demoUrl?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  image: ImageAsset;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  slug: Scalars['String']['output'];
  sortOrder: Scalars['Int']['output'];
  sourceUrl?: Maybe<Scalars['String']['output']>;
  status: PublishStatus;
  summary: Scalars['String']['output'];
  technologies: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  year: Scalars['Int']['output'];
};

export type GalleryImageInput = {
  altText?: InputMaybe<Scalars['String']['input']>;
  mediaAssetId: Scalars['ID']['input'];
};

export type Hobby = {
  __typename?: 'Hobby';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  image: ImageAsset;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  slug: Scalars['String']['output'];
  sortOrder: Scalars['Int']['output'];
  status: PublishStatus;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type ImageAsset = {
  __typename?: 'ImageAsset';
  alt: Scalars['String']['output'];
  height: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
  width: Scalars['Int']['output'];
};

export type LoginAdminInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type MediaAsset = {
  __typename?: 'MediaAsset';
  altText: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  creator?: Maybe<Scalars['String']['output']>;
  height: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  license?: Maybe<Scalars['String']['output']>;
  mimeType: Scalars['String']['output'];
  originalFileName: Scalars['String']['output'];
  publicUrl: Scalars['String']['output'];
  sizeBytes: Scalars['Int']['output'];
  sourceUrl?: Maybe<Scalars['String']['output']>;
  status: MediaStatus;
  storageKey: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  width: Scalars['Int']['output'];
};

export type MediaAssetPage = {
  __typename?: 'MediaAssetPage';
  items: Array<MediaAsset>;
  totalCount: Scalars['Int']['output'];
};

export enum MediaStatus {
  Deleting = 'DELETING',
  Failed = 'FAILED',
  Pending = 'PENDING',
  Ready = 'READY'
}

export type MediaUploadTicket = {
  __typename?: 'MediaUploadTicket';
  expiresAt: Scalars['DateTime']['output'];
  headers: Array<UploadHeader>;
  mediaAssetId: Scalars['ID']['output'];
  publicUrl: Scalars['String']['output'];
  uploadUrl: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  completeMediaUpload: MediaAsset;
  createExperiment: CreativeExperiment;
  createHobby: Hobby;
  createMediaUpload: MediaUploadTicket;
  createPreviewGrant: PreviewGrant;
  createProject: Project;
  createTechnologyGroup: TechnologyGroup;
  deleteExperiment: Scalars['Boolean']['output'];
  deleteHobby: Scalars['Boolean']['output'];
  deleteMediaAsset: Scalars['Boolean']['output'];
  deleteProject: Scalars['Boolean']['output'];
  deleteTechnologyGroup: Scalars['Boolean']['output'];
  loginAdmin: AuthPayload;
  logoutAdmin: Scalars['Boolean']['output'];
  publishExperiment: CreativeExperiment;
  publishHobby: Hobby;
  publishProject: Project;
  publishTechnologyGroup: TechnologyGroup;
  reorderExperiments: Array<CreativeExperiment>;
  reorderHobbies: Array<Hobby>;
  reorderProjects: Array<Project>;
  reorderTechnologyGroups: Array<TechnologyGroup>;
  unpublishExperiment: CreativeExperiment;
  unpublishHobby: Hobby;
  unpublishProject: Project;
  unpublishTechnologyGroup: TechnologyGroup;
  updateExperiment: CreativeExperiment;
  updateHobby: Hobby;
  updateMediaAsset: MediaAsset;
  updateProfile: Profile;
  updateProject: Project;
  updateSection: SectionContent;
  updateSiteSettings: SiteSettings;
  updateTechnologyGroup: TechnologyGroup;
};


export type MutationCompleteMediaUploadArgs = {
  input: CompleteMediaUploadInput;
};


export type MutationCreateExperimentArgs = {
  input: CreateExperimentInput;
};


export type MutationCreateHobbyArgs = {
  input: CreateHobbyInput;
};


export type MutationCreateMediaUploadArgs = {
  input: CreateMediaUploadInput;
};


export type MutationCreatePreviewGrantArgs = {
  input: CreatePreviewGrantInput;
};


export type MutationCreateProjectArgs = {
  input: CreateProjectInput;
};


export type MutationCreateTechnologyGroupArgs = {
  input: CreateTechnologyGroupInput;
};


export type MutationDeleteExperimentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteHobbyArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteMediaAssetArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteProjectArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteTechnologyGroupArgs = {
  id: Scalars['ID']['input'];
};


export type MutationLoginAdminArgs = {
  input: LoginAdminInput;
};


export type MutationPublishExperimentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationPublishHobbyArgs = {
  id: Scalars['ID']['input'];
};


export type MutationPublishProjectArgs = {
  id: Scalars['ID']['input'];
};


export type MutationPublishTechnologyGroupArgs = {
  id: Scalars['ID']['input'];
};


export type MutationReorderExperimentsArgs = {
  experimentIds: Array<Scalars['ID']['input']>;
};


export type MutationReorderHobbiesArgs = {
  hobbyIds: Array<Scalars['ID']['input']>;
};


export type MutationReorderProjectsArgs = {
  projectIds: Array<Scalars['ID']['input']>;
};


export type MutationReorderTechnologyGroupsArgs = {
  groupIds: Array<Scalars['ID']['input']>;
};


export type MutationUnpublishExperimentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUnpublishHobbyArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUnpublishProjectArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUnpublishTechnologyGroupArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateExperimentArgs = {
  input: UpdateExperimentInput;
};


export type MutationUpdateHobbyArgs = {
  input: UpdateHobbyInput;
};


export type MutationUpdateMediaAssetArgs = {
  input: UpdateMediaAssetInput;
};


export type MutationUpdateProfileArgs = {
  input: UpdateProfileInput;
};


export type MutationUpdateProjectArgs = {
  input: UpdateProjectInput;
};


export type MutationUpdateSectionArgs = {
  input: UpdateSectionInput;
  key: SectionKey;
};


export type MutationUpdateSiteSettingsArgs = {
  input: UpdateSiteSettingsInput;
};


export type MutationUpdateTechnologyGroupArgs = {
  input: UpdateTechnologyGroupInput;
};

export type NavigationItem = {
  __typename?: 'NavigationItem';
  chapter: Scalars['String']['output'];
  description: Scalars['String']['output'];
  href: Scalars['String']['output'];
  label: Scalars['String']['output'];
  sectionKey: SectionKey;
};

export type Portfolio = {
  __typename?: 'Portfolio';
  experiments: Array<CreativeExperiment>;
  hobbies: Array<Hobby>;
  navigation: Array<NavigationItem>;
  profile: Profile;
  projects: Array<Project>;
  sectionNavigation: Array<SectionNavigationItem>;
  sections: Array<SectionContent>;
  site: SiteSettings;
  technologyGroups: Array<TechnologyGroup>;
};

export type PreviewGrant = {
  __typename?: 'PreviewGrant';
  contentId?: Maybe<Scalars['String']['output']>;
  expiresAt: Scalars['DateTime']['output'];
  scope: PreviewScope;
  token: Scalars['String']['output'];
};

export enum PreviewScope {
  Portfolio = 'PORTFOLIO',
  Project = 'PROJECT'
}

export type Profile = {
  __typename?: 'Profile';
  availability: Scalars['String']['output'];
  biography: Scalars['String']['output'];
  disciplines: Array<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  email: Scalars['String']['output'];
  heroAccentLine: Scalars['String']['output'];
  heroFirstLine: Scalars['String']['output'];
  heroImage: ImageAsset;
  heroIntroduction: Scalars['String']['output'];
  heroSecondLine: Scalars['String']['output'];
  location: Scalars['String']['output'];
  practiceYear: Scalars['Int']['output'];
  socialLinks: Array<SocialLink>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  wordmark: Scalars['String']['output'];
};

export type Project = {
  __typename?: 'Project';
  approach: Scalars['String']['output'];
  category: Scalars['String']['output'];
  challenge: Scalars['String']['output'];
  coverImage: ImageAsset;
  createdAt: Scalars['DateTime']['output'];
  gallery: Array<ProjectGalleryImage>;
  id: Scalars['ID']['output'];
  isFeatured: Scalars['Boolean']['output'];
  liveUrl?: Maybe<Scalars['String']['output']>;
  outcome: Scalars['String']['output'];
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  role: Scalars['String']['output'];
  seoDescription?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  services: Array<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  sortOrder: Scalars['Int']['output'];
  sourceUrl?: Maybe<Scalars['String']['output']>;
  status: PublishStatus;
  summary: Scalars['String']['output'];
  technologies: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  year: Scalars['Int']['output'];
};

export type ProjectGalleryImage = {
  __typename?: 'ProjectGalleryImage';
  altText?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  media: ImageAsset;
  sortOrder: Scalars['Int']['output'];
};

export type ProjectPage = {
  __typename?: 'ProjectPage';
  nextProject?: Maybe<Project>;
  project: Project;
};

export type ProjectRoute = {
  __typename?: 'ProjectRoute';
  slug: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export enum PublishStatus {
  Draft = 'DRAFT',
  Published = 'PUBLISHED'
}

export type Query = {
  __typename?: 'Query';
  adminMediaAssets: MediaAssetPage;
  adminPortfolio: Portfolio;
  me?: Maybe<AdminUser>;
  portfolio: Portfolio;
  previewPortfolio: Portfolio;
  previewProject?: Maybe<ProjectPage>;
  projectPage?: Maybe<ProjectPage>;
  projectRoutes: Array<ProjectRoute>;
  siteShell: SiteShell;
};


export type QueryAdminMediaAssetsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryPreviewPortfolioArgs = {
  token: Scalars['String']['input'];
};


export type QueryPreviewProjectArgs = {
  slug: Scalars['String']['input'];
  token: Scalars['String']['input'];
};


export type QueryProjectPageArgs = {
  slug: Scalars['String']['input'];
};

export type SectionContent = {
  __typename?: 'SectionContent';
  accentTitle: Scalars['String']['output'];
  artworkLabel: Scalars['String']['output'];
  artworkText: Scalars['String']['output'];
  chapter: Scalars['String']['output'];
  description: Scalars['String']['output'];
  eyebrow: Scalars['String']['output'];
  footerText: Scalars['String']['output'];
  key: SectionKey;
  navigationDescription: Scalars['String']['output'];
  navigationLabel: Scalars['String']['output'];
  primaryActionHref: Scalars['String']['output'];
  primaryActionLabel: Scalars['String']['output'];
  primaryNavPosition?: Maybe<Scalars['Int']['output']>;
  secondaryActionHref: Scalars['String']['output'];
  secondaryActionLabel: Scalars['String']['output'];
  secondaryText: Scalars['String']['output'];
  secondaryTitle: Scalars['String']['output'];
  sectionNavigationDescription: Scalars['String']['output'];
  sectionNavigationLabel: Scalars['String']['output'];
  showInPrimaryNav: Scalars['Boolean']['output'];
  supportingText: Scalars['String']['output'];
  supportingTitle: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export enum SectionKey {
  About = 'ABOUT',
  Contact = 'CONTACT',
  Expertise = 'EXPERTISE',
  Lab = 'LAB',
  Life = 'LIFE',
  Top = 'TOP',
  Work = 'WORK'
}

export type SectionNavigationItem = {
  __typename?: 'SectionNavigationItem';
  chapter: Scalars['String']['output'];
  description: Scalars['String']['output'];
  href: Scalars['String']['output'];
  label: Scalars['String']['output'];
  sectionKey: SectionKey;
};

export type SiteSettings = {
  __typename?: 'SiteSettings';
  defaultTitle: Scalars['String']['output'];
  description: Scalars['String']['output'];
  openGraphDescription: Scalars['String']['output'];
  openGraphTitle: Scalars['String']['output'];
  siteName: Scalars['String']['output'];
  titleTemplate: Scalars['String']['output'];
  twitterDescription: Scalars['String']['output'];
  twitterTitle: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type SiteShell = {
  __typename?: 'SiteShell';
  navigation: Array<NavigationItem>;
  profile: Profile;
  sectionNavigation: Array<SectionNavigationItem>;
  site: SiteSettings;
};

export type SocialLink = {
  __typename?: 'SocialLink';
  href: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  sortOrder: Scalars['Int']['output'];
};

export type SocialLinkInput = {
  href: Scalars['String']['input'];
  label: Scalars['String']['input'];
};

export type TechnologyGroup = {
  __typename?: 'TechnologyGroup';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  slug: Scalars['String']['output'];
  sortOrder: Scalars['Int']['output'];
  status: PublishStatus;
  technologies: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type UpdateExperimentInput = {
  category: Scalars['String']['input'];
  demoUrl?: InputMaybe<Scalars['String']['input']>;
  expectedUpdatedAt: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  imageId: Scalars['ID']['input'];
  slug: Scalars['String']['input'];
  sourceUrl?: InputMaybe<Scalars['String']['input']>;
  summary: Scalars['String']['input'];
  technologies: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  year: Scalars['Int']['input'];
};

export type UpdateHobbyInput = {
  description: Scalars['String']['input'];
  expectedUpdatedAt: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  imageId: Scalars['ID']['input'];
  slug: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type UpdateMediaAssetInput = {
  altText: Scalars['String']['input'];
  creator?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  license?: InputMaybe<Scalars['String']['input']>;
  sourceUrl?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateProfileInput = {
  availability: Scalars['String']['input'];
  biography: Scalars['String']['input'];
  disciplines: Array<Scalars['String']['input']>;
  displayName: Scalars['String']['input'];
  email: Scalars['String']['input'];
  heroAccentLine: Scalars['String']['input'];
  heroFirstLine: Scalars['String']['input'];
  heroImageId: Scalars['ID']['input'];
  heroIntroduction: Scalars['String']['input'];
  heroSecondLine: Scalars['String']['input'];
  location: Scalars['String']['input'];
  practiceYear: Scalars['Int']['input'];
  socialLinks: Array<SocialLinkInput>;
  title: Scalars['String']['input'];
  wordmark: Scalars['String']['input'];
};

export type UpdateProjectInput = {
  approach: Scalars['String']['input'];
  category: Scalars['String']['input'];
  challenge: Scalars['String']['input'];
  coverImageId: Scalars['ID']['input'];
  expectedUpdatedAt: Scalars['DateTime']['input'];
  gallery: Array<GalleryImageInput>;
  id: Scalars['ID']['input'];
  isFeatured: Scalars['Boolean']['input'];
  liveUrl?: InputMaybe<Scalars['String']['input']>;
  outcome: Scalars['String']['input'];
  role: Scalars['String']['input'];
  seoDescription?: InputMaybe<Scalars['String']['input']>;
  seoTitle?: InputMaybe<Scalars['String']['input']>;
  services: Array<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
  sourceUrl?: InputMaybe<Scalars['String']['input']>;
  summary: Scalars['String']['input'];
  technologies: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  year: Scalars['Int']['input'];
};

export type UpdateSectionInput = {
  accentTitle: Scalars['String']['input'];
  artworkLabel: Scalars['String']['input'];
  artworkText: Scalars['String']['input'];
  chapter: Scalars['String']['input'];
  description: Scalars['String']['input'];
  eyebrow: Scalars['String']['input'];
  footerText: Scalars['String']['input'];
  navigationDescription: Scalars['String']['input'];
  navigationLabel: Scalars['String']['input'];
  primaryActionHref: Scalars['String']['input'];
  primaryActionLabel: Scalars['String']['input'];
  primaryNavPosition?: InputMaybe<Scalars['Int']['input']>;
  secondaryActionHref: Scalars['String']['input'];
  secondaryActionLabel: Scalars['String']['input'];
  secondaryText: Scalars['String']['input'];
  secondaryTitle: Scalars['String']['input'];
  sectionNavigationDescription: Scalars['String']['input'];
  sectionNavigationLabel: Scalars['String']['input'];
  showInPrimaryNav: Scalars['Boolean']['input'];
  supportingText: Scalars['String']['input'];
  supportingTitle: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type UpdateSiteSettingsInput = {
  defaultTitle: Scalars['String']['input'];
  description: Scalars['String']['input'];
  openGraphDescription: Scalars['String']['input'];
  openGraphTitle: Scalars['String']['input'];
  siteName: Scalars['String']['input'];
  titleTemplate: Scalars['String']['input'];
  twitterDescription: Scalars['String']['input'];
  twitterTitle: Scalars['String']['input'];
};

export type UpdateTechnologyGroupInput = {
  description: Scalars['String']['input'];
  expectedUpdatedAt: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  slug: Scalars['String']['input'];
  technologies: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type UploadHeader = {
  __typename?: 'UploadHeader';
  name: Scalars['String']['output'];
  value: Scalars['String']['output'];
};
