import { GoogleGenAI } from "@google/genai";
import { Patient } from "../types";

// Initialize Gemini
// NOTE: In a real production build, ensure API_KEY is set in your environment.
// For this demo, we assume the environment variable is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_NAME = 'gemini-3-flash-preview';

export const generateRecallMessage = async (patient: Patient, type: 'sms' | 'email'): Promise<string> => {
  try {
    const prompt = `
      You are an AI assistant for a high-end dental practice called "Lumina Dental".
      Write a ${type === 'sms' ? 'short, casual SMS (under 160 chars)' : 'professional but warm email'} 
      to a patient named ${patient.name}.
      
      Context:
      - Last Visit: ${patient.lastVisit}
      - Status: ${patient.status}
      - Insight: ${patient.aiInsights || 'None'}
      - Treatment due: ${patient.treatmentType}
      
      Goal: Get them to click the booking link or call.
      Tone: Friendly, helpful, concise. Do not sound robotic.
      
      For SMS, do not include subject lines.
      For Email, include a Subject line.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Could not generate message.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating AI message. Please try again.";
  }
};

export const analyzeSchedule = async (scheduleData: string): Promise<string> => {
    try {
        const prompt = `
            Analyze this dental schedule JSON snippet and provide 3 specific, actionable recommendations 
            for the front desk to optimize the day. Focus on filling gaps and confirming risk patients.
            Keep it bulleted and under 50 words per recommendation.
            
            Schedule Data:
            ${scheduleData}
        `;

        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: prompt,
        });

        return response.text || "Analysis unavailable.";

    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Could not analyze schedule at this time.";
    }
}
