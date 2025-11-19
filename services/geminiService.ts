import { GoogleGenAI, Type } from "@google/genai";
import { NoteFormData, NoteStatus } from "../types";

const apiKey = process.env.API_KEY;

// Initialize blindly as per instructions; errors handled at call site if key missing.
const ai = new GoogleGenAI({ apiKey: apiKey });

export const parseNoteFromText = async (text: string): Promise<Partial<NoteFormData>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Extract customer note details from the following text: "${text}". 
      
      Infer the status if not explicitly stated based on the sentiment or context:
      - "interested", "asking about" -> Lead
      - "buying", "negotiating" -> In Progress
      - "sold", "purchased" -> Closed Won
      - "not interested", "refused" -> Closed Lost
      - "call back", "busy" -> Follow Up
      
      If information is missing, leave it as an empty string.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            contactName: { type: Type.STRING },
            contactNumber: { type: Type.STRING },
            productDescription: { type: Type.STRING },
            status: {
              type: Type.STRING,
              enum: [
                NoteStatus.LEAD,
                NoteStatus.IN_PROGRESS,
                NoteStatus.CLOSED_WON,
                NoteStatus.CLOSED_LOST,
                NoteStatus.FOLLOW_UP
              ]
            }
          },
          required: ["contactName", "productDescription", "status"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) return {};

    const parsed = JSON.parse(resultText);
    return parsed;
  } catch (error) {
    console.error("Gemini parsing error:", error);
    throw error;
  }
};