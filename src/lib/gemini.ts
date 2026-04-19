import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function classifyExpense(description: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Classify the following expense description into one of these categories: Food, Transport, Rent, Utilities, Entertainment, Health, Education, Shopping, Others. Description: "${description}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            reason: { type: Type.STRING },
          },
          required: ["category"],
        },
      },
    });

    const result = JSON.parse(response.text || '{"category": "Others"}');
    return result.category as string;
  } catch (error) {
    console.error("AI Error:", error);
    return "Others";
  }
}
