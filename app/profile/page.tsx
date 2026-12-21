import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { getMyProfile } from "@/lib/api/server";

export const metadata: Metadata = { title: "حسابي | الوعد" };

/** Ported from profile.html — markup kept 1:1 for pixel parity. */
export default async function ProfilePage() {
  const accessToken = (await cookies()).get("alwaad_access_token")?.value;
  if (!accessToken) redirect("/auth?next=/profile");

  const profile = await getMyProfile(accessToken);
  if (!profile) {
    return (
      <SiteShell nav="solid" outside={<Outside />}>
        <main>
          <section className="profile_sec auth_sec section bg_light">
            <div className="container text-center">
              <h1 className="color_primary">تعذر تحميل بيانات حسابك</h1>
              <p>تأكد من اتصالك وحاول تحديث الصفحة.</p>
            </div>
          </section>
        </main>
      </SiteShell>
    );
  }

  const phoneLocal = profile.phone_local || profile.phone.replace(/^966/, "");
  const counters = profile.counters ?? {};
  const firstInitial = profile.name.trim().charAt(0) || "م";

  return (
    <SiteShell nav="solid" outside={<Outside />}>
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">الملف الشخصي</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="profile_sec auth_sec section bg_light">
          <div className="container">
            <div className="row g-4 align-items-start">
              <div className="col-lg-4 col-xl-3">
                {" "}
                <aside className="profile_sidebar">
                  <div className="profile_user">
                    <div className="profile_avatar" id="profileAvatar">{firstInitial}</div>
                    {" "}
                    <div className="profile_user_info">
                      <h2 id="sidebarUserName">{profile.name}</h2>
                      {" "}
                      <p id="sidebarUserEmail">{profile.email}</p>
                    </div>
                  </div>
                  {" "}
                  <nav className="profile_menu" aria-label="قائمة الحساب">
                    <a className="profile_menu_link active" href="/profile" data-profile-nav="personalInfo">
                      <i className="fa-light fa-user"></i>
                      {" "}
                      <span>حسابي</span>
                    </a>
                    {" "}
                    <a className="profile_menu_link" href="/profile/orders">
                      <i className="fa-light fa-box"></i>
                      {" "}
                      <span>طلباتي</span>
                    </a>
                    {" "}
                    <a className="profile_menu_link" href="/profile/addresses">
                      <i className="fa-light fa-location-dot"></i>
                      {" "}
                      <span>عناويني</span>
                    </a>
                    {" "}
                    <a className="profile_menu_link" href="/profile/wishlist">
                      <i className="fa-light fa-heart"></i>
                      {" "}
                      <span>المفضلة</span>
                      {" "}
                      <span className="profile_badge">{counters.wishlist ?? 0}</span>
                    </a>
                    {" "}
                    <a className="profile_menu_link" href="/profile/notifications">
                      <i className="fa-light fa-bell"></i>
                      {" "}
                      <span>الإشعارات</span>
                      {" "}
                      <span className="profile_badge profile_badge_gold">{counters.unread_notifications ?? 0}</span>
                    </a>
                  </nav>
                  {" "}
                  <a href="#" className="profile_logout" data-bs-toggle="modal" data-bs-target="#logoutModal">
                    <i className="fa-light fa-arrow-right-from-bracket"></i>
                    {" "}
                    <span>تسجيل الخروج</span>
                  </a>
                </aside>
              </div>
              {" "}
              <div className="col-lg-8 col-xl-9">
                {" "}
                <div className="profile_main">
                  {" "}
                  <div className="profile_welcome">
                    <div>
                      <h1>أهلًا {profile.name}</h1>
                      {" "}
                      <p>من هنا يمكنك متابعة طلباتك وتعديل بياناتك وعناوينك.</p>
                    </div>
                    {" "}
                    <a href="/products" className="profile_shop_btn">تسوق الآن</a>
                  </div>
                  {" "}
                  {" "}
                  <div className="profile_stats">
                    <a href="/profile/orders" className="profile_stat_card">
                      <span className="profile_stat_icon">
                        <i className="fa-light fa-truck"></i>
                      </span>
                      {" "}
                      <span className="profile_stat_info">
                        <strong>{counters.current_orders ?? 0}</strong>
                        {" "}
                        <span>طلبات حالية</span>
                      </span>
                    </a>
                    {" "}
                    <a href="/profile/orders" className="profile_stat_card">
                      <span className="profile_stat_icon">
                        <i className="fa-light fa-check"></i>
                      </span>
                      {" "}
                      <span className="profile_stat_info">
                        <strong>{counters.completed_orders ?? 0}</strong>
                        {" "}
                        <span>طلبات مكتملة</span>
                      </span>
                    </a>
                    {" "}
                    <a href="/profile/wishlist" className="profile_stat_card">
                      <span className="profile_stat_icon">
                        <i className="fa-light fa-heart"></i>
                      </span>
                      {" "}
                      <span className="profile_stat_info">
                        <strong>{counters.wishlist ?? 0}</strong>
                        {" "}
                        <span>في المفضلة</span>
                      </span>
                    </a>
                  </div>
                  {" "}
                  {" "}
                  <section className="profile_panel" id="personalInfo">
                    <div className="profile_panel_head">
                      <h2>البيانات الشخصية</h2>
                      {" "}
                      <p>هذه البيانات تُستخدم للتواصل معك بخصوص طلباتك.</p>
                    </div>
                    {" "}
                    <form className="profile_form" id="profileInfoForm">
                      <div className="row g-3">
                        <div className="col-md-6">
                          <div className="auth_field">
                            <label htmlFor="profileFullName">الاسم الكامل</label>
                            {" "}
                            <div className="auth_input_wrap">
                              <input type="text" id="profileFullName" name="name" defaultValue={profile.name} autoComplete="name" required />
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                          <div className="auth_field">
                            <label htmlFor="profilePhone">رقم الجوال</label>
                            {" "}
                            <div className="profile_phone_wrap">
                              <input type="tel" id="profilePhone" name="phone" defaultValue={phoneLocal} autoComplete="tel" required />
                              {" "}
                              <span className="profile_phone_code" dir="ltr">+966</span>
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="col-12">
                          <div className="auth_field">
                            <label htmlFor="profileEmail">
                              البريد الإلكتروني{" "}
                            </label>
                            {" "}
                            <div className="profile_email_row">
                              <div className="auth_input_wrap">
                                <input type="email" id="profileEmail" name="email" defaultValue={profile.email} autoComplete="email" readOnly disabled aria-readonly="true" />
                              </div>
                              {" "}
                              <button className="profile_outline_btn" type="button" id="changeEmailBtn">تغيير البريد</button>
                            </div>
                            {" "}
                            <small className="profile_field_hint">لتغيير البريد سنرسل رمز تأكيد مكوّنًا من 4 أرقام إلى البريد الجديد.</small>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <p className="profile_form_message" id="profileInfoMessage" role="status" hidden></p>
                      {" "}
                      <button className="auth_submit profile_save_btn" type="submit">
                        <span>حفظ التعديلات</span>
                      </button>
                    </form>
                  </section>
                  {" "}
                  {" "}
                  <section className="profile_panel" id="changePassword">
                    <div className="profile_panel_head">
                      <h2>تغيير كلمة المرور</h2>
                      {" "}
                      <p>
                        للتجربة: كلمة المرور الحالية{" "}
                        <strong>0000</strong>
                        {" "}تعرض خطأ.
                      </p>
                    </div>
                    {" "}
                    <form className="profile_form" id="profilePasswordForm">
                      <div className="auth_field">
                        <label htmlFor="currentPassword">كلمة المرور الحالية</label>
                        {" "}
                        <div className="auth_input_wrap">
                          <input type="password" id="currentPassword" name="current_password" placeholder="أدخل كلمة المرور الحالية" autoComplete="current-password" required />
                          {" "}
                          <button className="auth_password_toggle" type="button" data-password-toggle="currentPassword" aria-label="إظهار كلمة المرور" aria-pressed="false">
                            <i className="fa-light fa-eye"></i>
                          </button>
                        </div>
                      </div>
                      {" "}
                      <div className="row g-3">
                        <div className="col-md-6">
                          <div className="auth_field">
                            <label htmlFor="newPassword">كلمة المرور الجديدة</label>
                            {" "}
                            <div className="auth_input_wrap">
                              <input type="password" id="newPassword" name="new_password" placeholder="6 أحرف أو أرقام على الأقل" autoComplete="new-password" minLength={6} required />
                              {" "}
                              <button className="auth_password_toggle" type="button" data-password-toggle="newPassword" aria-label="إظهار كلمة المرور" aria-pressed="false">
                                <i className="fa-light fa-eye"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                          <div className="auth_field">
                            <label htmlFor="confirmNewPassword">تأكيد كلمة المرور الجديدة</label>
                            {" "}
                            <div className="auth_input_wrap">
                              <input type="password" id="confirmNewPassword" name="new_password_confirmation" placeholder="أعد كتابة كلمة المرور" autoComplete="new-password" minLength={6} required />
                              {" "}
                              <button className="auth_password_toggle" type="button" data-password-toggle="confirmNewPassword" aria-label="إظهار كلمة المرور" aria-pressed="false">
                                <i className="fa-light fa-eye"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <p className="profile_form_message" id="profilePasswordMessage" role="alert" hidden></p>
                      {" "}
                      <button className="auth_submit profile_save_btn" type="submit">
                        <span>تحديث كلمة المرور</span>
                      </button>
                    </form>
                  </section>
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

function Outside() {
  return (
    <>
      <div className="profile_email_modal" id="changeEmailModal" hidden>
        <div className="profile_email_overlay" data-close-email-modal=""></div>
        {" "}
        <div className="profile_email_dialog" role="dialog" aria-modal="true" aria-labelledby="changeEmailTitle">
          <button type="button" className="profile_email_close" data-close-email-modal="" aria-label="إغلاق">
            <i className="fa-light fa-xmark"></i>
          </button>
          {" "}
          {" "}
          <form id="changeEmailForm" className="profile_email_step">
            <div className="profile_email_heading">
              <h2 id="changeEmailTitle">تغيير البريد الإلكتروني</h2>
              {" "}
              <p>سنرسل رمز تأكيد مكوّنًا من 4 أرقام إلى البريد الجديد.</p>
            </div>
            {" "}
            <div className="auth_field">
              <label htmlFor="newEmail">البريد الإلكتروني الجديد</label>
              {" "}
              <div className="auth_input_wrap">
                <input type="email" id="newEmail" name="new_email" placeholder="name@example.com" autoComplete="email" required />
              </div>
            </div>
            {" "}
            <p className="profile_email_error" id="newEmailError" role="alert" hidden></p>
            {" "}
            <div className="profile_email_actions">
              <button type="button" className="profile_email_cancel" data-close-email-modal="">إلغاء</button>
              {" "}
              <button type="submit" className="auth_submit">
                <span>إرسال الرمز</span>
              </button>
            </div>
          </form>
          {" "}
          {" "}
          <form id="changeEmailOtpForm" className="profile_email_step" hidden>
            <div className="profile_email_heading">
              <h2>أدخل رمز التأكيد</h2>
              {" "}
              <p>
                أرسلنا رمزًا مكوّنًا من 4 أرقام إلى{" "}
                <strong id="newEmailPreview"></strong>
                {" "}
                <button type="button" className="profile_email_edit" id="editNewEmail">تعديل</button>
              </p>
            </div>
            {" "}
            <div className="profile_email_otp" dir="ltr">
              <input type="text" inputMode="numeric" maxLength={1} autoComplete="one-time-code" aria-label="الرقم الأول" required />
              {" "}
              <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الثاني" required />
              {" "}
              <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الثالث" required />
              {" "}
              <input type="text" inputMode="numeric" maxLength={1} aria-label="الرقم الرابع" required />
            </div>
            {" "}
            <p className="profile_email_error" id="emailOtpError" role="alert" hidden></p>
            {" "}
            <button type="submit" className="auth_submit profile_email_confirm">
              <span>تأكيد وتغيير البريد</span>
            </button>
            {" "}
            <div className="profile_email_resend">
              <span id="emailResendText">لم يصلك الرمز؟ إعادة الإرسال بعد</span>
              {" "}
              <strong id="emailResendCountdown">01:00</strong>
              {" "}
              <button type="button" id="emailResendButton" hidden>إعادة الإرسال</button>
            </div>
          </form>
          {" "}
          {" "}
          <div className="profile_email_success" id="changeEmailSuccess" hidden>
            <span className="profile_email_success_icon">
              <i className="fa-light fa-check"></i>
            </span>
            {" "}
            <h2>تم بنجاح تغيير البريد الإلكتروني</h2>
            {" "}
            <p>تم تحديث البريد الإلكتروني في بيانات حسابك.</p>
            {" "}
            <button type="button" className="auth_submit" id="closeEmailSuccess">
              <span>تم</span>
            </button>
          </div>
        </div>
      </div>
      <div className="modal fade logout_modal" id="logoutModal" tabIndex={-1} aria-labelledby="logoutModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="logout_modal_body">
              <button type="button" className="logout_modal_close" data-bs-dismiss="modal" aria-label="إغلاق">
                <i className="fa-light fa-xmark"></i>
              </button>
              {" "}
              <div className="logout_modal_icon">
                <i className="fa-light fa-arrow-right-from-bracket"></i>
              </div>
              {" "}
              <h2 id="logoutModalLabel">هل تريد تسجيل الخروج؟</h2>
              {" "}
              <p>هل أنت متأكد من تسجيل الخروج من حسابك؟</p>
              {" "}
              <div className="logout_modal_actions">
                <button type="button" className="logout_modal_btn logout_modal_cancel" data-bs-dismiss="modal">إلغاء</button>
                {" "}
                <button type="button" className="logout_modal_btn logout_modal_confirm" id="confirmLogout">
                  <span>تسجيل الخروج</span>
                  {" "}
                  <i className="fa-light fa-arrow-left"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
