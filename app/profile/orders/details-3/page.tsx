import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "تفاصيل الطلب | الوعد" };

/** Ported from profile-order-details3.html — markup kept 1:1 for pixel parity. */
export default function ProfileOrderDetails3Page() {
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
                    <a className="profile_menu_link active" href="/profile/orders">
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
                    <a className="profile_menu_link" href="/profile/notifications">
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
                <div className="orders_details_content order_state_cancelled">
                  <div className="order_details_topbar">
                    <a href="/profile/orders" className="order_back_link">
                      <i className="fa-light fa-chevron-right"></i>
                      {" "}
                      <span>العودة لطلباتي</span>
                    </a>
                  </div>
                  {" "}
                  <section className="order_tracking_card">
                    <div className="order_details_heading">
                      <div>
                        <h1>
                          طلب{" "}
                          <span>#10219</span>
                        </h1>
                        {" "}
                        <span className="order_status order_status_cancelled">
                          <i className="fa-solid fa-circle"></i>
                          {" "}ملغي
                        </span>
                        {" "}
                        <p>
                          تاريخ الطلب{" "}
                          <time dateTime="2026-09-21T15:30">21/09/2026 — 03:30 م</time>
                        </p>
                      </div>
                    </div>
                    {" "}
                    <div className="order_cancel_details">
                      <div className="order_cancel_meta">
                        <div className="order_cancel_item">
                          <span>تم الإلغاء بواسطة</span>
                          {" "}
                          <strong>أنت</strong>
                        </div>
                        {" "}
                        <div className="order_cancel_item">
                          <span>تاريخ الإلغاء</span>
                          {" "}
                          <strong>
                            <time dateTime="2026-09-21T16:05">21/09/2026 — 04:05 م</time>
                          </strong>
                        </div>
                        {" "}
                        <div className="order_cancel_item">
                          <span>سبب الإلغاء</span>
                          {" "}
                          <strong>تم الطلب بالخطأ</strong>
                        </div>
                      </div>
                      {" "}
                      <div className="order_cancel_refund">
                        <i className="fa-light fa-circle-check"></i>
                        {" "}
                        <p>تم استرداد المبلغ كاملًا إلى وسيلة الدفع.</p>
                      </div>
                    </div>
                  </section>
                  {" "}
                  <section className="order_details_panel order_products_panel">
                    <h2>
                      المنتجات{" "}
                      <span>(6)</span>
                    </h2>
                    {" "}
                    <div className="order_details_products_list">
                      <article className="order_details_product">
                        <img src="/images/prod-2.png" alt="كمون مطحون" className="order_details_product_image" />
                        {" "}
                        <div className="order_details_product_info">
                          <h3>كمون مطحون</h3>
                          {" "}
                          <p>
                            500 جم{" "}
                            <span>·</span>
                            {" "}26.00 ر.س × 2
                          </p>
                        </div>
                        {" "}
                        <strong className="order_details_product_price">52.00 ر.س</strong>
                      </article>
                      {" "}
                      <article className="order_details_product">
                        <img src="/images/prod-3.png" alt="هيل (حبهان) فاخر" className="order_details_product_image" />
                        {" "}
                        <div className="order_details_product_info">
                          <h3>هيل (حبهان) فاخر</h3>
                          {" "}
                          <p>
                            250 جم{" "}
                            <span>·</span>
                            {" "}52.00 ر.س × 1
                          </p>
                        </div>
                        {" "}
                        <strong className="order_details_product_price">52.00 ر.س</strong>
                      </article>
                      {" "}
                      <article className="order_details_product">
                        <img src="/images/prod-4.png" alt="بذور باينوج" className="order_details_product_image" />
                        {" "}
                        <div className="order_details_product_info">
                          <h3>باينوج</h3>
                          {" "}
                          <p>
                            50 جم{" "}
                            <span>·</span>
                            {" "}12.50 ر.س × 3
                          </p>
                        </div>
                        {" "}
                        <strong className="order_details_product_price">37.50 ر.س</strong>
                      </article>
                    </div>
                  </section>
                  {" "}
                  <div className="order_details_bottom_grid">
                    <section className="order_details_panel order_address_panel">
                      <h2>عنوان التوصيل</h2>
                      {" "}
                      <span className="order_panel_label">عنوان التوصيل</span>
                      {" "}
                      <h3>المنزل — الرياض، حي الملقا</h3>
                      {" "}
                      <p>شارع أنس بن مالك، مبنى 4211، الدور 2</p>
                      {" "}
                      <div className="order_recipient">
                        <span>جوال المستلم</span>
                        {" "}
                        <a href="tel:0551234001" dir="ltr">0551234001</a>
                      </div>
                    </section>
                    {" "}
                    <section className="order_details_panel order_summary_panel">
                      <h2>ملخص المبلغ</h2>
                      {" "}
                      <div className="order_summary_row">
                        <span>المجموع (6 منتجات)</span>
                        <strong>141.50 ر.س</strong>
                      </div>
                      {" "}
                      <div className="order_summary_row">
                        <span>التوصيل</span>
                        <strong>25.00 ر.س</strong>
                      </div>
                      {" "}
                      <div className="order_summary_total">
                        <span>الإجمالي</span>
                        <strong>166.50 ر.س</strong>
                      </div>
                    </section>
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
