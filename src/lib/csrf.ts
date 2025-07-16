/**
 * CSRF (Cross-Site Request Forgery) Protection
 */

import { cookies } from "next/headers";

/**
 * Generates a CSRF token
 */
export function generateCSRFToken(): string {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
}

/**
 * Validates CSRF token from request
 */
export function validateCSRFToken(token: string, storedToken: string): boolean {
  if (!token || !storedToken) return false;
  return token === storedToken;
}

/**
 * Gets CSRF token from cookies
 */
export async function getCSRFTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("csrf-token")?.value || null;
}

/**
 * Sets CSRF token in cookies
 */
export async function setCSRFTokenInCookies(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set("csrf-token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 3600, // 1 hour
  });
}
