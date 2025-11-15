"use client";

import { Card } from "@/components/shadcn-ui/ui/card";
import { Label } from "@/components/shadcn-ui/ui/label";
import { CheckCircle } from "lucide-react";

interface Template {
  id: string;
  name: string;
  description: string;
  preview: React.ReactNode;
}

const TEMPLATES: Template[] = [
  {
    id: "photo-purple-cover",
    name: "Photo Purple Cover",
    description: "Bold cover letter with photo",
    preview: (
      <div className="flex h-full bg-white">
        {/* Left purple sidebar with photo */}
        <div className="w-2/5 bg-purple-600 p-2 flex flex-col items-center space-y-2">
          <div className="h-16 w-16 rounded-sm bg-purple-200" />
          <div className="w-full space-y-1 mt-3">
            <div className="h-1 w-4/5 rounded bg-purple-300 mx-auto" />
            <div className="h-0.5 w-3/4 rounded bg-purple-300 mx-auto" />
            <div className="h-0.5 w-3/4 rounded bg-purple-300 mx-auto" />
          </div>
          <div className="h-px w-3/4 bg-purple-400 my-2" />
          <div className="w-full space-y-0.5">
            <div className="h-0.5 w-3/4 rounded bg-purple-400 mx-auto" />
            <div className="h-0.5 w-2/3 rounded bg-purple-400 mx-auto" />
            <div className="h-0.5 w-3/4 rounded bg-purple-400 mx-auto" />
          </div>
        </div>
        {/* Right content area */}
        <div className="flex-1 bg-slate-700 p-2 space-y-1">
          <div className="h-2 w-4/5 rounded bg-slate-400" />
          <div className="h-1 w-2/3 rounded bg-slate-500" />
          <div className="h-px w-full bg-slate-600 my-1" />
          <div className="space-y-0.5">
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-4/5 rounded bg-slate-500" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "blue-profile-resume",
    name: "Blue Profile Resume",
    description: "Modern resume with circular photo",
    preview: (
      <div className="flex h-full bg-white">
        {/* Left light sidebar */}
        <div className="w-1/3 bg-slate-100 p-2 flex flex-col space-y-2">
          {/* Circular photo */}
          <div className="h-12 w-12 rounded-full border-4 border-blue-400 bg-blue-50 mx-auto" />
          <div className="text-center">
            <div className="h-1 w-3/4 rounded bg-blue-500 mx-auto mb-1" />
          </div>
          {/* Contact section */}
          <div className="space-y-1 mt-3">
            <div className="h-1 w-3/4 rounded bg-blue-400 mb-2" />
            <div className="h-0.5 w-full rounded bg-slate-400" />
            <div className="h-0.5 w-4/5 rounded bg-slate-400" />
          </div>
          {/* Hobbies section */}
          <div className="space-y-1 mt-2">
            <div className="h-1 w-2/3 rounded bg-blue-400 mb-1" />
            <div className="h-0.5 w-full rounded bg-slate-400" />
          </div>
        </div>
        {/* Right dark content */}
        <div className="flex-1 bg-slate-700 p-2 space-y-1">
          <div className="h-2 w-3/4 rounded bg-slate-300" />
          <div className="h-1 w-1/2 rounded bg-slate-400" />
          <div className="h-px w-full bg-slate-600 my-1" />
          {/* Education section */}
          <div className="space-y-0.5 mt-2">
            <div className="h-1 w-1/3 rounded bg-slate-300" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
          </div>
          {/* Work experience */}
          <div className="space-y-0.5 mt-2">
            <div className="h-1 w-2/5 rounded bg-slate-300" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-4/5 rounded bg-slate-500" />
          </div>
          {/* Skills bars */}
          <div className="space-y-0.5 mt-2">
            <div className="h-1 w-1/4 rounded bg-slate-300" />
            <div className="h-1 w-4/5 rounded bg-blue-400" />
            <div className="h-1 w-3/5 rounded bg-blue-400" />
            <div className="h-1 w-full rounded bg-blue-400" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "oscar-ward-professional",
    name: "Oscar Ward Professional",
    description: "Executive style with circular photo",
    preview: (
      <div className="flex h-full bg-white">
        {/* Left beige sidebar */}
        <div className="w-1/3 bg-amber-50 p-2 flex flex-col space-y-2">
          {/* Circular photo */}
          <div className="h-12 w-12 rounded-full bg-slate-300 mx-auto border-2 border-amber-200" />
          {/* Contact */}
          <div className="space-y-1 mt-2">
            <div className="h-1 w-3/4 rounded bg-amber-600 mx-auto mb-2" />
            <div className="h-0.5 w-full rounded bg-slate-600" />
            <div className="h-0.5 w-4/5 rounded bg-slate-600" />
            <div className="h-0.5 w-full rounded bg-slate-600" />
            <div className="h-0.5 w-3/4 rounded bg-slate-600" />
          </div>
          {/* Education */}
          <div className="space-y-1 mt-2">
            <div className="h-1 w-3/4 rounded bg-amber-600 mx-auto mb-1" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-4/5 rounded bg-slate-500" />
          </div>
          {/* Skills */}
          <div className="space-y-1 mt-2">
            <div className="h-1 w-2/3 rounded bg-amber-600 mx-auto mb-1" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-3/4 rounded bg-slate-500" />
          </div>
          {/* Achievements */}
          <div className="space-y-0.5 mt-2">
            <div className="h-1 w-3/4 rounded bg-amber-600 mx-auto mb-1" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
          </div>
        </div>
        {/* Right dark content */}
        <div className="flex-1 bg-slate-800 p-2 space-y-1">
          {/* Name and title */}
          <div className="space-y-0.5">
            <div className="h-2.5 w-3/4 rounded bg-amber-200" />
            <div className="h-1 w-2/3 rounded bg-slate-400" />
          </div>
          <div className="h-px w-full bg-slate-600 my-1" />
          {/* Professional Overview */}
          <div className="space-y-0.5 mt-2">
            <div className="h-1 w-2/5 rounded bg-slate-300" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-4/5 rounded bg-slate-500" />
          </div>
          {/* Work Experience */}
          <div className="space-y-0.5 mt-2">
            <div className="h-1 w-2/5 rounded bg-slate-300" />
            <div className="h-0.5 w-3/4 rounded bg-slate-500" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-full rounded bg-slate-500" />
            <div className="h-0.5 w-2/3 rounded bg-slate-500" />
          </div>
        </div>
      </div>
    ),
  },
];

interface TemplateGalleryProps {
  selectedTemplate: string;
  onSelectTemplate: (templateId: string) => void;
}

export function TemplateGallery({ selectedTemplate, onSelectTemplate }: TemplateGalleryProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-slate-200">Resume Template</Label>
      
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {TEMPLATES.map((template) => (
          <Card
            key={template.id}
            className={`group relative aspect-3/4 cursor-pointer overflow-hidden border-2 transition-all hover:scale-105 ${
              selectedTemplate === template.id
                ? "border-cyan-500 bg-slate-900/70 shadow-lg shadow-cyan-500/20"
                : "border-white/10 bg-slate-900/30 hover:border-white/20"
            }`}
            onClick={() => onSelectTemplate(template.id)}
          >
            {/* Template Preview */}
            <div className="h-3/4 bg-slate-950/50">
              {template.preview}
            </div>

            {/* Template Info */}
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-slate-900/90 p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{template.name}</p>
                  <p className="text-xs text-slate-400">{template.description}</p>
                </div>
                
                {selectedTemplate === template.id && (
                  <CheckCircle className="h-5 w-5 text-cyan-400" />
                )}
              </div>
            </div>

            {/* Hover Effect */}
            <div className={`absolute inset-0 bg-linear-to-t from-cyan-500/10 to-transparent opacity-0 transition-opacity ${
              selectedTemplate === template.id ? "opacity-100" : "group-hover:opacity-100"
            }`} />
          </Card>
        ))}
      </div>
    </div>
  );
}

