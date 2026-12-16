import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "إتمام الطلب | الوعد" };

/** Ported from checkout.html — markup kept 1:1 for pixel parity. */
export default function CheckoutPage() {
  return (
    <SiteShell nav="solid" outside={<Outside />}>
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">إنهاء الطلب</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="checkout_pg section bg_light pt-5">
          <div className="container">
            <div className="checkout_content">
              <div className="row g-4 checkout_layout">
                {" "}
                <div className="col-lg-8">
                  <div className="checkout_main">
                    {" "}
                    <section className="checkout_panel checkout_addresses_panel">
                      <div className="checkout_panel_header">
                        <div className="checkout_section_title">
                          <span className="checkout_section_icon">
                            <i className="fa-light fa-location-dot"></i>
                          </span>
                          {" "}
                          <div>
                            <h2>عنوان التوصيل</h2>
                            {" "}
                            <p>اختر العنوان الذي تريد استلام الطلب عليه.</p>
                          </div>
                        </div>
                        {" "}
                        <button type="button" className="checkout_add_address" data-bs-toggle="modal" data-bs-target="#addAddressModal">
                          <i className="fa-light fa-plus"></i>
                          {" "}
                          <span>إضافة عنوان جديد</span>
                        </button>
                      </div>
                      {" "}
                      <div className="row g-3 checkout_addresses_list">
                        <div className="col-md-6">
                          <label className="checkout_address_option active">
                            <input type="radio" name="checkout_address" defaultValue="home" defaultChecked />
                            {" "}
                            <span className="checkout_address_radio"></span>
                            {" "}
                            <span className="checkout_address_content">
                              <span className="checkout_address_heading">
                                <strong>المنزل</strong>
                                {" "}
                                <span className="checkout_default_badge">الافتراضي</span>
                              </span>
                              {" "}
                              <span className="checkout_address_line">الرياض، حي الملقا</span>
                              {" "}
                              <span className="checkout_address_line">شارع أنس بن مالك، مبنى 4211، الدور 2</span>
                              {" "}
                              <span className="checkout_address_line">
                                جوال المستلم:{" "}
                                <b dir="ltr">0551234001</b>
                              </span>
                            </span>
                          </label>
                        </div>
                        {" "}
                        <div className="col-md-6">
                          <label className="checkout_address_option">
                            <input type="radio" name="checkout_address" defaultValue="work" />
                            {" "}
                            <span className="checkout_address_radio"></span>
                            {" "}
                            <span className="checkout_address_content">
                              <span className="checkout_address_heading">
                                <strong>العمل</strong>
                              </span>
                              {" "}
                              <span className="checkout_address_line">الرياض، حي النرجس</span>
                              {" "}
                              <span className="checkout_address_line">طريق الملك سلمان، مجمع 12، مكتب 5</span>
                              {" "}
                              <span className="checkout_address_line">
                                جوال المستلم:{" "}
                                <b dir="ltr">0551234001</b>
                              </span>
                            </span>
                          </label>
                        </div>
                        {" "}
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="checkout_panel checkout_delivery_panel">
                      <div className="checkout_delivery_item">
                        <span className="checkout_delivery_icon">
                          <i className="fa-light fa-truck"></i>
                        </span>
                        {" "}
                        <div>
                          <span className="checkout_info_label">التوصيل إلى</span>
                          {" "}
                          <strong data-checkout-delivery-address="">الرياض، حي الملقا</strong>
                        </div>
                      </div>
                      {" "}
                      <div className="checkout_delivery_item">
                        <span className="checkout_delivery_icon">
                          <i className="fa-light fa-wallet"></i>
                        </span>
                        {" "}
                        <div>
                          <span className="checkout_info_label">رسوم التوصيل</span>
                          {" "}
                          <strong data-checkout-shipping="">50 ر.س</strong>
                        </div>
                      </div>
                      {" "}
                      <div className="checkout_delivery_item">
                        <span className="checkout_delivery_icon">
                          <i className="fa-light fa-clock"></i>
                        </span>
                        {" "}
                        <div>
                          <span className="checkout_info_label">مدة التوصيل المتوقعة</span>
                          {" "}
                          <strong>1–2 أيام عمل</strong>
                        </div>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="checkout_panel checkout_payment_panel">
                      <div className="checkout_panel_header">
                        <div className="checkout_section_title">
                          <span className="checkout_section_icon">
                            <i className="fa-light fa-credit-card"></i>
                          </span>
                          {" "}
                          <div>
                            <h2>طريقة الدفع</h2>
                            {" "}
                            <p>اختر طريقة الدفع المناسبة.</p>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="row g-3 checkout_payment_methods">
                        <div className="col-md-4 col-12">
                          <label className="checkout_payment_option active">
                            <input type="radio" name="checkout_payment" defaultValue="mada" defaultChecked />
                            {" "}
                            <span className="checkout_payment_radio"></span>
                            {" "}
                            <span className="checkout_payment_content">
                              <strong>مدى</strong>
                              {" "}
                              <span>بطاقة مدى</span>
                            </span>
                            {" "}
                            <span className="checkout_payment_brand">
                              <i className="fa-light fa-credit-card"></i>
                            </span>
                          </label>
                        </div>
                        {" "}
                        <div className="col-md-4 col-12">
                          <label className="checkout_payment_option">
                            <input type="radio" name="checkout_payment" defaultValue="card" />
                            {" "}
                            <span className="checkout_payment_radio"></span>
                            {" "}
                            <span className="checkout_payment_content">
                              <strong>Visa / Mastercard</strong>
                              {" "}
                              <span>بطاقة ائتمانية</span>
                            </span>
                            {" "}
                            <span className="checkout_payment_brand">
                              <i className="fa-light fa-credit-card"></i>
                            </span>
                          </label>
                        </div>
                        {" "}
                        <div className="col-md-4 col-12">
                          <label className="checkout_payment_option">
                            <input type="radio" name="checkout_payment" defaultValue="apple_pay" />
                            {" "}
                            <span className="checkout_payment_radio"></span>
                            {" "}
                            <span className="checkout_payment_content">
                              <strong>Apple Pay</strong>
                              {" "}
                              <span>الدفع السريع</span>
                            </span>
                            {" "}
                            <span className="checkout_payment_brand">
                              <i className="fa-brands fa-apple"></i>
                            </span>
                          </label>
                        </div>
                      </div>
                      {" "}
                      <p className="checkout_payment_note">
                        <i className="fa-light fa-lock"></i>
                        {" "}تتم معالجة بيانات الدفع من خلال بوابة الدفع المعتمدة.
                      </p>
                    </section>
                    {" "}
                    {" "}
                    <section className="checkout_panel checkout_products_panel">
                      <div className="checkout_panel_header">
                        <div className="checkout_section_title">
                          <span className="checkout_section_icon">
                            <i className="fa-light fa-basket-shopping"></i>
                          </span>
                          {" "}
                          <div>
                            <h2>مراجعة المنتجات</h2>
                            {" "}
                            <p>
                              <span data-checkout-product-count="">3</span>
                              {" "}منتجات في طلبك
                            </p>
                          </div>
                        </div>
                        {" "}
                        <a href="/cart" className="checkout_edit_cart">تعديل السلة</a>
                      </div>
                      {" "}
                      <div className="checkout_products_list">
                        <article className="checkout_product" data-product-id="prod-1">
                          <div className="checkout_product_image">
                            <img src="/images/prod-2.png" alt="كمون مطحون" />
                          </div>
                          {" "}
                          <div className="checkout_product_info">
                            <h3>كمون مطحون</h3>
                            {" "}
                            <p>
                              500 جم{" "}
                              <span>×</span>
                              {" "}2
                            </p>
                          </div>
                          {" "}
                          <strong className="checkout_product_price">52.00 ر.س</strong>
                        </article>
                        {" "}
                        <article className="checkout_product" data-product-id="prod-2">
                          <div className="checkout_product_image">
                            <img src="/images/prod-3.png" alt="هيل حبهان فاخر" />
                          </div>
                          {" "}
                          <div className="checkout_product_info">
                            <h3>هيل (حبهان) فاخر</h3>
                            {" "}
                            <p>
                              250 جم{" "}
                              <span>×</span>
                              {" "}5
                            </p>
                          </div>
                          {" "}
                          <strong className="checkout_product_price">260.00 ر.س</strong>
                        </article>
                        {" "}
                        <article className="checkout_product" data-product-id="prod-3">
                          <div className="checkout_product_image">
                            <img src="/images/prod-4.png" alt="باينوج" />
                          </div>
                          {" "}
                          <div className="checkout_product_info">
                            <h3>باينوج</h3>
                            {" "}
                            <p>
                              100 جم{" "}
                              <span>×</span>
                              {" "}5
                            </p>
                          </div>
                          {" "}
                          <strong className="checkout_product_price">110.00 ر.س</strong>
                        </article>
                      </div>
                      {" "}
                      <div className="checkout_order_notes">
                        <label htmlFor="checkoutOrderNotes">
                          ملاحظات على الطلب{" "}
                          <span>(اختياري)</span>
                        </label>
                        {" "}
                        <textarea id="checkoutOrderNotes" name="order_notes" className="form-control" rows={3} placeholder="مثال: الاتصال قبل التوصيل" />
                      </div>
                    </section>
                  </div>
                </div>
                {" "}
                {" "}
                <div className="col-lg-4">
                  <aside className="checkout_summary">
                    <div className="checkout_summary_header">
                      <span className="checkout_summary_icon">
                        <i className="fa-light fa-receipt"></i>
                      </span>
                      {" "}
                      <h2>ملخص الطلب</h2>
                    </div>
                    {" "}
                    <div className="checkout_coupon">
                      <label htmlFor="checkoutCoupon">كود الخصم</label>
                      {" "}
                      <div className="checkout_coupon_controls">
                        <input type="text" id="checkoutCoupon" className="form-control" placeholder="كود الخصم" />
                        {" "}
                        <button type="button" className="checkout_coupon_apply">تطبيق</button>
                      </div>
                      {" "}
                      <p className="checkout_coupon_message" hidden></p>
                    </div>
                    {" "}
                    <div className="checkout_summary_rows">
                      <div className="checkout_summary_row">
                        <span>
                          المجموع{" "}
                          <small>(12 منتجات)</small>
                        </span>
                        {" "}
                        <strong>422.00 ر.س</strong>
                      </div>
                      {" "}
                      <div className="checkout_summary_row">
                        <span>الخصم</span>
                        {" "}
                        <strong>0.00 ر.س</strong>
                      </div>
                      {" "}
                      <div className="checkout_summary_row">
                        <span>التوصيل</span>
                        {" "}
                        <strong data-checkout-summary-shipping="">50 ر.س</strong>
                      </div>
                    </div>
                    {" "}
                    <div className="checkout_summary_total">
                      <span>الإجمالي</span>
                      {" "}
                      <strong>
                        422.00{" "}
                        <small>ر.س</small>
                      </strong>
                    </div>
                    {" "}
                    <button type="button" className="checkout_submit_btn" data-checkout-action="submit">
                      <span>إتمام الطلب</span>
                      {" "}
                      <i className="fa-light fa-arrow-left"></i>
                    </button>
                    {" "}
                    <p className="checkout_terms_note">بالضغط على إتمام الطلب، سيتم إرسال بيانات الطلب للمراجعة.</p>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </section>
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
    </>
  );
}
