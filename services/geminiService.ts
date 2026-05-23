
import { GoogleGenAI, Type } from "@google/genai";
import { SkinCounts, MLRank } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAccountValuation = async (rank: MLRank, skins: SkinCounts, level: number) => {
  try {
    const prompt = `Berikan estimasi harga pasar dalam Rupiah (IDR) untuk akun Mobile Legends dengan kriteria berikut:
    - Rank: ${rank}
    - Level: ${level}
    - Skin Legends: ${skins.legends}
    - Skin Epic: ${skins.epic}
    - Skin Elite: ${skins.elite}
    - Skin Basic: ${skins.basic}
    
    Jelaskan juga alasan mengapa harga tersebut disarankan secara singkat dalam bahasa Indonesia.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedPrice: { type: Type.NUMBER, description: "Recommended price in IDR" },
            reasoning: { type: Type.STRING, description: "Short explanation for the price" }
          },
          required: ["estimatedPrice", "reasoning"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error evaluating account:", error);
    return null;
  }
};
