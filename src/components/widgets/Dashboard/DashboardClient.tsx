"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shadcn-ui/ui/card";
import { Logo } from "@/components/layout/Logo";
import { ToggleDarkThemeButton } from "@/components/shadcn-ui/components/ToggleDarkThemeButton";
import { ColorPicker } from "./ColorPicker";
import { TemplateGallery } from "./TemplateGallery";
import { BasicInfoForm } from "./BasicInfoForm";
import { SkillsForm } from "./SkillsForm";
import { ExperienceForm } from "./ExperienceForm";
import { EducationForm } from "./EducationForm";
import { ResumesList } from "./ResumesList";
import AIResumeGenerator from "./AIResumeGenerator";
import { ResumePreview } from "./ResumePreview/ResumePreview";
import { useAuth } from "@/components/context/AuthContext";
import { toast } from "react-hot-toast";
import { Sparkles, Plus, Edit3, Loader2 } from "lucide-react";
import { Resume, Skill, Experience, Education } from "@/components/types/Resume";
import type { AIGeneratedResumeData } from "@/components/types/AIGeneratedResume";

export function DashboardClient() {
  const { user, signOut } = useAuth();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
  
  // Form state - Basic Info
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [job, setJob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [summary, setSummary] = useState("");
  const [image, setImage] = useState("");
  
  // Form state - Theme
  const [themeColor, setThemeColor] = useState("#0EA5E9");
  const [templateId, setTemplateId] = useState("photo-purple-cover");
  
  // Form state - Arrays
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  
  // AI Prompt
  const [aiPrompt, setAiPrompt] = useState("");

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await fetch("/api/resume-route", {
        credentials: "include",
      });
      
      if (response.ok) {
        const data = await response.json();
        setResumes(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching resumes:", error);
      toast.error("Failed to load resumes");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setName("");
    setJob("");
    setEmail("");
    setPhone("");
    setAddress("");
    setSummary("");
    setImage("");
    setThemeColor("#0EA5E9");
    setTemplateId("modern");
    setSkills([]);
    setExperience([]);
    setEducation([]);
    setAiPrompt("");
    setSelectedResume(null);
  };

  const handleCreateResume = async () => {
    if (!title.trim()) {
      toast.error("Please enter a resume title");
      return;
    }

    setIsCreating(true);

    try {
      const response = await fetch("/api/resume-route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          title,
          name,
          job,
          email,
          phone,
          address,
          summary,
          image,
          themeColor,
          templateId,
          skills,
          experience,
          education,
          prompt: aiPrompt,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create resume");
      }

      toast.success("Resume created successfully!");
      resetForm();
      fetchResumes();
    } catch (error) {
      console.error("Error creating resume:", error);
      toast.error("Failed to create resume");
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateResume = async () => {
    if (!selectedResume) return;

    setIsCreating(true);

    try {
      const response = await fetch(`/api/resume-route/${selectedResume._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          title,
          name,
          job,
          email,
          phone,
          address,
          summary,
          image,
          themeColor,
          templateId,
          skills,
          experience,
          education,
          prompt: aiPrompt,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update resume");
      }

      toast.success("Resume updated successfully!");
      resetForm();
      fetchResumes();
    } catch (error) {
      console.error("Error updating resume:", error);
      toast.error("Failed to update resume");
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteResume = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resume?")) return;

    try {
      const response = await fetch(`/api/resume-route/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to delete resume");
      }

      toast.success("Resume deleted successfully!");
      fetchResumes();
    } catch (error) {
      console.error("Error deleting resume:", error);
      toast.error("Failed to delete resume");
    }
  };

  const handleSelectResumeForEdit = (resume: Resume) => {
    setSelectedResume(resume);
    setTitle(resume.title || "");
    setName(resume.name || "");
    setJob(resume.job || "");
    setEmail(resume.email || "");
    setPhone(resume.phone || "");
    setAddress(resume.address || "");
    setSummary(resume.summary || "");
    setImage(resume.image || "");
    setThemeColor(resume.themeColor || "#0EA5E9");
    setTemplateId(resume.templateId || "photo-purple-cover");
    setSkills(resume.skills || []);
    setExperience(resume.experience || []);
    setEducation(resume.education || []);
    setAiPrompt(resume.prompt || "");
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle AI-generated resume data
  const handleAIResumeGenerated = (data: AIGeneratedResumeData) => {
    // Auto-fill form fields from AI response
    if (data.fullName) setName(data.fullName);
    if (data.jobTitle) setJob(data.jobTitle);
    if (data.email) setEmail(data.email);
    if (data.phone) setPhone(data.phone);
    if (data.address) setAddress(data.address);
    if (data.summary) setSummary(data.summary);
    if (data.skills) setSkills(data.skills);
    if (data.experience) setExperience(data.experience);
    if (data.education) setEducation(data.education);
    
    // Set profile image if provided
    if (data.image) {
      setImage(data.image);
      console.log('Profile image set from AI response');
    }

    // Auto-generate title if not set
    if (!title && data.fullName) {
      setTitle(`${data.fullName}'s Resume`);
    }

    toast.success("Form auto-filled! Review and save your resume.");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Logo />
            
            <div className="flex items-center space-x-4">
              <ToggleDarkThemeButton />
              <Button
                onClick={signOut}
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-slate-300">
            {selectedResume ? "Update your resume or create a new one" : "Create your professional resume"}
          </p>
        </div>

        {/* Two Column Layout - Form & Preview */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column - Resume Form */}
          <div>
            <Card className="mb-8 border-white/10 bg-slate-900/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl text-white">
              <Sparkles className="mr-2 h-6 w-6 text-cyan-400" />
              {selectedResume ? `Update: ${selectedResume.title}` : "Create New Resume"}
            </CardTitle>
            <CardDescription className="text-slate-300">
              Fill in your details to create a professional resume
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* AI Resume Generator */}
            <AIResumeGenerator onResumeGenerated={handleAIResumeGenerated} />

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-slate-900 px-2 text-slate-400">Or fill manually</span>
              </div>
            </div>

            {/* Basic Info Section */}
            <BasicInfoForm
              title={title}
              name={name}
              job={job}
              email={email}
              phone={phone}
              address={address}
              summary={summary}
              image={image}
              onTitleChange={setTitle}
              onNameChange={setName}
              onJobChange={setJob}
              onEmailChange={setEmail}
              onPhoneChange={setPhone}
              onAddressChange={setAddress}
              onSummaryChange={setSummary}
              onImageChange={setImage}
            />

            {/* Skills Section */}
            <SkillsForm skills={skills} onSkillsChange={setSkills} />

            {/* Experience Section */}
            <ExperienceForm experience={experience} onExperienceChange={setExperience} />

            {/* Education Section */}
            <EducationForm education={education} onEducationChange={setEducation} />

            {/* Theme & Template */}
            <div className="space-y-6">
              <ColorPicker color={themeColor} onChange={setThemeColor} />
              <TemplateGallery selectedTemplate={templateId} onSelectTemplate={setTemplateId} />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-3 sm:flex-row sm:space-x-4 sm:space-y-0">
              {selectedResume ? (
                <>
                  <Button
                    onClick={handleUpdateResume}
                    disabled={isCreating}
                    className="flex-1 bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                  >
                    {isCreating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <Edit3 className="mr-2 h-4 w-4" />
                        Update Resume
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={resetForm}
                    variant="outline"
                    className="flex-1 border-white/10 text-slate-300"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleCreateResume}
                  disabled={isCreating}
                  className="flex-1 bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Resume
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

            {/* Resumes List */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-white">Your Resumes</h2>
              
              <ResumesList
                resumes={resumes}
                isLoading={isLoading}
                onEdit={handleSelectResumeForEdit}
                onDelete={handleDeleteResume}
              />
            </div>
          </div>

          {/* Right Column - Live Preview */}
          <div className="hidden lg:block">
            <ResumePreview
              resume={{
                title,
                name,
                job,
                email,
                phone,
                address,
                summary,
                image,
                themeColor,
                templateId,
                skills,
                experience,
                education,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

