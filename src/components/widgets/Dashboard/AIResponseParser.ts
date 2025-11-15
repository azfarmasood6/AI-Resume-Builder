// Parse AI response and convert to resume data structure

import type { Skill, Experience, Education } from '@/components/types/Resume';
import type { AIGeneratedResumeData } from '@/components/types/AIGeneratedResume';

// Main function - Convert AI text to resume structure
export function parseAIResponse(aiText: string): AIGeneratedResumeData | null {
  try {
    // Try to parse if AI returns JSON
    const jsonMatch = aiText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as AIGeneratedResumeData;
    }

    // Otherwise, extract data from text
    return extractFromText(aiText);
  } catch (error) {
    console.error('Error parsing AI response:', error);
    return null;
  }
}

// Extract data from plain text response
function extractFromText(text: string): AIGeneratedResumeData {
  const data: AIGeneratedResumeData = {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    address: '',
    summary: '',
    skills: [] as Skill[],
    experience: [] as Experience[],
    education: [] as Education[]
  };

  // Extract name
  const nameMatch = text.match(/name[:\s]+([^\n]+)/i);
  if (nameMatch) data.fullName = nameMatch[1].trim();

  // Extract job title
  const titleMatch = text.match(/(?:job title|position|role)[:\s]+([^\n]+)/i);
  if (titleMatch) data.jobTitle = titleMatch[1].trim();

  // Extract email
  const emailMatch = text.match(/email[:\s]+([^\s\n]+)/i);
  if (emailMatch) data.email = emailMatch[1].trim();

  // Extract phone
  const phoneMatch = text.match(/phone[:\s]+([^\n]+)/i);
  if (phoneMatch) data.phone = phoneMatch[1].trim();

  // Extract address
  const addressMatch = text.match(/address[:\s]+([^\n]+)/i);
  if (addressMatch) data.address = addressMatch[1].trim();

  // Extract summary
  const summaryMatch = text.match(/(?:summary|about|profile)[:\s]+([^\n]+(?:\n(?![\w\s]*:)[^\n]+)*)/i);
  if (summaryMatch) data.summary = summaryMatch[1].trim();

  // Extract skills (look for comma-separated list)
  const skillsMatch = text.match(/skills?[:\s]+([^\n]+)/i);
  if (skillsMatch) {
    const skillsList = skillsMatch[1].split(',').map(s => s.trim()).filter(Boolean);
    data.skills = skillsList.map((name: string, index: number) => ({
      id: `skill-${index}`,
      name,
      level: 'Intermediate' // Default level
    }));
  }

  // Extract experience (basic parsing)
  const expMatch = text.match(/experience[:\s]+([^\n]+(?:\n(?![\w\s]*:)[^\n]+)*)/i);
  if (expMatch) {
    const expText = expMatch[1].trim();
    data.experience = [{
      title: data.jobTitle || 'Position',
      company: 'Company Name',
      address: '',
      startDate: '',
      endDate: '',
      summary: expText
    }];
  }

  // Extract education (basic parsing)
  const eduMatch = text.match(/education[:\s]+([^\n]+(?:\n(?![\w\s]*:)[^\n]+)*)/i);
  if (eduMatch) {
    const eduText = eduMatch[1].trim();
    data.education = [{
      name: eduText,
      address: 'University Address',
      qualification: 'Degree',
      year: new Date().getFullYear().toString()
    }];
  }

  return data;
}

// Create a better prompt for AI
export function createResumePrompt(userInput: string, hasImage: boolean) {
  const basePrompt = `You are a professional resume writer. ${
    hasImage 
      ? 'First, read the resume image and extract all information. Then, ' 
      : ''
  }Based on the following information, create a structured resume.

User Input:
${userInput}

Please provide the resume data in this exact format:

Name: [Full Name]
Job Title: [Position/Role]
Email: [Email]
Phone: [Phone Number]
Address: [Location]
Summary: [Professional summary in 2-3 sentences]
Skills: [Skill1, Skill2, Skill3, etc.]
Experience: [Job title at Company, duration, key responsibilities]
Education: [Degree from Institution, Year]

Keep it professional and concise.`;

  return basePrompt;
}

