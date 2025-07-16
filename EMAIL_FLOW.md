# Email Flow Documentation

## Overview

This document outlines the email functionality for the Aiyu Swimwear website.

## Email Scenarios

### 1. Contact Form Emails

**When:** User submits a message via the Contact page
**From:** `hello@aiyuswim.com`
**To:** `hello@aiyuswim.com`
**API Endpoint:** `/api/send`
**Purpose:** Notify the company of new contact form submissions

**Email Content:**

- Subject: "New Contact Form Message from [Name]: [Subject]"
- Includes: Sender name, email, subject, and message
- Reply-To: Set to sender's email for easy response

### 2. Order Confirmation Emails

**When:** Customer completes a purchase
**From:** `hello@aiyuswim.com`
**To:** Two emails sent:

1. `hello@aiyuswim.com` (company notification)
2. `[customer-email]` (customer confirmation)
   **API Endpoint:** `/api/send-email`
   **Purpose:** Notify company of new orders and confirm order to customer

**Company Email Content:**

- Subject: "New Order Received: #[OrderNumber]"
- Includes: Order details, customer info, shipping address, items, total

**Customer Email Content:**

- Subject: "Your Aiyu Swim Order Confirmation #[OrderNumber]"
- Includes: Order details, shipping address, items, total, contact info

## Technical Setup

### Required Environment Variables

```env
RESEND_API_KEY=re_your_api_key_here
```

### Domain Configuration

- Domain: `aiyuswim.com` must be verified in Resend
- From address: `hello@aiyuswim.com` must be authorized

### DNS Records Required

For full email functionality, these DNS records should be configured:

- TXT record for domain verification
- CNAME record for email delivery
- MX record for receiving emails
- SPF record for email authentication

## Testing

### Automated Test Suite

Run the comprehensive test suite:

```bash
node test-email-system.js
```

### Individual Test Endpoints

- `/api/test-email` - Test API key and connection
- `/api/test-email-domain` - Test domain verification
- `/api/test-email-simple` - Test basic email sending
- `/api/send` - Test contact form (POST with form data)
- `/api/send-email` - Test order confirmation (POST with order data)

## Troubleshooting

### Common Issues

1. **API Key Not Found** - Check `.env` file and RESEND_API_KEY
2. **Domain Not Verified** - Verify aiyuswim.com in Resend dashboard
3. **DNS Records Missing** - Add required DNS records in GoDaddy
4. **Email Not Sending** - Check domain verification status

### Error Messages

- "RESEND_API_KEY not found" → Set environment variable
- "Domain not verified" → Complete domain verification in Resend
- "Failed to send email" → Check domain status and DNS records
