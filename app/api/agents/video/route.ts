import { NextRequest, NextResponse } from "next/server";
import { runVideoAgent, pollVideoStatus } from "@/lib/agent-sdk/video-agent";

export const POST = async (req: NextRequest) => {
  try {
    const { prompt, operationName } = await req.json();

    if (operationName) {
      const status = await pollVideoStatus(operationName);
      return NextResponse.json(status);
    }

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    const result = await runVideoAgent(prompt);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate video",
      },
      { status: 500 }
    );
  }
};

