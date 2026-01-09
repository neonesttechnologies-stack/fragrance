import { GoogleGenAI, Type } from "@google/genai";
import { StrategicPlan } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateStrategicProposal = async (
  currentSite: string,
  competitorSite: string
): Promise<StrategicPlan> => {
  const ai = getAiClient();
  
  const prompt = `
    You are a World-Class Senior Solutions Architect and eCommerce Expert.
    A potential client wants to migrate their WordPress site (${currentSite}) to a modern Next.js/React stack.
    They admire a competitor's site (${competitorSite}) for its automation, speed, clean design, and elegance.
    
    Please provide a comprehensive, strategic proposal to win this contract.
    Focus on:
    1. Performance & SEO (Core Web Vitals).
    2. Modern UX/UI (Clean, Luxury aesthetic).
    3. Automation opportunities (AI descriptions, smart recommendations).
    4. Technical stack recommendation (Next.js, Tailwind, etc.).
    5. A realistic roadmap.
    
    Output MUST be valid JSON matching the StrategicPlan schema.
    Budget estimates should be realistic for a custom, high-end headless eCommerce build.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["title", "content"]
              }
            },
            estimatedTimeline: { type: Type.STRING },
            budgetRange: { type: Type.STRING }
          },
          required: ["summary", "sections", "estimatedTimeline", "budgetRange"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as StrategicPlan;
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Error generating proposal:", error);
    // Fallback if API fails
    return {
      summary: "We have analyzed your request. Migrating to Next.js will significantly improve your Core Web Vitals and conversion rates.",
      sections: [
        { title: "Error", content: ["Unable to generate full detailed report at this moment. Please check API Key."] }
      ],
      estimatedTimeline: "8-12 Weeks",
      budgetRange: "$15,000 - $25,000"
    };
  }
};

export const generateMarketingCopy = async (productName: string, brand: string): Promise<string> => {
  const ai = getAiClient();
  const prompt = `Write a short, luxurious, and captivating one-sentence product description for the perfume "${productName}" by "${brand}".`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || `Experience the luxury of ${productName}.`;
  } catch (error) {
    return `Experience the luxury of ${productName}.`;
  }
};

export const getChatResponse = async (history: {role: string, parts: {text: string}[]}[], userMessage: string): Promise<string> => {
    const ai = getAiClient();
    try {
        const chat = ai.chats.create({
            model: "gemini-3-flash-preview",
            config: {
                systemInstruction: "You are a 'Fragrance Sommelier' for a high-end luxury perfume website. Your tone is sophisticated, knowledgeable, and helpful. You help users find perfumes based on their moods, seasons, or ingredient preferences. Keep answers concise (under 50 words) and elegant.",
            },
            history: history
        });

        const result = await chat.sendMessage({ message: userMessage });
        return result.text || "I apologize, I am having trouble sensing the notes right now.";
    } catch (error) {
        console.error(error);
        return "I apologize, I am currently overwhelmed with requests. Please try again in a moment.";
    }
}