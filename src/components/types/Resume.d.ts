// Resume related types

export interface Skill {
  name: string;
  level: string;
}

export interface Experience {
  title: string;
  company: string;
  address: string;
  startDate: string;
  endDate: string;
  summary: string;
}

export interface Education {
  name: string;
  address: string;
  qualification: string;
  year: string;
}

export interface Resume {
  _id: string;
  title: string;
  name?: string;
  job?: string;
  email?: string;
  phone?: string;
  address?: string;
  summary?: string;
  themeColor: string;
  templateId: string;
  prompt?: string;
  skills?: Skill[];
  experience?: Experience[];
  education?: Education[];
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeFormData {
  title: string;
  name: string;
  job: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  themeColor: string;
  templateId: string;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  prompt: string;
}

