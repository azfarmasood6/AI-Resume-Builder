"use client";

import { useState } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Input } from "@/components/shadcn-ui/ui/input";
import { Label } from "@/components/shadcn-ui/ui/label";
import { Award, Plus, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { Skill } from "@/components/types/Resume";

interface SkillsFormProps {
  skills: Skill[];
  onSkillsChange: (skills: Skill[]) => void;
}

export function SkillsForm({ skills, onSkillsChange }: SkillsFormProps) {
  const [skillInput, setSkillInput] = useState("");
  const [skillLevel, setSkillLevel] = useState("Intermediate");

  const handleAddSkill = () => {
    if (!skillInput.trim()) {
      toast.error("Please enter a skill name");
      return;
    }
    
    onSkillsChange([...skills, { name: skillInput, level: skillLevel }]);
    setSkillInput("");
    setSkillLevel("Intermediate");
  };

  const handleRemoveSkill = (index: number) => {
    onSkillsChange(skills.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <h3 className="flex items-center text-lg font-semibold text-white">
        <Award className="mr-2 h-5 w-5 text-cyan-400" />
        Skills
      </h3>
      
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="skill" className="text-slate-200">Skill Name</Label>
          <Input
            id="skill"
            placeholder="e.g., JavaScript, React, Python"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSkill();
              }
            }}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="skillLevel" className="text-slate-200">Level</Label>
          <select
            id="skillLevel"
            value={skillLevel}
            onChange={(e) => setSkillLevel(e.target.value)}
            className="flex h-10 w-full rounded-md border border-white/10 bg-slate-950/50 px-3 py-2 text-white"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>
        </div>
      </div>

      <Button
        type="button"
        onClick={handleAddSkill}
        variant="outline"
        className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Skill
      </Button>

      {skills.length > 0 && (
        <div className="space-y-2">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/30 p-3"
            >
              <div>
                <span className="text-white font-medium">{skill.name}</span>
                <span className="ml-3 text-xs text-slate-400">{skill.level}</span>
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => handleRemoveSkill(index)}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

