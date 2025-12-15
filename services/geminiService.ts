import { GoogleGenAI, Type } from "@google/genai";
import { DesignAdvice } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getDesignAdvice = async (userQuery: string): Promise<DesignAdvice> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const model = "gemini-2.5-flash";
  const systemInstruction = `
    You are a world-class interior designer for 'Lumina Interiors'.
    Your goal is to provide sophisticated, personalized design advice based on the user's description.
    Provide a cohesive color palette (5 hex codes), 3 specific furniture item types to look for, a styling tip, and a short mood description.
    Keep the tone elegant, minimalist, and warm.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userQuery,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colorPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 5 hex color codes representing the palette",
            },
            suggestedItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 specific furniture pieces to acquire",
            },
            stylingTip: {
              type: Type.STRING,
              description: "A practical interior design tip",
            },
            moodDescription: {
              type: Type.STRING,
              description: "A short, evocative description of the room's vibe",
            },
          },
          required: ["colorPalette", "suggestedItems", "stylingTip", "moodDescription"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as DesignAdvice;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
