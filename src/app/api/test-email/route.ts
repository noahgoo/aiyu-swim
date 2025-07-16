import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    // Test 1: Check if API key is loaded
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({
        test: "API Key Check",
        status: "FAILED",
        error: "RESEND_API_KEY not found in environment variables",
      });
    }

    // Test 2: Check API key format (should start with 're_')
    if (!process.env.RESEND_API_KEY.startsWith("re_")) {
      return NextResponse.json({
        test: "API Key Format",
        status: "FAILED",
        error: "API key doesn't start with 're_' - may be invalid format",
      });
    }

    // Test 3: Test Resend connection with a simple API call
    try {
      const domains = await resend.domains.list();
      return NextResponse.json({
        test: "Resend Connection",
        status: "SUCCESS",
        apiKeyPresent: true,
        apiKeyFormat: "valid",
        domains: Array.isArray(domains.data)
          ? domains.data.map(
              (d: { name: string; status: string; verification: unknown }) => ({
                name: d.name,
                status: d.status,
                verification: d.verification,
              })
            )
          : [],
        message: "Successfully connected to Resend API",
      });
    } catch (apiError: unknown) {
      return NextResponse.json({
        test: "Resend Connection",
        status: "FAILED",
        apiKeyPresent: true,
        apiKeyFormat: "valid",
        error: apiError instanceof Error ? apiError.message : "Unknown error",
        details: apiError,
      });
    }
  } catch (error: unknown) {
    return NextResponse.json({
      test: "General Error",
      status: "FAILED",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
