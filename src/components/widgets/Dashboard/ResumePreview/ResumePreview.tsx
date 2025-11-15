"use client";

import { useRef } from "react";
import { PhotoPurpleCoverTemplate } from "./templates/PhotoPurpleCoverTemplate";
import { BlueProfileTemplate } from "./templates/BlueProfileTemplate";
import { OscarWardTemplate } from "./templates/OscarWardTemplate";

interface ResumePreviewProps {
  resume: {
    title: string;
    name: string;
    job: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    image?: string;
    themeColor: string;
    templateId: string;
    skills: Array<{ name: string; level: string }>;
    experience: Array<{
      title: string;
      company: string;
      address: string;
      startDate: string;
      endDate: string;
      summary: string;
    }>;
    education: Array<{
      name: string;
      address: string;
      qualification: string;
      year: string;
    }>;
  };
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const resumeRef = useRef<HTMLDivElement>(null);

  // Select template based on templateId
  const renderTemplate = () => {
    switch (resume.templateId) {
      case "photo-purple-cover":
        return <PhotoPurpleCoverTemplate resume={resume} />;
      case "blue-profile-resume":
        return <BlueProfileTemplate resume={resume} />;
      case "oscar-ward-professional":
        return <OscarWardTemplate resume={resume} />;
      default:
        return <PhotoPurpleCoverTemplate resume={resume} />;
    }
  };

  return (
    <div className="sticky top-24 w-full">
      {/* Preview Container */}
      <div className="space-y-3">
        {/* Header with Theme Color */}
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2">
          <div className="flex items-center space-x-2">
            <h3 className="text-xs font-semibold text-slate-300">Live Preview</h3>
            <div className="flex items-center space-x-1">
              <div
                className="h-3 w-3 rounded border border-white/20"
                style={{ backgroundColor: resume.themeColor }}
              />
              <span className="text-xs text-slate-400">{resume.themeColor}</span>
            </div>
          </div>
        </div>

        {/* A4 Paper Preview - Full Width, No White Spacing */}
        <div className="overflow-hidden rounded-lg shadow-2xl">
          <div 
            className="origin-top w-full"
            style={{ 
              transform: 'scale(0.65)',
              transformOrigin: 'top center',
              height: 'calc(297mm * 0.65)'
            }}
          >
            <div ref={resumeRef} style={{ width: '210mm', height: '297mm', margin: '0 auto' }}>
              {renderTemplate()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

