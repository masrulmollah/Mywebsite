
export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
}

export interface Certification {
  title: string;
  year: string;
  body: string;
}

export interface Education {
  degree: string;
  year: string;
  institution: string;
  major?: string;
}
