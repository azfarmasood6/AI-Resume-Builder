"use client";

import { useRef } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Card, CardContent } from "@/components/shadcn-ui/ui/card";
import { Calendar, Edit3, Trash2, Download } from "lucide-react";
import { Resume } from "@/components/types/Resume";
import { ResumeThumbnail } from "./ResumePreview/ResumeThumbnail";
import { PhotoPurpleCoverTemplate } from "./ResumePreview/templates/PhotoPurpleCoverTemplate";
import { BlueProfileTemplate } from "./ResumePreview/templates/BlueProfileTemplate";
import { OscarWardTemplate } from "./ResumePreview/templates/OscarWardTemplate";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "react-hot-toast";

interface ResumeCardProps {
  resume: Resume;
  onEdit: (resume: Resume) => void;
  onDelete: (id: string) => void;
}

export function ResumeCard({ resume, onEdit, onDelete }: ResumeCardProps) {
  const fullSizeRef = useRef<HTMLDivElement>(null);

  const renderTemplate = () => {
    const resumeData = {
      name: resume.name || "",
      job: resume.job || "",
      email: resume.email || "",
      phone: resume.phone || "",
      address: resume.address || "",
      summary: resume.summary || "",
      image: resume.image,
      themeColor: resume.themeColor,
      skills: resume.skills || [],
      experience: resume.experience || [],
      education: resume.education || [],
    };

    switch (resume.templateId) {
      case "photo-purple-cover":
        return <PhotoPurpleCoverTemplate resume={resumeData} />;
      case "blue-profile-resume":
        return <BlueProfileTemplate resume={resumeData} />;
      case "oscar-ward-professional":
        return <OscarWardTemplate resume={resumeData} />;
      default:
        return <PhotoPurpleCoverTemplate resume={resumeData} />;
    }
  };

  const handleDownload = async () => {
    const toastId = toast.loading("Generating PDF...");

    try {
      if (!fullSizeRef.current) {
        console.error("fullSizeRef.current is null");
        throw new Error("Resume element not found");
      }

      // Wait for render
      await new Promise(resolve => setTimeout(resolve, 300));

      console.log("Starting PDF generation...");
      console.log("Element dimensions:", {
        width: fullSizeRef.current.offsetWidth,
        height: fullSizeRef.current.offsetHeight
      });

      // Capture with high quality settings
      const canvasOptions = {
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 794,
        windowHeight: 1123,
        width: 794,
        height: 1123,
        scrollX: 0,
        scrollY: 0,
      };
      const canvas = await html2canvas(fullSizeRef.current, canvasOptions);

      console.log("Canvas created:", {
        width: canvas.width,
        height: canvas.height
      });

      if (canvas.width === 0 || canvas.height === 0) {
        throw new Error("Canvas has zero dimensions");
      }

      // Convert to high quality image
      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      
      if (!imgData || imgData === "data:,") {
        throw new Error("Failed to generate image data");
      }

      // Create PDF with exact A4 dimensions
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: false,
        hotfixes: ["px_scaling"]
      });

      const pdfWidth = 210;
      const pdfHeight = 297;
      
      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

      const fileName = `${resume.title.replace(/\s+/g, "_")}_Resume.pdf`;
      pdf.save(fileName);

      console.log("PDF saved successfully");
      toast.dismiss(toastId);
      toast.success("Resume downloaded successfully!");
    } catch (error) {
      console.error("Detailed PDF generation error:", error);
      console.error("Error stack:", (error as Error).stack);
      toast.dismiss(toastId);
      toast.error(`Failed: ${(error as Error).message || "Unknown error"}`);
    }
  };

  return (
    <Card className="group relative overflow-hidden border-white/10 bg-slate-900/50 transition-all hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10">
      <div
        className="absolute left-0 top-0 h-2 w-full"
        style={{ backgroundColor: resume.themeColor }}
      />
      
      {/* Resume Thumbnail Preview */}
      <div className="border-b border-white/10 bg-slate-950/50 p-4">
        <ResumeThumbnail
          resume={{
            name: resume.name || "",
            job: resume.job || "",
            email: resume.email || "",
            phone: resume.phone || "",
            address: resume.address || "",
            summary: resume.summary || "",
            image: resume.image,
            themeColor: resume.themeColor,
            templateId: resume.templateId,
            skills: resume.skills || [],
            experience: resume.experience || [],
            education: resume.education || [],
          }}
        />
      </div>
      
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="mb-2 text-lg font-bold text-white line-clamp-2">
            {resume.title || "Untitled Resume"}
          </h3>
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <Calendar className="h-3 w-3" />
            <span>
              {new Date(resume.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {resume.name && (
          <div className="mb-4 space-y-1">
            <p className="text-sm font-medium text-white">{resume.name}</p>
            <p className="text-xs text-slate-400">{resume.job}</p>
          </div>
        )}

        <div className="mb-4 flex items-center space-x-2">
          <div
            className="h-4 w-4 rounded border border-white/20"
            style={{ backgroundColor: resume.themeColor }}
          />
          <span className="text-xs capitalize text-slate-400">
            {resume.templateId} Template
          </span>
        </div>

        <div className="space-y-2">
          <Button
            size="sm"
            className="w-full bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            onClick={handleDownload}
          >
            <Download className="mr-2 h-3 w-3" />
            Download PDF
          </Button>
          
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              onClick={() => onEdit(resume)}
            >
              <Edit3 className="mr-1 h-3 w-3" />
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
              onClick={() => onDelete(resume._id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>

      {/* Hidden Full-Size Resume for PDF Generation */}
      <div
        style={{
          position: 'fixed',
          left: '-9999px',
          top: '0',
          width: '794px',
          height: '1123px',
          overflow: 'hidden',
          zIndex: -1
        }}
      >
        <div
          ref={fullSizeRef}
          style={{
            width: '794px',
            height: '1123px',
            backgroundColor: '#ffffff'
          }}
        >
          {renderTemplate()}
        </div>
      </div>
    </Card>
  );
}

