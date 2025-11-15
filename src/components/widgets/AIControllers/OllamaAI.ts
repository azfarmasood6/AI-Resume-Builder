// Ollama AI - Vision model for resume generation
// Supports: Text generation + Image understanding

// Where is Ollama running?
const OLLAMA_URL = 'http://localhost:11434';

// Vision model (can read images + generate text)
const AI_MODEL = 'llava:7b';

// ============================================
// 1. TEXT ONLY - Generate resume content
// ============================================
export async function generateResumeText(userPrompt: string) {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: AI_MODEL,
        prompt: userPrompt,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error('AI not responding');
    }

    const data = await response.json();
    return data.response;

  } catch (error) {
    console.error('Error generating text:', error);
    return null;
  }
}

// ============================================
// 2. IMAGE + TEXT - Read old resume image
// ============================================
export async function readResumeImage(imageBase64: string, question: string) {
  try {
    // Debug: Log image info
    console.log('Sending image to Ollama:', {
      imageLength: imageBase64.length,
      imagePreview: imageBase64.substring(0, 50) + '...',
      questionLength: question.length
    });

    // For vision models, use /api/chat endpoint with messages
    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          {
            role: 'user',
            content: question,
            images: [imageBase64] // Base64 image data (without data:image prefix)
          }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Ollama API error:', errorText);
      
      // Parse error message
      let errorMessage = 'AI cannot read image';
      try {
        const errorData = JSON.parse(errorText);
        if (errorData.error) {
          errorMessage = errorData.error;
          
          // Check for resource limitation errors
          if (errorMessage.includes('resource limitations') || 
              errorMessage.includes('unexpectedly stopped') ||
              errorMessage.includes('out of memory')) {
            errorMessage = 'Model ran out of memory. Try using a smaller image or restart Ollama.';
          }
        }
      } catch {
        // If JSON parse fails, use the text as is
        errorMessage = errorText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    // Chat API returns message.content instead of response
    return data.message?.content || data.response || null;

  } catch (error) {
    console.error('Error reading image:', error);
    return null;
  }
}

// ============================================
// 3. HELPER - Check if Ollama is running
// ============================================
export async function checkOllamaStatus() {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`);
    return response.ok;
  } catch (error) {
    console.error('Ollama is not running:', error);
    return false;
  }
}

