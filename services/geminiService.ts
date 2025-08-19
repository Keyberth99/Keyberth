
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GEMINI_MODEL_NAME } from '../constants'; // Explicit import

// Ensure API_KEY is available in the environment.
// In a real build process, process.env.API_KEY would be replaced.
// For client-side only, this needs to be handled differently (e.g. user input, or a backend proxy)
// but following prompt instructions to use process.env.API_KEY.
const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.warn("API_KEY for Gemini is not set. Gemini features will not work.");
}

// Initialize GoogleGenAI only if API key is available
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateHotelContent = async (prompt: string, systemInstruction?: string): Promise<string> => {
  if (!ai) {
    return "Gemini API key not configured. Please set the API_KEY environment variable.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      ...(systemInstruction && { config: { systemInstruction } }),
    });
    
    // Using response.text directly as per guidance
    const text = response.text;
    if (typeof text !== 'string') {
        console.error("Gemini API returned an unexpected response format. Expected string.", response);
        return "Sorry, I received an unexpected response from the AI.";
    }
    return text;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    if (error instanceof Error) {
        return `Error interacting with AI: ${error.message}`;
    }
    return 'An unknown error occurred while interacting with the AI.';
  }
};

export const generateHotelContentJson = async <T,>(prompt: string, systemInstruction?: string): Promise<T | string> => {
  if (!ai) {
    return "Gemini API key not configured. Please set the API_KEY environment variable.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      config: {
        ...(systemInstruction && { systemInstruction }),
        responseMimeType: "application/json",
      },
    });
    
    let jsonStr = response.text.trim();
    const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
    const match = jsonStr.match(fenceRegex);
    if (match && match[2]) {
      jsonStr = match[2].trim();
    }

    try {
      const parsedData = JSON.parse(jsonStr) as T;
      return parsedData;
    } catch (parseError) {
      console.error("Failed to parse JSON response:", parseError, "Raw string:", jsonStr);
      return `Failed to parse AI response as JSON. Received: ${jsonStr}`;
    }

  } catch (error) {
    console.error('Error calling Gemini API for JSON:', error);
     if (error instanceof Error) {
        return `Error interacting with AI for JSON: ${error.message}`;
    }
    return 'An unknown error occurred while interacting with the AI for JSON.';
  }
};
