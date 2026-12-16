import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "سلة المشتريات | الوعد" };

/** Ported from cart.html — markup kept 1:1 for pixel parity. */
export default function CartPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">سلة التسوق</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="cart_pg section bg_light pt-5">
          <div className="container">
            <div className="cart_content">
              <div className="row g-4 cart_layout">
                {" "}
                <div className="col-lg-8">
                  <div className="cart_items_card">
                    <div className="cart_items_header mb-4">
                      <h2>
                        منتجات السلة{" "}
                        <span>(3)</span>
                      </h2>
                      {" "}
                      <button type="button" className="cart_clear_btn" data-cart-action="clear">
                        <i className="fa-light fa-trash-can"></i>
                        {" "}
                        <span>إفراغ السلة</span>
                      </button>
                    </div>
                    {" "}
                    {" "}
                    <div className="cart_shipping_progress mx-4">
                      <div className="cart_shipping_progress_text">
                        <p>
                          <span data-shipping-message="">باقي</span>
                          {" "}
                          <strong data-shipping-remaining="">122.00 ر.س</strong>
                          {" "}
                          <span data-shipping-suffix="">على الشحن المجاني</span>
                        </p>
                      </div>
                      {" "}
                      <div className="progress cart_progress_track" role="progressbar" aria-label="التقدم نحو الشحن المجاني" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
                        <div className="progress-bar cart_progress_bar" style={{width: "0%"}}></div>
                      </div>
                    </div>
                    {" "}
                    <div className="cart_items_list">
                      {" "}
                      <article className="cart_item" data-product-id="prod-1">
                        <a href="product-details.html?id=prod-1" className="cart_item_image">
                          <img src="/images/prod-2.png" alt="كمون مطحون" />
                        </a>
                        {" "}
                        <div className="cart_item_info">
                          <span className="cart_item_category">البهارات</span>
                          {" "}
                          <h3>
                            <a href="product-details.html?id=prod-1">كمون مطحون</a>
                          </h3>
                          {" "}
                          <span className="cart_item_size">500 جم</span>
                          {" "}
                          <p className="cart_item_unit_price">
                            <strong data-unit-price="">26.00</strong>
                            {" "}
                            <span>ر.س / العبوة</span>
                          </p>
                        </div>
                        {" "}
                        <div className="cart_item_controls">
                          <div className="cart_quantity" aria-label="الكمية">
                            <button type="button" data-quantity="minus" aria-label="تقليل الكمية">
                              <i className="fa-solid fa-minus"></i>
                            </button>
                            {" "}
                            <input type="number" min="1" max="99" defaultValue="2" inputMode="numeric" aria-label="كمية الكمون المطحون" data-quantity-input="" />
                            {" "}
                            <button type="button" data-quantity="plus" aria-label="زيادة الكمية">
                              <i className="fa-solid fa-plus"></i>
                            </button>
                          </div>
                          {" "}
                          <strong className="cart_item_total">
                            <span data-item-total="">52.00</span>
                            {" "}
                            <span>ر.س</span>
                          </strong>
                          {" "}
                          <button type="button" className="cart_remove_btn" data-cart-action="remove" aria-label="حذف الكمون المطحون">
                            <i className="fa-light fa-xmark"></i>
                          </button>
                        </div>
                      </article>
                      {" "}
                      {" "}
                      <article className="cart_item" data-product-id="prod-2">
                        <a href="product-details.html?id=prod-2" className="cart_item_image">
                          <img src="/images/prod-3.png" alt="هيل حبهان فاخر" />
                        </a>
                        {" "}
                        <div className="cart_item_info">
                          <span className="cart_item_category">البهارات</span>
                          {" "}
                          <h3>
                            <a href="product-details.html?id=prod-2">هيل (حبهان) فاخر</a>
                          </h3>
                          {" "}
                          <span className="cart_item_size">250 جم</span>
                          {" "}
                          <p className="cart_item_unit_price">
                            <strong data-unit-price="">52.00</strong>
                            {" "}
                            <span>ر.س / العبوة</span>
                          </p>
                        </div>
                        {" "}
                        <div className="cart_item_controls">
                          <div className="cart_quantity" aria-label="الكمية">
                            <button type="button" data-quantity="minus" aria-label="تقليل الكمية">
                              <i className="fa-solid fa-minus"></i>
                            </button>
                            {" "}
                            <input type="number" min="1" max="99" defaultValue="2" inputMode="numeric" aria-label="كمية الهيل" data-quantity-input="" />
                            {" "}
                            <button type="button" data-quantity="plus" aria-label="زيادة الكمية">
                              <i className="fa-solid fa-plus"></i>
                            </button>
                          </div>
                          {" "}
                          <strong className="cart_item_total">
                            <span data-item-total="">104.00</span>
                            {" "}
                            <span>ر.س</span>
                          </strong>
                          {" "}
                          <button type="button" className="cart_remove_btn" data-cart-action="remove" aria-label="حذف الهيل">
                            <i className="fa-light fa-xmark"></i>
                          </button>
                        </div>
                      </article>
                      {" "}
                      {" "}
                      <article className="cart_item" data-product-id="prod-3">
                        <a href="product-details.html?id=prod-3" className="cart_item_image">
                          <img src="/images/prod-4.png" alt="باينوج" />
                        </a>
                        {" "}
                        <div className="cart_item_info">
                          <span className="cart_item_category">الأعشاب</span>
                          {" "}
                          <h3>
                            <a href="product-details.html?id=prod-3">باينوج</a>
                          </h3>
                          {" "}
                          <span className="cart_item_size">100 جم</span>
                          {" "}
                          <p className="cart_item_unit_price">
                            <strong data-unit-price="">22.00</strong>
                            {" "}
                            <span>ر.س / العبوة</span>
                          </p>
                        </div>
                        {" "}
                        <div className="cart_item_controls">
                          <div className="cart_quantity" aria-label="الكمية">
                            <button type="button" data-quantity="minus" aria-label="تقليل الكمية">
                              <i className="fa-solid fa-minus"></i>
                            </button>
                            {" "}
                            <input type="number" min="1" max="99" defaultValue="1" inputMode="numeric" aria-label="كمية الباينوج" data-quantity-input="" />
                            {" "}
                            <button type="button" data-quantity="plus" aria-label="زيادة الكمية">
                              <i className="fa-solid fa-plus"></i>
                            </button>
                          </div>
                          {" "}
                          <strong className="cart_item_total">
                            <span data-item-total="">22.00</span>
                            {" "}
                            <span>ر.س</span>
                          </strong>
                          {" "}
                          <button type="button" className="cart_remove_btn" data-cart-action="remove" aria-label="حذف الباينوج">
                            <i className="fa-light fa-xmark"></i>
                          </button>
                        </div>
                      </article>
                    </div>
                    {" "}
                    <div className="cart_empty_state" hidden>
                      <span className="cart_empty_icon">
                        <i className="fa-light fa-basket-shopping"></i>
                      </span>
                      {" "}
                      <h3>سلة التسوق فارغة</h3>
                      {" "}
                      <p>أضيفي المنتجات التي تحتاجينها لمتابعة التسوق.</p>
                      {" "}
                      <a href="/products" className="butn primary_butn">تصفح المنتجات</a>
                    </div>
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
                    <a href="/checkout" className="checkout_submit_btn">
                      <span>الدفع</span>
                      {" "}
                      <i className="fa-light fa-arrow-left"></i>
                    </a>
                  </aside>
                </div>
              </div>
              {" "}
              <div className="cart_bottom_continue">
                <a href="/products" className="cart_continue_link">
                  <i className="fa-light fa-chevron-right"></i>
                  {" "}
                  <span>متابعة التسوق</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
