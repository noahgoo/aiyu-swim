/**
 * Goaffpro SDK integration utilities
 * Handles affiliate tracking and conversion reporting
 */

export interface GoaffproOrderData {
  number: string;
  total_price: number;
  currency?: string;
  customer?: {
    email: string;
    first_name: string;
    last_name: string;
  };
  line_items?: Array<{
    title: string;
    price: number;
    quantity: number;
    variant_title?: string;
    product_id?: string;
  }>;
  discount_codes?: Array<{
    code: string;
    amount: number;
    type: string;
  }>;
  shipping_address?: {
    address1: string;
    city: string;
    province: string;
    zip: string;
    country: string;
  };
  created_at?: string;
  tags?: string;
}

export interface GoaffproConfig {
  publicKey: string;
  commissionRate: number;
  affiliateDiscountRate: number;
  enabled: boolean;
}

// Configuration - will be set via environment variables
export const goaffproConfig: GoaffproConfig = {
  publicKey: process.env.NEXT_PUBLIC_GOAFFPRO_PUBLIC_KEY || '',
  commissionRate: 0.10, // 10% commission
  affiliateDiscountRate: 0.15, // 15% affiliate discount
  enabled: !!process.env.NEXT_PUBLIC_GOAFFPRO_PUBLIC_KEY,
};

/**
 * Initialize Goaffpro SDK
 * Should be called once per page load
 */
export function initGoaffpro(): void {
  if (typeof window === 'undefined') {
    console.warn('Goaffpro initialization skipped: running on server');
    return;
  }

  if (!goaffproConfig.publicKey) {
    console.warn('Goaffpro initialization skipped: no public key provided');
    return;
  }

  if (!goaffproConfig.enabled) {
    console.warn('Goaffpro initialization skipped: not enabled');
    return;
  }

  try {
    // Check if Goaffpro is already loaded
    if (typeof window.Goaffpro !== 'undefined') {
      console.log('Goaffpro already initialized');
      return;
    }

    console.log('Initializing Goaffpro with key:', goaffproConfig.publicKey.substring(0, 8) + '...');

    // Create queue for Goaffpro calls before SDK loads
    window.Goaffpro = window.Goaffpro || function(...args: unknown[]) {
      (window.Goaffpro.q = window.Goaffpro.q || []).push(args);
    };

    // Load Goaffpro SDK dynamically - using the correct URL format from documentation
    const script = document.createElement('script');
    script.src = 'https://static.goaffpro.com/client_sdk.js';
    script.async = true;
    script.onload = () => {
      console.log('Goaffpro SDK loaded successfully');
      // Initialize with public key
      window.Goaffpro('init', goaffproConfig.publicKey);
      // Track the visit
      window.Goaffpro('track-visit');
    };
    script.onerror = (error) => {
      console.error('Failed to load Goaffpro SDK:', error);
      console.error('SDK URL attempted:', script.src);
    };
    
    document.head.appendChild(script);
  } catch (error) {
    console.error('Error initializing Goaffpro:', error);
  }
}

/**
 * Track a conversion with Goaffpro
 */
export function trackConversion(orderData: GoaffproOrderData): void {
  if (!goaffproConfig.enabled || typeof window === 'undefined') {
    console.warn('Goaffpro not enabled or running on server');
    return;
  }

  try {
    // Wait for Goaffpro to be available
    const checkGoaffpro = () => {
      if (typeof window.Goaffpro !== 'undefined' && !window.Goaffpro.q) {
        console.log('Tracking conversion with Goaffpro:', orderData);
        window.Goaffpro('track-conversion', orderData);
        
        // Also track with Vercel Analytics for internal reporting
        if (typeof window.va !== 'undefined') {
          const affiliateDiscount = orderData.discount_codes?.find(d => d.type === 'affiliate')?.amount || 0;
          const hasAffiliateDiscount = affiliateDiscount > 0;
          
          window.va('track', 'Conversion', {
            order_number: orderData.number,
            order_value: orderData.total_price,
            affiliate_conversion: hasAffiliateDiscount,
            affiliate_discount: affiliateDiscount,
            commission_earned: hasAffiliateDiscount ? orderData.total_price * goaffproConfig.commissionRate : 0,
          });

          // Separate tracking for affiliate conversions
          if (hasAffiliateDiscount) {
            window.va('track', 'Affiliate Conversion', {
              order_number: orderData.number,
              order_value: orderData.total_price,
              discount_amount: affiliateDiscount,
              commission_amount: orderData.total_price * goaffproConfig.commissionRate,
            });
          }
        }
      } else {
        console.warn('Goaffpro not yet available, retrying...');
        setTimeout(checkGoaffpro, 100);
      }
    };

    checkGoaffpro();
  } catch (error) {
    console.error('Error tracking conversion:', error);
  }
}

/**
 * Check if current page load is from an affiliate referral
 */
export function isAffiliateReferral(): boolean {
  if (typeof window === 'undefined') return false;
  
  const urlParams = new URLSearchParams(window.location.search);
  const hasAffiliateParam = urlParams.has('ref') || urlParams.has('affiliate');
  const hasAffiliateStorage = localStorage.getItem('goaffpro_referral') !== null;
  
  return hasAffiliateParam || hasAffiliateStorage;
}

/**
 * Get affiliate referral code from URL or storage
 */
export function getAffiliateCode(): string | null {
  if (typeof window === 'undefined') return null;
  
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('ref') || urlParams.get('affiliate') || localStorage.getItem('goaffpro_referral');
}

/**
 * Convert cart items to Goaffpro line items format
 */
export function formatLineItems(cartItems: Array<{
  id: string;
  name: string;
  price: number;
  quantity: number;
  topSize: string;
  bottomSize: string;
}>): GoaffproOrderData['line_items'] {
  return cartItems.map(item => ({
    title: item.name,
    price: item.price,
    quantity: item.quantity,
    variant_title: `Top: ${item.topSize.toUpperCase()}, Bottom: ${item.bottomSize.toUpperCase()}`,
    product_id: item.id,
  }));
}

/**
 * Check if a discount code is an affiliate code
 */
export function isAffiliateDiscountCode(code: string): boolean {
  // Goaffpro typically generates codes in specific formats
  // This is a basic check - you may need to adjust based on your affiliate code patterns
  const affiliatePatterns = [
    /^AFFILIATE/i,
    /^REF/i,
    /^PARTNER/i,
    // Add more patterns as needed
  ];
  
  return affiliatePatterns.some(pattern => pattern.test(code));
}

/**
 * Calculate affiliate discount amount
 */
export function calculateAffiliateDiscount(subtotal: number): number {
  return subtotal * goaffproConfig.affiliateDiscountRate;
}

/**
 * Format discount codes for Goaffpro tracking
 */
export function formatDiscountCodes(
  promoCodes: string[],
  subtotal: number
): GoaffproOrderData['discount_codes'] {
  return promoCodes.map(code => {
    const isAffiliate = isAffiliateDiscountCode(code);
    let amount = 0;
    let type = 'promo';
    
    if (code === 'AIYUGIRL10') {
      amount = subtotal * 0.1;
      type = 'promo';
    } else if (code === 'EARLYBIRD30') {
      amount = subtotal * 0.3;
      type = 'promo';
    } else if (isAffiliate) {
      amount = calculateAffiliateDiscount(subtotal);
      type = 'affiliate';
    }
    
    return {
      code,
      amount,
      type,
    };
  });
}

