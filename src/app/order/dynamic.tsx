import { getCart } from "@/lib/cart";

export async function OrderDynamic() {
  const cart = await getCart();
  return (
    <div>
      <p>Cart functionality disabled for Server List.</p>
    </div>
  );
}
