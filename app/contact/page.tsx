import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { ContactForm } from "@/components/PublicForms";

export const metadata: Metadata = { title: "تواصل معنا | الوعد" };

/** Ported from contact.html — markup kept 1:1 for pixel parity. */
export default function ContactPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">تواصل معنا</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="contact_page section bg_light pt-5">
          <div className="container">
            <div className="row g-4 contact_grid">
              <div className="col-lg-5">
                <aside className="contact_info">
                  <div className="contact_info_head">
                    <div>
                      <span className="contact_info_kicker">تواصل معنا</span>
                      {" "}
                      <h2>يسعدنا سماعك</h2>
                    </div>
                  </div>
                  {" "}
                  <p className="contact_info_text">
                    فريقنا جاهز للرد على استفساراتك ومساعدتك في كل ما يتعلق بطلباتك وخدماتنا.
                  </p>
                  {" "}
                  <div className="contact_details">
                    <a className="contact_detail" href="tel:00966597220915">
                      <span className="contact_detail_icon">
                        <i className="fa-light fa-phone"></i>
                      </span>
                      {" "}
                      <span className="contact_detail_text">
                        <small>رقم الهاتف</small>
                        {" "}
                        <strong>00966597220915</strong>
                      </span>
                      {" "}
                      <i className="fa-light fa-arrow-up-left contact_detail_arrow"></i>
                    </a>
                    {" "}
                    <a className="contact_detail" href="mailto:info@mabc.work">
                      <span className="contact_detail_icon">
                        <i className="fa-light fa-envelope"></i>
                      </span>
                      {" "}
                      <span className="contact_detail_text">
                        <small>البريد الإلكتروني</small>
                        {" "}
                        <strong>info@mabc.work</strong>
                      </span>
                      {" "}
                      <i className="fa-light fa-arrow-up-left contact_detail_arrow"></i>
                    </a>
                    {" "}
                    <div className="contact_detail">
                      <span className="contact_detail_icon">
                        <i className="fa-light fa-location-dot"></i>
                      </span>
                      {" "}
                      <span className="contact_detail_text">
                        <small>العنوان</small>
                        {" "}
                        <strong>السعودية - الرياض، طريق الملك فهد</strong>
                      </span>
                    </div>
                    {" "}
                    <div className="contact_detail">
                      <span className="contact_detail_icon">
                        <i className="fa-light fa-share-nodes"></i>
                      </span>
                      {" "}
                      <span className="contact_detail_text">
                        <small>تابعنا على</small>
                        {" "}
                        <div className="contact_social_links">
                          <a href="#" aria-label="Facebook">
                            <i className="fa-brands fa-facebook-f"></i>
                          </a>
                          {" "}
                          <a href="#" aria-label="TikTok">
                            <i className="fa-brands fa-tiktok"></i>
                          </a>
                          {" "}
                          <a href="#" aria-label="Instagram">
                            <i className="fa-brands fa-instagram"></i>
                          </a>
                          {" "}
                          <a href="#" aria-label="X">
                            <i className="fa-brands fa-x-twitter"></i>
                          </a>
                        </div>
                      </span>
                    </div>
                  </div>
                  {" "}
                  <div className="contact_info_decor contact_info_decor_one"></div>
                  {" "}
                  <div className="contact_info_decor contact_info_decor_two"></div>
                </aside>
              </div>
              {" "}
              <div className="col-lg-7">
                <div className="contact_form_card">
                  <div className="contact_form_heading">
                    <span className="contact_kicker">أرسل لنا رسالة</span>
                    {" "}
                    <h2>كيف يمكننا مساعدتك؟</h2>
                  </div>
                  {" "}
                  <ContactForm>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="contact-name">الاسم الكامل</label>
                        {" "}
                        <div className="contact_field">
                          <i className="fa-light fa-user"></i>
                          {" "}
                          <input type="text" id="contact-name" name="name" placeholder="الاسم الكامل" autoComplete="name" required />
                        </div>
                      </div>
                      {" "}
                      <div className="col-md-6">
                        <label htmlFor="contact-email">البريد الإلكتروني</label>
                        {" "}
                        <div className="contact_field">
                          <i className="fa-light fa-envelope"></i>
                          {" "}
                          <input type="email" id="contact-email" name="email" placeholder="البريد الإلكتروني" autoComplete="email" required />
                        </div>
                      </div>
                      {" "}
                      <div className="col-md-6">
                        <label htmlFor="contact-phone">رقم الهاتف</label>
                        {" "}
                        <div className="contact_field">
                          <i className="fa-light fa-phone"></i>
                          {" "}
                          <input type="tel" id="contact-phone" name="phone" placeholder="رقم الهاتف" autoComplete="tel" required />
                        </div>
                      </div>
                      {" "}
                      <div className="col-md-6">
                        <label htmlFor="contact-subject">موضوع الرسالة</label>
                        {" "}
                        <div className="contact_field">
                          <i className="fa-light fa-pen-to-square"></i>
                          {" "}
                          <input type="text" id="contact-subject" name="subject" placeholder="موضوع الرسالة" required />
                        </div>
                      </div>
                      {" "}
                      <div className="col-12">
                        <label htmlFor="contact-message">نص الرسالة</label>
                        {" "}
                        <div className="contact_field contact_message_field">
                          <i className="fa-light fa-message"></i>
                          {" "}
                          <textarea id="contact-message" name="message" rows={5} placeholder="اكتب رسالتك هنا..." required />
                        </div>
                      </div>
                      {" "}
                      <div className="col-12">
                        <button type="submit" className="contact_submit">
                          <span>إرسال الرسالة</span>
                          {" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </button>
                      </div>
                    </div>
                  </ContactForm>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
