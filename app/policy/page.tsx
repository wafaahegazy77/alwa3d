import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "سياسة الخصوصية | الوعد" };

/** Ported from policy.html — markup kept 1:1 for pixel parity. */
export default function PolicyPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">سياسة الخصوصية</span>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="content_pg section bg_light">
          <div className="container">
            <div className="legal_content">
              {" "}
              <section className="legal_hero">
                <div className="legal_hero_content">
                  <span className="legal_eyebrow">
                    <span></span>
                    {" "}خصوصيتك تهمنا
                  </span>
                  {" "}
                  <h1>
                    سياسة{" "}
                    <span>الخصوصية</span>
                  </h1>
                  {" "}
                  <p>توضح سياسة الخصوصية كيفية جمع بياناتك الشخصية واستخدامها وحمايتها عند استخدامك لموقع الوعد وخدماته.</p>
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
              <div className="legal_layout">
                <div className="container">
                  <div className="row">
                    {" "}
                    <div className="col-lg-12">
                      <div className="legal_document">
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
                              نحن في الوعد نحترم خصوصية زوار الموقع وعملائنا، ونسعى إلى حماية البيانات الشخصية التي تتم مشاركتها معنا أثناء استخدام الموقع أو الاستفادة من خدماتنا.
                            </p>
                            {" "}
                            <p>
                              توضح هذه السياسة أنواع البيانات التي قد نجمعها، والأغراض التي نستخدمها من أجلها، وكيفية التعامل معها. باستخدامك للموقع، فإنك تقر باطلاعك على سياسة الخصوصية هذه.
                            </p>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-data">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">02</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">البيانات الشخصية</span>
                              {" "}
                              <h2>البيانات التي نجمعها</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>
                              قد نجمع البيانات التي تقدمها لنا مباشرة عند استخدام الموقع أو إتمام طلب، وقد تشمل بحسب طبيعة الخدمة:
                            </p>
                            {" "}
                            <ul className="legal_list">
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}الاسم وبيانات التواصل، مثل رقم الهاتف والبريد الإلكتروني.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}بيانات الطلبات والعناوين اللازمة للتوصيل عند توفر هذه الخدمة.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}المعلومات التي تقدمها عند التواصل مع خدمة العملاء.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}بعض البيانات التقنية المتعلقة باستخدام الموقع، مثل نوع المتصفح ومعلومات الجهاز.
                              </li>
                            </ul>
                            {" "}
                            <p>
                              يقتصر جمع البيانات على ما يلزم للأغراض الموضحة في هذه السياسة وبحسب الخدمات المستخدمة.
                            </p>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-usage">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">03</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">أغراض المعالجة</span>
                              {" "}
                              <h2>كيفية استخدام البيانات</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>قد نستخدم البيانات التي نجمعها للأغراض التالية:</p>
                            {" "}
                            <ul className="legal_list">
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}معالجة الطلبات ومتابعتها وتقديم الخدمات المطلوبة.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}التواصل معك بشأن الطلبات أو الاستفسارات.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}تحسين أداء الموقع وتجربة المستخدم.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}حماية الموقع والمساعدة في اكتشاف الأنشطة غير المصرح بها.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}الامتثال للالتزامات القانونية والتنظيمية عند انطباقها.
                              </li>
                            </ul>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-sharing">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">04</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">سرية المعلومات</span>
                              {" "}
                              <h2>مشاركة البيانات</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>
                              لا نشارك بياناتك الشخصية مع أطراف أخرى إلا عند وجود حاجة مرتبطة بتقديم الخدمة، أو موافقتك عند لزومها، أو وجود التزام قانوني يقتضي ذلك.
                            </p>
                            {" "}
                            <p>وقد تشمل حالات المشاركة، بحسب الخدمة المستخدمة:</p>
                            {" "}
                            <ul className="legal_list">
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}الجهات التي تساعد في تنفيذ الطلبات أو تقديم خدمات التوصيل.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}مزودي خدمات الدفع عند استخدام وسائل الدفع الإلكتروني.
                              </li>
                              {" "}
                              <li>
                                <i className="legal_list_icon fa-solid fa-check"></i>
                                {" "}الجهات المختصة عندما يكون الإفصاح مطلوبًا بموجب القانون.
                              </li>
                            </ul>
                            {" "}
                            <p>
                              نتوقع من الجهات التي تتعامل مع البيانات نيابة عنا استخدامها في حدود الغرض المطلوب وبما يتناسب مع التزامات حماية البيانات.
                            </p>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-security">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">05</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">حماية المعلومات</span>
                              {" "}
                              <h2>حماية البيانات</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>
                              نتخذ تدابير تنظيمية وتقنية مناسبة للمساعدة في حماية البيانات الشخصية من الوصول أو الاستخدام أو التغيير أو الإفصاح غير المصرح به.
                            </p>
                            {" "}
                            <p>
                              ومع ذلك، لا يمكن ضمان أمان نقل البيانات عبر الإنترنت أو تخزينها بصورة مطلقة. لذلك ننصح بالحفاظ على سرية بياناتك وعدم مشاركة أي معلومات حساسة عبر قنوات غير موثوقة.
                            </p>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-cookies">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">06</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">تجربة التصفح</span>
                              {" "}
                              <h2>ملفات تعريف الارتباط</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>
                              قد يستخدم الموقع ملفات تعريف الارتباط (Cookies) أو تقنيات مشابهة للمساعدة في تشغيل الموقع وتذكر بعض التفضيلات وفهم كيفية استخدامه.
                            </p>
                            {" "}
                            <p>
                              يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات المتصفح، مع العلم أن تعطيل بعض الملفات قد يؤثر في عمل بعض وظائف الموقع.
                            </p>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-rights">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">07</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">بياناتك ملكك</span>
                              {" "}
                              <h2>حقوق المستخدم</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>
                              بحسب القوانين المعمول بها، قد يكون لك الحق في طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو تحديثها أو طلب حذفها، وكذلك الاعتراض على بعض أوجه استخدامها أو سحب الموافقة عندما يكون ذلك منطبقًا.
                            </p>
                            {" "}
                            <p>
                              قد نحتاج إلى التحقق من هويتك قبل تنفيذ الطلب، وقد نحتفظ ببعض البيانات عندما يكون ذلك مطلوبًا قانونيًا أو ضروريًا لتسوية النزاعات أو تنفيذ الالتزامات.
                            </p>
                          </div>
                        </section>
                        {" "}
                        <section className="legal_section" id="legal-contact">
                          <div className="legal_section_heading">
                            <span className="legal_section_number">08</span>
                            {" "}
                            <div>
                              <span className="legal_section_kicker">نحن هنا للمساعدة</span>
                              {" "}
                              <h2>التواصل والتحديثات</h2>
                            </div>
                          </div>
                          {" "}
                          <div className="legal_section_body">
                            <p>
                              إذا كان لديك أي استفسار أو طلب يتعلق ببياناتك الشخصية أو بسياسة الخصوصية، يمكنك التواصل معنا من خلال بيانات الاتصال الموضحة في صفحة التواصل بالموقع.
                            </p>
                            {" "}
                            <div className="legal_callout">
                              <div className="legal_callout_icon">
                                <i className="fa-solid fa-shield-halved"></i>
                              </div>
                              {" "}
                              <p>
                                قد نقوم بتحديث سياسة الخصوصية من وقت لآخر لمواكبة التغييرات في خدماتنا أو المتطلبات القانونية. سيتم نشر النسخة المحدثة على هذه الصفحة مع تعديل تاريخ آخر تحديث.
                              </p>
                            </div>
                          </div>
                        </section>
                        {" "}
                        <div className="legal_document_footer">
                          <i className="fa-solid fa-lock"></i>
                          {" "}
                          <p>شكرًا لثقتك في الوعد.</p>
                        </div>
                      </div>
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
