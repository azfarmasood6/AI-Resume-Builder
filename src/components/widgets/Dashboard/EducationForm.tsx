"use client";

import { useState } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Input } from "@/components/shadcn-ui/ui/input";
import { Label } from "@/components/shadcn-ui/ui/label";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { Education } from "@/components/types/Resume";

interface EducationFormProps {
  education: Education[];
  onEducationChange: (education: Education[]) => void;
}

export function EducationForm({ education, onEducationChange }: EducationFormProps) {
  const [eduName, setEduName] = useState("");
  const [eduAddress, setEduAddress] = useState("");
  const [eduQualification, setEduQualification] = useState("");
  const [eduYear, setEduYear] = useState("");

  const handleAddEducation = () => {
    if (!eduName.trim() || !eduQualification.trim()) {
      toast.error("Please enter institution name and qualification");
      return;
    }
    
    onEducationChange([...education, {
      name: eduName,
      address: eduAddress,
      qualification: eduQualification,
      year: eduYear,
    }]);
    
    // Reset fields
    setEduName("");
    setEduAddress("");
    setEduQualification("");
    setEduYear("");
  };

  const handleRemoveEducation = (index: number) => {
    onEducationChange(education.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <h3 className="flex items-center text-lg font-semibold text-white">
        <GraduationCap className="mr-2 h-5 w-5 text-cyan-400" />
        Education
      </h3>
      
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="eduName" className="text-slate-200">Institution Name</Label>
          <Input
            id="eduName"
            placeholder="e.g., MIT"
            value={eduName}
            onChange={(e) => setEduName(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="eduQualification" className="text-slate-200">Degree/Qualification</Label>
          <Input
            id="eduQualification"
            placeholder="e.g., B.Sc Computer Science"
            value={eduQualification}
            onChange={(e) => setEduQualification(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="eduAddress" className="text-slate-200">Location</Label>
          <Input
            id="eduAddress"
            placeholder="City, Country"
            value={eduAddress}
            onChange={(e) => setEduAddress(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="eduYear" className="text-slate-200">Year</Label>
          <Input
            id="eduYear"
            placeholder="e.g., 2020"
            value={eduYear}
            onChange={(e) => setEduYear(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      <Button
        type="button"
        onClick={handleAddEducation}
        variant="outline"
        className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Education
      </Button>

      {education.length > 0 && (
        <div className="space-y-3">
          {education.map((edu, index) => (
            <div
              key={index}
              className="rounded-lg border border-white/10 bg-slate-950/30 p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{edu.qualification}</h4>
                  <p className="text-sm text-cyan-400">{edu.name}</p>
                  <p className="text-xs text-slate-400">
                    {edu.year} • {edu.address}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRemoveEducation(index)}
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

