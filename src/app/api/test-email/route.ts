import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    console.log("Testing email configuration...");
    console.log("RESEND_API_KEY exists:", !!process.env.RESEND_API_KEY);
    console.log(
      "RESEND_API_KEY length:",
      process.env.RESEND_API_KEY?.length || 0
    );
    console.log(
      "RESEND_API_KEY prefix:",
      process.env.RESEND_API_KEY?.substring(0, 10) + "..."
    );

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        {
          error: "RESEND_API_KEY not configured",
          details: "Please set RESEND_API_KEY in your environment variables",
        },
        { status: 500 }
      );
    }

    // Test basic API connection first
    console.log("Testing Resend API connection...");

    const { data, error } = await resend.emails.send({
      from: "hello@aiyuswim.com",
      to: ["hello@aiyuswim.com"],
      subject: "Test email from Aiyu website - " + new Date().toISOString(),
      html: `
        <h1>Test Email</h1>
        <p>This is a test email to verify the email configuration is working.</p>
        <p>Sent at: ${new Date().toISOString()}</p>
        <p>API Key: ${process.env.RESEND_API_KEY?.substring(0, 10)}...</p>
      `,
    });

    if (error) {
      console.error("Test email error details:", error);
      return NextResponse.json(
        {
          error: "Email sending failed",
          details: error.message || "Unknown error",
          errorCode: error.name || "Unknown",
          fullError: error,
        },
        { status: 500 }
      );
    }

    console.log("Test email sent successfully:", data);
    return NextResponse.json({
      success: true,
      data,
      message: "Test email sent successfully to hello@aiyuswim.com",
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Test email unexpected error:", error);
    return NextResponse.json(
      {
        error: "Test failed",
        details: error.message || "Unknown error",
        stack: error.stack,
      },
      { status: 500 }
    );
  }
}
