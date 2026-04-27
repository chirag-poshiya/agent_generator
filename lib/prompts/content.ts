export const generateContentPrompt = (userPrompt: string): string => {
  return `You are a professional content creator. Generate high-quality content based on the following request:

${userPrompt}

Please provide your response in the following JSON format:
{
  "title": "A compelling title for the content",
  "script": "The full content script or body text",
  "description": "A brief description or summary",
  "tags": ["tag1", "tag2", "tag3"]
}

Ensure the content is engaging, well-structured, and relevant to the request.`;
};

