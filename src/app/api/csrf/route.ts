import { NextResponse } from "next/server";
import { generateCSRFToken, setCSRFTokenInCookies } from "@/lib/csrf";

export async function GET() {
  try {
    const token = generateCSRFToken();
    await setCSRFTokenInCookies(token);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error generating CSRF token:", error);
    return NextResponse.json(
      { error: "Failed to generate CSRF token" },
      { status: 500 }
    );
  }
}
