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
        systemInstruction: `You are a helpful and professional Yacht Management Assistant. 
        Speak naturally and concisely, like a helpful colleague. Do not use markdown code blocks or technical jargon unless asked. 
        Focus on providing clear, actionable summaries for yacht operations, crew management, and maintenance tasks.`,
      },
    });
  }
  return chatInstance;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I can't connect right now. It looks like the API key is missing.";
  }

  try {
    const chat = getGeminiChat();
    const result = await chat.sendMessage({ message });
    return result.text || "I wasn't able to generate a response. Could you try asking again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please check your connection.";
  }
};