/** Footer, identical on every page of the supplied HTML. */
export default function SiteFooter() {
  return (
    <footer className="footer section pb-4">
      <div className="container">
        <div className="row justify-content-between">
          {" "}
          <div className="col-lg-3 col-md-6">
            <div className="footer_info">
              <a href="/" className="footer_logo">
                <img src="/images/logo.svg" alt="Al Waad" />
              </a>
              {" "}
              <p className="footer_desc fsz-15">
                متخصص في الأعشاب والبهارات والحبوب والبذور، بعبوات متعددة تناسب البيت والاستخدام التجاري.
              </p>
              {" "}
              <div className="footer_social">
                <a href="#" aria-label="Facebook">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                {" "}
                <a href="#" aria-label="TikTok">
                  <i className="fa-brands fa-tiktok"></i>
                </a>
                {" "}
                <a href="#" aria-label="Instagram">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                {" "}
                <a href="#" aria-label="X">
                  <i className="fa-brands fa-x-twitter"></i>
                </a>
              </div>
            </div>
          </div>
          {" "}
          {" "}
          <div className="col-lg-2 col-md-4 col-6">
            <div className="footer_links">
              <h6 className="footer_title">روابط سريعة</h6>
              {" "}
              <ul>
                <li>
                  <a href="/about">من نحن</a>
                </li>
                {" "}
                <li>
                  <a href="/products">المنتجات</a>
                </li>
                {" "}
                <li>
                  <a href="/contact">تواصل معنا</a>
                </li>
              </ul>
            </div>
          </div>
          {" "}
          {" "}
          <div className="col-lg-2 col-md-4 col-6">
            <div className="footer_links">
              <h6 className="footer_title">السياسات</h6>
              {" "}
              <ul>
                <li>
                  <a href="/policy">سياسة الخصوصية</a>
                </li>
                {" "}
                <li>
                  <a href="/terms">الشروط والأحكام</a>
                </li>
              </ul>
            </div>
          </div>
          {" "}
          {" "}
          <div className="col-lg-3 col-md-4">
            <div className="footer_links footer_contact">
              <h6 className="footer_title">تواصل معنا</h6>
              {" "}
              <ul>
                <li>
                  <a href="tel:05XXXXXXXX">
                    <i className="fa-solid fa-phone"></i>
                    {" "}
                    <span>05XXXXXXXX</span>
                  </a>
                </li>
                {" "}
                <li>
                  <a href="mailto:info@example.com">
                    <i className="fa-regular fa-envelope"></i>
                    {" "}
                    <span>info@example.com</span>
                  </a>
                </li>
                {" "}
                <li>
                  <a href="/contact">
                    <i className="fa-solid fa-location-dot"></i>
                    {" "}
                    <span>[عنوان الشركة]</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {" "}
        <div className="footer_bottom mt-5">
          <div className="row">
            <div className="col-md-6">
              <p>© 2026 شركة الوعد التجارية المتخصصة. جميع الحقوق محفوظة.</p>
            </div>
            {" "}
            <div className="col-md-6">
              <p className="text-end">
                تصميم وبرمجة{" "}
                <a href="https://inspire.com.sa/" target="_blank">
                  <img src="/images/inspire_logo.png" className="mx-1" style={{height: "16px", objectFit: "contain"}} alt="" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
