"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/shared/ui/SectionHeading/SectionHeading";
import { useSectionMotion, type MotionScope } from "@/hooks/useSectionMotion";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { useRowPreview } from "../useRowPreview";
import styles from "../AllProducts.module.scss";

export type ProductRow = {
  id: number;
  title: string;
  category: string;
  groupId: number | null;
  price: string | null;
  image: string;
};

/** The list is written in line by line, from the reading side. */
function listMotion({ select }: MotionScope) {
  const rows = select("[data-product-row]");
  if (!rows.length) return;
  gsap.from(rows, {
    clipPath: "inset(0% 0% 0% 100%)", x: 30, duration: 0.8, stagger: 0.06, ease: "power3.inOut",
    clearProps: "clipPath,transform",
    scrollTrigger: { trigger: rows[0], start: "top 88%", once: true },
  });
}

export default function ProductIndex({ rows, categories }: {
  rows: ProductRow[] | null;
  categories: Array<{ id: number; title: string }>;
}) {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const filtered = useRef(false);
  const [filter, setFilter] = useState<number | null>(null);
  const visible = rows?.filter((row) => filter === null || row.groupId === filter) ?? [];

  useSectionMotion(section, listMotion);
  const preview = useRowPreview(list, stage);

  useEffect(() => {
    if (!filtered.current || !list.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(list.current.querySelectorAll("[data-product-row]"),
      { y: 16, opacity: 0, clipPath: "none" },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.035, ease: "power3.out", overwrite: true, clearProps: "transform,opacity,clipPath" });
    return () => { tween.revert(); };
  }, [filter]);

  const choose = (id: number | null) => {
    filtered.current = true;
    preview.hide();
    setFilter(id);
  };

  return (
    <section ref={section} className="section bg_light" aria-label="كل المنتجات">
      <div className="container">
        <SectionHeading title="كل المنتجات" description={<>
          <span className={styles.pointerHint}>مرّر على أي منتج لمعاينته، واضغط عليه لعرض تفاصيله.</span>
          <span className={styles.touchHint}>اضغط على أي منتج لعرض تفاصيله.</span>
        </>}>
          <div className={styles.filters} role="group" aria-label="تصفية المنتجات" data-heading-actions="">
            {[{ id: null, title: "الكل" }, ...categories].map((category) => (
              <button type="button" key={category.id ?? "all"} aria-pressed={filter === category.id}
                className={`${styles.pill} ${filter === category.id ? styles.active : ""}`}
                onClick={() => choose(category.id)}>{category.title}</button>
            ))}
          </div>
        </SectionHeading>
        <div className={styles.list} ref={list} onPointerLeave={preview.hide}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) preview.hide(); }}>
          {rows === null ? <p className="py-5 text-center" role="status">تعذر تحميل المنتجات الآن.</p>
            : visible.length === 0 ? <p className="py-5 text-center" role="status">لا توجد منتجات للعرض في هذا القسم الآن.</p>
            : visible.map((row, index) => (
              <a className={styles.row} href={`/products/${row.id}`} key={row.id} data-product-row=""
                onPointerEnter={(event) => preview.show(row.id, event.currentTarget, event)}
                onPointerMove={(event) => preview.move(event.currentTarget, event)}
                onFocus={(event) => preview.show(row.id, event.currentTarget)}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <img className={styles.thumb} src={row.image} alt="" loading="lazy" decoding="async" />
                <span className={styles.name}>{row.title}</span>
                <span className={styles.category}>{row.category}</span>
                <span className={styles.price}>
                  {row.price && <><small>يبدأ من</small> <b>{row.price}</b> ر.س</>}
                </span>
                <span className={styles.go}><i className="fa-regular fa-arrow-up-left" aria-hidden="true"></i></span>
              </a>
            ))}
          <div className={styles.stage} ref={stage} aria-hidden="true">
            {rows?.map((row) => (
              <div className={styles.preview} data-preview={row.id} key={row.id}>
                <img src={row.image} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
