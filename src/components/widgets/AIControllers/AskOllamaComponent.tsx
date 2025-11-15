'use client';

import { useState } from 'react';
import { generateResumeText } from './OllamaAI';

export default function AskOllamaComponent() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  // Button click pe AI se baat karo
  const handleAsk = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('AI soch raha hai...');

    const answer = await generateResumeText(prompt);
    setResponse(answer || 'AI is not available right now');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-8 text-purple-600">
          🤖 Ollama AI Test
        </h1>

        {/* Input Box */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            AI se kuch pucho:
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your question here..."
            className="w-full p-4 border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
            rows={4}
          />

          {/* Ask Button */}
          <button
            onClick={handleAsk}
            disabled={loading}
            className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? '⏳ Wait kar bhai...' : '✨ Ask AI'}
          </button>
        </div>

        {/* Response Box */}
        {response && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-3 text-purple-600">
              📝 AI ka jawab:
            </h2>
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500">
              <p className="text-gray-800 whitespace-pre-wrap">{response}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
