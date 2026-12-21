import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "استعادة كلمة المرور | الوعد" };

/** Ported from forget_pass.html — markup kept 1:1 for pixel parity. */
export default function ForgetPassPage() {
  return (
    <SiteShell nav="solid" footer={false}>
      <main>
        {" "}
        <section className="forgot_password_sec auth_sec section bg_light">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="auth_card">
                  {" "}
                  <div className="auth_card_head">
                    <div className="auth_brand">
                      <i className="fa-light fa-lock"></i>
                    </div>
                    {" "}
                    <div className="auth_head_text">
                      <h1 className="auth_title fw-700 mb-0" id="forgotTitle">نسيت كلمة المرور؟</h1>
                      {" "}
                      <p className="auth_subtitle" id="forgotSubtitle">استعد الوصول إلى حسابك في 3 خطوات.</p>
                    </div>
                  </div>
                  {" "}
                  {" "}
                  <div className="forgot_steps" aria-label="خطوات استعادة كلمة المرور">
                    <div className="forgot_step active" data-step="1">
                      <span className="forgot_step_number">1</span>
                      {" "}
                      <span className="forgot_step_label">البريد</span>
                    </div>
                    {" "}
                    <span className="forgot_step_line"></span>
                    {" "}
                    <div className="forgot_step" data-step="2">
                      <span className="forgot_step_number">2</span>
                      {" "}
                      <span className="forgot_step_label">رمز التأكيد</span>
                    </div>
                    {" "}
                    <span className="forgot_step_line"></span>
                    {" "}
                    <div className="forgot_step" data-step="3">
                      <span className="forgot_step_number">3</span>
                      {" "}
                      <span className="forgot_step_label">كلمة المرور الجديدة</span>
                    </div>
                  </div>
                  {" "}
                  <div className="forgot_content">
                    {" "}
                    <form className="forgot_form active" id="forgotEmailForm" data-forgot-panel="1" method="post" action="/api/auth/forgot-password">
                      <div className="auth_field">
                        <label htmlFor="forgotEmail">البريد الإلكتروني المسجل</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="email" id="forgotEmail" name="email" placeholder="name@example.com" autoComplete="email" required />
                          {" "}
                          <span className="auth_input_icon">
                            <i className="fa-light fa-envelope"></i>
                          </span>
                        </div>
                        {" "}
                        <small className="forgot_field_hint">سنرسل إليك رمزًا مكوّنًا من 4 أرقام.</small>
                      </div>
                      {" "}
                      <p className="forgot_error" id="forgotEmailError" role="alert" hidden></p>
                      {" "}
                      <button className="auth_submit" type="submit">
                        <span>إرسال الرمز</span>
                        {" "}
                        <i className="fa-light fa-arrow-left"></i>
                      </button>
                      {" "}
                      <div className="auth_form_footer">
                        <span>تذكّرت كلمة المرور؟</span>
                        {" "}
                        <a href="/auth">العودة لتسجيل الدخول</a>
                      </div>
                    </form>
                    {" "}
                    {" "}
                    <form className="forgot_form" id="forgotOtpForm" data-forgot-panel="2" method="post" action="/api/auth/forgot-password" hidden>
                      <p className="forgot_message">
                        أرسلنا رمزًا مكوّنًا من 4 أرقام إلى{" "}
                        <strong id="forgotEmailPreview"></strong>
                      </p>
                      {" "}
                      <button type="button" className="auth_edit_email" id="forgotEditEmail">تعديل البريد</button>
                      {" "}
                      <div className="auth_otp_inputs" dir="ltr">
                        <input type="text" inputMode="numeric" maxLength={1} autoComplete="one-time-code" aria-label="الرقم الأول" required />
                        {" "}
                        <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الثاني" required />
                        {" "}
                        <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الثالث" required />
                        {" "}
                        <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الرابع" required />
                      </div>
                      {" "}
                      <p className="forgot_error" id="forgotOtpError" role="alert" hidden></p>
                      {" "}
                      <button className="auth_submit" type="submit">
                        <span>تأكيد الرمز</span>
                        {" "}
                        <i className="fa-light fa-arrow-left"></i>
                      </button>
                      {" "}
                      <div className="auth_resend">
                        <span id="forgotResendText">يمكنك إعادة الإرسال بعد</span>
                        {" "}
                        <strong id="forgotCountdown">01:00</strong>
                        {" "}
                        <button type="button" id="forgotResendButton" hidden>إعادة إرسال الرمز</button>
                      </div>
                      {" "}
                      <p className="forgot_hint">الرمز صالح لمدة 10 دقائق. إذا لم يصلك، تحقّق من مجلد Spam.</p>
                    </form>
                    {" "}
                    {" "}
                    <form className="forgot_form" id="forgotPasswordForm" data-forgot-panel="3" method="post" action="/api/auth/forgot-password" hidden>
                      <div className="auth_field">
                        <label htmlFor="forgotNewPassword">كلمة المرور الجديدة</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="password" id="forgotNewPassword" name="password" placeholder="أدخل كلمة المرور الجديدة" autoComplete="new-password" minLength={6} required />
                          {" "}
                          <button className="auth_password_toggle" type="button" data-password-toggle="forgotNewPassword" aria-label="إظهار كلمة المرور" aria-pressed="false">
                            <i className="fa-light fa-eye"></i>
                          </button>
                        </div>
                        {" "}
                        <small className="forgot_field_hint">6 أحرف أو أرقام على الأقل.</small>
                      </div>
                      {" "}
                      <div className="auth_field">
                        <label htmlFor="forgotConfirmPassword">تأكيد كلمة المرور</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="password" id="forgotConfirmPassword" name="password_confirmation" placeholder="أعد كتابة كلمة المرور" autoComplete="new-password" minLength={6} required />
                          {" "}
                          <button className="auth_password_toggle" type="button" data-password-toggle="forgotConfirmPassword" aria-label="إظهار كلمة المرور" aria-pressed="false">
                            <i className="fa-light fa-eye"></i>
                          </button>
                        </div>
                      </div>
                      {" "}
                      <p className="forgot_error" id="forgotPasswordError" role="alert" hidden></p>
                      {" "}
                      <button className="auth_submit" type="submit">
                        <span>حفظ كلمة المرور</span>
                        {" "}
                        <i className="fa-light fa-arrow-left"></i>
                      </button>
                    </form>
                    {" "}
                    {" "}
                    <div className="forgot_success" id="forgotSuccess" hidden>
                      <span className="forgot_success_icon">
                        <i className="fa-light fa-check"></i>
                      </span>
                      {" "}
                      <h2 className="auth_title color_primary fw-700">تم تغيير كلمة المرور</h2>
                      {" "}
                      <p>يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة.</p>
                      {" "}
                      <a href="/auth" className="auth_submit">
                        <span>العودة لتسجيل الدخول</span>
                        {" "}
                        <i className="fa-light fa-arrow-left"></i>
                      </a>
                    </div>
                  </div>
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
