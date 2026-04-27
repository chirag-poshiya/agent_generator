# Agent Generator - AI Studio

A production-ready AI Studio web application for generating content, images, and videos using Google AI services.

## Features

- **Content Generator**: Generate high-quality text content using Gemini 2.0 Pro/Flash
- **Image Generator**: Create stunning images with Imagen 3
- **Video Generator**: Produce professional videos with Veo 3 (with live progress tracking)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **AI Services**: Google Generative AI SDK & REST APIs

## Prerequisites

- Node.js 18+ installed
- A Google AI Studio API key ([Get one here](https://aistudio.google.com))

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agent_generator
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
GOOGLE_API_KEY=your_google_ai_key_here
```

Replace `your_google_ai_key_here` with your actual Google AI Studio API key.

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Project Structure

```
agent_generator/
├── app/
│   ├── (features)/
│   │   ├── dashboard/      # Dashboard page
│   │   ├── content/         # Content generator
│   │   ├── image/           # Image generator
│   │   └── video/           # Video generator
│   ├── api/
│   │   └── agents/          # API routes
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── layout/              # Layout components
│   └── ui/                  # UI components
├── lib/
│   ├── agent-sdk/          # Agent logic
│   ├── models/             # AI model wrappers
│   └── prompts/            # Prompt templates
└── styles/
    └── globals.css         # Global styles
```

## Usage

1. Navigate to the Dashboard to see all available generators
2. Select a generator (Content, Image, or Video)
3. Enter your prompt in the form
4. Click "Generate" and wait for the result
5. View and use the generated content

## API Key Configuration

The application uses a single Google AI Studio API key for all three services:
- **Gemini**: Uses the `@google/generative-ai` SDK
- **Imagen 3**: Uses REST API with the same key
- **Veo 3**: Uses REST API with the same key

All API calls are made server-side for security. Never expose your API key in client-side code.

## License

MIT

