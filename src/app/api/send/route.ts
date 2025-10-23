import { Resend } from "resend";
import { NextResponse } from "next/server";
import {
  sanitizeText,
  validateEmail,
  validateRequiredFields,
} from "@/lib/security";
import { getCSRFTokenFromCookies } from "@/lib/csrf";
import { checkRateLimit, getClientIP, RATE_LIMITS } from "@/lib/rate-limit";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { validateHoneypot } from "@/lib/honeypot";

const resend = new Resend(process.env.RESEND_API_KEY);

// Blocked email addresses (spam/bot emails)
const BLOCKED_EMAILS = [
  'ryates@rayengr.com',
  // Add more email addresses here as needed
];

export async function POST(request: Request) {
  try {
    const requestData = await request.json();
    const { name, email, subject, message, recaptchaToken } = requestData;


    // 1. Rate limiting check
    const clientIP = getClientIP(request);
    const rateLimitResult = checkRateLimit(clientIP, RATE_LIMITS.CONTACT_FORM);

    if (!rateLimitResult.success) {
      console.log(`Rate limit exceeded for IP: ${clientIP}`);
      return NextResponse.json(
        {
          error: "Too many requests. Please wait before submitting again.",
          retryAfter: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000)
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': rateLimitResult.resetTime.toString()
          }
        }
      );
    }

    // 2. Honeypot validation
    const honeypotResult = validateHoneypot(requestData);
    if (!honeypotResult.success) {
      console.log(`Honeypot triggered for IP ${clientIP}: ${honeypotResult.reason}`);
      // Return success to not tip off bots, but don't actually send email
      return NextResponse.json({ success: true });
    }

    // 3. reCAPTCHA verification
    if (recaptchaToken) {
      const recaptchaResult = await verifyRecaptcha(recaptchaToken);
      if (!recaptchaResult.success) {
        console.log(`reCAPTCHA failed for IP ${clientIP}: ${recaptchaResult.error}`);
        return NextResponse.json(
          { error: "Security verification failed. Please try again." },
          { status: 403 }
        );
      }
      console.log(`reCAPTCHA passed for IP ${clientIP} with score: ${recaptchaResult.score}`);
    } else {
      console.log(`No reCAPTCHA token provided for IP ${clientIP}`);
      return NextResponse.json(
        { error: "Security verification required. Please refresh and try again." },
        { status: 403 }
      );
    }

    // 4. Validate CSRF token from cookies
    const storedToken = await getCSRFTokenFromCookies();
    if (!storedToken) {
      console.error("CSRF token not found in cookies");
      return NextResponse.json(
        { error: "Invalid request. Please refresh the page and try again." },
        { status: 403 }
      );
    }

    // 5. Validate required fields
    const missingFields = validateRequiredFields(
      { name, email, subject, message },
      ["name", "email", "subject", "message"]
    );

    if (missingFields.length > 0) {
      console.error("Missing required fields:", missingFields);
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(", ")}` },
        { status: 400 }
      );
    }

    // Validate email format
    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Check if email is blocked
    const normalizedEmail = email.toLowerCase().trim();
    if (BLOCKED_EMAILS.includes(normalizedEmail)) {
      console.log(`Blocked email submission from: ${normalizedEmail}`);
      return NextResponse.json(
        { error: "Unable to process your request. Please try again later." },
        { status: 403 }
      );
    }

    // Sanitize all input to prevent XSS
    const sanitizedName = sanitizeText(name, 100);
    const sanitizedEmail = email.toLowerCase().trim(); // Email is already validated
    const sanitizedSubject = sanitizeText(subject, 200);
    const sanitizedMessage = sanitizeText(message, 2000);

    // Check if RESEND_API_KEY is configured
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    console.log("Attempting to send email to:", "hello@aiyuswim.com");

    const { data, error } = await resend.emails.send({
      from: "contact@aiyuswim.com",
      to: ["hello@aiyuswim.com"],
      subject: `New Contact Form Message from ${sanitizedName}: ${sanitizedSubject}`,
      html: `
        <h2>New Contact Form Message</h2>
        <p><strong>From:</strong> ${sanitizedName} (${sanitizedEmail})</p>
        <p><strong>Subject:</strong> ${sanitizedSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${sanitizedMessage}</p>
        <hr>
        <p><em>This message was sent from your website contact form.</em></p>
      `,
      replyTo: sanitizedEmail,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Unexpected error in send API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
