import { Dispatch, SetStateAction } from "react";

export interface Experience {
  title?: string;
  company?: string;
  address?: string;
  startDate?: string;
  endDate?: string;
  summary?: string;
}

export interface Education {
  name?: string;
  address?: string;
  qualification?: string;
  year?: string;
}

export interface Skill {
  name?: string;
  level?: string;
}

export interface Resume {
  _id?: string;
  name: string;
  job: string;
  address: string;
  phone: string;
  email: string;
  themeColor: string;
  summary?: string;
  experience?: Experience[];
  education?: Education[];
  skills?: Skill[];
}

export interface ResumeContextType {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  resume: Resume;
  setResume: Dispatch<SetStateAction<Resume>>;
  getResumes: Resume[];
  setGetResumes: Dispatch<SetStateAction<Resume[]>>;
  currentResumeId: string | null;
  setCurrentResumeId: Dispatch<SetStateAction<string | null>>;
  isLoadingResumes: boolean;
  createResume: () => Promise<void>;
  updateResume: (resumeId?: string, nextStep?: number) => Promise<void>;
}
