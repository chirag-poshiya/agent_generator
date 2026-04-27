import { generateVideoPrompt } from "@/lib/prompts/video";
import { generateVideo, checkVideoStatus } from "@/lib/models/veo";

export interface VideoResult {
  videoUrl?: string;
  videoBytes?: string;
  done: boolean;
  error?: string;
}

export const runVideoAgent = async (
  userPrompt: string
): Promise<{ operationName: string }> => {
  if (!userPrompt || userPrompt.trim().length === 0) {
    throw new Error("Prompt cannot be empty");
  }

  const prompt = generateVideoPrompt(userPrompt);
  const { operationName } = await generateVideo(prompt);
  
  return { operationName };
};

export const pollVideoStatus = async (
  operationName: string
): Promise<VideoResult> => {
  const status = await checkVideoStatus(operationName);

  if (status.error) {
    return {
      done: true,
      error: status.error.message,
    };
  }

  if (status.done && status.response) {
    return {
      done: true,
      videoUrl: status.response.videoUri,
      videoBytes: status.response.videoBytes,
    };
  }

  return {
    done: false,
  };
};

