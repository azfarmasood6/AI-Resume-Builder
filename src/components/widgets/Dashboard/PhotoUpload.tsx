"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Label } from "@/components/shadcn-ui/ui/label";
import { Upload, X, User, Camera } from "lucide-react";
import { toast } from "react-hot-toast";
import Image from "next/image";

interface PhotoUploadProps {
  image: string;
  onImageChange: (image: string) => void;
}

export function PhotoUpload({ image, onImageChange }: PhotoUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size should be less than 2MB");
      return;
    }

    setIsUploading(true);

    try {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onImageChange(base64String);
        toast.success("Photo uploaded successfully");
      };
      reader.onerror = () => {
        toast.error("Failed to read image");
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    onImageChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.success("Photo removed");
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-slate-200">
        Profile Photo <span className="text-slate-500">(Optional)</span>
      </Label>

      <div className="flex items-start space-x-4">
        {/* Image Preview */}
        <div className="relative">
          <div className="h-32 w-32 overflow-hidden rounded-2xl border-2 border-white/10 bg-slate-900/50">
            {image ? (
              <Image
                src={image}
                alt="Profile"
                width={128}
                height={128}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <User className="h-12 w-12 text-slate-600" />
              </div>
            )}
          </div>

          {/* Remove Button */}
          {image && (
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white transition-all hover:bg-red-600 hover:scale-110"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Upload Controls */}
        <div className="flex-1 space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <Button
            type="button"
            variant="outline"
            onClick={handleButtonClick}
            disabled={isUploading}
            className="w-full border-white/10 bg-slate-900/50 text-white hover:bg-slate-800/50"
          >
            {isUploading ? (
              <>
                <Upload className="mr-2 h-4 w-4 animate-pulse" />
                Uploading...
              </>
            ) : (
              <>
                <Camera className="mr-2 h-4 w-4" />
                {image ? "Change Photo" : "Upload Photo"}
              </>
            )}
          </Button>

          <div className="space-y-1 text-xs text-slate-400">
            <p>• Recommended: Square image (1:1 ratio)</p>
            <p>• Max size: 2MB</p>
            <p>• Formats: JPG, PNG, WebP</p>
          </div>
        </div>
      </div>
    </div>
  );
}

