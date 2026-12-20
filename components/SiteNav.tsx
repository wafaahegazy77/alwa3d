import { cookies } from "next/headers";

const NAV_CLASS = {
  home: 'navbar navbar-expand-lg navbar-light',
  solid: 'navbar navbar-expand-lg navbar-light bg_primary position-relative top-0',
} as const;

export type NavVariant = keyof typeof NAV_CLASS;

/** Header navigation, ported 1:1 from the supplied HTML (.navs-container). */
export default async function SiteNav({ variant = "solid" }: { variant?: NavVariant }) {
  const navClass = NAV_CLASS[variant];
  const sessionCookie = (await cookies()).get("alwaad_access_token");
  const accountHref = sessionCookie?.value ? "/profile" : "/auth";
  return (
    <div className="navs-container">
      {" "}
      <nav className={navClass}>
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src="/images/logo.svg" className="logo" alt="" />
          </a>
          {" "}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          {" "}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">الرئيسية</a>
              </li>
              {" "}
              <li className="nav-item">
                <a className="nav-link" href="/#categories">التصنيفات</a>
              </li>
              {" "}
              <li className="nav-item">
                <a className="nav-link" href="/products">المنتجات</a>
              </li>
              {" "}
              <li className="nav-item">
                <a className="nav-link" href="/about">من نحن</a>
              </li>
              {" "}
              <li className="nav-item">
                <a className="nav-link" href="/contact">تواصل معنا</a>
              </li>
            </ul>
            {" "}
            <div className="nav_end d-flex align-items-center gap-3">
              {" "}
              <a href={accountHref} className="butn sm_butn white_butn_op5 user_butn" aria-label={sessionCookie?.value ? "حسابي" : "تسجيل الدخول"}>
                <img src="/images/icons/user.svg" className="icon filter_white icon-24" alt="" />
              </a>
              {" "}
              <a href="/cart" className="butn white_border_butn cart_butn th-50 radius-50">
                <img src="/images/icons/cart.svg" className="icon filter_white icon-24" alt="" />
                {" "}
                <span className="num">2</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
