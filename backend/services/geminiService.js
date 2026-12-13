import { GoogleGenAI } from "@google/genai";

export const generateGeminiReply = async (message) => {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await ai.interactions.create({
    model: "gemini-3.8-flash",
    input: message,
  });

  return response.output_text;
};
