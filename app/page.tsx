import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "الرئيسية | الوعد" };

/** Ported from index.html — markup kept 1:1 for pixel parity. */
export default function HomePage() {
  return (
    <SiteShell nav="home">
      <main>
        {" "}
        <header className="header">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <div className="txt_box">
                  <h1 className="title text-white fw-600 fsz-90 wow text-focus-in">
                    على{" "}
                    <span className="gradient_color">الوعد</span>
                    {" "}
                    <br />
                    {" "}نكهة ما تتغيّر
                  </h1>
                  {" "}
                  <div className="p text-white col-lg-9 mt-2 fsz-18 wow fadeInUp">متجر الوعد يجمع لك الأعشاب والبهارات والحبوب والبذور في مكان واحد، بعبوات وأحجام تناسب البيت والاستخدام التجاري.</div>
                  {" "}
                  <div className="butns d-flex gap-3 mt-4">
                    <a href="#" className="butn secondary_butn wow fadeInUp">
                      <span>تسوّق الآن</span>
                    </a>
                    {" "}
                    <a href="#" className="butn white_border_butn wow fadeInUp" data-wow-delay=".2s">
                      <span>تصفّح التصنيفات</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {" "}
          <img src="/images/hero_shadow.png" className="shadowImg" alt="" />
          {" "}
          <div className="hero-stage" id="heroStage">
            <div className="vec-layer" id="vecBack"></div>
            {" "}
            <div className="hero-can">
              <div className="hero-can-inner">
                <model-viewer className="can-mv active" data-i="0" src="/images/modals/hero-prod-1.glb" alt="بابريكا الوعد" environment-image="neutral" exposure="1.3" shadow-intensity="0" interaction-prompt="none" disable-zoom disable-pan camera-orbit="0deg 90deg 100%" field-of-view="30deg"></model-viewer>
                {" "}
                <model-viewer className="can-mv" data-i="1" src="/images/modals/hero-prod-2.glb" alt="بذور الشيا الوعد" environment-image="neutral" exposure="1.3" shadow-intensity="0" interaction-prompt="none" disable-zoom disable-pan camera-orbit="0deg 90deg 100%" field-of-view="30deg"></model-viewer>
                {" "}
                <model-viewer className="can-mv" data-i="2" src="/images/modals/hero-prod-3.glb" alt="بذور القرع الوعد" environment-image="neutral" exposure="1.3" shadow-intensity="0" interaction-prompt="none" disable-zoom disable-pan camera-orbit="0deg 90deg 100%" field-of-view="30deg"></model-viewer>
              </div>
            </div>
            {" "}
            <div className="vec-layer vec-front" id="vecFront"></div>
            {" "}
            <div className="hero-cards">
              <div className="prod-card active" data-i="0">
                <img src="/images/hero-prod-1.png" alt="" />
                <b>بابريكا</b>
                <small>400 جرام</small>
              </div>
              {" "}
              <div className="prod-card" data-i="1">
                <img src="/images/hero-prod-2.png" alt="" />
                <b>بذور الشيا</b>
                <small>500 جرام</small>
              </div>
              {" "}
              <div className="prod-card" data-i="2">
                <img src="/images/hero-prod-3.png" alt="" />
                <b>بذور القرع</b>
                <small>500 جرام</small>
              </div>
            </div>
            {" "}
            <div className="hero-arrows">
              <button className="hero-arrow" id="heroPrev" aria-label="السابق">→</button>
              {" "}
              <button className="hero-arrow" id="heroNext" aria-label="التالي">←</button>
            </div>
          </div>
        </header>
        {" "}
        {" "}
        <section className="categ_sec section">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">تسوّق حسب التصنيف</h2>
                {" "}
                <p className="p fsz-16 wow fadeInUp">اختر القسم وتصفّح منتجاته مباشرة.</p>
              </div>
              {" "}
              <div className="arrows wow text-focus-in">
                <div className="swiper-button-next"></div>
                {" "}
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            {" "}
            <div className="swiper-container categ_swiper wow text-focus-in">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-1.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">9 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">البهارات</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-2.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">5 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">الأعشاب</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-3.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">7 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">الحبوب</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-4.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">4 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">البذور</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-1.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">9 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">البهارات</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-2.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">5 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">الأعشاب</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-3.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">7 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">الحبوب</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
                {" "}
                <div className="swiper-slide">
                  <div className="categ_card">
                    <img src="/images/categ-4.png" className="categImg" alt="" />
                    {" "}
                    <div className="content text-center pb-4">
                      <p className="prodNum fsz-14 text-white-50 mb-2">4 منتج</p>
                      {" "}
                      <h5 className="title fw-600 text-white fsz-30 mb-3">البذور</h5>
                      {" "}
                      <a href="#" className="butn white_border_butn mx-auto">
                        <span>تصفّح المنتجات</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="productsCards_sec best_seller_sec section bg_light">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">الأكثر مبيعًا</h2>
                {" "}
                <p className="p fsz-16 wow fadeInUp">المنتجات الأكثر طلبًا من عملائنا</p>
              </div>
              {" "}
              <div className="arrows wow text-focus-in">
                <div className="swiper-button-next"></div>
                {" "}
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            {" "}
            <div className="swiper-container prods_swiper wow fadeInUp" data-wow-duration="1.8s">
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
        {" "}
        {" "}
        <section className="features_sec seq section" data-seq="">
          <svg className="path-bg" viewBox="0 0 1312 2716" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path data-line="" stroke="#EBEDEC" strokeWidth="22" strokeLinecap="round" d="M106.349 15.0012C106.349 15.0012 1008.29 1287.85 1257.01 894.501C1332.33 775.371 1286.94 572.607 1236.93 434.001C1172.86 256.423 784.857 231.754 642.386 308.694C499.34 385.945 434.144 575.869 380.368 759.61C248.645 1209.68 417.38 1430.98 780.396 1577.8C1035.41 1680.94 1294.37 1630.52 1236.93 1839.42C1088.55 2378.99 -200.612 1893.04 46.3451 2372.09C141.314 2556.31 408.87 2701 408.87 2701"></path>
          </svg>
          {" "}
          <div data-card="" className="card" style={{left: "72.8%", top: "16.1%", '--rot': "3deg"}}>
            <span className="card-dot">
              <img src="/images/icons/features-1.svg" className="icon" alt="" />
            </span>
            {" "}
            <h3>جودة مختارة</h3>
            {" "}
            <p>منتجات منتقاة بعناية من الأعشاب والبهارات والحبوب والبذور.</p>
          </div>
          {" "}
          <div data-card="" className="card" style={{left: "27.5%", top: "39.7%", '--rot': "-3deg"}}>
            <span className="card-dot">
              <img src="/images/icons/features-2.svg" className="icon" alt="" />
            </span>
            {" "}
            <h3>عبوات تناسبك</h3>
            {" "}
            <p>أحجام متعددة لكل منتج، من العبوة الصغيرة حتى الكميات الكبيرة.</p>
          </div>
          {" "}
          <div data-card="" className="card" style={{left: "73.0%", top: "53.7%", '--rot': "3deg"}}>
            <span className="card-dot">
              <img src="/images/icons/features-4.svg" className="icon" alt="" />
            </span>
            {" "}
            <h3>توصيل لجميع المدن</h3>
            {" "}
            <p>نوصل طلبك إلى باب بيتك في كل مدن المملكة بسرعة وأمان.</p>
          </div>
          {" "}
          <div data-card="" className="card" style={{left: "27.8%", top: "67.4%", '--rot': "-2deg"}}>
            <span className="card-dot">
              <img src="/images/icons/features-3.svg" className="icon" alt="" />
            </span>
            {" "}
            <h3>دفع إلكتروني آمن</h3>
            {" "}
            <p>ادفع بمدى أو فيزا أو ماستركارد أو Apple Pay.</p>
          </div>
          {" "}
          <img className="jar" data-jar="" src="/images/jar-1.png" alt="عبوة الوعد" />
          {" "}
          <div className="final-anchor" data-final=""></div>
          {" "}
          <img src="/images/features_foot.png" className="foot_img" alt="" />
        </section>
        {" "}
        {" "}
        <section className="products_sec section bg_light" data-products-section="">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">كل المنتجات</h2>
                {" "}
                <p className="p fsz-16 wow fadeInUp">مرّر على أي منتج لمعاينته، واضغط عليه لعرضه في المعرض.</p>
              </div>
              {" "}
              <nav className="filters wow text-focus-in" aria-label="تصفية المنتجات">
                <button className="pill is-active" data-filter="all">الكل</button>
                {" "}
                <button className="pill" data-filter="spices">البهارات</button>
                {" "}
                <button className="pill" data-filter="herbs">الأعشاب</button>
                {" "}
                <button className="pill" data-filter="grains">الحبوب</button>
                {" "}
                <button className="pill" data-filter="seeds">البذور</button>
              </nav>
            </div>
            {" "}
            <div className="list" data-list="">
              <a className="row" href="#" data-group="spices" data-pv="1">
                <span className="num">01</span>
                {" "}
                <span className="name">كمون مطحون</span>
                {" "}
                <span className="cat">بهارات مطحونة</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="1">
                <span className="num">02</span>
                {" "}
                <span className="name">كركم مطحون</span>
                {" "}
                <span className="cat">بهارات مطحونة</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="2">
                <span className="num">03</span>
                {" "}
                <span className="name">فلفل أسود مطحون</span>
                {" "}
                <span className="cat">بهارات مطحونة</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="1">
                <span className="num">04</span>
                {" "}
                <span className="name">بابريكا حمراء</span>
                {" "}
                <span className="cat">بهارات مطحونة</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="3">
                <span className="num">05</span>
                {" "}
                <span className="name">كزبرة ناعمة</span>
                {" "}
                <span className="cat">بهارات مطحونة</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="2">
                <span className="num">06</span>
                {" "}
                <span className="name">هيل (حبهان) فاخر</span>
                {" "}
                <span className="cat">بهارات حب</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="3">
                <span className="num">07</span>
                {" "}
                <span className="name">فلفل أسود حب</span>
                {" "}
                <span className="cat">بهارات حب</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="card">
                <span className="num">08</span>
                {" "}
                <span className="name">قرفة عيدان</span>
                {" "}
                <span className="cat">بهارات حب</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="spices" data-pv="1">
                <span className="num">09</span>
                {" "}
                <span className="name">قرنفل حب</span>
                {" "}
                <span className="cat">بهارات حب</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="herbs" data-pv="2">
                <span className="num">10</span>
                {" "}
                <span className="name">نعناع مجفف</span>
                {" "}
                <span className="cat">أعشاب شاي</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="grains" data-pv="1">
                <span className="num">11</span>
                {" "}
                <span className="name">عدس أحمر</span>
                {" "}
                <span className="cat">البقوليات</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <a className="row" href="#" data-group="seeds" data-pv="3">
                <span className="num">12</span>
                {" "}
                <span className="name">سمسم أبيض</span>
                {" "}
                <span className="cat">بذور زيتية</span>
                {" "}
                <span className="price">
                  <small>يبدأ من</small>
                  {" "}
                  <b>14.50</b>
                  {" "}ر.س
                </span>
                {" "}
                <span className="go">
                  <i className="fa-regular fa-arrow-up-left"></i>
                </span>
              </a>
              {" "}
              <div className="pv-stage" data-stage="" aria-hidden="true">
                <div className="pv" data-pv="1" data-tilt="18">
                  <img src="/images/jar-1.png" alt="" />
                </div>
                {" "}
                <div className="pv" data-pv="2" data-tilt="-12">
                  <img src="/images/jar-2.png" alt="" />
                </div>
                {" "}
                <div className="pv" data-pv="3" data-tilt="10">
                  <img src="/images/jar-3.png" alt="" />
                </div>
                {" "}
                <div className="pv" data-pv="card" data-tilt="0">
                  <img src="/images/jar-1.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="banner_sec section">
          <div className="container">
            <div className="col-lg-5">
              <div className="txt_box">
                <h1 className="title text-white fw-600 fsz-90 wow text-focus-in">
                  كل{" "}
                  <br />
                  {" "}عبوة{" "}
                  <span className="gradient_color">وعد</span>
                  {" "}
                  <br />
                </h1>
                {" "}
                <div className="p text-white col-lg-9 mt-2 fsz-18 wow fadeInUp">من الأعشاب والبهارات إلى الحبوب والبذور، عبوات بأحجام تناسب بيتك ومطبخك.</div>
                {" "}
                <div className="butns d-flex gap-3 mt-4 wow fadeInUp">
                  <a href="#" className="butn secondary_butn">
                    <span>تسوّق الآن</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          {" "}
          <video className="bg" autoPlay muted loop playsInline preload="auto">
            <source src="/images/banner.mp4" type="video/mp4" />
          </video>
        </section>
        {" "}
        {" "}
        <section className="productsCards_sec recent_products_sec section bg_light">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">وصل حديثًا</h2>
                {" "}
                <p className="p fsz-16 wow fadeInUp">أحدث ما أضفناه إلى المتجر</p>
              </div>
              {" "}
              <div className="arrows wow text-focus-in">
                <div className="swiper-button-next"></div>
                {" "}
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            {" "}
            <div className="swiper-container recentProd_swiper wow fadeInUp" data-wow-duration="1.8s">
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
        {" "}
        {" "}
        <section className="testimonials_sec section" data-reviews="">
          <div className="container">
            <div className="row g-4 align-items-stretch">
              <div className="col-12 col-lg-6">
                <div className="reviews_card reviews_content_card">
                  <h2 className="reviews_title title-word-reveal">آراء عملائنا</h2>
                  {" "}
                  <div className="reviews_mark" aria-hidden="true">
                    <i className="fa-solid fa-quote-right wow zoomIn"></i>
                    {" "}
                    <div className="reviews_stars wow fadeInUp" aria-label="5 من 5 نجوم">
                      <i className="fa-solid fa-star"></i>
                      {" "}
                      <i className="fa-solid fa-star"></i>
                      {" "}
                      <i className="fa-solid fa-star"></i>
                      {" "}
                      <i className="fa-solid fa-star"></i>
                      {" "}
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                  {" "}
                  <div className="swiper reviews_slider wow fadeInUp" data-reviews-slider="" aria-live="polite">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide reviews_slide">
                        <blockquote>توصيل سريع وتغليف محكم، والأسعار منافسة جدًا مقارنة بالسوق.</blockquote>
                        {" "}
                        <div className="reviews_author">
                          <span className="reviews_avatar">خ</span>
                          {" "}
                          <span className="reviews_author_name">خالد الرشيد</span>
                        </div>
                      </div>
                      {" "}
                      <div className="swiper-slide reviews_slide">
                        <blockquote>البهارات طازجة ورائحتها قوية، وفرق الجودة واضح من أول استخدام.</blockquote>
                        {" "}
                        <div className="reviews_author">
                          <span className="reviews_avatar">ن</span>
                          {" "}
                          <span className="reviews_author_name">نورة العتيبي</span>
                        </div>
                      </div>
                      {" "}
                      <div className="swiper-slide reviews_slide">
                        <blockquote>جربت أكثر من مورد، والوعد الأفضل في النقاء والالتزام بالمواعيد.</blockquote>
                        {" "}
                        <div className="reviews_author">
                          <span className="reviews_avatar">ف</span>
                          {" "}
                          <span className="reviews_author_name">فهد القحطاني</span>
                        </div>
                      </div>
                      {" "}
                      <div className="swiper-slide reviews_slide">
                        <blockquote>العبوات أنيقة وتحفظ النكهة، وأصبحت طلبي الدائم لكل مطبخي.</blockquote>
                        {" "}
                        <div className="reviews_author">
                          <span className="reviews_avatar">س</span>
                          {" "}
                          <span className="reviews_author_name">سارة الدوسري</span>
                        </div>
                      </div>
                      {" "}
                      <div className="swiper-slide reviews_slide">
                        <blockquote>خدمة عملاء راقية وتشكيلة واسعة من البهارات والأعشاب بسعر عادل.</blockquote>
                        {" "}
                        <div className="reviews_author">
                          <span className="reviews_avatar">ع</span>
                          {" "}
                          <span className="reviews_author_name">عبدالله الحربي</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {" "}
                  <div className="reviews_controls">
                    <button className="reviews_arrow" type="button" data-reviews-prev="" aria-label="السابق">
                      <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                    {" "}
                    <div className="reviews_progress" role="progressbar" aria-label="تقدم آراء العملاء" aria-valuemin={1} aria-valuemax={5} aria-valuenow={1}>
                      <span data-reviews-progress=""></span>
                    </div>
                    {" "}
                    <span className="reviews_count">
                      <b data-reviews-current="">1</b>
                      <span>/</span>
                      <span data-reviews-total="">5</span>
                    </span>
                    {" "}
                    <button className="reviews_arrow" type="button" data-reviews-next="" aria-label="التالي">
                      <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
                    </button>
                  </div>
                </div>
              </div>
              {" "}
              <div className="col-12 col-lg-6">
                <div className="reviews_card reviews_image_card">
                  <video className="reviews_image secImg" autoPlay muted loop playsInline preload="auto">
                    <source src="/images/testimonials.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
