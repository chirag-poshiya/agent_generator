import { NextRequest, NextResponse } from "next/server";
import { runContentAgent } from "@/lib/agent-sdk/content-agent";

export const POST = async (req: NextRequest) => {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    const result = await runContentAgent(prompt);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate content",
      },
      { status: 500 }
    );
  }
};

