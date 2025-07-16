import { NextResponse } from "next/server";

export async function GET() {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        status: "ERROR",
        message: "No API key found in environment variables",
        keyExists: false,
      });
    }

    return NextResponse.json({
      status: "SUCCESS",
      keyExists: true,
      keyLength: apiKey.length,
      keyPrefix: apiKey.substring(0, 10) + "...",
      keySuffix: "..." + apiKey.substring(apiKey.length - 4),
      keyFormat: apiKey.startsWith("re_")
        ? "Valid Resend format"
        : "Invalid format",
    });
  } catch (error: unknown) {
    return NextResponse.json({
      status: "ERROR",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
