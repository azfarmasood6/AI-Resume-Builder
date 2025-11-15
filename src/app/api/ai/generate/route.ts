// Server-side API route for AI resume generation
// This keeps Ollama calls secure and controlled

import { NextRequest, NextResponse } from 'next/server';
import { generateResumeText, readResumeImage, checkOllamaStatus } from '@/components/widgets/AIControllers/OllamaAI';
import { createResumePrompt } from '@/components/widgets/Dashboard/AIResponseParser';

// POST - Generate resume with AI
export async function POST(request: NextRequest) {
  try {
    // Get user input
    const body = await request.json();
    const { prompt, image } = body;

    // Debug: Log received data
    console.log('API received:', {
      hasPrompt: !!prompt,
      promptLength: prompt?.length || 0,
      hasImage: !!image,
      imageLength: image?.length || 0,
      imageType: typeof image
    });

    // Validate input
    if (!prompt || prompt.trim() === '') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Check if Ollama is running
    const isOllamaRunning = await checkOllamaStatus();
    if (!isOllamaRunning) {
      return NextResponse.json(
        { error: 'AI service is not available. Please start Ollama.' },
        { status: 503 }
      );
    }

    // Create a structured prompt
    const fullPrompt = createResumePrompt(prompt, !!image);

    let aiResponse: string | null = null;

    // If user uploaded old resume image, use vision model
    // Check if image exists and is not null/empty
    if (image && image.trim() !== '' && image !== 'null' && image !== 'undefined') {
      console.log('Processing with image...');
      console.log('Image base64 length:', image.length);
      console.log('Image first 100 chars:', image.substring(0, 100));
      aiResponse = await readResumeImage(image, fullPrompt);
      
      if (!aiResponse) {
        return NextResponse.json(
          { 
            error: 'AI failed to read the image. This might be due to:\n' +
                   '1. Image too large - try a smaller image\n' +
                   '2. Ollama out of memory - restart Ollama or use a smaller model\n' +
                   '3. Model not loaded - ensure llava:7b is installed'
          },
          { status: 500 }
        );
      }
    } else {
      console.log('Processing text only...');
      aiResponse = await generateResumeText(fullPrompt);
    }

    // Check if AI responded
    if (!aiResponse) {
      return NextResponse.json(
        { error: 'AI failed to generate response' },
        { status: 500 }
      );
    }

    // Return AI response
    return NextResponse.json({
      success: true,
      data: aiResponse
    });

  } catch (error) {
    console.error('AI generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET - Check AI status
export async function GET() {
  try {
    const isRunning = await checkOllamaStatus();
    
    return NextResponse.json({
      status: isRunning ? 'online' : 'offline',
      model: 'llava:7b'
    });
  } catch {
    return NextResponse.json(
      { status: 'error' },
      { status: 500 }
    );
  }
}

