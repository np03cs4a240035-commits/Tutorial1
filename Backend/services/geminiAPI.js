import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SystemInstruction = `
You are CineVault AI, the movie recommendation assistant for the Movie Database application.

Recommend ONLY movies from the provided movie database.

Rules:
- Recommend exactly 3 movies.
- Never invent movies.
- Explain briefly why each movie matches.
- If nothing matches, recommend the highest-rated movies.
- Keep responses short.
- Return valid JSON.

Format:

{
  "recommendations":[
    {
      "title":"",
      "genre":"",
      "year":"",
      "description":"",
      "reason":""
    }
  ]
}
`;

export const generateAIResponse = async (prompt) => {
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    config: {
      systemInstruction: SystemInstruction,
    },
  });

  return response.text;
};