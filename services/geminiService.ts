
import { GoogleGenAI, Type } from "@google/genai";
import { ImageAnalysis } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeImageWithGemini = async (base64Image: string): Promise<ImageAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(',')[1],
          },
        },
        {
          text: "Analyse cette image pour une retouche photo professionnelle. Identifie le sujet (portrait, paysage, produit, etc.), diagnostique les problèmes (sous-exposition, couleurs ternes, bruit numérique), et fournis des valeurs d'amélioration précises. Réponds uniquement en JSON. IMPORTANT: Le diagnostic et les suggestions doivent être en FRANÇAIS.",
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          subjectType: { type: Type.STRING },
          diagnosis: { type: Type.STRING },
          enhancements: {
            type: Type.OBJECT,
            properties: {
              brightness: { type: Type.NUMBER, description: "Décalage de luminosité de -100 à 100" },
              contrast: { type: Type.NUMBER, description: "Décalage de contraste de -100 à 100" },
              saturation: { type: Type.NUMBER, description: "Décalage de saturation de -100 à 100" },
              temperature: { type: Type.NUMBER, description: "Décalage de température de -100 à 100 (positif est plus chaud)" },
              sharpness: { type: Type.NUMBER, description: "Niveau de netteté de 0 à 100" },
              denoise: { type: Type.NUMBER, description: "Réduction du bruit de 0 à 100" }
            },
            required: ["brightness", "contrast", "saturation", "temperature", "sharpness", "denoise"]
          },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["subjectType", "diagnosis", "enhancements", "suggestions"]
      }
    }
  });

  try {
    const text = response.text || "{}";
    const analysis = JSON.parse(text) as ImageAnalysis;
    return analysis;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Résultat d'analyse invalide de l'IA");
  }
};
