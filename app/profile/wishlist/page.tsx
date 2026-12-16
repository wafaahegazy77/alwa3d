import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "المفضلة | الوعد" };

/** Ported from profile_wishlist.html — markup kept 1:1 for pixel parity. */
export default function ProfileWishlistPage() {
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
                    <a className="profile_menu_link active" href="/profile/wishlist">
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
                <div className="profile_fav_content productsCards_sec">
                  <div className="row w-100">
                    <div className="col-lg-4">
                      <div className="prod_card">
                        <div className="img_box">
                          <img src="/images/prod-1.png" className="prodImg secImg" alt="" />
                          {" "}
                          <button className="fav_butn butn sm_butn white_butn active">
                            <i className="fa-light fa-heart"></i>
                          </button>
                          {" "}
                          <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم 15%</span>
                        </div>
                        {" "}
                        <div className="card-body">
                          <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                          {" "}
                          <h4 className="title fsz-25 fw-600 mt-2 mb-2">كمون مطحون</h4>
                          {" "}
                          <p className="rating text-dark">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <b>4.8</b>
                            {" "}
                            <small>(64)</small>
                          </p>
                          {" "}
                          <div className="prices d-flex align-items-end mt-3">
                            <span className="fsz-14 color-gray2">يبدأ من</span>
                            {" "}
                            <h5 className="price fw-600 mx-2 mb-0">14.50 ر.س</h5>
                            {" "}
                            <del>17.00 ر.س</del>
                          </div>
                          {" "}
                          <p className="sizes mt-3">250 جم · 500 جم · 1 كجم</p>
                          {" "}
                          <a href="#" className="butn primary_border_butn w-100 radius-10 mt-3">
                            <img src="/images/icons/cart.svg" className="icon filter_primary icon-17 me-2" alt="" />
                            {" "}
                            <span>أضف الى السلة</span>
                          </a>
                        </div>
                      </div>
                    </div>
                    {" "}
                    <div className="col-lg-4">
                      <div className="prod_card">
                        <div className="img_box">
                          <img src="/images/prod-2.png" className="prodImg secImg" alt="" />
                          {" "}
                          <button className="fav_butn butn sm_butn white_butn active">
                            <i className="fa-light fa-heart"></i>
                          </button>
                          {" "}
                          <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم 15%</span>
                        </div>
                        {" "}
                        <div className="card-body">
                          <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                          {" "}
                          <h4 className="title fsz-25 fw-600 mt-2 mb-2">كمون مطحون</h4>
                          {" "}
                          <p className="rating text-dark">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <b>4.8</b>
                            {" "}
                            <small>(64)</small>
                          </p>
                          {" "}
                          <div className="prices d-flex align-items-end mt-3">
                            <span className="fsz-14 color-gray2">يبدأ من</span>
                            {" "}
                            <h5 className="price fw-600 mx-2 mb-0">14.50 ر.س</h5>
                            {" "}
                            <del>17.00 ر.س</del>
                          </div>
                          {" "}
                          <p className="sizes mt-3">250 جم · 500 جم · 1 كجم</p>
                          {" "}
                          <a href="#" className="butn primary_border_butn w-100 radius-10 mt-3">
                            <img src="/images/icons/cart.svg" className="icon filter_primary icon-17 me-2" alt="" />
                            {" "}
                            <span>أضف الى السلة</span>
                          </a>
                        </div>
                      </div>
                    </div>
                    {" "}
                    <div className="col-lg-4">
                      <div className="prod_card">
                        <div className="img_box">
                          <img src="/images/prod-3.png" className="prodImg secImg" alt="" />
                          {" "}
                          <button className="fav_butn butn sm_butn white_butn active">
                            <i className="fa-light fa-heart"></i>
                          </button>
                          {" "}
                          <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم 15%</span>
                        </div>
                        {" "}
                        <div className="card-body">
                          <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                          {" "}
                          <h4 className="title fsz-25 fw-600 mt-2 mb-2">كمون مطحون</h4>
                          {" "}
                          <p className="rating text-dark">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <b>4.8</b>
                            {" "}
                            <small>(64)</small>
                          </p>
                          {" "}
                          <div className="prices d-flex align-items-end mt-3">
                            <span className="fsz-14 color-gray2">يبدأ من</span>
                            {" "}
                            <h5 className="price fw-600 mx-2 mb-0">14.50 ر.س</h5>
                            {" "}
                            <del>17.00 ر.س</del>
                          </div>
                          {" "}
                          <p className="sizes mt-3">250 جم · 500 جم · 1 كجم</p>
                          {" "}
                          <a href="#" className="butn primary_border_butn w-100 radius-10 mt-3">
                            <img src="/images/icons/cart.svg" className="icon filter_primary icon-17 me-2" alt="" />
                            {" "}
                            <span>أضف الى السلة</span>
                          </a>
                        </div>
                      </div>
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
