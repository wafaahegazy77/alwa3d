import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "تم تأكيد الطلب | الوعد" };

/** Ported from order_confirmed.html — markup kept 1:1 for pixel parity. */
export default function OrderConfirmedPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="order_state_pg section bg_light">
          <div className="container">
            <div className="order_result_content order_result_completed col-lg-10 mx-auto">
              {" "}
              <section className="order_result_hero">
                <div className="order_result_icon">
                  <i className="fa-solid fa-check"></i>
                </div>
                {" "}
                <span className="order_result_overline">تم تأكيد الطلب</span>
                {" "}
                <h1>تم استلام طلبك بنجاح!</h1>
                {" "}
                <p>شكرًا لثقتك في الوعد، بدأنا تجهيز طلبك بعناية.</p>
                {" "}
                <div className="order_result_number">
                  <span>رقم الطلب</span>
                  {" "}
                  <strong dir="ltr">#10249</strong>
                  {" "}
                  <button type="button" className="order_copy_number" data-copy-order="10249" aria-label="نسخ رقم الطلب">
                    <i className="fa-light fa-copy"></i>
                  </button>
                </div>
              </section>
              {" "}
              {" "}
              <section className="order_result_panel order_result_details">
                <div className="order_result_panel_heading">
                  <span className="order_result_panel_icon">
                    <i className="fa-light fa-clipboard-list"></i>
                  </span>
                  {" "}
                  <h2>تفاصيل الطلب</h2>
                  {" "}
                  <span className="order_status order_status_new">
                    <i className="fa-solid fa-circle"></i>
                    {" "}جديد
                  </span>
                </div>
                {" "}
                <div className="row g-3 order_result_details_grid">
                  <div className="col-md-6">
                    <div className="order_result_info">
                      <span className="order_result_info_icon">
                        <i className="fa-light fa-calendar-days"></i>
                      </span>
                      {" "}
                      <div className="order_result_info_content">
                        <span className="order_result_label">تاريخ الطلب</span>
                        {" "}
                        <strong>
                          <time dateTime="2026-10-07T14:12">07/10/2026 — 02:12 م</time>
                        </strong>
                      </div>
                    </div>
                  </div>
                  {" "}
                  <div className="col-md-6">
                    <div className="order_result_info">
                      <span className="order_result_info_icon">
                        <i className="fa-light fa-clock"></i>
                      </span>
                      {" "}
                      <div className="order_result_info_content">
                        <span className="order_result_label">التوصيل المتوقع</span>
                        {" "}
                        <strong>1–2 أيام عمل</strong>
                      </div>
                    </div>
                  </div>
                  {" "}
                  <div className="col-12">
                    <div className="order_result_address">
                      <span className="order_result_info_icon">
                        <i className="fa-light fa-location-dot"></i>
                      </span>
                      {" "}
                      <div className="order_result_address_content">
                        <span className="order_result_label">عنوان التوصيل</span>
                        {" "}
                        <strong>المنزل — الرياض، حي الملقا</strong>
                        {" "}
                        <p>شارع أنس بن مالك، مبنى 4211، الدور 2</p>
                        {" "}
                        <a href="tel:0551234001" dir="ltr">
                          <i className="fa-light fa-phone"></i>
                          {" "}0551234001
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {" "}
              {" "}
              <section className="order_result_panel order_result_products">
                <div className="order_result_panel_heading">
                  <span className="order_result_panel_icon">
                    <i className="fa-light fa-basket-shopping"></i>
                  </span>
                  {" "}
                  <div className="order_result_products_heading">
                    <h2>ملخص المنتجات</h2>
                    {" "}
                    <p>راجع المنتجات والكميات الموجودة في طلبك.</p>
                  </div>
                  {" "}
                  <span className="order_result_products_count">3 منتجات</span>
                </div>
                {" "}
                <div className="order_result_products_list">
                  <article className="order_result_product">
                    <div className="order_result_product_image">
                      <img src="/images/prod-2.png" alt="كمون مطحون" />
                    </div>
                    {" "}
                    <div className="order_result_product_info">
                      <h3>كمون مطحون</h3>
                      {" "}
                      <p>500 جم</p>
                      {" "}
                      <span className="order_result_product_quantity">الكمية: 2</span>
                    </div>
                    {" "}
                    <div className="order_result_product_price">
                      <span>إجمالي المنتج</span>
                      {" "}
                      <strong>52.00 ر.س</strong>
                    </div>
                  </article>
                  {" "}
                  <article className="order_result_product">
                    <div className="order_result_product_image">
                      <img src="/images/prod-3.png" alt="هيل حبهان فاخر" />
                    </div>
                    {" "}
                    <div className="order_result_product_info">
                      <h3>هيل (حبهان) فاخر</h3>
                      {" "}
                      <p>250 جم</p>
                      {" "}
                      <span className="order_result_product_quantity">الكمية: 1</span>
                    </div>
                    {" "}
                    <div className="order_result_product_price">
                      <span>إجمالي المنتج</span>
                      {" "}
                      <strong>52.00 ر.س</strong>
                    </div>
                  </article>
                  {" "}
                  <article className="order_result_product">
                    <div className="order_result_product_image">
                      <img src="/images/prod-4.png" alt="باينوج" />
                    </div>
                    {" "}
                    <div className="order_result_product_info">
                      <h3>باينوج</h3>
                      {" "}
                      <p>100 جم</p>
                      {" "}
                      <span className="order_result_product_quantity">الكمية: 1</span>
                    </div>
                    {" "}
                    <div className="order_result_product_price">
                      <span>إجمالي المنتج</span>
                      {" "}
                      <strong>22.00 ر.س</strong>
                    </div>
                  </article>
                </div>
                {" "}
                {" "}
                <div className="order_result_totals">
                  <div className="order_result_total_row">
                    <span>المجموع (4 وحدات)</span>
                    {" "}
                    <strong>126.00 ر.س</strong>
                  </div>
                  {" "}
                  <div className="order_result_total_row">
                    <span>رسوم التوصيل</span>
                    {" "}
                    <strong>25.00 ر.س</strong>
                  </div>
                  {" "}
                  <div className="order_result_grand_total">
                    <div>
                      <span>الإجمالي النهائي</span>
                      {" "}
                      <p>شامل رسوم التوصيل</p>
                    </div>
                    {" "}
                    <strong>
                      151.00{" "}
                      <small>ر.س</small>
                    </strong>
                  </div>
                </div>
              </section>
              {" "}
              {" "}
              <div className="order_result_actions">
                <a href="/" className="butn primary_butn order_result_track">
                  <i className="fa-light fa-truck-fast"></i>
                  {" "}
                  <span>متابعة الطلب</span>
                </a>
                {" "}
                <a href="/products" className="butn primary_border_butn order_result_continue">
                  <i className="fa-light fa-arrow-left"></i>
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
