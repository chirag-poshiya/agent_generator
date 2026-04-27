export const generateVideoPrompt = (userPrompt: string): string => {
  return `Generate a high-quality video based on the following description: ${userPrompt}

The video should be:
- Smooth and professional
- Well-paced with appropriate duration
- Visually engaging
- Relevant to the description provided`;
};

