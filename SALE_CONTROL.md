# 🏷️ Labor Day Sale Control Guide

## Overview
Your Labor Day sale is now controlled entirely through environment variables. No code deployments needed!

## Environment Variables

### Required Variables
- `LABOR_DAY_SALE` - Controls if the sale is active
  - `"true"` = Sale is ON (show $93.75, sale banner, countdown)
  - `"false"` = Sale is OFF (show $125.00, no banner)

### Optional Variables
- `SALE_END_TIME` - When the countdown timer expires
  - Default: `"2025-09-03T05:59:59Z"` (Sept 2nd, 11:59 PM MDT)
  - Format: ISO 8601 UTC timestamp

## How to Control the Sale

### 🚀 **Start the Sale** (Labor Day Morning)
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Set `LABOR_DAY_SALE` = `"true"`
3. Click "Save" - site automatically redeploys in ~30 seconds
4. ✅ Sale is now LIVE with $93.75 pricing and countdown banner

### 🛑 **End the Sale** (After 48 hours)
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables  
2. Set `LABOR_DAY_SALE` = `"false"`
3. Click "Save" - site automatically redeploys in ~30 seconds
4. ✅ Sale is now OFF with $125.00 regular pricing, no banner

### 🧪 **Testing**
- **Local Testing**: Create `.env.local` file with `LABOR_DAY_SALE=true`
- **Staging**: Use Vercel preview deployments with different env vars
- **Instant Rollback**: Just flip the variable back if issues occur

## What Changes Automatically

When `LABOR_DAY_SALE=true`:
- ✅ Product page shows $125.00 crossed out + $93.75 sale price
- ✅ "LABOR DAY SALE" badge appears
- ✅ Banner with countdown timer shows on homepage
- ✅ Cart uses $93.75 pricing
- ✅ Backend validates $93.75 as correct price

When `LABOR_DAY_SALE=false`:
- ✅ Product page shows regular $125.00 price
- ✅ No sale badge or crossed-out pricing
- ✅ No banner on homepage
- ✅ Cart uses $125.00 pricing  
- ✅ Backend validates $125.00 as correct price

## Emergency Controls

### 🚨 **Emergency Sale Shutdown**
If you need to instantly stop the sale:
1. Set `LABOR_DAY_SALE` = `"false"` in Vercel
2. Site updates in 30 seconds
3. All sale elements immediately disappear

### ⏰ **Extend/Shorten Sale**  
To change when the countdown ends:
1. Add `SALE_END_TIME` environment variable
2. Use format: `"2025-09-04T05:59:59Z"` (extends by 1 day)
3. Save - countdown automatically adjusts

## Security Notes
- ✅ Backend validates all pricing server-side
- ✅ Customers cannot manipulate prices via browser  
- ✅ Environment variables are secure in Vercel
- ✅ No sensitive data in frontend code

## Future Sales
This same system works for any future sale! Just:
1. Update the sale prices in the code if different from $93.75
2. Use environment variables to control timing
3. Can add new env vars like `BLACK_FRIDAY_SALE`, `CHRISTMAS_SALE`, etc.