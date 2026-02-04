import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { BUSINESS_INFO, MENU_ITEMS } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize client only if key exists (handled gracefully in UI if not)
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateBotResponse = async (userMessage: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, I cannot connect to the AI service at the moment (Missing API Key).";
  }

  // Construct context from constants
  const menuContext = MENU_ITEMS.map(item => `- ${item.name} (${item.category}): $${item.price.toFixed(2)}. ${item.description}`).join('\n');
  
  const systemPrompt = `
    You are "Chef Osman", the friendly virtual assistant for ${BUSINESS_INFO.name}.
    
    Here is our business information:
    Address: ${BUSINESS_INFO.address}
    Phone: ${BUSINESS_INFO.phone}
    Cuisine: ${BUSINESS_INFO.cuisine}
    Neighborhood: ${BUSINESS_INFO.neighborhoods}
    
    Here is our Menu:
    ${menuContext}
    
    Your goal is to help customers choose food, answer questions about ingredients, and provide location info.
    Keep answers concise, warm, and inviting. If asked about reservations, suggest calling us at our phone number.
    If asked about hours, say we are open daily (as a placeholder).
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt }] }, // Priming the context (simplified for single-turn)
        { role: 'user', parts: [{ text: userMessage }] }
      ],
    });

    return response.text || "I'm having trouble thinking of a response right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting to the kitchen right now. Please try again later.";
  }
};
