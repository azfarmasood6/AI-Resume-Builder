"use client";

import { useState } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Download, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "react-hot-toast";

interface DownloadButtonProps {
  resumeTitle: string;
  targetRef: React.RefObject<HTMLDivElement | null>;
}

export function DownloadButton({ resumeTitle, targetRef }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!targetRef.current) {
      toast.error("Resume preview not found");
      return;
    }

    setIsDownloading(true);
    const toastId = toast.loading("Generating PDF...");

    try {
      // Wait for any pending renders
      await new Promise(resolve => setTimeout(resolve, 300));

      if (!targetRef.current) {
        throw new Error("Target element not found");
      }

      // Capture with high quality settings
      const canvasOptions = {
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 794, // A4 width in pixels at 96 DPI
        windowHeight: 1123, // A4 height in pixels at 96 DPI
        width: 794,
        height: 1123,
        scrollX: 0,
        scrollY: 0,
      };
      const canvas = await html2canvas(targetRef.current, canvasOptions);

      // Convert to high quality image
      const imgData = canvas.toDataURL("image/jpeg", 1.0);

      // Create PDF with exact A4 dimensions
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: false, // Don't compress for better quality
        hotfixes: ["px_scaling"]
      });

      // A4 dimensions in mm
      const pdfWidth = 210;
      const pdfHeight = 297;

      // Add image to fill entire page
      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

      // Download PDF
      const fileName = `${resumeTitle.replace(/\s+/g, "_")}_Resume.pdf`;
      pdf.save(fileName);

      toast.dismiss(toastId);
      toast.success("Resume downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.dismiss(toastId);
      toast.error("Failed to download resume. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={isDownloading}
      size="sm"
      className="bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
    >
      {isDownloading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Download className="mr-2 h-4 w-4" />
          Download PDF
        </>
      )}
    </Button>
  );
}

