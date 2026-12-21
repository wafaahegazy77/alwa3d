import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "تسجيل الدخول | الوعد" };

/** Ported from auth.html — markup kept 1:1 for pixel parity. */
export default function AuthPage() {
  return (
    <SiteShell nav="solid" footer={false}>
      <main>
        {" "}
        <section className="auth_sec section bg_light">
          <div className="container">
            <div className="row align-items-center justify-content-center g-4 g-xl-5">
              <div className="col-lg-7 col-xl-6">
                <div className="auth_card">
                  {" "}
                  <div className="auth_card_head">
                    <div className="auth_brand">
                      <img src="/images/logo.png" alt="الوعد" />
                    </div>
                    {" "}
                    <div className="auth_head_text">
                      <span className="auth_greeting">أهلًا بيك</span>
                      {" "}
                      <h2 className="auth_title fw-700 mb-0">سجل بياناتك معنا</h2>
                    </div>
                  </div>
                  {" "}
                  {" "}
                  <div className="auth_tabs" role="tablist">
                    <button className="auth_tab active" type="button" role="tab" id="loginTab" aria-selected="true" aria-controls="loginPanel" data-auth-tab="login">تسجيل الدخول</button>
                    {" "}
                    <button className="auth_tab" type="button" role="tab" id="registerTab" aria-selected="false" aria-controls="registerPanel" data-auth-tab="register">حساب جديد</button>
                  </div>
                  {" "}
                  <div className="auth_forms">
                    {" "}
                    <form className="auth_form active" id="loginPanel" data-auth-panel="login" method="post" action="/api/auth/login">
                      <div className="auth_field">
                        <label htmlFor="loginEmail">البريد الإلكتروني</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="email" id="loginEmail" name="email" placeholder="name@example.com" autoComplete="email" required />
                          {" "}
                          <span className="auth_input_icon">
                            <i className="fa-light fa-envelope"></i>
                          </span>
                        </div>
                      </div>
                      {" "}
                      <div className="auth_field">
                        <label htmlFor="loginPassword">كلمة المرور</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="password" id="loginPassword" name="password" placeholder="أدخل كلمة المرور" autoComplete="current-password" required />
                          {" "}
                          <button className="auth_password_toggle" type="button" aria-label="إظهار كلمة المرور" aria-pressed="false" data-password-toggle="loginPassword">
                            <i className="fa-light fa-eye"></i>
                          </button>
                        </div>
                      </div>
                      {" "}
                      <div className="auth_form_options">
                        <label className="auth_remember">
                          <input type="checkbox" name="remember" />
                          {" "}
                          <span className="auth_checkmark"></span>
                          {" "}
                          <span>تذكّرني</span>
                        </label>
                        {" "}
                        <a href="/" className="auth_forgot">نسيت كلمة المرور؟</a>
                      </div>
                      {" "}
                      <p className="auth_otp_error" id="authLoginError" role="alert" hidden></p>
                      <button className="auth_submit" type="submit">
                        <span>دخول</span>
                        {" "}
                        <i className="fa-light fa-arrow-left"></i>
                      </button>
                      {" "}
                      <div className="auth_form_footer">
                        <span>ليس لديك حساب؟</span>
                        {" "}
                        <button type="button" data-auth-tab="register">أنشئ حسابًا جديدًا</button>
                      </div>
                    </form>
                    {" "}
                    {" "}
                    <form className="auth_form" id="registerPanel" data-auth-panel="register" hidden>
                      <div className="auth_field">
                        <label htmlFor="registerName">الاسم بالكامل</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="text" id="registerName" name="name" placeholder="اكتب اسمك بالكامل" autoComplete="name" required />
                          {" "}
                          <span className="auth_input_icon">
                            <i className="fa-light fa-user"></i>
                          </span>
                        </div>
                      </div>
                      {" "}
                      <div className="auth_field">
                        <label htmlFor="registerEmail">البريد الإلكتروني</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="email" id="registerEmail" name="email" placeholder="name@example.com" autoComplete="email" required />
                          {" "}
                          <span className="auth_input_icon">
                            <i className="fa-light fa-envelope"></i>
                          </span>
                        </div>
                      </div>
                      {" "}
                      <div className="auth_field">
                        <label htmlFor="registerPhone">رقم الجوال</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="tel" id="registerPhone" name="phone" placeholder="اكتب رقم الجوال" autoComplete="tel" required />
                          {" "}
                          <span className="auth_input_icon">
                            <i className="fa-light fa-phone"></i>
                          </span>
                        </div>
                      </div>
                      {" "}
                      <div className="row g-3">
                        <div className="col-lg-6">
                          <div className="auth_field">
                            <label htmlFor="registerPassword">كلمة المرور</label>
                            {" "}
                            <div className="auth_input_wrap">
                              <input type="password" id="registerPassword" name="password" placeholder="أنشئ كلمة مرور" autoComplete="new-password" minLength={8} required />
                              {" "}
                              <button className="auth_password_toggle" type="button" aria-label="إظهار كلمة المرور" aria-pressed="false" data-password-toggle="registerPassword">
                                <i className="fa-light fa-eye"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="col-lg-6">
                          <div className="auth_field">
                            <label htmlFor="confirmPassword">تأكيد كلمة المرور</label>
                            {" "}
                            <div className="auth_input_wrap">
                              <input type="password" id="confirmPassword" name="password_confirmation" placeholder="أعد كتابة كلمة المرور" autoComplete="new-password" minLength={8} required />
                              {" "}
                              <button className="auth_password_toggle" type="button" aria-label="إظهار كلمة المرور" aria-pressed="false" data-password-toggle="confirmPassword">
                                <i className="fa-light fa-eye"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="auth_form_options my-3">
                        <label className="auth_remember">
                          <input type="checkbox" name="terms" required />
                          {" "}
                          <span className="auth_checkmark"></span>
                          {" "}
                          <span>
                            أوافق على{" "}
                            <a href="/terms">الشروط والأحكام</a>
                            {" "}و
                            <a href="/policy">سياسة الخصوصية</a>
                          </span>
                        </label>
                      </div>
                      {" "}
                      <p className="auth_otp_error" id="authRegisterError" role="alert" hidden></p>
                      <button className="auth_submit" type="submit">
                        <span>متابعة</span>
                        {" "}
                        <i className="fa-light fa-arrow-left"></i>
                      </button>
                      {" "}
                      <div className="auth_form_footer">
                        <span>لديك حساب بالفعل؟</span>
                        {" "}
                        <button type="button" data-auth-tab="login">سجّل دخولك</button>
                      </div>
                    </form>
                  </div>
                  {" "}
                  {" "}
                  <div className="auth_verify_panel" id="authVerifyPanel" hidden>
                    {" "}
                    <div className="auth_steps">
                      <div className="auth_step completed">
                        <span className="auth_step_number">
                          <i className="fa-light fa-check"></i>
                        </span>
                        {" "}
                        <span>بياناتك</span>
                      </div>
                      {" "}
                      <span className="auth_step_line"></span>
                      {" "}
                      <div className="auth_step active">
                        <span className="auth_step_number">2</span>
                        {" "}
                        <span>تأكيد البريد</span>
                      </div>
                    </div>
                    {" "}
                    <div className="auth_verify_intro mt-4">
                      <div className="auth_verify_heading text-center justify-content-center w-100">
                        <h2 className="auth_title color_primary fw-700">أدخل رمز التأكيد</h2>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="auth_verify_body pt-0 mt-0">
                      <p className="auth_verify_message">
                        أرسلنا رمزًا مكوّنًا من 4 أرقام إلى{" "}
                        <strong id="authVerifyEmail" className="color_secondary"></strong>
                      </p>
                      {" "}
                      <button type="button" className="auth_edit_email" id="authEditEmail">تعديل البريد</button>
                      {" "}
                      <form id="authOtpForm" className="auth_otp_form">
                        <div className="auth_otp_inputs">
                          <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={1} aria-label="الرقم الأول" required />
                          {" "}
                          <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الثاني" required />
                          {" "}
                          <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الثالث" required />
                          {" "}
                          <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الرابع" required />
                        </div>
                        {" "}
                        <p className="auth_otp_error" id="authOtpError" role="alert" hidden></p>
                        {" "}
                        <button className="auth_submit" id="authVerifySubmit" type="submit">
                          <span>تأكيد وإنشاء الحساب</span>
                          {" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </button>
                      </form>
                      {" "}
                      <div className="auth_resend">
                        <span id="authResendText">إعادة الإرسال بعد</span>
                        {" "}
                        <strong id="authCountdown">01:00</strong>
                        {" "}
                        <button type="button" id="authResendButton" hidden>إعادة الإرسال</button>
                      </div>
                      {" "}
                      <p className="auth_verify_hint">إذا لم يصلك الرمز، تحقّق من مجلد الرسائل غير المرغوب فيها (Spam).</p>
                    </div>
                  </div>
                  {" "}
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
      </main>
    </SiteShell>
  );
}
