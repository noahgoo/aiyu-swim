export interface CartItem {
  id: string;
  name: string;
  price: number;
  topSize: string;
  bottomSize: string;
  quantity: number;
  image: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface InventoryData {
  tops: Record<string, number>;
  bottoms: Record<string, number>;
}

const CART_KEY = "aiyu-cart";

export function getCart(): Cart {
  if (typeof window === "undefined") {
    return { items: [], total: 0 };
  }

  try {
    const stored = localStorage.getItem(CART_KEY);
    if (stored) {
      const cart = JSON.parse(stored) as Cart;
      return cart;
    }
  } catch (error) {
    console.error("Error loading cart:", error);
  }

  return { items: [], total: 0 };
}

export function saveCart(cart: Cart): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Error saving cart:", error);
  }
}

// Validate inventory before adding to cart
export function validateInventory(
  topSize: string,
  bottomSize: string,
  quantity: number,
  inventory: InventoryData
): { valid: boolean; maxAvailable?: number; message?: string } {
  const topStock = inventory.tops[topSize.toUpperCase()] || 0;
  const bottomStock = inventory.bottoms[bottomSize.toUpperCase()] || 0;
  const maxAvailable = Math.min(topStock, bottomStock);

  if (maxAvailable === 0) {
    return {
      valid: false,
      message: "This size combination is out of stock",
    };
  }

  if (quantity > maxAvailable) {
    return {
      valid: false,
      maxAvailable,
      message: `Only ${maxAvailable} items available in this size combination`,
    };
  }

  return { valid: true };
}

export function addToCart(
  item: Omit<CartItem, "id">,
  inventory?: InventoryData
): {
  success: boolean;
  item?: CartItem;
  error?: string;
  maxAvailable?: number;
} {
  const cart = getCart();

  // Validate inventory if provided
  if (inventory) {
    const validation = validateInventory(
      item.topSize,
      item.bottomSize,
      item.quantity,
      inventory
    );
    if (!validation.valid) {
      return {
        success: false,
        error: validation.message,
        maxAvailable: validation.maxAvailable,
      };
    }
  }

  // Generate unique ID based on product and sizes
  const id = `${item.name}-${item.topSize}-${item.bottomSize}`;

  // Check if item with same sizes already exists
  const existingItemIndex = cart.items.findIndex(
    (cartItem) => cartItem.id === id
  );

  if (existingItemIndex > -1) {
    // Check if combined quantity exceeds inventory
    const newTotalQuantity =
      cart.items[existingItemIndex].quantity + item.quantity;

    if (inventory) {
      const validation = validateInventory(
        item.topSize,
        item.bottomSize,
        newTotalQuantity,
        inventory
      );
      if (!validation.valid) {
        return {
          success: false,
          error: validation.message,
          maxAvailable: validation.maxAvailable,
        };
      }
    }

    // Update quantity of existing item
    cart.items[existingItemIndex].quantity = newTotalQuantity;
  } else {
    // Add new item
    const newItem: CartItem = { ...item, id };
    cart.items.push(newItem);
  }

  // Recalculate total
  cart.total = cart.items.reduce(
    (sum, cartItem) => sum + cartItem.price * cartItem.quantity,
    0
  );

  saveCart(cart);

  const addedItem = cart.items.find((cartItem) => cartItem.id === id)!;
  return { success: true, item: addedItem };
}

export function getCartItemCount(): number {
  const cart = getCart();
  return cart.items.reduce((count, item) => count + item.quantity, 0);
}

export function removeFromCart(itemId: string): void {
  const cart = getCart();
  cart.items = cart.items.filter((item) => item.id !== itemId);
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  saveCart(cart);
}

export function updateCartItemQuantity(
  itemId: string,
  quantity: number,
  inventory?: InventoryData
): { success: boolean; error?: string; maxAvailable?: number } {
  const cart = getCart();
  const itemIndex = cart.items.findIndex((item) => item.id === itemId);

  if (itemIndex > -1) {
    const item = cart.items[itemIndex];

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      // Validate inventory if provided
      if (inventory) {
        const validation = validateInventory(
          item.topSize,
          item.bottomSize,
          quantity,
          inventory
        );
        if (!validation.valid) {
          return {
            success: false,
            error: validation.message,
            maxAvailable: validation.maxAvailable,
          };
        }
      }

      cart.items[itemIndex].quantity = quantity;
    }

    cart.total = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    saveCart(cart);

    return { success: true };
  }

  return { success: false, error: "Item not found in cart" };
}

export function clearCart(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CART_KEY);
}

// Utility function to clear cart and refresh page
export function clearCartAndRefresh(): void {
  if (typeof window === "undefined") return;
  clearCart();
  window.location.reload();
}

// Debug function to log cart contents
export function debugCart(): void {
  if (typeof window === "undefined") return;
  console.log("Current cart:", getCart());
  console.log("LocalStorage cart data:", localStorage.getItem(CART_KEY));
}

// Utility function to check cart contents
export function logCartContents(): void {
  if (typeof window === "undefined") return;
  const cart = getCart();
  console.log("Cart contents:", cart);
  console.log("Cart item count:", getCartItemCount());
}
