# 🚀 Deployment Checklist for Coworker

## ⚠️ CRITICAL: This PR adds Supabase inventory system to prevent overselling

### **What This PR Does:**
- ✅ Replaces file-based inventory with Supabase database
- ✅ Prevents overselling with ACID transactions  
- ✅ Real-time inventory updates on purchases
- ✅ Proper size ordering (XS, S, M, L)
- ✅ Current stock levels updated to real inventory

---

## **STEP 1: Add Environment Variables to Vercel**

⚠️ **CRITICAL**: Add these to Vercel BEFORE merging PR

1. Go to Vercel dashboard → Project → Settings → Environment Variables
2. Add for **Production**, **Preview**, and **Development**:

```
NEXT_PUBLIC_SUPABASE_URL=https://ktidwltkwdtmassaugqq.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0aWR3bHRrd2R0bWFzc2F1Z3FxIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1Mjc5MjY2NiwiZXhwIjoyMDY4MzY4NjY2fQ.jsIYsZ-snPVS3BGBeRYaiMi4OpjE9r7qgWDmZCS4sIY
```

---

## **STEP 2: Test After Deployment**

After merging PR and deployment completes:

### **A. Test Product Page**
1. Visit: `https://your-domain.com/product`
2. ✅ Size dropdowns should show: XS, S, M, L (in that order)
3. ✅ No "Loading sizes..." message
4. ✅ Stock levels should be:
   - **Tops**: XS(9), S(34), M(36), L(8)
   - **Bottoms**: XS(6), S(36), M(38), L(7)

### **B. Test Inventory API**
1. Visit: `https://your-domain.com/api/inventory`
2. ✅ Should return JSON with tops/bottoms inventory
3. ✅ Sizes should be in XS, S, M, L order

### **C. Test Purchase Flow** (Optional but Recommended)
1. Make a test purchase (small amount)
2. ✅ Payment should complete successfully
3. ✅ Check Supabase → Table Editor → inventory 
4. ✅ Inventory should decrease by purchased quantity

---

## **STEP 3: Monitor for Issues**

### **Common Issues & Solutions:**

**"Loading sizes..." forever:**
- ❌ Environment variables not set in Vercel
- ✅ Double-check both env vars are added

**Build fails:**
- ❌ Environment variables missing
- ✅ Add placeholder values if needed for build

**Webhook errors:**
- ❌ Stripe webhook pointing to wrong URL
- ✅ Should point to: `/api/webhook`

---

## **Current Inventory Levels:**
```
TOPS:     XS: 9  | S: 34 | M: 36 | L: 8
BOTTOMS:  XS: 6  | S: 36 | M: 38 | L: 7
```

---

## **Supabase Dashboard Access:**
- URL: https://ktidwltkwdtmassaugqq.supabase.co
- Access: Contact deployer for access credentials
- Table: `inventory` (can view/edit stock levels manually)

---

## **🔥 Why This is Critical:**
- **Before**: File-based inventory couldn't update on Vercel → overselling possible
- **After**: Real database prevents overselling with atomic transactions
- **Result**: No more angry customers buying out-of-stock items! 🎉

---

**✅ Ready to merge once env vars are added to Vercel!** 