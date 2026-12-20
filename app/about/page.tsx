import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "من نحن | الوعد" };

/** Ported from about.html — markup kept 1:1 for pixel parity. */
export default function AboutPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">من نحن</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="about_pg section bg_light pt-2 pb-0">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="txt_box pe-lg-5 py-0">
                  <h6 className="color_secondary fw-bold mb-3 gsap-reveal fadeInUp">تعرف علينا</h6>
                  {" "}
                  <h2 className="title fw-700 color_primary fsz-45 title-word-reveal w-fit">
                    حكايتنا تبدأ من الطبيعة{" "}
                    <div className="about_divider mt-3">
                      <span></span>
                      {" "}
                      <i className="fa-light fa-leaf"></i>
                      {" "}
                      <span></span>
                    </div>
                  </h2>
                  {" "}
                  <p className="about_description gsap-reveal text-focus-in">
                    في الوعد، نؤمن أن النكهة الحقيقية تبدأ من مصدرها، وأن التفاصيل الصغيرة هي اللي تصنع الفرق في كل وصفة. من هنا بدأت حكايتنا، بشغفنا بالطبيعة وحرصنا على تقديم منتجات تجمع بين الجودة والأصالة والطعم المميز.
                  </p>
                  {" "}
                  <p className="about_description gsap-reveal text-focus-in">
                    نختار أجود أنواع البهارات والأعشاب والبذور بعناية، ونهتم بكل خطوة من مراحل الاختيار والتعبئة، عشان نقدم لك منتجات تحتفظ برائحتها الغنية ونكهتها الطبيعية، وتضيف لمسة مختلفة لكل وجبة.
                  </p>
                  {" "}
                </div>
              </div>
              {" "}
              <div className="col-lg-6">
                <img src="/images/about-1.png" className="secImg" alt="" />
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="about_stats section">
          <div className="container">
            <div className="stats_grid">
              <div className="stat_item gsap-reveal zoomIn">
                <div className="stat_top">
                  <div className="stat_icon">
                    <i className="fa-light fa-box-open"></i>
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="stat_number_wrap">
                  <span className="stat_number" data-count="250">0</span>
                  {" "}
                  <span className="stat_suffix">+</span>
                </div>
                {" "}
                <h3 className="stat_title">منتج مميز</h3>
              </div>
              {" "}
              <div className="stat_item gsap-reveal zoomIn">
                <div className="stat_top">
                  <div className="stat_icon">
                    <i className="fa-light fa-users"></i>
                  </div>
                </div>
                {" "}
                <div className="stat_number_wrap">
                  <span className="stat_number" data-count="5000">0</span>
                  {" "}
                  <span className="stat_suffix">+</span>
                </div>
                {" "}
                <h3 className="stat_title">عميل سعيد</h3>
              </div>
              {" "}
              <div className="stat_item gsap-reveal zoomIn">
                <div className="stat_top">
                  <div className="stat_icon">
                    <i className="fa-light fa-award"></i>
                  </div>
                </div>
                {" "}
                <div className="stat_number_wrap">
                  <span className="stat_number" data-count="100">0</span>
                  {" "}
                  <span className="stat_suffix">%</span>
                </div>
                {" "}
                <h3 className="stat_title">اهتمام بالجودة</h3>
              </div>
              {" "}
              <div className="stat_item gsap-reveal zoomIn">
                <div className="stat_top">
                  <div className="stat_icon">
                    <i className="fa-light fa-handshake"></i>
                  </div>
                </div>
                {" "}
                <div className="stat_number_wrap">
                  <span className="stat_number" data-count="10">0</span>
                  {" "}
                  <span className="stat_suffix">+</span>
                </div>
                {" "}
                <h3 className="stat_title">سنوات من الثقة</h3>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="categ_sec section">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">ماذا نقدّم</h2>
              </div>
              {" "}
              <div className="arrows gsap-reveal text-focus-in">
                <div className="swiper-button-next"></div>
                {" "}
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            {" "}
            <div className="swiper-container categ_swiper gsap-reveal text-focus-in">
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
        <section className="order_journey section">
          <div className="container">
            <div className="text-content mb-5">
              <h2 className="title fw-700 text-white fsz-45 title-word-reveal">كيف نجهّز منتجاتك</h2>
              {" "}
              <p className="p fsz-16 gsap-reveal fadeInUp text-white">رحلة كل منتج من مصدره حتى باب منزلك</p>
            </div>
            {" "}
            <div className="journey_steps gsap-reveal text-focus-in">
              {" "}
              <svg className="journey_path" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
                <path className="journey_path_line" d="M 1050 59                                     C 950 59, 850 154, 750 154                                     C 650 154, 550 59, 450 59                                     C 350 59, 250 154, 150 154"></path>
              </svg>
              {" "}
              {" "}
              <article className="journey_step">
                <div className="journey_visual">
                  <div className="journey_icon">
                    <i className="fa-light fa-magnifying-glass"></i>
                  </div>
                  {" "}
                  <span className="journey_number">1</span>
                </div>
                {" "}
                <div className="journey_content">
                  <h3>الاختيار</h3>
                  {" "}
                  <p>
                    ننتقي المحاصيل والأصناف من مصادر موثوقة ونفحص جودتها قبل الشراء.
                  </p>
                </div>
              </article>
              {" "}
              {" "}
              <article className="journey_step">
                <div className="journey_visual">
                  <div className="journey_icon">
                    <i className="fa-light fa-filter"></i>
                  </div>
                  {" "}
                  <span className="journey_number">2</span>
                </div>
                {" "}
                <div className="journey_content">
                  <h3>التنقية</h3>
                  {" "}
                  <p>
                    نفرز المنتجات وننظفها من الشوائب ونستبعد غير المطابق.
                  </p>
                </div>
              </article>
              {" "}
              {" "}
              <article className="journey_step">
                <div className="journey_visual">
                  <div className="journey_icon">
                    <i className="fa-light fa-cube"></i>
                  </div>
                  {" "}
                  <span className="journey_number">3</span>
                </div>
                {" "}
                <div className="journey_content">
                  <h3>التعبئة</h3>
                  {" "}
                  <p>
                    نعبئ كل منتج في عبوات محكمة بأحجام من 50 جم حتى 5 كجم.
                  </p>
                </div>
              </article>
              {" "}
              {" "}
              <article className="journey_step">
                <div className="journey_visual">
                  <div className="journey_icon">
                    <i className="fa-light fa-truck"></i>
                  </div>
                  {" "}
                  <span className="journey_number">4</span>
                </div>
                {" "}
                <div className="journey_content">
                  <h3>التوصيل</h3>
                  {" "}
                  <p>
                    نجهز طلبك فور الدفع ونسلمه لشركة الشحن ليصلك في موعده.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="why_us_sec section bg_light">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">لماذا تختار الوعد؟</h2>
                {" "}
                <p className="p fsz-16 gsap-reveal fadeInUp">تجربة شراء بسيطة من الاختيار حتى الاستلام</p>
              </div>
            </div>
            {" "}
            <div className="row why_us_grid">
              <div className="col-lg-3 col-sm-6">
                <article className="why_us_card">
                  <div className="why_us_card_top">
                    <span className="why_us_icon">
                      <i className="fa-light fa-shield-check"></i>
                    </span>
                  </div>
                  {" "}
                  <div className="why_us_card_content">
                    <h3>جودة مختارة</h3>
                    {" "}
                    <p>
                      منتجات منتقاة بعناية من الأعشاب والبهارات والحبوب والبذور.
                    </p>
                  </div>
                </article>
              </div>
              {" "}
              <div className="col-lg-3 col-sm-6">
                <article className="why_us_card">
                  <div className="why_us_card_top">
                    <span className="why_us_icon">
                      <i className="fa-light fa-box-open"></i>
                    </span>
                  </div>
                  {" "}
                  <div className="why_us_card_content">
                    <h3>عبوات تناسبك</h3>
                    {" "}
                    <p>
                      أحجام متعددة لكل منتج من العبوة الصغيرة حتى الكميات الكبيرة.
                    </p>
                  </div>
                </article>
              </div>
              {" "}
              <div className="col-lg-3 col-sm-6">
                <article className="why_us_card">
                  <div className="why_us_card_top">
                    <span className="why_us_icon">
                      <i className="fa-light fa-truck-fast"></i>
                    </span>
                  </div>
                  {" "}
                  <div className="why_us_card_content">
                    <h3>توصيل للمدن</h3>
                    {" "}
                    <p>
                      التوصيل لمدن المملكة برسوم واضحة تظهر قبل تأكيد الطلب.
                    </p>
                  </div>
                </article>
              </div>
              {" "}
              <div className="col-lg-3 col-sm-6">
                <article className="why_us_card">
                  <div className="why_us_card_top">
                    <span className="why_us_icon">
                      <i className="fa-light fa-credit-card"></i>
                    </span>
                  </div>
                  {" "}
                  <div className="why_us_card_content">
                    <h3>دفع إلكتروني آمن</h3>
                    {" "}
                    <p>ادفع بمدى أو فيزا أو ماستركارد أو Apple Pay.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="faq_sec section bg_light">
          <div className="container">
            <div className="row g-4 g-lg-5 align-items-start">
              <div className="col-lg-4">
                <div className="faq_intro">
                  <h2 className="title fw-700 color_primary fsz-45">الأسئلة الشائعة</h2>
                  {" "}
                  <p className="faq_description">إجابات لأكثر الأسئلة تكرارًا حول الطلب والدفع والتوصيل.</p>
                  {" "}
                  <a href="/contact" className="butn secondary_border_butn">
                    <span>لم تجد إجابتك؟ تواصل معنا</span>
                  </a>
                </div>
              </div>
              {" "}
              <div className="col-lg-8">
                <div className="faq_list">
                  <article className="faq_item active">
                    <button className="faq_question" type="button" aria-expanded="true">
                      <span className="faq_question_text">كيف أتابع حالة طلبي؟</span>
                      {" "}
                      <span className="faq_toggle">
                        <i className="fa-solid fa-minus"></i>
                      </span>
                    </button>
                    {" "}
                    <div className="faq_answer">
                      <div className="faq_answer_inner">
                        <p>
                          من حسابك افتح «طلباتي»، ثم اختر الطلب، وستظهر حالة الطلب الحالية وسجل تحديثاته في صفحة تفاصيل الطلب.
                        </p>
                      </div>
                    </div>
                  </article>
                  {" "}
                  <article className="faq_item">
                    <button className="faq_question" type="button" aria-expanded="false">
                      <span className="faq_question_text">ما طرق الدفع المتاحة؟</span>
                      {" "}
                      <span className="faq_toggle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                    </button>
                    {" "}
                    <div className="faq_answer">
                      <div className="faq_answer_inner">
                        <p>ادفع بمدى أو فيزا أو ماستركارد أو Apple Pay.</p>
                      </div>
                    </div>
                  </article>
                  {" "}
                  <article className="faq_item">
                    <button className="faq_question" type="button" aria-expanded="false">
                      <span className="faq_question_text">كم رسوم التوصيل؟</span>
                      {" "}
                      <span className="faq_toggle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                    </button>
                    {" "}
                    <div className="faq_answer">
                      <div className="faq_answer_inner">
                        <p>تظهر رسوم التوصيل بوضوح قبل تأكيد الطلب.</p>
                      </div>
                    </div>
                  </article>
                  {" "}
                  <article className="faq_item">
                    <button className="faq_question" type="button" aria-expanded="false">
                      <span className="faq_question_text">هل يمكنني اختيار حجم العبوة؟</span>
                      {" "}
                      <span className="faq_toggle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                    </button>
                    {" "}
                    <div className="faq_answer">
                      <div className="faq_answer_inner">
                        <p>
                          تتوفر أحجام متعددة لكل منتج، من العبوة الصغيرة حتى الكميات الكبيرة، حسب الخيارات المتاحة للمنتج.
                        </p>
                      </div>
                    </div>
                  </article>
                  {" "}
                  <article className="faq_item">
                    <button className="faq_question" type="button" aria-expanded="false">
                      <span className="faq_question_text">كيف أستخدم كوبون الخصم؟</span>
                      {" "}
                      <span className="faq_toggle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                    </button>
                    {" "}
                    <div className="faq_answer">
                      <div className="faq_answer_inner">
                        <p>
                          أدخل كود الخصم في الحقل المخصص أثناء إتمام الطلب، ثم طبّقه قبل تأكيد عملية الشراء.
                        </p>
                      </div>
                    </div>
                  </article>
                  {" "}
                  <article className="faq_item">
                    <button className="faq_question" type="button" aria-expanded="false">
                      <span className="faq_question_text">هل يمكنني إلغاء طلبي؟</span>
                      {" "}
                      <span className="faq_toggle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                    </button>
                    {" "}
                    <div className="faq_answer">
                      <div className="faq_answer_inner">
                        <p>
                          يعتمد الإلغاء على حالة الطلب. تواصل مع خدمة العملاء للتحقق من إمكانية إلغائه.
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
