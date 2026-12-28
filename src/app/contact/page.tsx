import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import ContactFaq from "@/components/contact/ContactFaq/ContactFaq";
import { ContactForm } from "@/components/contact/ContactForm/ContactForm";
import styles from "@/components/contact/styles/Contact.module.scss";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import { getFaqs, getSettings } from "@/lib/api/server";
import { scoped } from "@/lib/utils/cx";

const cx = scoped(styles);

export const metadata: Metadata = { title: "تواصل معنا | الوعد" };

export default async function ContactPage() {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs()]);
  const contact = settings?.contact;
  const socials = ([['facebook', 'Facebook', 'fa-facebook-f'], ['tiktok', 'TikTok', 'fa-tiktok'], ['instagram', 'Instagram', 'fa-instagram'], ['x', 'X', 'fa-x-twitter'], ['snapchat', 'Snapchat', 'fa-snapchat'], ['youtube', 'YouTube', 'fa-youtube']] as const)
    .flatMap(([key, label, icon]) => { const href = settings?.social?.[key]; return href && /^https?:\/\//i.test(href) ? [{ href, label, icon }] : []; });
  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={[{ label: "تواصل معنا" }]} />
        <section className={cx("contact_page section bg_light pt-5")}>
          <div className="container">
            <div className={cx("row g-4 contact_grid")}>
              <div className="col-lg-5">
                <aside data-motion="panel" className={cx("contact_info")}>
                  <div className={cx("contact_info_head")}>
                    <div>
                      <span className={cx("contact_info_kicker")}>تواصل معنا</span>
                      <h2>يسعدنا سماعك</h2>
                    </div>
                  </div>
                  <p className={cx("contact_info_text")}>
                    فريقنا جاهز للرد على استفساراتك ومساعدتك في كل ما يتعلق بطلباتك وخدماتنا.
                  </p>
                  <div className={cx("contact_details")}>
                    {contact?.phone && <a className={cx("contact_detail")} href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}><span className={cx("contact_detail_icon")}><i className="fa-light fa-phone"/></span><span className={cx("contact_detail_text")}><small>رقم الهاتف</small><strong>{contact.phone}</strong></span></a>}
                    {contact?.email && <a className={cx("contact_detail")} href={`mailto:${contact.email}`}><span className={cx("contact_detail_icon")}><i className="fa-light fa-envelope"/></span><span className={cx("contact_detail_text")}><small>البريد الإلكتروني</small><strong>{contact.email}</strong></span></a>}
                    {contact?.site_address && <div className={cx("contact_detail")}><span className={cx("contact_detail_icon")}><i className="fa-light fa-location-dot"/></span><span className={cx("contact_detail_text")}><small>العنوان</small><strong>{contact.site_address}</strong></span></div>}
                    {!!socials.length && <div className={cx("contact_detail")}><span className={cx("contact_detail_icon")}><i className="fa-light fa-share-nodes"/></span><span className={cx("contact_detail_text")}><small>تابعنا على</small><div className={cx("contact_social_links")}>{socials.map(({href,label,icon}) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"><i className={`fa-brands ${icon}`}/></a>)}</div></span></div>}
                  </div>
                  <div className={cx("contact_info_decor contact_info_decor_one")}></div>
                  <div className={cx("contact_info_decor contact_info_decor_two")}></div>
                </aside>
              </div>
              <div className="col-lg-7">
                <div data-motion="form" id="contact-form" className={cx("contact_form_card")}>
                  <div data-motion-part="header" className={cx("contact_form_heading")}>
                    <span className={cx("contact_kicker")}>أرسل لنا رسالة</span>
                    <h2>كيف يمكننا مساعدتك؟</h2>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
        {!!faqs?.length && <ContactFaq faqs={faqs} />}
      </main>
    </SiteShell>
  );
}
