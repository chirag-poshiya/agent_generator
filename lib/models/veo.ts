import axios from "axios";

interface VeoOperation {
  name: string;
  done: boolean;
  response?: {
    videoUri?: string;
    videoBytes?: string;
  };
  error?: {
    message: string;
  };
}

export const generateVideo = async (
  prompt: string
): Promise<{ operationName: string }> => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not set in environment variables");
  }

  try {
    const response = await axios.post<{ name: string }>(
      `https://generativelanguage.googleapis.com/v1beta/models/veo-3:generateVideo?key=${apiKey}`,
      {
        prompt: {
          text: prompt,
        },
        duration: "SHORT",
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return { operationName: response.data.name };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        `Failed to start video generation: ${error.response?.data?.error?.message || error.message}`
      );
    }
    throw new Error(
      `Failed to start video generation: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
};

export const checkVideoStatus = async (
  operationName: string
): Promise<VeoOperation> => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not set in environment variables");
  }

  try {
    const response = await axios.get<VeoOperation>(
      `https://generativelanguage.googleapis.com/v1/${operationName}?key=${apiKey}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        `Failed to check video status: ${error.response?.data?.error?.message || error.message}`
      );
    }
    throw new Error(
      `Failed to check video status: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
};

