export interface NavLink {
  name: string;
  url: string;
  number: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface LeadershipResult {
  value: string;
  label: string;
}

export interface ExperienceRole {
  title: string;
  range: string;
  description: string;
}

export interface ExperienceEntry {
  organization: string;
  url?: string;
  range?: string;
  roles: ExperienceRole[];
}

export interface CaseStudy {
  title: string;
  organization: string;
  challenge: string;
  role: string;
  result: string;
}

export interface TechnicalProject {
  title: string;
  description: string;
  external?: string;
  github?: string;
}
