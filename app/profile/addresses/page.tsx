import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "العناوين | الوعد" };

/** Ported from profile_addresses.html — markup kept 1:1 for pixel parity. */
export default function ProfileAddressesPage() {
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
                    <a className="profile_menu_link active" href="/">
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
                <div className="profile_addresses_content">
                  {" "}
                  <div className="addresses_hint">
                    <span className="addresses_hint_icon">
                      <i className="fa-light fa-circle-info"></i>
                    </span>
                    {" "}
                    <p>العنوان الافتراضي هو العنوان الذي سيتم اختياره تلقائيًا عند إتمام الطلب.</p>
                  </div>
                  {" "}
                  {" "}
                  <div className="addresses_grid">
                    {" "}
                    <article className="address_card address_card_default">
                      <div className="address_card_top">
                        <div className="address_card_identity">
                          <span className="address_card_icon">
                            <i className="fa-light fa-house"></i>
                          </span>
                          {" "}
                          <div className="address_card_title">
                            <h2>المنزل</h2>
                            {" "}
                            <span className="address_default_badge">
                              <i className="fa-solid fa-check"></i>
                              {" "}افتراضي
                            </span>
                          </div>
                        </div>
                        {" "}
                        <span className="address_card_number">01</span>
                      </div>
                      {" "}
                      <div className="address_card_body">
                        <p className="address_city">
                          <i className="fa-light fa-location-dot"></i>
                          {" "}
                          <span>الرياض، حي الملقا</span>
                        </p>
                        {" "}
                        <p className="address_street">شارع أنس بن مالك، مبنى 4211، الدور 2</p>
                        {" "}
                        <div className="address_recipient">
                          <span className="address_recipient_icon">
                            <i className="fa-light fa-phone"></i>
                          </span>
                          {" "}
                          <div>
                            <span className="address_meta_label">جوال المستلم</span>
                            {" "}
                            <a href="tel:0551234001" dir="ltr">0551234001</a>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="address_card_shipping">
                        <div className="address_shipping_item">
                          <span>رسوم التوصيل</span>
                          {" "}
                          <strong>25.00 ر.س</strong>
                        </div>
                        {" "}
                        <span className="address_shipping_divider"></span>
                        {" "}
                        <div className="address_shipping_item">
                          <span>المدة المتوقعة</span>
                          {" "}
                          <strong>1–2 أيام عمل</strong>
                        </div>
                      </div>
                      {" "}
                      <div className="address_card_actions">
                        <button type="button" className="address_action_btn address_edit_btn" data-bs-toggle="modal" data-bs-target="#editAddressModal" data-address-id="home">
                          <i className="fa-light fa-pen-to-square"></i>
                          {" "}
                          <span>تعديل</span>
                        </button>
                        {" "}
                        <button type="button" className="address_action_btn address_delete_btn" data-bs-toggle="modal" data-bs-target="#deleteAddressModal" data-address-id="home">
                          <i className="fa-light fa-trash-can"></i>
                          {" "}
                          <span>حذف</span>
                        </button>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="address_card">
                      <div className="address_card_top">
                        <div className="address_card_identity">
                          <span className="address_card_icon">
                            <i className="fa-light fa-cube"></i>
                          </span>
                          {" "}
                          <div className="address_card_title">
                            <h2>العمل</h2>
                            {" "}
                            <span className="address_type_label">عنوان العمل</span>
                          </div>
                        </div>
                        {" "}
                        <span className="address_card_number">02</span>
                      </div>
                      {" "}
                      <div className="address_card_body">
                        <p className="address_city">
                          <i className="fa-light fa-location-dot"></i>
                          {" "}
                          <span>الرياض، حي النرجس</span>
                        </p>
                        {" "}
                        <p className="address_street">طريق الملك سلمان، مجمع 12، مكتب 5</p>
                        {" "}
                        <div className="address_recipient">
                          <span className="address_recipient_icon">
                            <i className="fa-light fa-phone"></i>
                          </span>
                          {" "}
                          <div>
                            <span className="address_meta_label">جوال المستلم</span>
                            {" "}
                            <a href="tel:0551234001" dir="ltr">0551234001</a>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="address_card_shipping">
                        <div className="address_shipping_item">
                          <span>رسوم التوصيل</span>
                          {" "}
                          <strong>30.00 ر.س</strong>
                        </div>
                        {" "}
                        <span className="address_shipping_divider"></span>
                        {" "}
                        <div className="address_shipping_item">
                          <span>المدة المتوقعة</span>
                          {" "}
                          <strong>1–2 أيام عمل</strong>
                        </div>
                      </div>
                      {" "}
                      <div className="address_card_actions">
                        <button type="button" className="address_action_btn address_edit_btn" data-bs-toggle="modal" data-bs-target="#editAddressModal" data-address-id="work">
                          <i className="fa-light fa-pen-to-square"></i>
                          {" "}
                          <span>تعديل</span>
                        </button>
                        {" "}
                        <button type="button" className="address_action_btn address_default_btn" data-address-action="set-default" data-address-id="work">
                          <i className="fa-light fa-check-circle"></i>
                          {" "}
                          <span>تعيين كافتراضي</span>
                        </button>
                        {" "}
                        <button type="button" className="address_action_btn address_delete_btn" data-bs-toggle="modal" data-bs-target="#deleteAddressModal" data-address-id="work">
                          <i className="fa-light fa-trash-can"></i>
                          {" "}
                          <span>حذف</span>
                        </button>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <article className="address_card">
                      <div className="address_card_top">
                        <div className="address_card_identity">
                          <span className="address_card_icon">
                            <i className="fa-light fa-house-user"></i>
                          </span>
                          {" "}
                          <div className="address_card_title">
                            <h2>بيت الأهل</h2>
                            {" "}
                            <span className="address_type_label">عنوان إضافي</span>
                          </div>
                        </div>
                        {" "}
                        <span className="address_card_number">03</span>
                      </div>
                      {" "}
                      <div className="address_card_body">
                        <p className="address_city">
                          <i className="fa-light fa-location-dot"></i>
                          {" "}
                          <span>الطائف، حي الشهداء</span>
                        </p>
                        {" "}
                        <p className="address_street">شارع الجيش، فيلا 12</p>
                        {" "}
                        <div className="address_recipient">
                          <span className="address_recipient_icon">
                            <i className="fa-light fa-phone"></i>
                          </span>
                          {" "}
                          <div>
                            <span className="address_meta_label">جوال المستلم</span>
                            {" "}
                            <a href="tel:0503344556" dir="ltr">0503344556</a>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="address_card_shipping">
                        <div className="address_shipping_item">
                          <span>رسوم التوصيل</span>
                          {" "}
                          <strong>35.00 ر.س</strong>
                        </div>
                        {" "}
                        <span className="address_shipping_divider"></span>
                        {" "}
                        <div className="address_shipping_item">
                          <span>المدة المتوقعة</span>
                          {" "}
                          <strong>3–4 أيام عمل</strong>
                        </div>
                      </div>
                      {" "}
                      <div className="address_card_actions">
                        <button type="button" className="address_action_btn address_edit_btn" data-bs-toggle="modal" data-bs-target="#editAddressModal" data-address-id="family">
                          <i className="fa-light fa-pen-to-square"></i>
                          {" "}
                          <span>تعديل</span>
                        </button>
                        {" "}
                        <button type="button" className="address_action_btn address_default_btn" data-address-action="set-default" data-address-id="family">
                          <i className="fa-light fa-check-circle"></i>
                          {" "}
                          <span>تعيين كافتراضي</span>
                        </button>
                        {" "}
                        <button type="button" className="address_action_btn address_delete_btn" data-bs-toggle="modal" data-bs-target="#deleteAddressModal" data-address-id="family">
                          <i className="fa-light fa-trash-can"></i>
                          {" "}
                          <span>حذف</span>
                        </button>
                      </div>
                    </article>
                    {" "}
                    {" "}
                    <button type="button" className="address_add_card" data-bs-toggle="modal" data-bs-target="#addAddressModal">
                      <span className="address_add_icon">
                        <i className="fa-light fa-plus"></i>
                      </span>
                      {" "}
                      <strong>إضافة عنوان جديد</strong>
                      {" "}
                      <span>أضف عنوانًا آخر لتسهيل طلباتك القادمة</span>
                    </button>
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
      <div className="modal fade address_modal" id="addAddressModal" tabIndex={-1} aria-labelledby="addAddressModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            {" "}
            <div className="address_modal_header">
              <h2 id="addAddressModalLabel">إضافة عنوان جديد</h2>
              {" "}
              <button type="button" className="address_modal_close" data-bs-dismiss="modal" aria-label="إغلاق">
                <i className="fa-light fa-xmark"></i>
              </button>
            </div>
            {" "}
            {" "}
            <div className="address_modal_body">
              <form id="addAddressForm">
                {" "}
                <div className="address_form_group address_name_group">
                  <label className="address_form_label">اسم العنوان</label>
                  {" "}
                  <div className="address_name_options">
                    <button type="button" className="address_name_option active" data-address-name="المنزل">المنزل</button>
                    {" "}
                    <button type="button" className="address_name_option" data-address-name="العمل">العمل</button>
                    {" "}
                    <button type="button" className="address_name_option" data-address-name="بيت الأهل">بيت الأهل</button>
                  </div>
                  {" "}
                  <input type="text" className="form-control address_form_control" id="addressName" name="address_name" defaultValue="المنزل" placeholder="مثال: المنزل، العمل" required />
                </div>
                {" "}
                {" "}
                <div className="address_form_row">
                  <div className="address_form_group">
                    <label htmlFor="addressCity" className="address_form_label">المدينة</label>
                    {" "}
                    <div className="address_select_wrap">
                      <select className="form-select address_form_control" id="addressCity" name="city" required defaultValue="الرياض">
                        <option value="" disabled>اختر المدينة</option>
                        {" "}
                        <option value="الرياض">الرياض</option>
                        {" "}
                        <option value="جدة">جدة</option>
                        {" "}
                        <option value="مكة المكرمة">مكة المكرمة</option>
                        {" "}
                        <option value="المدينة المنورة">المدينة المنورة</option>
                        {" "}
                        <option value="الدمام">الدمام</option>
                        {" "}
                        <option value="الطائف">الطائف</option>
                      </select>
                    </div>
                  </div>
                  {" "}
                  <div className="address_form_group">
                    <label htmlFor="addressDistrict" className="address_form_label">الحي</label>
                    {" "}
                    <div className="address_select_wrap">
                      <select className="form-select address_form_control" id="addressDistrict" name="district" required defaultValue="حي الملقا">
                        <option value="" disabled>اختر الحي</option>
                        {" "}
                        <option value="حي الملقا">حي الملقا</option>
                        {" "}
                        <option value="حي النرجس">حي النرجس</option>
                        {" "}
                        <option value="حي الياسمين">حي الياسمين</option>
                        {" "}
                        <option value="حي العليا">حي العليا</option>
                      </select>
                    </div>
                  </div>
                </div>
                {" "}
                {" "}
                <div className="address_shipping_info">
                  <div className="address_shipping_info_item">
                    <span>رسوم التوصيل</span>
                    {" "}
                    <strong id="addressDeliveryFee">25.00 ر.س</strong>
                  </div>
                  {" "}
                  <span className="address_shipping_info_divider"></span>
                  {" "}
                  <div className="address_shipping_info_item">
                    <span>المدة المتوقعة</span>
                    {" "}
                    <strong id="addressDeliveryTime">1–2 أيام عمل</strong>
                  </div>
                </div>
                {" "}
                {" "}
                <div className="address_form_group">
                  <label htmlFor="addressDetails" className="address_form_label">العنوان التفصيلي</label>
                  {" "}
                  <input type="text" className="form-control address_form_control" id="addressDetails" name="address_details" placeholder="الشارع، رقم المبنى، الدور، علامة مميزة" required />
                </div>
                {" "}
                {" "}
                <div className="address_phone_box">
                  <label className="address_phone_toggle" htmlFor="sameAccountPhone">
                    <span className="address_switch">
                      <input type="checkbox" id="sameAccountPhone" name="same_account_phone" defaultChecked />
                      {" "}
                      <span className="address_switch_slider"></span>
                    </span>
                    {" "}
                    <span className="address_phone_toggle_text">
                      <strong>هل جوال المستلم هو نفس رقم الجوال المسجّل في الحساب؟</strong>
                      {" "}
                      <span dir="ltr">0551234001</span>
                    </span>
                  </label>
                  {" "}
                  <div className="address_recipient_phone_field" hidden>
                    <label htmlFor="addressRecipientPhone" className="address_form_label">جوال المستلم</label>
                    {" "}
                    <input type="tel" className="form-control address_form_control" id="addressRecipientPhone" name="recipient_phone" placeholder="05XXXXXXXX" inputMode="tel" dir="ltr" />
                  </div>
                </div>
                {" "}
                {" "}
                <label className="address_default_checkbox" htmlFor="setAddressDefault">
                  <input type="checkbox" id="setAddressDefault" name="is_default" />
                  {" "}
                  <span className="address_custom_checkbox">
                    <i className="fa-solid fa-check"></i>
                  </span>
                  {" "}
                  <span>تعيين كعنوان افتراضي</span>
                </label>
              </form>
            </div>
            {" "}
            {" "}
            <div className="address_modal_footer">
              <button type="button" className="address_modal_btn address_modal_cancel" data-bs-dismiss="modal">إلغاء</button>
              {" "}
              <button type="submit" form="addAddressForm" className="address_modal_btn address_modal_save">
                <i className="fa-light fa-check"></i>
                {" "}
                <span>حفظ العنوان</span>
              </button>
            </div>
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
