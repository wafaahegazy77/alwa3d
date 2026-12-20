import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "تفاصيل المنتج | الوعد" };

/** Ported from prod_det.html — markup kept 1:1 for pixel parity. */
export default function ProductDetailsPage() {
  return (
    <SiteShell nav="solid" outside={<Outside />}>
      <main>
        {" "}
        <section className="breadcrumb_prod_pg pt-5 pb-0">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <a href="#" className="mx-3">المنتجات</a>
              {" "}/{" "}
              <a href="#" className="mx-3">البهارات</a>
              {" "}/{" "}
              <a href="#" className="mx-3">بهارات حب</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">قرفة عيدان</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="prod_det_pg section bg_light pt-5">
          <div className="container">
            <div className="row align-items-center0 g-4">
              {" "}
              <div className="col-lg-6">
                <div className="product_imgs">
                  <div className="swiper gallery-top">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide">
                        <a href="/images/prod_det_1.png" data-fancybox="product-gallery">
                          <img src="/images/prod_det_1.png" alt="قرفة عيدان" className="main_product_img" />
                        </a>
                      </div>
                      {" "}
                      <div className="swiper-slide">
                        <a href="/images/prod_det_1.png" data-fancybox="product-gallery">
                          <img src="/images/prod_det_1.png" alt="قرفة عيدان - صورة ثانية" className="main_product_img" />
                        </a>
                      </div>
                      {" "}
                      <div className="swiper-slide">
                        <a href="/images/prod_det_1.png" data-fancybox="product-gallery">
                          <img src="/images/prod_det_1.png" alt="تفاصيل القرفة" className="main_product_img" />
                        </a>
                      </div>
                      {" "}
                      <div className="swiper-slide">
                        <a href="/images/prod_det_1.png" data-fancybox="product-gallery">
                          <img src="/images/prod_det_1.png" alt="عبوة القرفة" className="main_product_img" />
                        </a>
                      </div>
                    </div>
                    {" "}
                    <div className="product_image_badge">
                      اضغط للتكبير{" "}
                      <i className="fa-light fa-magnifying-glass-plus"></i>
                    </div>
                  </div>
                  {" "}
                  <div className="swiper gallery-thumbs">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide">
                        <img src="/images/prod_det_1.png" alt="صورة المنتج 1" />
                      </div>
                      {" "}
                      <div className="swiper-slide">
                        <img src="/images/prod_det_1.png" alt="صورة المنتج 2" />
                      </div>
                      {" "}
                      <div className="swiper-slide">
                        <img src="/images/prod_det_1.png" alt="صورة المنتج 3" />
                      </div>
                      {" "}
                      <div className="swiper-slide">
                        <img src="/images/prod_det_1.png" alt="صورة المنتج 4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {" "}
              {" "}
              <div className="col-lg-6">
                <div className="data_box my-4">
                  <div className="product_breadcrumb fsz-13 px-3">
                    <span className="breadcrumb_dot"></span>
                    {" "}
                    <a href="#">البهارات</a>
                    {" "}
                    <span>-</span>
                    {" "}
                    <a href="#">بهارات حب</a>
                  </div>
                  {" "}
                  <h1 className="product_title fsz-35 mt-3 mb-3">قرفة عيدان</h1>
                  {" "}
                  <p className="product_description fsz-15">قرفة عيدان ممتازة ذات رائحة عطرية وطعم غني ومميز.</p>
                  {" "}
                  <div className="product_meta_row">
                    <span className="prod_sku fsz-14">
                      الكود:{" "}
                      <b>SP-1020</b>
                    </span>
                    {" "}
                    <b>-</b>
                    {" "}
                    <span className="prod_sku fsz-14">
                      بلد المنشأ:{" "}
                      <b>السعودية</b>
                    </span>
                    {" "}
                    <b>-</b>
                    {" "}
                    <div className="product_rating fsz-15">
                      <span>4.9</span>
                      {" "}
                      <i className="fa-solid fa-star"></i>
                      {" "}
                      <span className="rating_count fsz-14">(30 تقييم)</span>
                    </div>
                  </div>
                  {" "}
                  <div className="bg-white radius-25 py-4 px-4">
                    <div className="product_price_row">
                      <div className="product_price">
                        <span className="current_price fsz-30">12.00</span>
                        {" "}
                        <span className="currency fsz-25">ر.س</span>
                        {" "}
                        <del className="old_price fsz-20">15.00 ر.س</del>
                      </div>
                      {" "}
                      <span className="discount_badge fsz-13">خصم 15%</span>
                    </div>
                    {" "}
                    <div className="package_section">
                      <h6 className="package_title fsz-17">اختر العبوة</h6>
                      {" "}
                      <div className="package_choices">
                        <label className="package_choice">
                          <input type="radio" name="product_package" defaultValue="200" defaultChecked />
                          {" "}
                          <span className="package_choice_content">
                            <strong>200 جم</strong>
                            {" "}
                            <span>12.00 ر.س</span>
                          </span>
                        </label>
                        {" "}
                        <label className="package_choice">
                          <input type="radio" name="product_package" defaultValue="500" />
                          {" "}
                          <span className="package_choice_content">
                            <strong>500 جم</strong>
                            {" "}
                            <span>27.00 ر.س</span>
                          </span>
                        </label>
                      </div>
                    </div>
                    {" "}
                    <div className="product_total_row my-4 align-items-center">
                      <div className="">
                        <span className="total_label fsz-18 d-block mb-1 mx-0">الكمية</span>
                        {" "}
                        <div className="quantity_control">
                          <button type="button" className="quantity_btn" data-quantity="minus" aria-label="تقليل الكمية">
                            <i className="fa-light fa-minus"></i>
                          </button>
                          {" "}
                          <input type="number" className="quantity_input fsz-18" defaultValue="2" min="1" aria-label="الكمية" />
                          {" "}
                          <button type="button" className="quantity_btn" data-quantity="plus" aria-label="زيادة الكمية">
                            <i className="fa-light fa-plus"></i>
                          </button>
                        </div>
                      </div>
                      {" "}
                      <div className="product_total d-block">
                        <span className="total_label fsz-18 d-block text-end mx-0 mb-2">الإجمالي</span>
                        {" "}
                        <div className="d-flex align-items-center gap-2">
                          <strong className="total_price fsz-32">24.00</strong>
                          {" "}
                          <span className="currency fsz-20">ر.س</span>
                        </div>
                      </div>
                    </div>
                    {" "}
                    <div className="product_actions">
                      <button type="button" className="product_action_btn add_to_cart_btn">
                        <i className="fa-light fa-cart-shopping"></i>
                        {" "}أضف للسلة
                      </button>
                      {" "}
                      <button type="button" className="product_action_btn buy_now_btn">
                        <i className="fa-light fa-arrow-up-right-from-square"></i>
                        {" "}اشتر الآن
                      </button>
                      {" "}
                      <button type="button" className="product_icon_btn fav_butn" aria-label="إضافة للمفضلة">
                        <i className="fa-light fa-heart"></i>
                      </button>
                      {" "}
                      <button type="button" className="product_icon_btn share_btn" aria-label="مشاركة المنتج">
                        <i className="fa-light fa-share-nodes"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="mt-80 mb-30">
              <hr />
            </div>
            {" "}
            <div className="prod_data_row row g-4 py-4 my-0">
              <h3 className="section_title fsz-35 fw-500 mb-4">وصف المنتج</h3>
              {" "}
              <div className="col-md-6">
                <div className="prod_about bg-white radius-25 py-4 px-4">
                  <div className="prod_about_item fsz-17 mb-4">
                    <p>قرفة عيدان برائحة دافئة وطعم حلو خفيف.</p>
                  </div>
                  {" "}
                  <div className="prod_about_item">
                    <h4 className="fsz-20">طريقة الاستخدام</h4>
                    {" "}
                    <p className="fsz-15">تضاف للشاي والقهوة والأرز والمخبوزات والخلطات العطرية.</p>
                  </div>
                  {" "}
                  <div className="prod_about_item">
                    <h4 className="fsz-20">التخزين</h4>
                    {" "}
                    <p className="fsz-15">تحفظ في عبوة محكمة الإغلاق في مكان جاف وبارد بعيدًا عن الضوء والحرارة.</p>
                  </div>
                </div>
              </div>
              {" "}
              <div className="col-md-6">
                <div className="prod_details bg-white radius-25 py-4 px-4">
                  <h3 className="section_title fsz-18 fw-500">معلومات المنتج</h3>
                  {" "}
                  <div className="prod_detail_item">
                    <span className="detail_label">الكود</span>
                    {" "}
                    <span className="detail_value">HB-2015</span>
                  </div>
                  {" "}
                  <div className="prod_detail_item">
                    <span className="detail_label">التصنيف</span>
                    {" "}
                    <span className="detail_value">الأعشاب / أعشاب شاي</span>
                  </div>
                  {" "}
                  <div className="prod_detail_item">
                    <span className="detail_label">العبوات</span>
                    {" "}
                    <span className="detail_value">100 جم، 250 جم</span>
                  </div>
                  {" "}
                  <div className="prod_detail_item">
                    <span className="detail_label">السعر يبدأ من</span>
                    {" "}
                    <span className="detail_value">12.00 ر.س</span>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="mt-80 mb-0">
              <hr />
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="prod_reviews_sec section pt-4" id="productReviews">
          <div className="container">
            <div className="d-flex align-items-center justify-content-between mb-5">
              <h2 className="reviews_section_title fsz-35 fw-500 color_primary mb-0">تقييمات العملاء</h2>
              {" "}
              <button type="button" className="butn secondary_border_butn" data-bs-toggle="modal" data-bs-target="#writeReviewModal">اكتب تقييماً</button>
            </div>
            {" "}
            <div className="row g-5 align-items-start">
              {" "}
              <div className="col-lg-4">
                <aside className="reviews_summary">
                  <div className="reviews_score fsz-95">4.9</div>
                  {" "}
                  <div className="reviews_score_meta">
                    <div className="review_stars">★★★★★</div>
                    {" "}
                    <span>(30 تقييم)</span>
                  </div>
                  {" "}
                  <div className="rating_breakdown">
                    <div className="rating_row">
                      <span className="rating_label">5 نجوم</span>
                      {" "}
                      <div className="rating_track">
                        <span style={{width: "100%"}}></span>
                      </div>
                      {" "}
                      <span className="rating_count">26</span>
                    </div>
                    {" "}
                    <div className="rating_row">
                      <span className="rating_label">4 نجوم</span>
                      {" "}
                      <div className="rating_track">
                        <span style={{width: "40%"}}></span>
                      </div>
                      {" "}
                      <span className="rating_count">2</span>
                    </div>
                    {" "}
                    <div className="rating_row">
                      <span className="rating_label">3 نجوم</span>
                      {" "}
                      <div className="rating_track">
                        <span style={{width: "25%"}}></span>
                      </div>
                      {" "}
                      <span className="rating_count">1</span>
                    </div>
                    {" "}
                    <div className="rating_row">
                      <span className="rating_label">2 نجوم</span>
                      {" "}
                      <div className="rating_track">
                        <span style={{width: "0%"}}></span>
                      </div>
                      {" "}
                      <span className="rating_count">0</span>
                    </div>
                    {" "}
                    <div className="rating_row">
                      <span className="rating_label">1 نجمة</span>
                      {" "}
                      <div className="rating_track">
                        <span style={{width: "0%"}}></span>
                      </div>
                      {" "}
                      <span className="rating_count">0</span>
                    </div>
                  </div>
                </aside>
              </div>
              {" "}
              {" "}
              <div className="col-lg-8">
                <div className="reviews_list" id="reviewsPreview">
                  <article className="review_card">
                    <div className="review_card_top">
                      <div className="review_user">
                        <span className="review_avatar">خ</span>
                        {" "}
                        <span className="review_user_name">خالد الرشيد</span>
                      </div>
                      {" "}
                      <div className="review_stars">
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star"></i>
                      </div>
                    </div>
                    {" "}
                    <div className="d-flex justify-content-between align-items-center">
                      <p className="review_text">جودة ممتازة والتغليف محكم، أكيد بطلب مرة تانية.</p>
                      {" "}
                      <span className="verified_badge">
                        <i className="fa-solid fa-check"></i>
                        {" "}مشتري موثّق
                      </span>
                    </div>
                  </article>
                  {" "}
                  <article className="review_card">
                    <div className="review_card_top">
                      <div className="review_user">
                        <span className="review_avatar">ع</span>
                        {" "}
                        <span className="review_user_name">عبدالله القحطاني</span>
                      </div>
                      {" "}
                      <div className="review_stars">
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star"></i>
                      </div>
                    </div>
                    {" "}
                    <div className="d-flex justify-content-between align-items-center">
                      <p className="review_text">جودة ممتازة ونظافة الورق واضحة، بس ودي لو في حجم 250 جم للبيت، بشكل عام راضٍ جدًا.</p>
                      {" "}
                      <span className="verified_badge">
                        <i className="fa-solid fa-check"></i>
                        {" "}مشتري موثّق
                      </span>
                    </div>
                  </article>
                  {" "}
                  <article className="review_card">
                    <div className="review_card_top">
                      <div className="review_user">
                        <span className="review_avatar">خ</span>
                        {" "}
                        <span className="review_user_name">خالد الرشيد</span>
                      </div>
                      {" "}
                      <div className="review_stars">
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star active"></i>
                        {" "}
                        <i className="fa-solid fa-star"></i>
                      </div>
                    </div>
                    {" "}
                    <div className="d-flex justify-content-between align-items-center">
                      <p className="review_text">جودة ممتازة والتغليف محكم، أكيد بطلب مرة تانية.</p>
                      {" "}
                      <span className="verified_badge">
                        <i className="fa-solid fa-check"></i>
                        {" "}مشتري موثّق
                      </span>
                    </div>
                  </article>
                </div>
                {" "}
                <div className="reviews_more">
                  <button type="button" className="reviews_more_btn fsz-15" data-bs-toggle="modal" data-bs-target="#allReviewsModal">عرض المزيد من التقييمات (25)</button>
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        <div className="container">
          <hr />
        </div>
        {" "}
        {" "}
        <section className="productsCards_sec best_seller_sec section bg_light">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">منتجات مشابهة</h2>
                {" "}
                <p className="p fsz-16 gsap-reveal fadeInUp">من نفس التصنيف</p>
              </div>
              {" "}
              <div className="arrows gsap-reveal text-focus-in">
                <div className="swiper-button-next"></div>
                {" "}
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            {" "}
            <div className="swiper-container prods_swiper gsap-reveal fadeInUp" data-gsap-duration="1.8s">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-1.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-2.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
                        <i className="fa-light fa-heart"></i>
                      </button>
                    </div>
                    {" "}
                    <div className="card-body">
                      <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                      {" "}
                      <h4 className="title fsz-25 fw-600 mt-2 mb-2">سميد خشن</h4>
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-3.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
                        <i className="fa-light fa-heart"></i>
                      </button>
                      {" "}
                      <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم 15%</span>
                    </div>
                    {" "}
                    <div className="card-body">
                      <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                      {" "}
                      <h4 className="title fsz-25 fw-600 mt-2 mb-2">بذور القرع</h4>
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-4.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
                        <i className="fa-light fa-heart"></i>
                      </button>
                    </div>
                    {" "}
                    <div className="card-body">
                      <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                      {" "}
                      <h4 className="title fsz-25 fw-600 mt-2 mb-2">قرنفل</h4>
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-1.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-2.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
                        <i className="fa-light fa-heart"></i>
                      </button>
                    </div>
                    {" "}
                    <div className="card-body">
                      <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                      {" "}
                      <h4 className="title fsz-25 fw-600 mt-2 mb-2">سميد خشن</h4>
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-3.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
                        <i className="fa-light fa-heart"></i>
                      </button>
                      {" "}
                      <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم 15%</span>
                    </div>
                    {" "}
                    <div className="card-body">
                      <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                      {" "}
                      <h4 className="title fsz-25 fw-600 mt-2 mb-2">بذور القرع</h4>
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
                <div className="swiper-slide">
                  <div className="prod_card">
                    <div className="img_box">
                      <img src="/images/prod-4.png" className="prodImg secImg" alt="" />
                      {" "}
                      <button className="fav_butn butn sm_butn white_butn">
                        <i className="fa-light fa-heart"></i>
                      </button>
                    </div>
                    {" "}
                    <div className="card-body">
                      <p className="categ color_secondary fsz-14">البهارات · بهارات مطحونة</p>
                      {" "}
                      <h4 className="title fsz-25 fw-600 mt-2 mb-2">قرنفل</h4>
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
        </section>
      </main>
    </SiteShell>
  );
}

function Outside() {
  return (
    <>
      <div className="modal fade reviews_modal" id="allReviewsModal" tabIndex={-1} aria-labelledby="allReviewsModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header w-100">
              <div>
                <h2 className="modal-title fsz-25 fw-700 color_primary" id="allReviewsModalLabel">تقييمات العملاء</h2>
                {" "}
                <p className="reviews_modal_subtitle mb-0">آراء العملاء وتجاربهم مع المنتج</p>
              </div>
              {" "}
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="إغلاق"></button>
            </div>
            {" "}
            <div className="modal-body">
              <div className="reviews_list">
                <article className="review_card">
                  <div className="review_card_top">
                    <div className="review_user">
                      <span className="review_avatar">خ</span>
                      {" "}
                      <span className="review_user_name">خالد الرشيد</span>
                    </div>
                    {" "}
                    <div className="review_stars">
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                  {" "}
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="review_text">جودة ممتازة والتغليف محكم، أكيد بطلب مرة تانية.</p>
                    {" "}
                    <span className="verified_badge">
                      <i className="fa-solid fa-check"></i>
                      {" "}مشتري موثّق
                    </span>
                  </div>
                </article>
                {" "}
                <article className="review_card">
                  <div className="review_card_top">
                    <div className="review_user">
                      <span className="review_avatar">ع</span>
                      {" "}
                      <span className="review_user_name">عبدالله القحطاني</span>
                    </div>
                    {" "}
                    <div className="review_stars">
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                    </div>
                  </div>
                  {" "}
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="review_text">جودة ممتازة ونظافة الورق واضحة، بشكل عام راضٍ جدًا.</p>
                    {" "}
                    <span className="verified_badge">
                      <i className="fa-solid fa-check"></i>
                      {" "}مشتري موثّق
                    </span>
                  </div>
                </article>
                {" "}
                <article className="review_card">
                  <div className="review_card_top">
                    <div className="review_user">
                      <span className="review_avatar">ن</span>
                      {" "}
                      <span className="review_user_name">نواف</span>
                    </div>
                    {" "}
                    <div className="review_stars">
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                    </div>
                  </div>
                  {" "}
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="review_text">ممتاز للشاي المسائي، صار أساسي عندي.</p>
                    {" "}
                    <span className="verified_badge">
                      <i className="fa-solid fa-check"></i>
                      {" "}مشتري موثّق
                    </span>
                  </div>
                </article>
                {" "}
                <article className="review_card">
                  <div className="review_card_top">
                    <div className="review_user">
                      <span className="review_avatar">م</span>
                      {" "}
                      <span className="review_user_name">محمد</span>
                    </div>
                    {" "}
                    <div className="review_stars">
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                      {" "}
                      <i className="fa-solid fa-star active"></i>
                    </div>
                  </div>
                  {" "}
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="review_text">المنتج ممتاز والتعبئة نظيفة، والتوصيل كان جيدًا.</p>
                    {" "}
                    <span className="verified_badge">
                      <i className="fa-solid fa-check"></i>
                      {" "}مشتري موثّق
                    </span>
                  </div>
                </article>
              </div>
            </div>
            {" "}
            <div className="modal-footer">
              <button type="button" className="reviews_close_btn ms-auto" data-bs-dismiss="modal">إغلاق</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade write_review_modal" id="writeReviewModal" tabIndex={-1} aria-labelledby="writeReviewModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h2 className="modal-title fsz-25 fw-700 color_primary" id="writeReviewModalLabel">اكتب تقييماً</h2>
                {" "}
                <p className="mb-0 mt-2 text-muted fsz-14">شاركنا رأيك في المنتج</p>
              </div>
              {" "}
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="إغلاق"></button>
            </div>
            {" "}
            <form id="writeReviewForm">
              <div className="modal-body">
                <div className="review_rating_field mb-4">
                  <label className="form-label fw-600">تقييمك للمنتج</label>
                  {" "}
                  <div className="write_review_stars" role="group" aria-label="اختيار عدد النجوم">
                    <button type="button" className="rating_star" data-rating="1" aria-label="نجمة واحدة">
                      <i className="fa-solid fa-star"></i>
                    </button>
                    {" "}
                    <button type="button" className="rating_star" data-rating="2" aria-label="نجمتان">
                      <i className="fa-solid fa-star"></i>
                    </button>
                    {" "}
                    <button type="button" className="rating_star" data-rating="3" aria-label="3 نجوم">
                      <i className="fa-solid fa-star"></i>
                    </button>
                    {" "}
                    <button type="button" className="rating_star" data-rating="4" aria-label="4 نجوم">
                      <i className="fa-solid fa-star"></i>
                    </button>
                    {" "}
                    <button type="button" className="rating_star" data-rating="5" aria-label="5 نجوم">
                      <i className="fa-solid fa-star"></i>
                    </button>
                  </div>
                  {" "}
                  <input type="hidden" id="reviewRating" name="rating" defaultValue="" required />
                  {" "}
                  <small className="rating_hint">اختار عدد النجوم</small>
                </div>
                {" "}
                <div className="review_comment_field">
                  <label htmlFor="reviewComment" className="form-label fw-600">تعليقك</label>
                  {" "}
                  <textarea id="reviewComment" name="comment" className="form-control" rows={5} placeholder="اكتب رأيك عن جودة المنتج وتجربتك معه..." required />
                </div>
              </div>
              {" "}
              <div className="modal-footer">
                <button type="button" className="reviews_close_btn" data-bs-dismiss="modal">إلغاء</button>
                {" "}
                <button type="submit" className="reviews_submit_btn">
                  <i className="fa-solid fa-paper-plane"></i>
                  {" "}إرسال التقييم
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
