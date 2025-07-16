import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    console.log("Testing domain verification...");

    // Get domain details
    const domains = await resend.domains.list();

    // Find aiyuswim.com domain
    const aiyuDomain = Array.isArray(domains.data)
      ? domains.data.find((d: { name: string }) => d.name === "aiyuswim.com")
      : null;

    if (!aiyuDomain) {
      return NextResponse.json({
        test: "Domain Verification",
        status: "FAILED",
        error: "Domain 'aiyuswim.com' not found in Resend account",
        availableDomains: Array.isArray(domains.data)
          ? domains.data.map((d: { name: string }) => d.name)
          : [],
      });
    }

    return NextResponse.json({
      test: "Domain Verification",
      status: "SUCCESS",
      domain: {
        name: aiyuDomain.name,
        status: aiyuDomain.status,
        verification: aiyuDomain.verification,
        createdAt: aiyuDomain.createdAt,
        region: aiyuDomain.region,
      },
      message: "Domain found and verification status retrieved",
    });
  } catch (error: unknown) {
    console.error("Domain verification test error:", error);
    return NextResponse.json({
      test: "Domain Verification",
      status: "FAILED",
      error: error instanceof Error ? error.message : "Unknown error",
      details: error,
    });
  }
}
