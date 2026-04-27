import { NextRequest, NextResponse } from "next/server";
import { runImageAgent } from "@/lib/agent-sdk/image-agent";

export const POST = async (req: NextRequest) => {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    const result = await runImageAgent(prompt);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate image",
      },
      { status: 500 }
    );
  }
};

