import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "الشروط والأحكام | الوعد" };

/** Ported from terms.html — markup kept 1:1 for pixel parity. */
export default function TermsPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">الشروط والأحكام</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="content_pg section bg_light pt-4">
          <div className="container">
            <div className="legal_content">
              {" "}
              <section className="legal_hero">
                <div className="legal_hero_content">
                  <span className="legal_eyebrow">
                    <span></span>
                    {" "}معلومات وسياسات المتجر
                  </span>
                  {" "}
                  <h1>
                    الشروط{" "}
                    <span>والأحكام</span>
                  </h1>
                  {" "}
                  <p>
                    نؤمن أن تجربة التسوق الجيدة تبدأ بالوضوح والثقة. توضح هذه الصفحة القواعد العامة لاستخدام متجر الوعد وإتمام الطلبات والاستفادة من خدماتنا.
                  </p>
                  {" "}
                  <div className="legal_meta">
                    <span>
                      <i className="fa-light fa-calendar-days"></i>
                      {" "}آخر تحديث:
                    </span>
                    {" "}
                    <time dateTime="2026-10-21">21 أكتوبر 2026</time>
                  </div>
                </div>
                {" "}
                <div className="legal_hero_visual" aria-hidden="true">
                  <div className="legal_visual_shape legal_visual_shape_one"></div>
                  {" "}
                  <div className="legal_visual_shape legal_visual_shape_two"></div>
                  {" "}
                  <div className="legal_visual_card">
                    <span className="legal_visual_icon">
                      <i className="fa-light fa-scale-balanced"></i>
                    </span>
                    {" "}
                    <span className="legal_visual_caption">الوعد</span>
                    {" "}
                    <strong>وضوح في التعامل، وثقة في كل طلب.</strong>
                    {" "}
                    <span className="legal_visual_line"></span>
                    {" "}
                    <span className="legal_visual_line short"></span>
                  </div>
                  {" "}
                </div>
              </section>
              {" "}
              {" "}
              <div className="row g-4 legal_layout">
                {" "}
                <div className="col-lg-12">
                  <main className="legal_document">
                    {" "}
                    <section className="legal_section" id="legal-intro">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">01</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">مرحبًا بك</span>
                          {" "}
                          <h2>مقدمة</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          أهلًا بك في متجر الوعد. تنظم هذه الشروط استخدامك للمتجر والخدمات المتاحة من خلاله، بما في ذلك تصفح المنتجات وطلبها وإتمام عمليات الشراء.
                        </p>
                        {" "}
                        <p>
                          يُرجى قراءة البنود التالية بعناية قبل استخدام المتجر. عند إتمام عملية شراء، فإنك تقر باطلاعك على الشروط ذات الصلة، مع مراعاة الحقوق المقررة لك بموجب الأنظمة المعمول بها.
                        </p>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-eligibility">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">02</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">استخدام مسؤول</span>
                          {" "}
                          <h2>استخدام المتجر</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>عند استخدام المتجر، يُرجى الالتزام بما يلي:</p>
                        {" "}
                        <ul className="legal_list">
                          <li>
                            <span className="legal_list_icon">
                              <i className="fa-light fa-check"></i>
                            </span>
                            {" "}تقديم بيانات صحيحة ومحدثة عند إنشاء الحساب أو إتمام الطلب.
                          </li>
                          {" "}
                          <li>
                            <span className="legal_list_icon">
                              <i className="fa-light fa-check"></i>
                            </span>
                            {" "}المحافظة على سرية بيانات الدخول الخاصة بك وعدم إساءة استخدام حسابات الآخرين.
                          </li>
                          {" "}
                          <li>
                            <span className="legal_list_icon">
                              <i className="fa-light fa-check"></i>
                            </span>
                            {" "}عدم استخدام المتجر بطريقة مخالفة للأنظمة أو تؤثر على أمنه أو على تجربة المستخدمين.
                          </li>
                        </ul>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-products">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">03</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">قبل الشراء</span>
                          {" "}
                          <h2>المنتجات والأسعار</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          نحرص على عرض المنتجات وصورها وأوصافها وأسعارها بصورة واضحة، وقد توجد اختلافات بسيطة في المظهر نتيجة الإضاءة أو إعدادات الشاشة.
                        </p>
                        {" "}
                        <p>
                          تُعرض الأسعار والعملة ورسوم الشحن وفق المعلومات الموضحة في المتجر. ويُرجى مراجعة ملخص الطلب قبل تأكيد عملية الشراء للتأكد من الكميات والأسعار والإجمالي.
                        </p>
                        {" "}
                        <div className="legal_callout">
                          <span className="legal_callout_icon">
                            <i className="fa-light fa-circle-info"></i>
                          </span>
                          {" "}
                          <p>
                            يعتمد السعر النهائي على المعلومات المعروضة عند إتمام الطلب، مع مراعاة أي تصحيح أو معالجة لازمة للأخطاء وفق الأنظمة المعمول بها.
                          </p>
                        </div>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-orders">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">04</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">إتمام الشراء</span>
                          {" "}
                          <h2>الطلبات والدفع</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          بعد إرسال طلبك، ستظهر لك المعلومات المتاحة لتأكيده ومتابعة حالته. وقد يتطلب تنفيذ الطلب التحقق من البيانات أو توفر المنتجات.
                        </p>
                        {" "}
                        <ul className="legal_list">
                          <li>
                            <span className="legal_list_icon">
                              <i className="fa-light fa-check"></i>
                            </span>
                            {" "}تأكد من صحة عنوان التوصيل ورقم التواصل قبل تأكيد الطلب.
                          </li>
                          {" "}
                          <li>
                            <span className="legal_list_icon">
                              <i className="fa-light fa-check"></i>
                            </span>
                            {" "}استخدم وسيلة الدفع المتاحة والمختارة عند إتمام عملية الشراء.
                          </li>
                          {" "}
                          <li>
                            <span className="legal_list_icon">
                              <i className="fa-light fa-check"></i>
                            </span>
                            {" "}احتفظ برقم الطلب للرجوع إليه عند المتابعة أو التواصل مع خدمة العملاء.
                          </li>
                        </ul>
                        {" "}
                        <p>
                          تخضع حالات قبول الطلب أو تعذّر تنفيذه وإجراءات معالجة المدفوعات للسياسات المعلنة والأنظمة ذات الصلة.
                        </p>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-delivery">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">05</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">حتى بابك</span>
                          {" "}
                          <h2>الشحن والتوصيل</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          تُحدد رسوم الشحن والمدة المتوقعة للتوصيل وفق العنوان المختار وشروط الخدمة المعروضة أثناء إتمام الطلب.
                        </p>
                        {" "}
                        <p>
                          قد تتأثر مواعيد التوصيل بعوامل خارجة عن السيطرة، مثل ظروف شركات الشحن أو العناوين غير المكتملة أو الظروف الاستثنائية. سنعتمد المعلومات المتاحة في الطلب لتوضيح حالته عند المتابعة.
                        </p>
                        {" "}
                        <div className="legal_callout">
                          <span className="legal_callout_icon">
                            <i className="fa-light fa-truck-fast"></i>
                          </span>
                          {" "}
                          <p>
                            يُرجى التأكد من كتابة العنوان ورقم الهاتف بشكل صحيح لتسهيل عملية التوصيل.
                          </p>
                        </div>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-cancellation">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">06</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">ما بعد الطلب</span>
                          {" "}
                          <h2>الإلغاء والاسترجاع والاسترداد</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          تختلف إمكانية إلغاء الطلب أو إرجاع المنتجات واسترداد المبالغ بحسب حالة الطلب ونوع المنتج والسياسة المعتمدة والأنظمة ذات الصلة.
                        </p>
                        {" "}
                        <p>
                          قبل تقديم طلب الإلغاء أو الاسترجاع، يُرجى مراجعة سياسة الاسترجاع والاسترداد المنشورة في المتجر، أو التواصل مع خدمة العملاء لمعرفة الإجراء المناسب لحالتك.
                        </p>
                        {" "}
                        <p>
                          لا يُقصد بهذه الشروط الانتقاص من أي حقوق للمستهلك مقررة بموجب الأنظمة المعمول بها.
                        </p>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-responsibility">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">07</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">حقوق والتزامات</span>
                          {" "}
                          <h2>المسؤولية</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          نعمل على توفير معلومات واضحة وتجربة استخدام مستقرة، مع الحرص على تحديث بيانات المنتجات والخدمات متى أمكن.
                        </p>
                        {" "}
                        <p>
                          يتحمل المستخدم مسؤولية مراجعة بيانات الطلب التي يدخلها بنفسه، وإبلاغ المتجر عند اكتشاف خطأ أو مشكلة. وتُفسر هذه البنود بما لا يتعارض مع الحقوق والالتزامات المقررة نظامًا.
                        </p>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <section className="legal_section" id="legal-changes">
                      <div className="legal_section_heading">
                        <span className="legal_section_number">08</span>
                        {" "}
                        <div>
                          <span className="legal_section_kicker">نحن هنا للمساعدة</span>
                          {" "}
                          <h2>تعديل الشروط والتواصل</h2>
                        </div>
                      </div>
                      {" "}
                      <div className="legal_section_body">
                        <p>
                          قد يتم تحديث هذه الشروط عند الحاجة. ستُعرض النسخة المحدثة في هذه الصفحة مع تاريخ التحديث، ويُرجى مراجعتها دوريًا.
                        </p>
                        {" "}
                        <p>
                          إذا كان لديك استفسار حول الطلب أو أحد البنود، يمكنك التواصل معنا عبر قنوات التواصل الرسمية المنشورة في المتجر.
                        </p>
                      </div>
                    </section>
                    {" "}
                    {" "}
                    <div className="legal_document_footer">
                      <span className="legal_document_footer_icon">
                        <i className="fa-light fa-shield-check"></i>
                      </span>
                      {" "}
                      <p>
                        شكرًا لاختيارك الوعد. نسعى لتقديم تجربة تسوق واضحة وموثوقة في كل خطوة.
                      </p>
                    </div>
                  </main>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
