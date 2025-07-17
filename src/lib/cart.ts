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

export function addToCart(item: Omit<CartItem, "id">): CartItem {
  const cart = getCart();

  // Generate unique ID based on product and sizes
  const id = `${item.name}-${item.topSize}-${item.bottomSize}`;

  // Check if item with same sizes already exists
  const existingItemIndex = cart.items.findIndex(
    (cartItem) => cartItem.id === id
  );

  if (existingItemIndex > -1) {
    // Update quantity of existing item
    cart.items[existingItemIndex].quantity += item.quantity;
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

  return cart.items.find((cartItem) => cartItem.id === id)!;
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

export function updateCartItemQuantity(itemId: string, quantity: number): void {
  const cart = getCart();
  const itemIndex = cart.items.findIndex((item) => item.id === itemId);

  if (itemIndex > -1) {
    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }
    cart.total = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    saveCart(cart);
  }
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
