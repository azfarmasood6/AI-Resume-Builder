"use client";

import { forwardRef } from "react";
import { PhotoPurpleCoverTemplate } from "./templates/PhotoPurpleCoverTemplate";
import { BlueProfileTemplate } from "./templates/BlueProfileTemplate";
import { OscarWardTemplate } from "./templates/OscarWardTemplate";

interface ResumeThumbnailProps {
  resume: {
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

export const ResumeThumbnail = forwardRef<HTMLDivElement, ResumeThumbnailProps>(
  ({ resume }, ref) => {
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
      <div className="overflow-hidden rounded-lg bg-white shadow-md">
        <div className="flex justify-center">
          <div 
            className="origin-top"
            style={{ 
              transform: 'scale(0.15)',
              width: '210mm',
              height: 'calc(297mm * 0.15)'
            }}
          >
            <div ref={ref} style={{ width: '210mm', height: '297mm' }}>
              {renderTemplate()}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ResumeThumbnail.displayName = "ResumeThumbnail";

