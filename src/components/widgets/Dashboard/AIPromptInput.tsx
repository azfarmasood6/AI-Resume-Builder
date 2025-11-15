'use client';

import { useState } from 'react';
import { Button } from '@/components/shadcn-ui/ui/button';
import { Textarea } from '@/components/shadcn-ui/ui/textarea';
import { Label } from '@/components/shadcn-ui/ui/label';
import { Sparkles, Upload, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

// Props for this component
interface AIPromptInputProps {
  onGenerate: (prompt: string, image?: string) => void;
  isLoading: boolean;
  onImageChange?: (image: string | null) => void; // Callback when image changes
}

export default function AIPromptInput({ onGenerate, isLoading, onImageChange }: AIPromptInputProps) {
  const [prompt, setPrompt] = useState('');
  const [oldResumeImage, setOldResumeImage] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  // Compress and resize image for Ollama (to avoid memory issues)
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          // Create canvas for resizing
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Could not get canvas context'));
            return;
          }

          // Max dimensions for Ollama (reduce memory usage)
          const MAX_WIDTH = 1024;
          const MAX_HEIGHT = 1024;
          
          let width = img.width;
          let height = img.height;

          // Calculate new dimensions maintaining aspect ratio
          if (width > MAX_WIDTH || height > MAX_HEIGHT) {
            if (width > height) {
              height = (height * MAX_WIDTH) / width;
              width = MAX_WIDTH;
            } else {
              width = (width * MAX_HEIGHT) / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;

          // Draw and compress
          ctx.drawImage(img, 0, 0, width, height);
          
          // Convert to base64 with compression (0.8 quality for smaller size)
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
          const base64Only = compressedBase64.split(',')[1];
          resolve(base64Only);
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  // Upload old resume image (optional)
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB before compression)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB. Please use a smaller image.');
      return;
    }

    setIsCompressing(true);
    try {
      // Compress and convert to base64
      const compressedBase64 = await compressImage(file);
      setOldResumeImage(compressedBase64);
      
      // Notify parent component about image change
      if (onImageChange) {
        onImageChange(compressedBase64);
      }
      
      toast.success('Image uploaded and compressed successfully!');
      console.log('Image uploaded successfully. Size:', Math.round(compressedBase64.length / 1024), 'KB');
    } catch (error) {
      console.error('Error processing image:', error);
      toast.error('Failed to process image. Please try another image.');
      if (onImageChange) {
        onImageChange(null);
      }
    } finally {
      setIsCompressing(false);
    }
  };

  // Remove uploaded image
  const removeImage = () => {
    setOldResumeImage(null);
    // Notify parent component
    if (onImageChange) {
      onImageChange(null);
    }
  };

  // Generate button click
  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    // Debug: Check if image exists
    if (oldResumeImage) {
      console.log('Sending image with prompt. Image length:', oldResumeImage.length);
    } else {
      console.log('No image, sending text only');
    }
    
    onGenerate(prompt, oldResumeImage || undefined);
  };

  return (
    <div className="space-y-6 rounded-lg border border-white/10 bg-slate-900/50 p-6 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-cyan-400" />
        <h3 className="text-lg font-semibold text-white">
          AI Resume Generator
        </h3>
      </div>

      {/* Optional: Upload old resume */}
      <div className="space-y-2">
        <Label htmlFor="resume-upload" className="text-slate-300">
          Upload Old Resume (Optional)
        </Label>
        <div className="flex items-center gap-3">
          <label htmlFor="resume-upload" className="cursor-pointer">
            <input
              id="resume-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={isLoading || isCompressing}
            />
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-slate-300 transition-colors hover:bg-slate-800/50">
              <Upload className="h-4 w-4" />
              <span className="text-sm">
                {isCompressing ? 'Compressing...' : 'Choose Image'}
              </span>
            </div>
          </label>

          {oldResumeImage && (
            <div className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/20 px-4 py-2 text-green-400">
              <span className="text-sm font-medium">✓ Image uploaded ({Math.round(oldResumeImage.length / 1024)}KB)</span>
              <button 
                onClick={removeImage} 
                className="rounded p-1 hover:bg-green-500/30 hover:text-green-300 transition-colors"
                disabled={isLoading || isCompressing}
                title="Remove image"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
        <p className="text-xs text-slate-400">
          AI will extract data from your old resume. Images are automatically compressed for better performance.
        </p>
      </div>

      {/* Prompt textarea - Shadcn UI */}
      <div className="space-y-2">
        <Label htmlFor="ai-prompt" className="text-slate-300">
          Describe Your Resume Details
        </Label>
        <Textarea
          id="ai-prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Create a resume for John Doe, Software Engineer with 3 years experience in React, Node.js. Skills: JavaScript, TypeScript, MongoDB. Education: BS Computer Science from XYZ University..."
          className="min-h-[120px] resize-none border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          disabled={isLoading}
        />
        <p className="text-xs text-slate-400">
          Include: Name, Job Title, Skills, Experience, Education, etc.
        </p>
      </div>

      {/* Generate button */}
      <Button
        onClick={handleGenerate}
        disabled={!prompt.trim() || isLoading || isCompressing}
        className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700"
      >
        {isLoading ? (
          <>
            <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            AI is thinking...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Resume with AI
          </>
        )}
      </Button>
    </div>
  );
}

