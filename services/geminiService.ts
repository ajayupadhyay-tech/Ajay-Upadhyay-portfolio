
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  // Use a new instance per call to ensure the latest API key is used as per guidelines
  async getChatResponse(userMessage: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[]) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: history.concat([{ role: 'user', parts: [{ text: userMessage }] }]),
        config: {
          systemInstruction: "You are Ajay Upadhyay's AI assistant. Ajay is a Web & AI Intern based in Almora. Contact: 6395979790, Email: ajayupadhyayinfo26@gmail.com. Keep responses concise and modern.",
        }
      });
      return response.text || "Thinking mode offline. Try again later.";
    } catch (error) {
      return "Connection to my brain failed. Contact Ajay directly at 6395979790!";
    }
  }

  async analyzeSkill(skill: string) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Briefly analyze the tech skill: "${skill}". Provide 1) Difficulty level (Beginner/Intermediate/Advanced) and 2) Three key concepts to master it. Keep it very short.`
      });
      return response.text;
    } catch (error) {
      return "Skill analysis failed.";
    }
  }

  async suggestProject(interest: string) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest one modern, unique project idea for the interest area: "${interest}". Include a cool Title and a one-sentence description.`
      });
      return response.text;
    } catch (error) {
      return "Project suggestion failed.";
    }
  }

  async mentorCode(code: string) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Review this code snippet briefly: \`\`\`${code}\`\`\`. Suggest one optimization and one best practice. Keep it strictly under 50 words.`
      });
      return response.text;
    } catch (error) {
      return "Mentorship failed.";
    }
  }

  async mapCareer(role: string) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a 3-step high-level roadmap to become a "${role}". Mention one key tool for each step. Keep it concise.`
      });
      return response.text;
    } catch (error) {
      return "Career mapping failed.";
    }
  }

  async recommendStack(projectGoal: string) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Recommend a modern tech stack (Frontend, Backend, DB, AI Tool) for this goal: "${projectGoal}". Format as a short list.`
      });
      return response.text;
    } catch (error) {
      return "Stack recommendation failed.";
    }
  }
}

export const geminiService = new GeminiService();
