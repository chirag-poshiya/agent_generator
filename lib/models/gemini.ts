import { GoogleGenerativeAI } from "@google/generative-ai";

const getGeminiClient = () => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not set in environment variables");
  }
  return new GoogleGenerativeAI(apiKey);
};

export const generateContent = async (
  prompt: string
): Promise<{
  title: string;
  script: string;
  description: string;
  tags: string[];
}> => {
  const genAI = getGeminiClient();
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          title: parsed.title || "Untitled",
          script: parsed.script || text,
          description: parsed.description || "",
          tags: Array.isArray(parsed.tags) ? parsed.tags : [],
        };
      }
    } catch {
    }

    return {
      title: "Generated Content",
      script: text,
      description: "",
      tags: [],
    };
  } catch (error) {
    throw new Error(
      `Failed to generate content: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
};

