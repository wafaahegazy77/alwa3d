import { Fragment } from "react";

/** The last item is the current page. */
export default function Breadcrumb({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <section className="breadcrumb_pg pt-5 pb-0 bg_light">
      <div className="container">
        <nav className="d-flex align-items-center flex-wrap" aria-label="مسار الصفحة">
          <a href="/" className="mx-3">الرئيسية</a>
          {items.map(({ label, href }) => (
            <Fragment key={label}>
              <span aria-hidden="true">/</span>
              {href ? <a href={href} className="mx-3">{label}</a> : <span className="mx-3 color_secondary" aria-current="page">{label}</span>}
            </Fragment>
          ))}
        </nav>
      </div>
    </section>
  );
}
