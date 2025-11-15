"use client";

import { useState } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Input } from "@/components/shadcn-ui/ui/input";
import { Label } from "@/components/shadcn-ui/ui/label";
import { Textarea } from "@/components/shadcn-ui/ui/textarea";
import { Briefcase, Plus, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { Experience } from "@/components/types/Resume";

interface ExperienceFormProps {
  experience: Experience[];
  onExperienceChange: (experience: Experience[]) => void;
}

export function ExperienceForm({ experience, onExperienceChange }: ExperienceFormProps) {
  const [expTitle, setExpTitle] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expAddress, setExpAddress] = useState("");
  const [expStartDate, setExpStartDate] = useState("");
  const [expEndDate, setExpEndDate] = useState("");
  const [expSummary, setExpSummary] = useState("");

  const handleAddExperience = () => {
    if (!expTitle.trim() || !expCompany.trim()) {
      toast.error("Please enter job title and company");
      return;
    }
    
    onExperienceChange([...experience, {
      title: expTitle,
      company: expCompany,
      address: expAddress,
      startDate: expStartDate,
      endDate: expEndDate,
      summary: expSummary,
    }]);
    
    // Reset fields
    setExpTitle("");
    setExpCompany("");
    setExpAddress("");
    setExpStartDate("");
    setExpEndDate("");
    setExpSummary("");
  };

  const handleRemoveExperience = (index: number) => {
    onExperienceChange(experience.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <h3 className="flex items-center text-lg font-semibold text-white">
        <Briefcase className="mr-2 h-5 w-5 text-cyan-400" />
        Work Experience
      </h3>
      
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="expTitle" className="text-slate-200">Job Title</Label>
          <Input
            id="expTitle"
            placeholder="e.g., Senior Developer"
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="expCompany" className="text-slate-200">Company</Label>
          <Input
            id="expCompany"
            placeholder="e.g., Google Inc."
            value={expCompany}
            onChange={(e) => setExpCompany(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="expStartDate" className="text-slate-200">Start Date</Label>
          <Input
            id="expStartDate"
            type="month"
            value={expStartDate}
            onChange={(e) => setExpStartDate(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="expEndDate" className="text-slate-200">End Date</Label>
          <Input
            id="expEndDate"
            type="month"
            value={expEndDate}
            onChange={(e) => setExpEndDate(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="expAddress" className="text-slate-200">Location</Label>
          <Input
            id="expAddress"
            placeholder="City, Country"
            value={expAddress}
            onChange={(e) => setExpAddress(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="expSummary" className="text-slate-200">Description</Label>
          <Textarea
            id="expSummary"
            placeholder="Describe your responsibilities and achievements..."
            value={expSummary}
            onChange={(e) => setExpSummary(e.target.value)}
            className="min-h-[80px] border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
            rows={3}
          />
        </div>
      </div>

      <Button
        type="button"
        onClick={handleAddExperience}
        variant="outline"
        className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Experience
      </Button>

      {experience.length > 0 && (
        <div className="space-y-3">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="rounded-lg border border-white/10 bg-slate-950/30 p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{exp.title}</h4>
                  <p className="text-sm text-cyan-400">{exp.company}</p>
                  <p className="text-xs text-slate-400">
                    {exp.startDate} - {exp.endDate || "Present"} • {exp.address}
                  </p>
                  {exp.summary && (
                    <p className="mt-2 text-sm text-slate-300">{exp.summary}</p>
                  )}
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRemoveExperience(index)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

