import { generateContentPrompt } from "@/lib/prompts/content";
import { generateContent } from "@/lib/models/gemini";

export interface ContentResult {
  title: string;
  script: string;
  description: string;
  tags: string[];
}

export const runContentAgent = async (userPrompt: string): Promise<ContentResult> => {
  if (!userPrompt || userPrompt.trim().length === 0) {
    throw new Error("Prompt cannot be empty");
  }

  const prompt = generateContentPrompt(userPrompt);
  const result = await generateContent(prompt);
  
  return result;
};

