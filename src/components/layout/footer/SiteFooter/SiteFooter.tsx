import { getPage, getPages, getSettings, productImageUrl } from "@/lib/api/server";
import { plainText } from "@/lib/utils/text";
import { NewsletterForm } from "../NewsletterForm/NewsletterForm";
import { scoped } from "@/lib/utils/cx";
import styles from "./SiteFooter.module.scss";

const cx = scoped(styles);

const SOCIAL_LINKS = [
  { key: "facebook", label: "Facebook", icon: "fa-facebook-f" },
  { key: "tiktok", label: "TikTok", icon: "fa-tiktok" },
  { key: "instagram", label: "Instagram", icon: "fa-instagram" },
  { key: "x", label: "X", icon: "fa-x-twitter" },
  { key: "snapchat", label: "Snapchat", icon: "fa-snapchat" },
  { key: "youtube", label: "YouTube", icon: "fa-youtube" },
] as const;

/** Footer values come from App Settings and the CMS footer page. */
export default async function SiteFooter() {
  const [settings, footerPage, pages] = await Promise.all([getSettings(), getPage("footer"), getPages()]);
  const logo = productImageUrl(settings?.website_logo) || "/images/logo.svg";
  const description = plainText(footerPage?.description || footerPage?.content);
  const phone = settings?.contact?.phone?.trim();
  const email = settings?.contact?.email?.trim();
  const address = settings?.contact?.site_address?.trim();
  const pageName = (key: string, fallback: string) => pages?.find((page) => page.key === key)?.name || fallback;
  const socials = SOCIAL_LINKS.flatMap((item) => {
    const href = settings?.social?.[item.key]?.trim();
    return href ? [{ ...item, href }] : [];
  });

  return (
    <footer className={cx("footer section pb-4")}>
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-lg-3 col-md-6">
            <div className={cx("footer_info")}>
              <a href="/" className={cx("footer_logo")}>
                <img src={logo} alt={settings?.website_name || "الوعد"} />
              </a>
              {!!description && <p className={cx("footer_desc fsz-15")}>{description}</p>}
              {socials.length > 0 && (
                <div className={cx("footer_social")}>
                  {socials.map((item) => (
                    <a href={item.href} aria-label={item.label} target="_blank" rel="noreferrer" key={item.key}>
                      <i className={`fa-brands ${item.icon}`}></i>
                    </a>
                  ))}
                </div>
              )}
              <NewsletterForm />
            </div>
          </div>

          <div className="col-lg-2 col-md-4 col-6">
            <div className={cx("footer_links")}>
              <h6 className={cx("footer_title")}>روابط سريعة</h6>
              <ul>
                <li><a href="/about">{pageName("about", "من نحن")}</a></li>
                <li><a href="/products">المنتجات</a></li>
                <li><a href="/contact">تواصل معنا</a></li>
              </ul>
            </div>
          </div>

          <div className="col-lg-2 col-md-4 col-6">
            <div className={cx("footer_links")}>
              <h6 className={cx("footer_title")}>السياسات</h6>
              <ul>
                <li><a href="/policy">{pageName("privacy", "سياسة الخصوصية")}</a></li>
                <li><a href="/terms">{pageName("terms", "الشروط والأحكام")}</a></li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-4">
            <div className={cx("footer_links footer_contact")}>
              <h6 className={cx("footer_title")}>تواصل معنا</h6>
              <ul>
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                      <i className="fa-solid fa-phone"></i>
                      <span>{phone}</span>
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`}>
                      <i className="fa-regular fa-envelope"></i>
                      <span>{email}</span>
                    </a>
                  </li>
                )}
                {address && (
                  <li>
                    <a href="/contact">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>{address}</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className={cx("footer_bottom mt-5")}>
          <div className="row">
            <div className="col-md-6">
              <p>© {new Date().getFullYear()} {settings?.website_name || "الوعد"}. جميع الحقوق محفوظة.</p>
            </div>
            <div className="col-md-6">
              <p className="text-end">
                تصميم وبرمجة{" "}
                <a href="https://inspire.com.sa/" target="_blank" rel="noreferrer">
                  <img src="/images/inspire_logo.png" className="mx-1" style={{ height: "16px", objectFit: "contain" }} alt="Inspire" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
