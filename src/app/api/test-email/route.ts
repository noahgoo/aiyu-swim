import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    console.log("Testing email configuration...");
    console.log("RESEND_API_KEY exists:", !!process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["hello@aiyuswim.com"],
      subject: "Test email from Aiyu website",
      html: "<p>This is a test email to verify the email configuration is working.</p>",
    });

    if (error) {
      console.error("Test email error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log("Test email sent successfully:", data);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Test email unexpected error:", error);
    return NextResponse.json({ error: "Test failed" }, { status: 500 });
  }
}
