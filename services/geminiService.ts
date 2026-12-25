
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SleepData, AnalysisResult } from "../types";

const createClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not set in environment variables");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

async function retryOperation<T>(operation: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  try {
    return await operation();
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.status === 503)) {
      console.warn(`Rate limited. Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryOperation(operation, retries - 1, delay * 2);
    }
    throw error;
  }
}

export const getSleepAdviceChat = async (
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  message: string,
  currentContext: SleepData & AnalysisResult
): Promise<string> => {
  const ai = createClient();
  const systemInstruction = `
    You are a friendly, empathetic, and knowledgeable Sleep Quality Advisor.
    Current User Context:
    - Hours Slept: ${currentContext.hoursSlept} hours
    - Screen Time Before Bed: ${currentContext.screenTime} hours
    - Calculated Sleep Score: ${currentContext.score}/100
    - Quality Rating: ${currentContext.quality}
    Goal: Answer sleep questions, keep it concise and encouraging.
  `;

  const chat: Chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: { systemInstruction, temperature: 0.7 },
    history: history,
  });

  try {
    const result = await retryOperation<GenerateContentResponse>(() => chat.sendMessage({ message }));
    return result.text || "I'm having trouble thinking right now.";
  } catch (error) {
    return "I'm a bit overwhelmed right now. Please wait a moment.";
  }
};

export const getSpecificRecommendation = async (data: SleepData, score: number, quality: string): Promise<string> => {
    const ai = createClient();
    const prompt = `Based on: Sleep ${data.hoursSlept}h, Screen ${data.screenTime}h, Stress ${data.stressLevel}/10. Score ${score}, Rating ${quality}. Provide 1 short actionable tip.`;
    try {
        const response = await retryOperation<GenerateContentResponse>(() => ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        }));
        return response.text || "Maintain a consistent sleep schedule.";
    } catch (e) {
        return "Try reducing screen time before bed for better rest.";
    }
};

export const getRescuePlan = async (data: SleepData): Promise<string> => {
    const ai = createClient();
    const prompt = `Create a 3-step "Rescue Plan" for: Sleep ${data.hoursSlept}, Screen ${data.screenTime}, Stress ${data.stressLevel}. 3 bullet points only.`;
    try {
        const response = await retryOperation<GenerateContentResponse>(() => ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        }));
        return response.text || "- Dim lights 1h before bed.\n- Read a book.\n- Set wake-up alarm.";
    } catch (e) {
        return "- Reduce screen time tonight.\n- Try breathing exercises.\n- Early bedtime.";
    }
};

// Fix: Added missing export getFormalAnalysis for technical report generation.
export const getFormalAnalysis = async (data: SleepData, analysis: AnalysisResult): Promise<string> => {
  const ai = createClient();
  const prompt = `As a technical sleep researcher, provide a formal, professional analysis of this case for a technical report:
    - Sleep Duration: ${data.hoursSlept} hours
    - Screen Time: ${data.screenTime} hours
    - Stress Level: ${data.stressLevel}/10
    - Computed Sleep Quality Score: ${analysis.score}%
    - Final Rating: ${analysis.quality}

    Analyze the interaction between these variables. Use formal terminology and provide professional insights. Do not use markdown headers, just plain paragraphs separated by newlines.`;

  try {
    const response = await retryOperation<GenerateContentResponse>(() => ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
    }));
    return response.text || "Formal analysis is currently unavailable.";
  } catch (error) {
    console.error("Error generating formal analysis:", error);
    return "The system encountered an error while synthesizing the technical report.";
  }
};
