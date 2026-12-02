import { GraphQLClient, RequestOptions } from 'graphql-request';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { __typename?: 'Query', me?: { __typename?: 'AdminUser', id: string, email: string } | null };

export type LoginAdminMutationVariables = Exact<{
  input: LoginAdminInput;
}>;


export type LoginAdminMutation = { __typename?: 'Mutation', loginAdmin: { __typename?: 'AuthPayload', token: string, expiresAt: any, user: { __typename?: 'AdminUser', id: string, email: string } } };

export type LogoutAdminMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutAdminMutation = { __typename?: 'Mutation', logoutAdmin: boolean };

export type CreateMediaUploadMutationVariables = Exact<{
  input: CreateMediaUploadInput;
}>;


export type CreateMediaUploadMutation = { __typename?: 'Mutation', createMediaUpload: { __typename?: 'MediaUploadTicket', mediaAssetId: string, uploadUrl: string, publicUrl: string, expiresAt: any, headers: Array<{ __typename?: 'UploadHeader', name: string, value: string }> } };

export type CompleteMediaUploadMutationVariables = Exact<{
  input: CompleteMediaUploadInput;
}>;


export type CompleteMediaUploadMutation = { __typename?: 'Mutation', completeMediaUpload: { __typename?: 'MediaAsset', id: string, storageKey: string, publicUrl: string, originalFileName: string, mimeType: string, sizeBytes: number, width: number, height: number, altText: string, creator?: string | null, sourceUrl?: string | null, license?: string | null, status: MediaStatus, createdAt: any, updatedAt: any } };

export type UpdateMediaAssetMutationVariables = Exact<{
  input: UpdateMediaAssetInput;
}>;


export type UpdateMediaAssetMutation = { __typename?: 'Mutation', updateMediaAsset: { __typename?: 'MediaAsset', id: string, storageKey: string, publicUrl: string, originalFileName: string, mimeType: string, sizeBytes: number, width: number, height: number, altText: string, creator?: string | null, sourceUrl?: string | null, license?: string | null, status: MediaStatus, createdAt: any, updatedAt: any } };

export type DeleteMediaAssetMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteMediaAssetMutation = { __typename?: 'Mutation', deleteMediaAsset: boolean };

export type CreatePreviewGrantMutationVariables = Exact<{
  input: CreatePreviewGrantInput;
}>;


export type CreatePreviewGrantMutation = { __typename?: 'Mutation', createPreviewGrant: { __typename?: 'PreviewGrant', token: string, expiresAt: any, scope: PreviewScope, contentId?: string | null } };

export type UpdateProfileMutationVariables = Exact<{
  input: UpdateProfileInput;
}>;


export type UpdateProfileMutation = { __typename?: 'Mutation', updateProfile: { __typename?: 'Profile', displayName: string, wordmark: string, title: string, location: string, availability: string, email: string, practiceYear: number, heroFirstLine: string, heroSecondLine: string, heroAccentLine: string, heroIntroduction: string, biography: string, disciplines: Array<string>, updatedAt: any, heroImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, socialLinks: Array<{ __typename?: 'SocialLink', id: string, label: string, href: string, sortOrder: number }> } };

export type UpdateSiteSettingsMutationVariables = Exact<{
  input: UpdateSiteSettingsInput;
}>;


export type UpdateSiteSettingsMutation = { __typename?: 'Mutation', updateSiteSettings: { __typename?: 'SiteSettings', defaultTitle: string, titleTemplate: string, description: string, siteName: string, openGraphTitle: string, openGraphDescription: string, twitterTitle: string, twitterDescription: string, updatedAt: any } };

export type UpdateSectionMutationVariables = Exact<{
  key: SectionKey;
  input: UpdateSectionInput;
}>;


export type UpdateSectionMutation = { __typename?: 'Mutation', updateSection: { __typename?: 'SectionContent', key: SectionKey, chapter: string, navigationLabel: string, navigationDescription: string, sectionNavigationLabel: string, sectionNavigationDescription: string, showInPrimaryNav: boolean, primaryNavPosition?: number | null, eyebrow: string, title: string, accentTitle: string, description: string, supportingTitle: string, supportingText: string, secondaryTitle: string, secondaryText: string, primaryActionLabel: string, primaryActionHref: string, secondaryActionLabel: string, secondaryActionHref: string, artworkLabel: string, artworkText: string, footerText: string, updatedAt: any } };

export type CreateProjectMutationVariables = Exact<{
  input: CreateProjectInput;
}>;


export type CreateProjectMutation = { __typename?: 'Mutation', createProject: { __typename?: 'Project', id: string, slug: string, title: string, year: number, category: string, summary: string, role: string, services: Array<string>, technologies: Array<string>, challenge: string, approach: string, outcome: string, liveUrl?: string | null, sourceUrl?: string | null, seoTitle?: string | null, seoDescription?: string | null, isFeatured: boolean, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, coverImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, gallery: Array<{ __typename?: 'ProjectGalleryImage', id: string, altText?: string | null, sortOrder: number, media: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> } };

export type UpdateProjectMutationVariables = Exact<{
  input: UpdateProjectInput;
}>;


export type UpdateProjectMutation = { __typename?: 'Mutation', updateProject: { __typename?: 'Project', id: string, slug: string, title: string, year: number, category: string, summary: string, role: string, services: Array<string>, technologies: Array<string>, challenge: string, approach: string, outcome: string, liveUrl?: string | null, sourceUrl?: string | null, seoTitle?: string | null, seoDescription?: string | null, isFeatured: boolean, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, coverImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, gallery: Array<{ __typename?: 'ProjectGalleryImage', id: string, altText?: string | null, sortOrder: number, media: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> } };

export type PublishProjectMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type PublishProjectMutation = { __typename?: 'Mutation', publishProject: { __typename?: 'Project', id: string, slug: string, title: string, year: number, category: string, summary: string, role: string, services: Array<string>, technologies: Array<string>, challenge: string, approach: string, outcome: string, liveUrl?: string | null, sourceUrl?: string | null, seoTitle?: string | null, seoDescription?: string | null, isFeatured: boolean, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, coverImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, gallery: Array<{ __typename?: 'ProjectGalleryImage', id: string, altText?: string | null, sortOrder: number, media: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> } };

export type UnpublishProjectMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type UnpublishProjectMutation = { __typename?: 'Mutation', unpublishProject: { __typename?: 'Project', id: string, slug: string, title: string, year: number, category: string, summary: string, role: string, services: Array<string>, technologies: Array<string>, challenge: string, approach: string, outcome: string, liveUrl?: string | null, sourceUrl?: string | null, seoTitle?: string | null, seoDescription?: string | null, isFeatured: boolean, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, coverImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, gallery: Array<{ __typename?: 'ProjectGalleryImage', id: string, altText?: string | null, sortOrder: number, media: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> } };

export type DeleteProjectMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteProjectMutation = { __typename?: 'Mutation', deleteProject: boolean };

export type CreateExperimentMutationVariables = Exact<{
  input: CreateExperimentInput;
}>;


export type CreateExperimentMutation = { __typename?: 'Mutation', createExperiment: { __typename?: 'CreativeExperiment', id: string, slug: string, title: string, category: string, year: number, summary: string, technologies: Array<string>, demoUrl?: string | null, sourceUrl?: string | null, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type UpdateExperimentMutationVariables = Exact<{
  input: UpdateExperimentInput;
}>;


export type UpdateExperimentMutation = { __typename?: 'Mutation', updateExperiment: { __typename?: 'CreativeExperiment', id: string, slug: string, title: string, category: string, year: number, summary: string, technologies: Array<string>, demoUrl?: string | null, sourceUrl?: string | null, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type PublishExperimentMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type PublishExperimentMutation = { __typename?: 'Mutation', publishExperiment: { __typename?: 'CreativeExperiment', id: string, slug: string, title: string, category: string, year: number, summary: string, technologies: Array<string>, demoUrl?: string | null, sourceUrl?: string | null, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type UnpublishExperimentMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type UnpublishExperimentMutation = { __typename?: 'Mutation', unpublishExperiment: { __typename?: 'CreativeExperiment', id: string, slug: string, title: string, category: string, year: number, summary: string, technologies: Array<string>, demoUrl?: string | null, sourceUrl?: string | null, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type DeleteExperimentMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteExperimentMutation = { __typename?: 'Mutation', deleteExperiment: boolean };

export type CreateTechnologyGroupMutationVariables = Exact<{
  input: CreateTechnologyGroupInput;
}>;


export type CreateTechnologyGroupMutation = { __typename?: 'Mutation', createTechnologyGroup: { __typename?: 'TechnologyGroup', id: string, slug: string, title: string, description: string, technologies: Array<string>, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any } };

export type UpdateTechnologyGroupMutationVariables = Exact<{
  input: UpdateTechnologyGroupInput;
}>;


export type UpdateTechnologyGroupMutation = { __typename?: 'Mutation', updateTechnologyGroup: { __typename?: 'TechnologyGroup', id: string, slug: string, title: string, description: string, technologies: Array<string>, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any } };

export type PublishTechnologyGroupMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type PublishTechnologyGroupMutation = { __typename?: 'Mutation', publishTechnologyGroup: { __typename?: 'TechnologyGroup', id: string, slug: string, title: string, description: string, technologies: Array<string>, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any } };

export type UnpublishTechnologyGroupMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type UnpublishTechnologyGroupMutation = { __typename?: 'Mutation', unpublishTechnologyGroup: { __typename?: 'TechnologyGroup', id: string, slug: string, title: string, description: string, technologies: Array<string>, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any } };

export type DeleteTechnologyGroupMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteTechnologyGroupMutation = { __typename?: 'Mutation', deleteTechnologyGroup: boolean };

export type CreateHobbyMutationVariables = Exact<{
  input: CreateHobbyInput;
}>;


export type CreateHobbyMutation = { __typename?: 'Mutation', createHobby: { __typename?: 'Hobby', id: string, slug: string, title: string, description: string, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type UpdateHobbyMutationVariables = Exact<{
  input: UpdateHobbyInput;
}>;


export type UpdateHobbyMutation = { __typename?: 'Mutation', updateHobby: { __typename?: 'Hobby', id: string, slug: string, title: string, description: string, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type PublishHobbyMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type PublishHobbyMutation = { __typename?: 'Mutation', publishHobby: { __typename?: 'Hobby', id: string, slug: string, title: string, description: string, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type UnpublishHobbyMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type UnpublishHobbyMutation = { __typename?: 'Mutation', unpublishHobby: { __typename?: 'Hobby', id: string, slug: string, title: string, description: string, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } } };

export type DeleteHobbyMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteHobbyMutation = { __typename?: 'Mutation', deleteHobby: boolean };

export type ImageFieldsFragment = { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number };

export type SiteFieldsFragment = { __typename?: 'SiteSettings', defaultTitle: string, titleTemplate: string, description: string, siteName: string, openGraphTitle: string, openGraphDescription: string, twitterTitle: string, twitterDescription: string, updatedAt: any };

export type ProfileFieldsFragment = { __typename?: 'Profile', displayName: string, wordmark: string, title: string, location: string, availability: string, email: string, practiceYear: number, heroFirstLine: string, heroSecondLine: string, heroAccentLine: string, heroIntroduction: string, biography: string, disciplines: Array<string>, updatedAt: any, heroImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, socialLinks: Array<{ __typename?: 'SocialLink', id: string, label: string, href: string, sortOrder: number }> };

export type SectionFieldsFragment = { __typename?: 'SectionContent', key: SectionKey, chapter: string, navigationLabel: string, navigationDescription: string, sectionNavigationLabel: string, sectionNavigationDescription: string, showInPrimaryNav: boolean, primaryNavPosition?: number | null, eyebrow: string, title: string, accentTitle: string, description: string, supportingTitle: string, supportingText: string, secondaryTitle: string, secondaryText: string, primaryActionLabel: string, primaryActionHref: string, secondaryActionLabel: string, secondaryActionHref: string, artworkLabel: string, artworkText: string, footerText: string, updatedAt: any };

export type ProjectFieldsFragment = { __typename?: 'Project', id: string, slug: string, title: string, year: number, category: string, summary: string, role: string, services: Array<string>, technologies: Array<string>, challenge: string, approach: string, outcome: string, liveUrl?: string | null, sourceUrl?: string | null, seoTitle?: string | null, seoDescription?: string | null, isFeatured: boolean, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, coverImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, gallery: Array<{ __typename?: 'ProjectGalleryImage', id: string, altText?: string | null, sortOrder: number, media: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> };

export type ExperimentFieldsFragment = { __typename?: 'CreativeExperiment', id: string, slug: string, title: string, category: string, year: number, summary: string, technologies: Array<string>, demoUrl?: string | null, sourceUrl?: string | null, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } };

export type TechnologyGroupFieldsFragment = { __typename?: 'TechnologyGroup', id: string, slug: string, title: string, description: string, technologies: Array<string>, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any };

export type HobbyFieldsFragment = { __typename?: 'Hobby', id: string, slug: string, title: string, description: string, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } };

export type MediaFieldsFragment = { __typename?: 'MediaAsset', id: string, storageKey: string, publicUrl: string, originalFileName: string, mimeType: string, sizeBytes: number, width: number, height: number, altText: string, creator?: string | null, sourceUrl?: string | null, license?: string | null, status: MediaStatus, createdAt: any, updatedAt: any };

export type AdminPortfolioQueryVariables = Exact<{ [key: string]: never; }>;


export type AdminPortfolioQuery = { __typename?: 'Query', adminPortfolio: { __typename?: 'Portfolio', site: { __typename?: 'SiteSettings', defaultTitle: string, titleTemplate: string, description: string, siteName: string, openGraphTitle: string, openGraphDescription: string, twitterTitle: string, twitterDescription: string, updatedAt: any }, profile: { __typename?: 'Profile', displayName: string, wordmark: string, title: string, location: string, availability: string, email: string, practiceYear: number, heroFirstLine: string, heroSecondLine: string, heroAccentLine: string, heroIntroduction: string, biography: string, disciplines: Array<string>, updatedAt: any, heroImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, socialLinks: Array<{ __typename?: 'SocialLink', id: string, label: string, href: string, sortOrder: number }> }, sections: Array<{ __typename?: 'SectionContent', key: SectionKey, chapter: string, navigationLabel: string, navigationDescription: string, sectionNavigationLabel: string, sectionNavigationDescription: string, showInPrimaryNav: boolean, primaryNavPosition?: number | null, eyebrow: string, title: string, accentTitle: string, description: string, supportingTitle: string, supportingText: string, secondaryTitle: string, secondaryText: string, primaryActionLabel: string, primaryActionHref: string, secondaryActionLabel: string, secondaryActionHref: string, artworkLabel: string, artworkText: string, footerText: string, updatedAt: any }>, navigation: Array<{ __typename?: 'NavigationItem', label: string, href: string, sectionKey: SectionKey, chapter: string, description: string }>, sectionNavigation: Array<{ __typename?: 'SectionNavigationItem', label: string, href: string, sectionKey: SectionKey, chapter: string, description: string }>, projects: Array<{ __typename?: 'Project', id: string, slug: string, title: string, year: number, category: string, summary: string, role: string, services: Array<string>, technologies: Array<string>, challenge: string, approach: string, outcome: string, liveUrl?: string | null, sourceUrl?: string | null, seoTitle?: string | null, seoDescription?: string | null, isFeatured: boolean, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, coverImage: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number }, gallery: Array<{ __typename?: 'ProjectGalleryImage', id: string, altText?: string | null, sortOrder: number, media: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> }>, experiments: Array<{ __typename?: 'CreativeExperiment', id: string, slug: string, title: string, category: string, year: number, summary: string, technologies: Array<string>, demoUrl?: string | null, sourceUrl?: string | null, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }>, technologyGroups: Array<{ __typename?: 'TechnologyGroup', id: string, slug: string, title: string, description: string, technologies: Array<string>, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any }>, hobbies: Array<{ __typename?: 'Hobby', id: string, slug: string, title: string, description: string, status: PublishStatus, publishedAt?: any | null, sortOrder: number, updatedAt: any, image: { __typename?: 'ImageAsset', id: string, url: string, alt: string, width: number, height: number } }> } };

export type AdminMediaAssetsQueryVariables = Exact<{
  search?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type AdminMediaAssetsQuery = { __typename?: 'Query', adminMediaAssets: { __typename?: 'MediaAssetPage', totalCount: number, items: Array<{ __typename?: 'MediaAsset', id: string, storageKey: string, publicUrl: string, originalFileName: string, mimeType: string, sizeBytes: number, width: number, height: number, altText: string, creator?: string | null, sourceUrl?: string | null, license?: string | null, status: MediaStatus, createdAt: any, updatedAt: any }> } };

export type ReorderProjectsMutationVariables = Exact<{
  projectIds: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;


export type ReorderProjectsMutation = { __typename?: 'Mutation', reorderProjects: Array<{ __typename?: 'Project', id: string, sortOrder: number }> };

export type ReorderExperimentsMutationVariables = Exact<{
  experimentIds: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;


export type ReorderExperimentsMutation = { __typename?: 'Mutation', reorderExperiments: Array<{ __typename?: 'CreativeExperiment', id: string, sortOrder: number }> };

export type ReorderTechnologyGroupsMutationVariables = Exact<{
  groupIds: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;


export type ReorderTechnologyGroupsMutation = { __typename?: 'Mutation', reorderTechnologyGroups: Array<{ __typename?: 'TechnologyGroup', id: string, sortOrder: number }> };

export type ReorderHobbiesMutationVariables = Exact<{
  hobbyIds: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;


export type ReorderHobbiesMutation = { __typename?: 'Mutation', reorderHobbies: Array<{ __typename?: 'Hobby', id: string, sortOrder: number }> };

export const SiteFieldsFragmentDoc = `
    fragment SiteFields on SiteSettings {
  defaultTitle
  titleTemplate
  description
  siteName
  openGraphTitle
  openGraphDescription
  twitterTitle
  twitterDescription
  updatedAt
}
    `;
export const ImageFieldsFragmentDoc = `
    fragment ImageFields on ImageAsset {
  id
  url
  alt
  width
  height
}
    `;
export const ProfileFieldsFragmentDoc = `
    fragment ProfileFields on Profile {
  displayName
  wordmark
  title
  location
  availability
  email
  practiceYear
  heroFirstLine
  heroSecondLine
  heroAccentLine
  heroIntroduction
  biography
  disciplines
  heroImage {
    ...ImageFields
  }
  socialLinks {
    id
    label
    href
    sortOrder
  }
  updatedAt
}
    `;
export const SectionFieldsFragmentDoc = `
    fragment SectionFields on SectionContent {
  key
  chapter
  navigationLabel
  navigationDescription
  sectionNavigationLabel
  sectionNavigationDescription
  showInPrimaryNav
  primaryNavPosition
  eyebrow
  title
  accentTitle
  description
  supportingTitle
  supportingText
  secondaryTitle
  secondaryText
  primaryActionLabel
  primaryActionHref
  secondaryActionLabel
  secondaryActionHref
  artworkLabel
  artworkText
  footerText
  updatedAt
}
    `;
export const ProjectFieldsFragmentDoc = `
    fragment ProjectFields on Project {
  id
  slug
  title
  year
  category
  summary
  role
  services
  technologies
  coverImage {
    ...ImageFields
  }
  gallery {
    id
    altText
    sortOrder
    media {
      ...ImageFields
    }
  }
  challenge
  approach
  outcome
  liveUrl
  sourceUrl
  seoTitle
  seoDescription
  isFeatured
  status
  publishedAt
  sortOrder
  updatedAt
}
    `;
export const ExperimentFieldsFragmentDoc = `
    fragment ExperimentFields on CreativeExperiment {
  id
  slug
  title
  category
  year
  summary
  technologies
  image {
    ...ImageFields
  }
  demoUrl
  sourceUrl
  status
  publishedAt
  sortOrder
  updatedAt
}
    `;
export const TechnologyGroupFieldsFragmentDoc = `
    fragment TechnologyGroupFields on TechnologyGroup {
  id
  slug
  title
  description
  technologies
  status
  publishedAt
  sortOrder
  updatedAt
}
    `;
export const HobbyFieldsFragmentDoc = `
    fragment HobbyFields on Hobby {
  id
  slug
  title
  description
  image {
    ...ImageFields
  }
  status
  publishedAt
  sortOrder
  updatedAt
}
    `;
export const MediaFieldsFragmentDoc = `
    fragment MediaFields on MediaAsset {
  id
  storageKey
  publicUrl
  originalFileName
  mimeType
  sizeBytes
  width
  height
  altText
  creator
  sourceUrl
  license
  status
  createdAt
  updatedAt
}
    `;
export const MeDocument = `
    query Me {
  me {
    id
    email
  }
}
    `;
export const LoginAdminDocument = `
    mutation LoginAdmin($input: LoginAdminInput!) {
  loginAdmin(input: $input) {
    token
    expiresAt
    user {
      id
      email
    }
  }
}
    `;
export const LogoutAdminDocument = `
    mutation LogoutAdmin {
  logoutAdmin
}
    `;
export const CreateMediaUploadDocument = `
    mutation CreateMediaUpload($input: CreateMediaUploadInput!) {
  createMediaUpload(input: $input) {
    mediaAssetId
    uploadUrl
    publicUrl
    headers {
      name
      value
    }
    expiresAt
  }
}
    `;
export const CompleteMediaUploadDocument = `
    mutation CompleteMediaUpload($input: CompleteMediaUploadInput!) {
  completeMediaUpload(input: $input) {
    ...MediaFields
  }
}
    ${MediaFieldsFragmentDoc}`;
export const UpdateMediaAssetDocument = `
    mutation UpdateMediaAsset($input: UpdateMediaAssetInput!) {
  updateMediaAsset(input: $input) {
    ...MediaFields
  }
}
    ${MediaFieldsFragmentDoc}`;
export const DeleteMediaAssetDocument = `
    mutation DeleteMediaAsset($id: ID!) {
  deleteMediaAsset(id: $id)
}
    `;
export const CreatePreviewGrantDocument = `
    mutation CreatePreviewGrant($input: CreatePreviewGrantInput!) {
  createPreviewGrant(input: $input) {
    token
    expiresAt
    scope
    contentId
  }
}
    `;
export const UpdateProfileDocument = `
    mutation UpdateProfile($input: UpdateProfileInput!) {
  updateProfile(input: $input) {
    ...ProfileFields
  }
}
    ${ProfileFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UpdateSiteSettingsDocument = `
    mutation UpdateSiteSettings($input: UpdateSiteSettingsInput!) {
  updateSiteSettings(input: $input) {
    ...SiteFields
  }
}
    ${SiteFieldsFragmentDoc}`;
export const UpdateSectionDocument = `
    mutation UpdateSection($key: SectionKey!, $input: UpdateSectionInput!) {
  updateSection(key: $key, input: $input) {
    ...SectionFields
  }
}
    ${SectionFieldsFragmentDoc}`;
export const CreateProjectDocument = `
    mutation CreateProject($input: CreateProjectInput!) {
  createProject(input: $input) {
    ...ProjectFields
  }
}
    ${ProjectFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UpdateProjectDocument = `
    mutation UpdateProject($input: UpdateProjectInput!) {
  updateProject(input: $input) {
    ...ProjectFields
  }
}
    ${ProjectFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const PublishProjectDocument = `
    mutation PublishProject($id: ID!) {
  publishProject(id: $id) {
    ...ProjectFields
  }
}
    ${ProjectFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UnpublishProjectDocument = `
    mutation UnpublishProject($id: ID!) {
  unpublishProject(id: $id) {
    ...ProjectFields
  }
}
    ${ProjectFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const DeleteProjectDocument = `
    mutation DeleteProject($id: ID!) {
  deleteProject(id: $id)
}
    `;
export const CreateExperimentDocument = `
    mutation CreateExperiment($input: CreateExperimentInput!) {
  createExperiment(input: $input) {
    ...ExperimentFields
  }
}
    ${ExperimentFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UpdateExperimentDocument = `
    mutation UpdateExperiment($input: UpdateExperimentInput!) {
  updateExperiment(input: $input) {
    ...ExperimentFields
  }
}
    ${ExperimentFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const PublishExperimentDocument = `
    mutation PublishExperiment($id: ID!) {
  publishExperiment(id: $id) {
    ...ExperimentFields
  }
}
    ${ExperimentFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UnpublishExperimentDocument = `
    mutation UnpublishExperiment($id: ID!) {
  unpublishExperiment(id: $id) {
    ...ExperimentFields
  }
}
    ${ExperimentFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const DeleteExperimentDocument = `
    mutation DeleteExperiment($id: ID!) {
  deleteExperiment(id: $id)
}
    `;
export const CreateTechnologyGroupDocument = `
    mutation CreateTechnologyGroup($input: CreateTechnologyGroupInput!) {
  createTechnologyGroup(input: $input) {
    ...TechnologyGroupFields
  }
}
    ${TechnologyGroupFieldsFragmentDoc}`;
export const UpdateTechnologyGroupDocument = `
    mutation UpdateTechnologyGroup($input: UpdateTechnologyGroupInput!) {
  updateTechnologyGroup(input: $input) {
    ...TechnologyGroupFields
  }
}
    ${TechnologyGroupFieldsFragmentDoc}`;
export const PublishTechnologyGroupDocument = `
    mutation PublishTechnologyGroup($id: ID!) {
  publishTechnologyGroup(id: $id) {
    ...TechnologyGroupFields
  }
}
    ${TechnologyGroupFieldsFragmentDoc}`;
export const UnpublishTechnologyGroupDocument = `
    mutation UnpublishTechnologyGroup($id: ID!) {
  unpublishTechnologyGroup(id: $id) {
    ...TechnologyGroupFields
  }
}
    ${TechnologyGroupFieldsFragmentDoc}`;
export const DeleteTechnologyGroupDocument = `
    mutation DeleteTechnologyGroup($id: ID!) {
  deleteTechnologyGroup(id: $id)
}
    `;
export const CreateHobbyDocument = `
    mutation CreateHobby($input: CreateHobbyInput!) {
  createHobby(input: $input) {
    ...HobbyFields
  }
}
    ${HobbyFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UpdateHobbyDocument = `
    mutation UpdateHobby($input: UpdateHobbyInput!) {
  updateHobby(input: $input) {
    ...HobbyFields
  }
}
    ${HobbyFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const PublishHobbyDocument = `
    mutation PublishHobby($id: ID!) {
  publishHobby(id: $id) {
    ...HobbyFields
  }
}
    ${HobbyFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const UnpublishHobbyDocument = `
    mutation UnpublishHobby($id: ID!) {
  unpublishHobby(id: $id) {
    ...HobbyFields
  }
}
    ${HobbyFieldsFragmentDoc}
${ImageFieldsFragmentDoc}`;
export const DeleteHobbyDocument = `
    mutation DeleteHobby($id: ID!) {
  deleteHobby(id: $id)
}
    `;
export const AdminPortfolioDocument = `
    query AdminPortfolio {
  adminPortfolio {
    site {
      ...SiteFields
    }
    profile {
      ...ProfileFields
    }
    sections {
      ...SectionFields
    }
    navigation {
      label
      href
      sectionKey
      chapter
      description
    }
    sectionNavigation {
      label
      href
      sectionKey
      chapter
      description
    }
    projects {
      ...ProjectFields
    }
    experiments {
      ...ExperimentFields
    }
    technologyGroups {
      ...TechnologyGroupFields
    }
    hobbies {
      ...HobbyFields
    }
  }
}
    ${SiteFieldsFragmentDoc}
${ProfileFieldsFragmentDoc}
${ImageFieldsFragmentDoc}
${SectionFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ExperimentFieldsFragmentDoc}
${TechnologyGroupFieldsFragmentDoc}
${HobbyFieldsFragmentDoc}`;
export const AdminMediaAssetsDocument = `
    query AdminMediaAssets($search: String, $first: Int, $offset: Int) {
  adminMediaAssets(search: $search, first: $first, offset: $offset) {
    items {
      ...MediaFields
    }
    totalCount
  }
}
    ${MediaFieldsFragmentDoc}`;
export const ReorderProjectsDocument = `
    mutation ReorderProjects($projectIds: [ID!]!) {
  reorderProjects(projectIds: $projectIds) {
    id
    sortOrder
  }
}
    `;
export const ReorderExperimentsDocument = `
    mutation ReorderExperiments($experimentIds: [ID!]!) {
  reorderExperiments(experimentIds: $experimentIds) {
    id
    sortOrder
  }
}
    `;
export const ReorderTechnologyGroupsDocument = `
    mutation ReorderTechnologyGroups($groupIds: [ID!]!) {
  reorderTechnologyGroups(groupIds: $groupIds) {
    id
    sortOrder
  }
}
    `;
export const ReorderHobbiesDocument = `
    mutation ReorderHobbies($hobbyIds: [ID!]!) {
  reorderHobbies(hobbyIds: $hobbyIds) {
    id
    sortOrder
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    Me(variables?: MeQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MeQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<MeQuery>({ document: MeDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Me', 'query', variables);
    },
    LoginAdmin(variables: LoginAdminMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<LoginAdminMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<LoginAdminMutation>({ document: LoginAdminDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'LoginAdmin', 'mutation', variables);
    },
    LogoutAdmin(variables?: LogoutAdminMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<LogoutAdminMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<LogoutAdminMutation>({ document: LogoutAdminDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'LogoutAdmin', 'mutation', variables);
    },
    CreateMediaUpload(variables: CreateMediaUploadMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateMediaUploadMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateMediaUploadMutation>({ document: CreateMediaUploadDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateMediaUpload', 'mutation', variables);
    },
    CompleteMediaUpload(variables: CompleteMediaUploadMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CompleteMediaUploadMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CompleteMediaUploadMutation>({ document: CompleteMediaUploadDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CompleteMediaUpload', 'mutation', variables);
    },
    UpdateMediaAsset(variables: UpdateMediaAssetMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateMediaAssetMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateMediaAssetMutation>({ document: UpdateMediaAssetDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateMediaAsset', 'mutation', variables);
    },
    DeleteMediaAsset(variables: DeleteMediaAssetMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteMediaAssetMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteMediaAssetMutation>({ document: DeleteMediaAssetDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteMediaAsset', 'mutation', variables);
    },
    CreatePreviewGrant(variables: CreatePreviewGrantMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePreviewGrantMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePreviewGrantMutation>({ document: CreatePreviewGrantDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePreviewGrant', 'mutation', variables);
    },
    UpdateProfile(variables: UpdateProfileMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateProfileMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateProfileMutation>({ document: UpdateProfileDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateProfile', 'mutation', variables);
    },
    UpdateSiteSettings(variables: UpdateSiteSettingsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSiteSettingsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSiteSettingsMutation>({ document: UpdateSiteSettingsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSiteSettings', 'mutation', variables);
    },
    UpdateSection(variables: UpdateSectionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSectionMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSectionMutation>({ document: UpdateSectionDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSection', 'mutation', variables);
    },
    CreateProject(variables: CreateProjectMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateProjectMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateProjectMutation>({ document: CreateProjectDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateProject', 'mutation', variables);
    },
    UpdateProject(variables: UpdateProjectMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateProjectMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateProjectMutation>({ document: UpdateProjectDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateProject', 'mutation', variables);
    },
    PublishProject(variables: PublishProjectMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PublishProjectMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<PublishProjectMutation>({ document: PublishProjectDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PublishProject', 'mutation', variables);
    },
    UnpublishProject(variables: UnpublishProjectMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UnpublishProjectMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UnpublishProjectMutation>({ document: UnpublishProjectDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UnpublishProject', 'mutation', variables);
    },
    DeleteProject(variables: DeleteProjectMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteProjectMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteProjectMutation>({ document: DeleteProjectDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteProject', 'mutation', variables);
    },
    CreateExperiment(variables: CreateExperimentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateExperimentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateExperimentMutation>({ document: CreateExperimentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateExperiment', 'mutation', variables);
    },
    UpdateExperiment(variables: UpdateExperimentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateExperimentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateExperimentMutation>({ document: UpdateExperimentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateExperiment', 'mutation', variables);
    },
    PublishExperiment(variables: PublishExperimentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PublishExperimentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<PublishExperimentMutation>({ document: PublishExperimentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PublishExperiment', 'mutation', variables);
    },
    UnpublishExperiment(variables: UnpublishExperimentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UnpublishExperimentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UnpublishExperimentMutation>({ document: UnpublishExperimentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UnpublishExperiment', 'mutation', variables);
    },
    DeleteExperiment(variables: DeleteExperimentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteExperimentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteExperimentMutation>({ document: DeleteExperimentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteExperiment', 'mutation', variables);
    },
    CreateTechnologyGroup(variables: CreateTechnologyGroupMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateTechnologyGroupMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateTechnologyGroupMutation>({ document: CreateTechnologyGroupDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateTechnologyGroup', 'mutation', variables);
    },
    UpdateTechnologyGroup(variables: UpdateTechnologyGroupMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateTechnologyGroupMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateTechnologyGroupMutation>({ document: UpdateTechnologyGroupDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateTechnologyGroup', 'mutation', variables);
    },
    PublishTechnologyGroup(variables: PublishTechnologyGroupMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PublishTechnologyGroupMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<PublishTechnologyGroupMutation>({ document: PublishTechnologyGroupDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PublishTechnologyGroup', 'mutation', variables);
    },
    UnpublishTechnologyGroup(variables: UnpublishTechnologyGroupMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UnpublishTechnologyGroupMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UnpublishTechnologyGroupMutation>({ document: UnpublishTechnologyGroupDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UnpublishTechnologyGroup', 'mutation', variables);
    },
    DeleteTechnologyGroup(variables: DeleteTechnologyGroupMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteTechnologyGroupMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteTechnologyGroupMutation>({ document: DeleteTechnologyGroupDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteTechnologyGroup', 'mutation', variables);
    },
    CreateHobby(variables: CreateHobbyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateHobbyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateHobbyMutation>({ document: CreateHobbyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateHobby', 'mutation', variables);
    },
    UpdateHobby(variables: UpdateHobbyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateHobbyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateHobbyMutation>({ document: UpdateHobbyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateHobby', 'mutation', variables);
    },
    PublishHobby(variables: PublishHobbyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PublishHobbyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<PublishHobbyMutation>({ document: PublishHobbyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PublishHobby', 'mutation', variables);
    },
    UnpublishHobby(variables: UnpublishHobbyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UnpublishHobbyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UnpublishHobbyMutation>({ document: UnpublishHobbyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UnpublishHobby', 'mutation', variables);
    },
    DeleteHobby(variables: DeleteHobbyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteHobbyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteHobbyMutation>({ document: DeleteHobbyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteHobby', 'mutation', variables);
    },
    AdminPortfolio(variables?: AdminPortfolioQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AdminPortfolioQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AdminPortfolioQuery>({ document: AdminPortfolioDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AdminPortfolio', 'query', variables);
    },
    AdminMediaAssets(variables?: AdminMediaAssetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AdminMediaAssetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AdminMediaAssetsQuery>({ document: AdminMediaAssetsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AdminMediaAssets', 'query', variables);
    },
    ReorderProjects(variables: ReorderProjectsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReorderProjectsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReorderProjectsMutation>({ document: ReorderProjectsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReorderProjects', 'mutation', variables);
    },
    ReorderExperiments(variables: ReorderExperimentsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReorderExperimentsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReorderExperimentsMutation>({ document: ReorderExperimentsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReorderExperiments', 'mutation', variables);
    },
    ReorderTechnologyGroups(variables: ReorderTechnologyGroupsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReorderTechnologyGroupsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReorderTechnologyGroupsMutation>({ document: ReorderTechnologyGroupsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReorderTechnologyGroups', 'mutation', variables);
    },
    ReorderHobbies(variables: ReorderHobbiesMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReorderHobbiesMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReorderHobbiesMutation>({ document: ReorderHobbiesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReorderHobbies', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;