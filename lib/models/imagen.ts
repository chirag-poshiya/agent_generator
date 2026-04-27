import axios from "axios";

interface ImagenResponse {
  generatedImages: Array<{
    imageBytes: string;
    mimeType: string;
  }>;
}

export const generateImage = async (prompt: string): Promise<string> => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not set in environment variables");
  }

  try {
    const response = await axios.post<ImagenResponse>(
      `https://generativelanguage.googleapis.com/v1beta/models/imagen-3:generateImages?key=${apiKey}`,
      {
        prompt: {
          text: prompt,
        },
        numberOfImages: 1,
        aspectRatio: "1:1",
        safetyFilterLevel: "block_some",
        personGeneration: "allow_all",
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (
      response.data.generatedImages &&
      response.data.generatedImages.length > 0
    ) {
      const imageData = response.data.generatedImages[0];
      return `data:${imageData.mimeType};base64,${imageData.imageBytes}`;
    }

    throw new Error("No image generated in response");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        `Failed to generate image: ${error.response?.data?.error?.message || error.message}`
      );
    }
    throw new Error(
      `Failed to generate image: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
};

