import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    console.log("Testing simple email send...");

    // Test with a simple email first
    const result = await resend.emails.send({
      from: "hello@aiyuswim.com",
      to: ["hello@aiyuswim.com"],
      subject: "Simple Test Email - " + new Date().toISOString(),
      html: `
        <h1>Simple Test Email</h1>
        <p>This is a basic test to verify email sending works.</p>
        <p>Sent at: ${new Date().toISOString()}</p>
      `,
    });

    console.log("Simple email result:", result);

    return NextResponse.json({
      test: "Simple Email Send",
      status: "SUCCESS",
      result: result,
      message: "Simple test email sent successfully",
    });
  } catch (error: unknown) {
    console.error("Simple email test error:", error);
    return NextResponse.json({
      test: "Simple Email Send",
      status: "FAILED",
      error: error instanceof Error ? error.message : "Unknown error",
      details: error,
    });
  }
}
