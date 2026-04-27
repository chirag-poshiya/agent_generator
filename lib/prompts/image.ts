export const generateImagePrompt = (userPrompt: string): string => {
  return `Generate a high-quality, detailed image based on the following description: ${userPrompt}

The image should be:
- Photorealistic and visually appealing
- Well-composed with good lighting
- Professional quality
- Relevant to the description provided`;
};

