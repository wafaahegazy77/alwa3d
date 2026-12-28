import type { Metadata } from "next";
import styles from "@/components/cart/CartView/Cart.module.scss";
import CartView from "@/components/cart/CartView/CartView";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { getCart } from "@/lib/api/server";
import { getSessionToken } from "@/lib/session";
import { scoped } from "@/lib/utils/cx";

export const metadata: Metadata = { title: "سلة المشتريات | الوعد" };

const cx = scoped(styles);

export default async function CartPage() {
  const token = await getSessionToken();
  const cart = token ? await getCart(token) : null;
  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={[{ label: "سلة التسوق" }]} />
        <section className={cx("cart_pg section bg_light pt-5")}>
          <div className="container">
            {token && !cart ? <LoadError title="تعذر تحميل السلة" retryHref="/cart" text="منتجاتك محفوظة في حسابك. حاول مرة أخرى." /> : <CartView initial={cart} />}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
