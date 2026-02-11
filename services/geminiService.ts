
import { GoogleGenAI, Type } from "@google/genai";
import { MarketingTrend } from "../types";

const API_KEY = process.env.API_KEY;

export const getMarketingTrends = async (): Promise<MarketingTrend[]> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "List the top 4 most important digital marketing trends of 2024 and early 2025. Be specific and data-driven.",
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            relevance: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
            sourceUrl: { type: Type.STRING }
          },
          required: ["title", "description", "relevance"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("Failed to parse marketing trends", e);
    return [];
  }
};

export const generateStrategy = async (businessInfo: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Act as a world-class digital marketing strategist. Create a comprehensive growth strategy for the following business: ${businessInfo}. Focus on SEO, Paid Search, and Content Marketing.`,
    config: {
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });
  return response.text;
};

export const chatWithPro = async (message: string, useThinking: boolean = false) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const config: any = {};
  if (useThinking) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: "You are an AI advisor for a digital marketer's portfolio. You help potential clients understand the benefits of hiring a digital marketing expert. You are professional, analytical, and persuasive.",
      ...config
    }
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
