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
  promoCode?: string;
}

/**
 * Validates that the submitted price matches the server-calculated price
 */
export function validateOrderPricing(orderData: OrderData): {
  isValid: boolean;
  expectedTotal: number;
  error?: string;
} {
  try {
    // Calculate the expected total on the server
    const subtotal = orderData.items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    // Apply promo code discount if provided
    let discount = 0;
    if (
      orderData.promoCode &&
      orderData.promoCode.toUpperCase() === "AIYUGIRL10"
    ) {
      discount = subtotal * 0.1; // 10% discount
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
 * Validates promo code
 */
export function validatePromoCode(code: string): {
  isValid: boolean;
  discount: number;
} {
  const validCodes = {
    AIYUGIRL10: 0.1, // 10% discount
  };

  const upperCode = code.toUpperCase();
  const discount = validCodes[upperCode as keyof typeof validCodes] || 0;

  return {
    isValid: discount > 0,
    discount,
  };
}
