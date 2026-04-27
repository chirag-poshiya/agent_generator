import { generateImagePrompt } from "@/lib/prompts/image";
import { generateImage } from "@/lib/models/imagen";

export interface ImageResult {
  imageUrl: string;
}

export const runImageAgent = async (userPrompt: string): Promise<ImageResult> => {
  if (!userPrompt || userPrompt.trim().length === 0) {
    throw new Error("Prompt cannot be empty");
  }

  const prompt = generateImagePrompt(userPrompt);
  const imageUrl = await generateImage(prompt);
  
  return { imageUrl };
};

