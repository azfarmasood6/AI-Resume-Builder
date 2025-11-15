// Type definitions for AI-generated resume data

import type { Skill, Experience, Education } from './Resume';

export interface AIGeneratedResumeData {
  fullName?: string;
  jobTitle?: string;
  email?: string;
  phone?: string;
  address?: string;
  summary?: string;
  skills?: Skill[];
  experience?: Experience[];
  education?: Education[];
  image?: string; // Profile image (base64)
}

