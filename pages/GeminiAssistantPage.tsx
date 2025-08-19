
import React, { useState, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateHotelContent } from '../services/geminiService'; // Explicit import

const GeminiAssistantPage: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const predefinedPrompts = [
    "Suggest 3 unique welcome amenities for VIP guests.",
    "Draft a polite response to a negative guest review about noise.",
    "What are some eco-friendly initiatives a hotel can implement?",
    "Generate a short, catchy tagline for a new luxury hotel.",
    "List 5 potential themes for a weekend hotel event.",
  ];

  const handleSubmit = useCallback(async (currentPrompt: string) => {
    if (!currentPrompt.trim()) {
      setError("Prompt cannot be empty.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResponse(''); // Clear previous response

    const systemInstruction = "You are a helpful AI assistant for hotel management. Provide concise, practical, and creative advice for hotel operations, guest services, and marketing.";
    
    try {
      const result = await generateHotelContent(currentPrompt, systemInstruction);
      setResponse(result);
    } catch (e: any) {
      setError(e.message || 'Failed to get response from AI.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(prompt);
  };
  
  const handlePredefinedPromptClick = (selectedPrompt: string) => {
    setPrompt(selectedPrompt);
    handleSubmit(selectedPrompt);
  };

  return (
    <div>
      <PageTitle title="Smart Assistant" subtitle="Leverage AI to help with hotel management tasks." />

      <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-1">
              Ask the assistant (e.g., "Ideas for a romantic package deal")
            </label>
            <textarea
              id="prompt"
              name="prompt"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Type your question or request here..."
              className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-4 rounded-md shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
          >
            {isLoading ? <LoadingSpinner /> : 'Get Assistance'}
          </button>
        </form>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-700 mb-2">Or try one of these:</h3>
        <div className="flex flex-wrap gap-2">
          {predefinedPrompts.map((p, index) => (
            <button 
              key={index}
              onClick={() => handlePredefinedPromptClick(p)}
              disabled={isLoading}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm py-1.5 px-3 rounded-full transition-colors disabled:opacity-50"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow" role="alert">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {response && !isLoading && (
        <div className="bg-slate-50 p-6 rounded-lg shadow-md border border-slate-200">
          <h3 className="text-xl font-semibold text-slate-800 mb-3">Assistant's Response:</h3>
          <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-wrap">
            {response}
          </div>
        </div>
      )}
    </div>
  );
};

export default GeminiAssistantPage;
