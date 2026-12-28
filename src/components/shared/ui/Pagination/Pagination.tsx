import { pageList } from "@/lib/utils/pages.mjs";
import styles from "./Pagination.module.scss";

export default function Pagination({ page, last, href, label }: { page: number; last: number; href: (page: number) => string; label: string }) {
  if (last <= 1) return null;
  return (
    <nav className={styles.pages} aria-label={label}>
      {page > 1 && <a href={href(page - 1)} rel="prev" aria-label="الصفحة السابقة"><i className="fa-light fa-chevron-right" aria-hidden="true" /></a>}
      {pageList(page, last).map((item, index) => item === null ? <span key={`gap-${index}`} aria-hidden="true">…</span>
        : <a key={item} href={href(item)} aria-current={item === page ? "page" : undefined} aria-label={`صفحة ${item}`}>{item}</a>)}
      {page < last && <a href={href(page + 1)} rel="next" aria-label="الصفحة التالية"><i className="fa-light fa-chevron-left" aria-hidden="true" /></a>}
    </nav>
  );
}
