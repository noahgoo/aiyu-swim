# Deployment Guide for Aiyu Website

## Prerequisites

- Vercel account (free tier available)
- Custom domain name
- Stripe account (for payments)
- Resend account (for emails)

## Step 1: Environment Variables Setup

Create a `.env.local` file in your project root with the following variables:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret_here

# Email Configuration (Resend)
RESEND_API_KEY=your_resend_api_key_here

# Next.js Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel CLI

1. Install Vercel CLI:

   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:

   ```bash
   vercel login
   ```

3. Deploy your project:
   ```bash
   vercel
   ```

### Option B: Deploy via GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables in Vercel dashboard
6. Deploy

## Step 3: Configure Environment Variables in Vercel

In your Vercel dashboard:

1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add all the variables from your `.env.local` file
4. Make sure to set them for "Production", "Preview", and "Development"

## Step 4: Connect Custom Domain

### In Vercel Dashboard:

1. Go to your project settings
2. Click on "Domains"
3. Add your custom domain
4. Vercel will provide DNS records to configure

### In Your Domain Registrar:

Configure these DNS records:

**For Apex Domain (example.com):**

- Type: A
- Name: @
- Value: 216.198.79.1

**For www subdomain:**

- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com

**Alternative: Use CNAME for apex domain (if supported):**

- Type: CNAME
- Name: @
- Value: cname.vercel-dns.com

**Note:** Vercel has updated their IP addresses. The old records (76.76.19.36 and 76.76.21.21) will continue to work but the new IP (216.198.79.1) is recommended for new configurations.

## Step 5: Configure Stripe Webhooks

1. Go to your Stripe Dashboard
2. Navigate to "Developers" > "Webhooks"
3. Add endpoint: `https://your-domain.com/api/webhooks/stripe`
4. Select events: `checkout.session.completed`, `payment_intent.succeeded`
5. Copy the webhook secret and add it to your Vercel environment variables

## Step 6: Test Your Deployment

1. Visit your custom domain
2. Test the checkout flow
3. Verify email functionality
4. Check admin dashboard access

## Step 7: SSL Certificate

Vercel automatically provides SSL certificates for custom domains. The process usually takes 24-48 hours.

## Troubleshooting

### Common Issues:

1. **Environment variables not working**: Make sure they're set in Vercel dashboard
2. **Domain not resolving**: Check DNS configuration and wait for propagation
3. **Stripe webhooks failing**: Verify webhook URL and secret
4. **Build errors**: Check Vercel build logs for specific errors

### Performance Optimization:

- Images are automatically optimized by Next.js
- Consider enabling Vercel Analytics
- Monitor Core Web Vitals in Vercel dashboard

## Post-Deployment Checklist

- [ ] Custom domain is working
- [ ] SSL certificate is active
- [ ] Stripe payments are processing
- [ ] Email notifications are sending
- [ ] Admin dashboard is accessible
- [ ] All pages are loading correctly
- [ ] Mobile responsiveness is working
- [ ] Performance is acceptable

## Support

- Vercel Documentation: https://vercel.com/docs
- Stripe Documentation: https://stripe.com/docs
- Next.js Documentation: https://nextjs.org/docs
