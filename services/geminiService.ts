import { GoogleGenAI, Chat } from "@google/genai";

// Ensure API Key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

// Singleton chat instance to maintain history during session
let chatInstance: Chat | null = null;

export const getGeminiChat = (): Chat => {
  if (!chatInstance) {
    chatInstance = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are an expert Yacht Management Assistant for 'Onshore CRM'. 
        You help crew coordinators and operations managers with tasks like drafting emails to clients, 
        summarizing maintenance reports, and suggesting itinerary ideas for charters. 
        Keep responses professional, concise, and formatted for a luxury business context.`,
      },
    });
  }
  return chatInstance;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure process.env.API_KEY.";
  }

  try {
    const chat = getGeminiChat();
    const result = await chat.sendMessage({ message });
    return result.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error communicating with the AI service.";
  }
};