/**
 * Rate limiting utilities for API endpoints
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory store for rate limiting (in production, consider using Redis)
const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up expired entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  resetTime: number;
}

/**
 * Check if request is within rate limit
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const resetTime = now + config.windowMs;

  const existing = rateLimitStore.get(identifier);

  if (!existing || now > existing.resetTime) {
    // First request or expired window
    rateLimitStore.set(identifier, {
      count: 1,
      resetTime: resetTime
    });

    return {
      success: true,
      limit: config.maxRequests,
      remaining: config.maxRequests - 1,
      resetTime: resetTime
    };
  }

  if (existing.count >= config.maxRequests) {
    // Rate limit exceeded
    return {
      success: false,
      limit: config.maxRequests,
      remaining: 0,
      resetTime: existing.resetTime
    };
  }

  // Increment count
  existing.count += 1;
  rateLimitStore.set(identifier, existing);

  return {
    success: true,
    limit: config.maxRequests,
    remaining: config.maxRequests - existing.count,
    resetTime: existing.resetTime
  };
}

/**
 * Get client IP address from request
 */
export function getClientIP(request: Request): string {
  // Check various headers for real IP (for when behind proxies)
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const clientIP = request.headers.get('x-client-ip');

  if (forwarded) {
    // x-forwarded-for can contain multiple IPs, take the first one
    return forwarded.split(',')[0].trim();
  }

  if (realIP) {
    return realIP;
  }

  if (clientIP) {
    return clientIP;
  }

  // Fallback - this won't work in production behind proxies
  return 'unknown';
}

/**
 * Rate limit configurations for different endpoints
 */
export const RATE_LIMITS = {
  CONTACT_FORM: {
    maxRequests: 3, // 3 submissions per window
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  EMAIL_SUBSCRIPTION: {
    maxRequests: 5, // 5 subscriptions per window
    windowMs: 10 * 60 * 1000, // 10 minutes
  },
  GENERAL_API: {
    maxRequests: 100, // 100 requests per window
    windowMs: 15 * 60 * 1000, // 15 minutes
  }
} as const;