/**
 * Server-side pricing validation and calculation
 * Prevents client-side price manipulation
 */

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  topSize: string;
  bottomSize: string;
  image: string;
}

export interface OrderData {
  items: CartItem[];
  total: number;
  discount?: number;
  promoCodes?: string[];
}

/**
 * Server-side product pricing - THIS IS THE SOURCE OF TRUTH
 */
const REGULAR_PRICE = 125.0;
const SALE_PRICE = 75.0;
const END_OF_SEASON_PRICE = 100.0;

/**
 * Get the current price based on active sales
 */
function getCurrentPrice(): number {
  const IS_SALE_ACTIVE = process.env.SALE_ACTIVE === 'true';
  const IS_END_OF_SEASON_SALE = false; // Set to true to activate end of season sale

  if (IS_END_OF_SEASON_SALE) {
    return END_OF_SEASON_PRICE;
  }

  if (IS_SALE_ACTIVE) {
    return SALE_PRICE;
  }

  return REGULAR_PRICE;
}

const SERVER_PRODUCT_PRICES = {
  "THE AIYU TANKINI": getCurrentPrice(),
  // Add more products here as needed
};

/**
 * Validates that the submitted price matches the server-calculated price
 */
export function validateOrderPricing(orderData: OrderData): {
  isValid: boolean;
  expectedTotal: number;
  error?: string;
} {
  try {
    // Calculate the expected total using SERVER prices, not client prices
    let subtotal = 0;
    for (const item of orderData.items) {
      const serverPrice =
        SERVER_PRODUCT_PRICES[item.name as keyof typeof SERVER_PRODUCT_PRICES];
      if (!serverPrice) {
        return {
          isValid: false,
          expectedTotal: 0,
          error: `Unknown product: ${item.name}`,
        };
      }

      // Check if client sent correct price
      if (Math.abs(item.price - serverPrice) > 0.01) {
        return {
          isValid: false,
          expectedTotal: 0,
          error: `Price mismatch for ${item.name}. Expected: $${serverPrice}, Received: $${item.price}`,
        };
      }

      subtotal += serverPrice * item.quantity;
    }

    // Apply promo code discounts if provided
    let discount = 0;
    if (orderData.promoCodes && orderData.promoCodes.length > 0) {
      for (const code of orderData.promoCodes) {
        const upperCode = code.toUpperCase();
        if (upperCode === "AIYUGIRL10") {
          discount += subtotal * 0.1; // 10% discount
        } else if (upperCode === "EARLYBIRD30") {
          discount += subtotal * 0.3; // 30% discount
        } else if (isAffiliateDiscountCode(upperCode)) {
          discount += subtotal * 0.15; // 15% affiliate discount
        }
      }
    }

    const expectedTotal = subtotal - discount;

    // Compare with submitted total (allow for small rounding differences)
    const difference = Math.abs(orderData.total - expectedTotal);
    const isValid = difference < 0.01; // Allow 1 cent difference for rounding

    return {
      isValid,
      expectedTotal: Math.round(expectedTotal * 100) / 100,
      error: isValid
        ? undefined
        : `Price mismatch. Expected: $${expectedTotal.toFixed(2)}, Received: $${orderData.total.toFixed(2)}`,
    };
  } catch {
    return {
      isValid: false,
      expectedTotal: 0,
      error: "Error validating pricing",
    };
  }
}

/**
 * Validates cart items structure and pricing
 */
export function validateCartItems(items: CartItem[]): {
  isValid: boolean;
  error?: string;
} {
  if (!Array.isArray(items) || items.length === 0) {
    return { isValid: false, error: "Invalid cart items" };
  }

  for (const item of items) {
    // Check required fields
    if (
      !item.id ||
      !item.name ||
      typeof item.price !== "number" ||
      typeof item.quantity !== "number"
    ) {
      return { isValid: false, error: "Invalid item structure" };
    }

    // Validate price is reasonable (not negative, not too high)
    if (item.price < 0 || item.price > 10000) {
      return { isValid: false, error: "Invalid item price" };
    }

    // Validate quantity is reasonable
    if (item.quantity < 1 || item.quantity > 100) {
      return { isValid: false, error: "Invalid item quantity" };
    }

    // Validate sizes
    const validSizes = ["XS", "S", "M", "L", "XL"];
    if (
      !validSizes.includes(item.topSize.toUpperCase()) ||
      !validSizes.includes(item.bottomSize.toUpperCase())
    ) {
      return { isValid: false, error: "Invalid size selection" };
    }
  }

  return { isValid: true };
}

/**
 * Check if a discount code is an affiliate code
 */
export function isAffiliateDiscountCode(code: string): boolean {
  const affiliatePatterns = [
    /^AFFILIATE/i,
    /^REF/i,
    /^PARTNER/i,
    /^AFF/i,
    // Add more patterns as needed for Goaffpro generated codes
  ];

  // Specific affiliate codes
  const specificAffiliateCodes = [
    "NOAHGOO",
    "GRACE15",
    // Add more specific affiliate codes here as needed
  ];

  const upperCode = code.toUpperCase();

  return (
    affiliatePatterns.some((pattern) => pattern.test(code)) ||
    specificAffiliateCodes.includes(upperCode)
  );
}

/**
 * Validates a single promo code
 */
export function validatePromoCode(code: string): {
  isValid: boolean;
  discount: number;
  type: "promo" | "affiliate";
} {
  const validCodes = {
    AIYUGIRL10: 0.1, // 10% discount
    EARLYBIRD30: 0.3, // 30% discount
  };

  const upperCode = code.toUpperCase();
  let discount = validCodes[upperCode as keyof typeof validCodes] || 0;
  let type: "promo" | "affiliate" = "promo";

  // Check if it's an affiliate code
  if (discount === 0 && isAffiliateDiscountCode(upperCode)) {
    discount = 0.15; // 15% affiliate discount
    type = "affiliate";
  }

  return {
    isValid: discount > 0,
    discount,
    type,
  };
}

/**
 * Validates multiple promo codes and returns total discount
 */
export function validateMultiplePromoCodes(codes: string[]): {
  isValid: boolean;
  totalDiscount: number;
  validCodes: string[];
  invalidCodes: string[];
} {
  const validCodes: string[] = [];
  const invalidCodes: string[] = [];
  let totalDiscount = 0;

  for (const code of codes) {
    const validation = validatePromoCode(code);
    if (validation.isValid) {
      validCodes.push(code.toUpperCase());
      totalDiscount += validation.discount;
    } else {
      invalidCodes.push(code);
    }
  }

  return {
    isValid: validCodes.length > 0,
    totalDiscount,
    validCodes,
    invalidCodes,
  };
}
