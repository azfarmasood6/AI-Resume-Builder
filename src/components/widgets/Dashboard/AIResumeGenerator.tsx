'use client';

import { useState, useEffect } from 'react';
import AIPromptInput from './AIPromptInput';
import { parseAIResponse } from './AIResponseParser';
import toast from 'react-hot-toast';
import type { AIGeneratedResumeData } from '@/components/types/AIGeneratedResume';

// Props - callback when resume is generated
interface AIResumeGeneratorProps {
  onResumeGenerated: (data: AIGeneratedResumeData) => void;
}

export default function AIResumeGenerator({ onResumeGenerated }: AIResumeGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiStatus, setAiStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Check AI status on mount
  useEffect(() => {
    checkAIStatus();
  }, []);

  // Check if Ollama is running
  const checkAIStatus = async () => {
    try {
      const response = await fetch('/api/ai/generate');
      const data = await response.json();
      setAiStatus(data.status === 'online' ? 'online' : 'offline');
    } catch {
      setAiStatus('offline');
    }
  };

  // Generate resume with AI
  const handleGenerate = async (prompt: string, image?: string) => {
    setIsGenerating(true);
    
    // Store uploaded image for later use
    if (image) {
      setUploadedImage(image);
    }
    
    // Debug: Log what we're sending
    console.log('Generating resume with:', {
      promptLength: prompt.length,
      hasImage: !!image,
      imageLength: image?.length || 0
    });
    
    try {
      // Call API route
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt, 
          image: image || null // Explicitly send null if no image
        })
      });

      const result = await response.json();

      // Check for errors
      if (!response.ok || result.error) {
        toast.error(result.error || 'AI generation failed');
        setIsGenerating(false);
        return;
      }

      // Parse AI response
      const parsedData = parseAIResponse(result.data);

      if (!parsedData) {
        toast.error('Failed to parse AI response');
        setIsGenerating(false);
        return;
      }

      // Add uploaded image to parsed data (if exists)
      // Convert base64 to data URL format for display
      if (image) {
        parsedData.image = `data:image/jpeg;base64,${image}`;
        console.log('Image added to resume data');
      }

      // Success! Send data to parent component
      toast.success('Resume generated successfully!');
      onResumeGenerated(parsedData);

    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate resume');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* AI Status Indicator */}
      {aiStatus === 'offline' && (
        <div className="rounded-lg border-l-4 border-yellow-400 bg-yellow-500/10 p-4 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="font-medium text-yellow-400">⚠️ Ollama is not running</span>
          </div>
          <p className="mt-1 text-sm text-yellow-300">
            Please start Ollama: <code className="rounded bg-yellow-900/30 px-2 py-1">ollama serve</code>
          </p>
        </div>
      )}

      {aiStatus === 'online' && (
        <div className="rounded-lg border-l-4 border-green-400 bg-green-500/10 p-3 backdrop-blur-xl">
          <span className="text-sm font-medium text-green-400">✅ AI is ready</span>
        </div>
      )}

      {/* AI Prompt Input */}
      <AIPromptInput 
        onGenerate={handleGenerate}
        isLoading={isGenerating}
        onImageChange={setUploadedImage}
      />

      {/* Info */}
      <div className="rounded-lg bg-cyan-500/10 p-4 backdrop-blur-xl">
        <h4 className="mb-2 text-sm font-semibold text-cyan-400">💡 Tips:</h4>
        <ul className="space-y-1 text-xs text-cyan-300">
          <li>• Include as much detail as possible for better results</li>
          <li>• Upload old resume image for automatic data extraction</li>
          <li>• AI will auto-fill the form, you can edit it later</li>
        </ul>
      </div>
    </div>
  );
}

