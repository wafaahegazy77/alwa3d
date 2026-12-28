"use client";

import { useState, type ReactNode } from "react";
import styles from "../styles/ProductListing.module.scss";

/** On phones and tablets the filters start closed, so the products are visible first. */
export default function FilterPanel({ active, children }: { active: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className={styles.filter_toggle} aria-expanded={open} aria-controls="productFilters" onClick={() => setOpen(!open)}>
      <span>تصفية المنتجات{active > 0 && ` (${active})`}</span><i className="fa-light fa-chevron-down" aria-hidden="true" />
    </button>
    <div id="productFilters" className={styles.filter_panel} data-open={open}>{children}</div>
    <noscript><style>{"#productFilters{display:block!important}"}</style></noscript>
  </>;
}
