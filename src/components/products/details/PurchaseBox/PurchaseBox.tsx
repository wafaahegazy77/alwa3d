"use client";

import { useEffect, useRef, useState } from "react";
import WishlistButton from "@/components/products/WishlistButton/WishlistButton";
import type { ApiPackage } from "@/lib/api/types";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { scoped } from "@/lib/utils/cx";
import { initialPackage, packageOffer } from "@/lib/utils/packages.mjs";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import styles from "./PurchaseBox.module.scss";

const cx = scoped(styles);
export type PricedPackage = ApiPackage & { priceText: string; oldPriceText: string | null };

/** Package choice, its price and the purchase buttons. The chosen package is what goes to the cart. */
export default function PurchaseBox({ productId, packages, defaultPackageId, available, loggedIn }: {
  productId: number;
  packages: PricedPackage[];
  defaultPackageId?: number | null;
  available: boolean;
  loggedIn: boolean;
}) {
  const [selected, setSelected] = useState(() => initialPackage(packages, defaultPackageId));
  const price = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!price.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(price.current, { yPercent: 55, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.32, ease: "power3.out", clearProps: "transform,opacity" });
    return () => { tween.revert(); };
  }, [selected]);

  const offer = selected && packageOffer(selected);
  return (
    <div data-motion="purchase" className="bg-white radius-25 py-4 px-4">
      {selected && (
        <div data-motion-part="price" className={cx("product_price_row")} aria-live="polite">
          <div className={cx("product_price")}>
            <span ref={price} className={cx("current_price fsz-30 d-inline-block")}>{selected.priceText}</span> <span className={cx("currency fsz-25")}>ر.س</span>{" "}
            {offer?.oldPrice != null && <del className={cx("old_price fsz-20")}>{selected.oldPriceText} ر.س</del>}
          </div>
          {offer?.discount && <span className={cx("discount_badge fsz-13")}>خصم {offer.discount}%</span>}
        </div>
      )}
      {packages.length > 0 && (
        <fieldset data-motion-part="options" className={cx("package_section")}>
          <legend className={cx("package_title fsz-17")}>العبوات المتاحة</legend>
          <div className={cx("package_choices")}>
            {packages.map((item) => (
              <label className={cx("package_choice")} key={item.package_id}>
                <input type="radio" name="product_package" value={item.package_id} checked={item.package_id === selected?.package_id} onChange={() => setSelected(item)} />
                <span className={cx("package_choice_content")}><strong>{item.title}</strong> <span>{item.priceText} ر.س</span></span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className={cx("product_actions")}>
        <WishlistButton productId={productId} className={cx("product_icon_btn fav_butn")} />
        {selected && available ? <AddToCartButton productId={productId} packageId={selected.package_id} loggedIn={loggedIn} />
          : <p role="status">المنتج غير متاح للشراء حاليًا.</p>}
      </div>
    </div>
  );
}
