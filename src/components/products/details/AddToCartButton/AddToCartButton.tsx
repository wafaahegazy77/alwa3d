"use client";

import { useSubmit } from "@/hooks/useSubmit";
import { accountCart, addToGuestCart } from "@/lib/services/cart";
import { goToLogin, RequestError } from "@/lib/services/request";
import { scoped } from "@/lib/utils/cx";
import styles from "../PurchaseBox/PurchaseBox.module.scss";

const cx = scoped(styles);

export default function AddToCartButton({ productId, packageId, loggedIn }: { productId: number; packageId: number; loggedIn: boolean }) {
  const { busy, error, submit } = useSubmit();
  const add = () => submit(async () => {
    try {
      if (loggedIn) await accountCart.add(productId, packageId);
      else addToGuestCart(productId, packageId);
    } catch (reason) {
      if (reason instanceof RequestError && reason.status === 401) { goToLogin(); return; }
      throw reason;
    }
    window.location.assign("/cart");
    // Stays locked while the cart page loads, so a second click cannot add another one.
    await new Promise((resolve) => { window.setTimeout(resolve, 3000); });
  }, "تعذر إضافة المنتج.");
  return <>
    <button type="button" className={cx("product_action_btn add_to_cart_btn")} disabled={busy} onClick={() => void add()}>
      <i className="fa-light fa-cart-shopping" aria-hidden="true" /> {busy ? "جارٍ الإضافة…" : "أضف للسلة"}
    </button>
    {error && <p role="alert" className="text-danger w-100">{error}</p>}
  </>;
}
