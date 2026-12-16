import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "طلباتي | الوعد" };

/** Ported from profile_orders.html — markup kept 1:1 for pixel parity. */
export default function ProfileOrdersPage() {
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
                <div className="orders_content">
                  {" "}
                  <ul className="nav nav-pills orders_filters" id="ordersTabs" role="tablist">
                    <li className="nav-item" role="presentation">
                      <button className="nav-link active" id="orders-all-tab" data-bs-toggle="pill" data-bs-target="#orders-all" type="button" role="tab" aria-controls="orders-all" aria-selected="true">
                        الكل{" "}
                        <span>8</span>
                      </button>
                    </li>
                    {" "}
                    <li className="nav-item" role="presentation">
                      <button className="nav-link" id="orders-current-tab" data-bs-toggle="pill" data-bs-target="#orders-current" type="button" role="tab" aria-controls="orders-current" aria-selected="false">
                        الحالية{" "}
                        <span>3</span>
                      </button>
                    </li>
                    {" "}
                    <li className="nav-item" role="presentation">
                      <button className="nav-link" id="orders-completed-tab" data-bs-toggle="pill" data-bs-target="#orders-completed" type="button" role="tab" aria-controls="orders-completed" aria-selected="false">
                        المكتملة{" "}
                        <span>3</span>
                      </button>
                    </li>
                    {" "}
                    <li className="nav-item" role="presentation">
                      <button className="nav-link" id="orders-cancelled-tab" data-bs-toggle="pill" data-bs-target="#orders-cancelled" type="button" role="tab" aria-controls="orders-cancelled" aria-selected="false">
                        الملغاة{" "}
                        <span>2</span>
                      </button>
                    </li>
                  </ul>
                  {" "}
                  {" "}
                  <div className="tab-content orders_tabs_content" id="ordersTabsContent">
                    {" "}
                    <div className="tab-pane fade show active" id="orders-all" role="tabpanel" aria-labelledby="orders-all-tab" tabIndex={0}>
                      <div className="orders_list">
                        {" "}
                        <article className="order_card">
                          <header className="order_card_head">
                            <div className="order_meta">
                              <h2>
                                طلب{" "}
                                <span>#10247</span>
                              </h2>
                              {" "}
                              <time dateTime="2026-10-06">06/10/2026</time>
                            </div>
                            {" "}
                            <span className="order_status order_status_new">
                              <i className="fa-solid fa-circle"></i>
                              {" "}جديد
                            </span>
                          </header>
                          {" "}
                          <div className="order_card_body">
                            <div className="order_products">
                              <img className="order_product_image" src="/images/icons/state_new.png" alt="صورة منتجات الطلب" />
                              {" "}
                              <div className="order_info">
                                <strong className="order_total">166.50 ر.س</strong>
                                {" "}
                                <p>
                                  6 منتجات{" "}
                                  <span>·</span>
                                  {" "}الرياض
                                </p>
                                {" "}
                                <p className="order_delivery">التوصيل المتوقع خلال 1–2 أيام عمل</p>
                              </div>
                            </div>
                            {" "}
                            <a href="/profile/orders/details" className="order_details_btn">عرض التفاصيل</a>
                          </div>
                        </article>
                        {" "}
                        {" "}
                        <article className="order_card">
                          <header className="order_card_head">
                            <div className="order_meta">
                              <h2>
                                طلب{" "}
                                <span>#10241</span>
                              </h2>
                              {" "}
                              <time dateTime="2026-10-04">04/10/2026</time>
                            </div>
                            {" "}
                            <span className="order_status order_status_processing">
                              <i className="fa-solid fa-circle"></i>
                              {" "}قيد التجهيز
                            </span>
                          </header>
                          {" "}
                          <div className="order_card_body">
                            <div className="order_products">
                              <img className="order_product_image" src="/images/icons/state_preparing.png" alt="صورة منتجات الطلب" />
                              {" "}
                              <div className="order_info">
                                <strong className="order_total">96.15 ر.س</strong>
                                {" "}
                                <p>
                                  3 منتجات{" "}
                                  <span>·</span>
                                  {" "}الرياض
                                </p>
                                {" "}
                                <p className="order_delivery">التوصيل المتوقع خلال 1–2 أيام عمل</p>
                              </div>
                            </div>
                            {" "}
                            <a href="/profile/orders/details" className="order_details_btn">عرض التفاصيل</a>
                          </div>
                        </article>
                        {" "}
                        {" "}
                        <article className="order_card">
                          <header className="order_card_head">
                            <div className="order_meta">
                              <h2>
                                طلب{" "}
                                <span>#10236</span>
                              </h2>
                              {" "}
                              <time dateTime="2026-10-02">02/10/2026</time>
                            </div>
                            {" "}
                            <span className="order_status order_status_shipped">
                              <i className="fa-solid fa-circle"></i>
                              {" "}تم الشحن
                            </span>
                          </header>
                          {" "}
                          <div className="order_card_body">
                            <div className="order_products">
                              <img className="order_product_image" src="/images/icons/state_shipped.png" alt="صورة منتجات الطلب" />
                              {" "}
                              <div className="order_info">
                                <strong className="order_total">156.00 ر.س</strong>
                                {" "}
                                <p>
                                  6 منتجات{" "}
                                  <span>·</span>
                                  {" "}الطائف
                                </p>
                                {" "}
                                <p className="order_delivery">التوصيل المتوقع خلال 3–4 أيام عمل</p>
                              </div>
                            </div>
                            {" "}
                            <a href="/profile/orders/details" className="order_details_btn">عرض التفاصيل</a>
                          </div>
                        </article>
                        {" "}
                        {" "}
                        <article className="order_card">
                          <header className="order_card_head">
                            <div className="order_meta">
                              <h2>
                                طلب{" "}
                                <span>#10228</span>
                              </h2>
                              {" "}
                              <time dateTime="2026-09-28">28/09/2026</time>
                            </div>
                            {" "}
                            <span className="order_status order_status_delivered">
                              <i className="fa-solid fa-circle"></i>
                              {" "}تم التوصيل
                            </span>
                          </header>
                          {" "}
                          <div className="order_card_body">
                            <div className="order_products">
                              <img className="order_product_image" src="/images/icons/state_completed.png" alt="صورة منتجات الطلب" />
                              {" "}
                              <div className="order_info">
                                <strong className="order_total">125.00 ر.س</strong>
                                {" "}
                                <p>
                                  4 منتجات{" "}
                                  <span>·</span>
                                  {" "}الرياض
                                </p>
                                {" "}
                                <p className="order_delivery">تم توصيل الطلب بنجاح</p>
                              </div>
                            </div>
                            {" "}
                            <a href="/profile/orders/details" className="order_details_btn">عرض التفاصيل</a>
                          </div>
                        </article>
                        {" "}
                        {" "}
                        <article className="order_card">
                          <header className="order_card_head">
                            <div className="order_meta">
                              <h2>
                                طلب{" "}
                                <span>#10215</span>
                              </h2>
                              {" "}
                              <time dateTime="2026-09-20">20/09/2026</time>
                            </div>
                            {" "}
                            <span className="order_status order_status_cancelled">
                              <i className="fa-solid fa-circle"></i>
                              {" "}ملغي
                            </span>
                          </header>
                          {" "}
                          <div className="order_card_body">
                            <div className="order_products">
                              <img className="order_product_image" src="/images/icons/state_cancelled.png" alt="صورة منتجات الطلب" />
                              {" "}
                              <div className="order_info">
                                <strong className="order_total">85.00 ر.س</strong>
                                {" "}
                                <p>
                                  2 منتجات{" "}
                                  <span>·</span>
                                  {" "}جدة
                                </p>
                                {" "}
                                <p className="order_delivery">تم إلغاء الطلب</p>
                              </div>
                            </div>
                            {" "}
                            <a href="/profile/orders/details" className="order_details_btn">عرض التفاصيل</a>
                          </div>
                        </article>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="tab-pane fade" id="orders-current" role="tabpanel" aria-labelledby="orders-current-tab" tabIndex={0}></div>
                    {" "}
                    {" "}
                    <div className="tab-pane fade" id="orders-completed" role="tabpanel" aria-labelledby="orders-completed-tab" tabIndex={0}></div>
                    {" "}
                    {" "}
                    <div className="tab-pane fade" id="orders-cancelled" role="tabpanel" aria-labelledby="orders-cancelled-tab" tabIndex={0}></div>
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
