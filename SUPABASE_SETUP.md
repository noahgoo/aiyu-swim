# 🚀 Supabase Setup Instructions

## Step 1: Create a Supabase Account (FREE)

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" 
3. Sign up with GitHub (recommended) or email
4. Create a new project:
   - **Name**: `aiyu-inventory` (or any name you prefer)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free (50,000 rows, 500MB storage)

## Step 2: Set Up the Database

1. **Go to SQL Editor** in your Supabase dashboard
2. **Copy and paste** the entire contents of `database-schema.sql` 
3. **Click "RUN"** to create the inventory table and functions

## Step 3: Get Your Environment Variables

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy these values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
```

## Step 4: Update Your Environment Variables

### For Local Development:
Replace the placeholder values in your `.env` file:

```env
# Replace these lines in your .env file:
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
```

### For Vercel Production:
1. Go to your Vercel dashboard
2. Navigate to your project → **Settings** → **Environment Variables**
3. Add both environment variables for **Production**, **Preview**, and **Development**

## Step 5: Initialize Your Inventory Data

Run this command to populate your database with initial inventory:

```bash
node init-supabase.js
```

You should see output like:
```
🚀 Initializing Supabase inventory...
✅ Connected to Supabase successfully
📦 Inserting inventory data...
✅ Inventory data inserted successfully!
📊 Inserted 10 records
🎉 Supabase initialization complete!
```

## Step 6: Deploy to Vercel

```bash
# Commit your changes
git add .
git commit -m "Switch to Supabase inventory system"
git push

# Or use Vercel CLI
vercel --prod
```

## Step 7: Test Your Setup

1. **Visit your product page** - sizes should load from database
2. **Make a test purchase** - inventory should decrease in Supabase
3. **Check Supabase dashboard** - you can view/edit inventory in the Table Editor

## 🔍 Troubleshooting

### Build Fails with Supabase Errors
- Make sure environment variables are set correctly
- Check that your Supabase URL ends with `.supabase.co`
- Verify your service role key starts with `eyJ`

### Inventory Not Loading
- Check browser console for errors
- Verify the inventory table exists in Supabase
- Make sure you ran the initialization script

### Webhook Not Working
- Check Vercel function logs
- Ensure Stripe webhook is pointing to `/api/webhook`
- Verify environment variables are set in Vercel

## 💡 Benefits of Supabase

✅ **FREE TIER**: 50,000 rows, 500MB storage, 2GB bandwidth  
✅ **Real-time**: Inventory updates instantly  
✅ **ACID Transactions**: No overselling possible  
✅ **Dashboard**: View/edit inventory manually  
✅ **Scalable**: Grows with your business  
✅ **Backup**: Automatic daily backups  

## 📊 Managing Inventory

You can update inventory directly in Supabase:

1. Go to **Table Editor** → **inventory** 
2. Click on any quantity to edit
3. Changes take effect immediately on your website

Or use the admin panel you can build later! 🚀 