# Security Implementation Guide

This document outlines the security measures implemented to protect the contact form from bot abuse and spam.

## Security Features Implemented

### 1. Rate Limiting

- **Location**: `src/lib/rate-limit.ts`
- **Protection**: Prevents rapid-fire submissions from the same IP address
- **Limits**: 3 contact form submissions per 15 minutes per IP
- **Implementation**: In-memory store (consider Redis for production scaling)

### 2. Google reCAPTCHA v3

- **Location**: `src/lib/recaptcha.ts`
- **Protection**: AI-powered bot detection with human behavior scoring
- **Threshold**: 0.5 minimum score (adjustable)
- **Integration**: Invisible to users, runs automatically on form submission

### 3. Honeypot Fields

- **Location**: `src/lib/honeypot.ts`
- **Protection**: Hidden form fields that only bots will fill out
- **Fields**: website, phone, company (invisible to humans)
- **Response**: Bot submissions are silently ignored (return success but don't send email)

### 4. CSRF Protection

- **Location**: `src/lib/csrf.ts` (already existed)
- **Protection**: Prevents cross-site request forgery attacks
- **Implementation**: Secure HTTP-only cookies with tokens

### 5. Input Sanitization

- **Location**: `src/lib/security.ts` (already existed)
- **Protection**: Prevents XSS attacks and malicious input
- **Features**: HTML escaping, length limits, email validation

### 6. Blocked Email List

- **Location**: `src/app/api/send/route.ts`
- **Protection**: Maintains a list of known spam/bot email addresses
- **Current**: Contains one blocked email, easily expandable

## Setup Instructions

### 1. reCAPTCHA Setup

1. Go to [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin/create)
2. Create a new site with reCAPTCHA v3
3. Add your domain (e.g., aiyuswim.com)
4. Copy the site key and secret key
5. Add to your environment variables:
   ```
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key_here
   RECAPTCHA_SECRET_KEY=your_secret_key_here
   ```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

### 3. Testing

The security measures are designed to be transparent to legitimate users:

- Real users won't see any difference in the form
- Bots will be automatically blocked
- Rate limiting only affects rapid submissions

## Monitoring and Maintenance

### Log Monitoring

Watch your server logs for these security events:

- `Rate limit exceeded for IP: [IP]` - Someone hitting rate limits
- `Honeypot triggered for IP [IP]: [reason]` - Bot caught by honeypot
- `reCAPTCHA failed for IP [IP]: [error]` - Low reCAPTCHA score
- `Blocked email submission from: [email]` - Known spam email blocked

### Adding Blocked Emails

To block additional spam emails, add them to the `BLOCKED_EMAILS` array in `src/app/api/send/route.ts`:

```typescript
const BLOCKED_EMAILS = [
  "ryates@rayengr.com",
  "new-spam@example.com", // Add new ones here
];
```

### Adjusting Security Levels

- **Rate Limiting**: Modify `RATE_LIMITS.CONTACT_FORM` in `src/lib/rate-limit.ts`
- **reCAPTCHA Score**: Change `minScore` in `src/lib/recaptcha.ts`
- **Honeypot Fields**: Add/remove fields in `src/lib/honeypot.ts`

## Security Layers Summary

1. **Client-side**: reCAPTCHA v3, honeypot fields (hidden)
2. **Server-side**: Rate limiting, CSRF validation, honeypot validation, reCAPTCHA verification
3. **Data layer**: Input sanitization, email validation, blocked email list
4. **Response layer**: Appropriate error messages, silent bot handling

This multi-layered approach ensures comprehensive protection while maintaining a smooth user experience for legitimate visitors
