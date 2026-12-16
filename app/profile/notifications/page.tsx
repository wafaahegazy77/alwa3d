import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "الإشعارات | الوعد" };

/** Ported from profile_notifications.html — markup kept 1:1 for pixel parity. */
export default function ProfileNotificationsPage() {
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
                    <div className="profile_avatar" id="profileAvatar">م</div>
                    {" "}
                    <div className="profile_user_info">
                      <h2 id="sidebarUserName">محمد العتيبي</h2>
                      {" "}
                      <p id="sidebarUserEmail">m.alotaibi@gmail.com</p>
                    </div>
                  </div>
                  {" "}
                  <nav className="profile_menu" aria-label="قائمة الحساب">
                    <a className="profile_menu_link" href="/profile" data-profile-nav="personalInfo">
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
                      <span className="profile_badge">3</span>
                    </a>
                    {" "}
                    <a className="profile_menu_link active" href="/profile/notifications">
                      <i className="fa-light fa-bell"></i>
                      {" "}
                      <span>الإشعارات</span>
                      {" "}
                      <span className="profile_badge profile_badge_gold">3</span>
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
                <div className="notifications_content">
                  {" "}
                  <div className="notifications_header">
                    {" "}
                    <div className="notifications_toolbar">
                      <div className="notifications_filters" role="group" aria-label="تصفية الإشعارات">
                        <button type="button" className="notifications_filter active" data-notification-filter="all" aria-pressed="true">
                          <span>الكل</span>
                          {" "}
                          <span className="notifications_filter_count">10</span>
                        </button>
                        {" "}
                        <button type="button" className="notifications_filter" data-notification-filter="unread" aria-pressed="false">
                          <span>غير المقروءة</span>
                          {" "}
                          <span className="notifications_filter_count">2</span>
                        </button>
                      </div>
                    </div>
                    {" "}
                    <button type="button" className="notifications_mark_all" data-notifications-action="mark-all-read">
                      <i className="fa-light fa-check-double"></i>
                      {" "}
                      <span>تحديد الكل كمقروء</span>
                    </button>
                  </div>
                  {" "}
                  {" "}
                  <div className="notifications_list" aria-live="polite">
                    {" "}
                    <article className="notification_item unread" data-notification-id="10247" data-notification-type="order" data-notification-read="false">
                      <span className="notification_unread_dot" aria-label="غير مقروء"></span>
                      {" "}
                      <div className="notification_icon notification_icon_order">
                        <i className="fa-light fa-box"></i>
                      </div>
                      {" "}
                      <div className="notification_info">
                        <h2>
                          تم استلام طلبك{" "}
                          <span>#10247</span>
                        </h2>
                        {" "}
                        <p>طلبك قيد المراجعة وسيبدأ تجهيزه قريبًا.</p>
                        {" "}
                        <time dateTime="2026-10-06T21:40">منذ 3 ساعات</time>
                        {" "}
                        <a href="profile_orders.html?order=10247" className="notification_action" data-notification-action="open-order" data-order-id="10247">
                          عرض الطلب{" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </a>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="notification_item" data-notification-id="10236" data-notification-type="order" data-notification-read="true">
                      <div className="notification_icon notification_icon_shipped">
                        <i className="fa-light fa-truck-fast"></i>
                      </div>
                      {" "}
                      <div className="notification_info">
                        <h2>
                          طلبك{" "}
                          <span>#10236</span>
                          {" "}في الطريق إليك
                        </h2>
                        {" "}
                        <p>تم تسليم طلبك لشركة الشحن، والتوصيل المتوقع خلال 3–4 أيام عمل.</p>
                        {" "}
                        <time dateTime="2026-10-04">منذ يومين</time>
                        {" "}
                        <a href="profile_orders.html?order=10236" className="notification_action" data-notification-action="open-order" data-order-id="10236">
                          عرض الطلب{" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </a>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="notification_item unread" data-notification-id="promo-15" data-notification-type="promotion" data-notification-read="false">
                      <span className="notification_unread_dot" aria-label="غير مقروء"></span>
                      {" "}
                      <div className="notification_icon notification_icon_offer">
                        <i className="fa-light fa-tag"></i>
                      </div>
                      {" "}
                      <div className="notification_info">
                        <h2>خصم 15% على البهارات المطحونة</h2>
                        {" "}
                        <p>العرض ساري حتى نهاية الأسبوع على كل عبوات البهارات المطحونة.</p>
                        {" "}
                        <time dateTime="2026-10-04">منذ يومين</time>
                        {" "}
                        <a href="/products" className="notification_action" data-notification-action="open-promotion" data-promotion-id="promo-15">
                          اكتشف العرض{" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </a>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="notification_item" data-notification-id="10241" data-notification-type="order" data-notification-read="true">
                      <div className="notification_icon notification_icon_order">
                        <i className="fa-light fa-box"></i>
                      </div>
                      {" "}
                      <div className="notification_info">
                        <h2>
                          بدأ تجهيز طلبك{" "}
                          <span>#10241</span>
                        </h2>
                        {" "}
                        <p>نجهز منتجاتك الآن، وسنوافيك عند شحنها.</p>
                        {" "}
                        <time dateTime="2026-10-04">منذ يومين</time>
                        {" "}
                        <a href="profile_orders.html?order=10241" className="notification_action" data-notification-action="open-order" data-order-id="10241">
                          عرض الطلب{" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </a>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="notification_item" data-notification-id="10228" data-notification-type="order" data-notification-read="true">
                      <div className="notification_icon notification_icon_delivered">
                        <i className="fa-light fa-check"></i>
                      </div>
                      {" "}
                      <div className="notification_info">
                        <h2>
                          تم توصيل طلبك{" "}
                          <span>#10228</span>
                        </h2>
                        {" "}
                        <p>نتمنى أن تنال المنتجات إعجابك! شاركينا رأيك بتقييمها.</p>
                        {" "}
                        <time dateTime="2026-09-30">30/09/2026</time>
                        {" "}
                        <a href="profile_orders.html?order=10228" className="notification_action" data-notification-action="open-order" data-order-id="10228">
                          عرض الطلب{" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </a>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="notification_item" data-notification-id="product-zaatar" data-notification-type="promotion" data-notification-read="true">
                      <div className="notification_icon notification_icon_offer">
                        <i className="fa-light fa-tag"></i>
                      </div>
                      {" "}
                      <div className="notification_info">
                        <h2>وصل حديثًا: زعتر بلدي فاخر</h2>
                        {" "}
                        <p>تذوقي الزعتر البلدي الجديد بعبوات من 100 جم إلى 1 كجم.</p>
                        {" "}
                        <time dateTime="2026-09-25">25/09/2026</time>
                        {" "}
                        <a href="/products" className="notification_action" data-notification-action="open-promotion" data-promotion-id="product-zaatar">
                          اكتشف المنتج{" "}
                          <i className="fa-light fa-arrow-left"></i>
                        </a>
                      </div>
                    </article>
                  </div>
                  {" "}
                  {" "}
                  <div className="notifications_empty" hidden>
                    <span className="notifications_empty_icon">
                      <i className="fa-light fa-bell-slash"></i>
                    </span>
                    {" "}
                    <h2>لا توجد إشعارات</h2>
                    {" "}
                    <p>لا توجد إشعارات ضمن هذا التصنيف حاليًا.</p>
                  </div>
                  {" "}
                  {" "}
                  <div className="notifications_load_more_wrap">
                    <button type="button" className="notifications_load_more" data-notifications-action="load-more">عرض المزيد</button>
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

function Outside() {
  return (
    <>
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
