// Stubbing out cart for servers
import { cookies } from "next/headers";

type CartItem = {
  productSlug: string; // Keep naming for easy compat
  quantity: number;
};

export async function getCart(): Promise<CartItem[]> {
  const cookieStore = await cookies();
  const cartCookie = cookieStore.get("cart");
  if (!cartCookie) {
    return [];
  }
  return JSON.parse(cartCookie.value);
}

export async function updateCart(cart: CartItem[]) {
  const cookieStore = await cookies();
  cookieStore.set("cart", JSON.stringify(cart));
}

// Stubs to fix type errors elsewhere
export const getCartProducts = async () => [];
export const getTotalPrice = async () => 0;
