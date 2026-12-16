import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "المنتجات | الوعد" };

/** Ported from products.html — markup kept 1:1 for pixel parity. */
export default function ProductsPage() {
  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="#" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">المنتجات</span>
            </div>
            {" "}
            <h2 className="fw-bold fsz-35 color_primary mb-0 mt-3">تسوق منتجاتنا</h2>
          </div>
        </section>
        {" "}
        {" "}
        <section className="products_pg productsCards_sec section bg_light">
          <div className="container">
            <div className="row">
              <div className="col-lg-3">
                <div className="filter_box">
                  <form className="product_filter" id="productFilter">
                    {" "}
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title d-flex justify-content-between mb-0 w-100 fsz-18">
                          <span>التصنيفات</span>
                          {" "}
                          <i className="fa-light fa-grid-2"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content">
                        <div className="filter_category">
                          <div className="filter_option">
                            <input type="checkbox" id="cat-spices" name="category" defaultValue="spices" />
                            {" "}
                            <label htmlFor="cat-spices">البهارات</label>
                            {" "}
                            <span className="filter_count">9</span>
                          </div>
                          {" "}
                          <div className="filter_subcategories">
                            <div className="filter_option">
                              <input type="checkbox" id="cat-ground" name="subcategory" defaultValue="ground-spices" />
                              {" "}
                              <label htmlFor="cat-ground">بهارات مطحونة</label>
                              {" "}
                              <span className="filter_count">5</span>
                            </div>
                            {" "}
                            <div className="filter_option">
                              <input type="checkbox" id="cat-whole" name="subcategory" defaultValue="whole-spices" />
                              {" "}
                              <label htmlFor="cat-whole">بهارات حب</label>
                              {" "}
                              <span className="filter_count">4</span>
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="filter_category">
                          <div className="filter_option">
                            <input type="checkbox" id="cat-herbs" name="category" defaultValue="herbs" />
                            {" "}
                            <label htmlFor="cat-herbs">الأعشاب</label>
                            {" "}
                            <span className="filter_count">4</span>
                          </div>
                          {" "}
                          <div className="filter_subcategories">
                            <div className="filter_option">
                              <input type="checkbox" id="cat-medicinal" name="subcategory" defaultValue="medicinal-herbs" />
                              {" "}
                              <label htmlFor="cat-medicinal">أعشاب طبية</label>
                              {" "}
                              <span className="filter_count">3</span>
                            </div>
                            {" "}
                            <div className="filter_option">
                              <input type="checkbox" id="cat-tea" name="subcategory" defaultValue="tea-herbs" />
                              {" "}
                              <label htmlFor="cat-tea">أعشاب شاي</label>
                              {" "}
                              <span className="filter_count">1</span>
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="filter_category">
                          <div className="filter_option">
                            <input type="checkbox" id="cat-grains" name="category" defaultValue="grains" />
                            {" "}
                            <label htmlFor="cat-grains">الحبوب</label>
                            {" "}
                            <span className="filter_count">3</span>
                          </div>
                          {" "}
                          <div className="filter_subcategories">
                            <div className="filter_option">
                              <input type="checkbox" id="cat-legumes" name="subcategory" defaultValue="legumes" />
                              {" "}
                              <label htmlFor="cat-legumes">بقوليات</label>
                              {" "}
                              <span className="filter_count">2</span>
                            </div>
                            {" "}
                            <div className="filter_option">
                              <input type="checkbox" id="cat-whole-grains" name="subcategory" defaultValue="whole-grains" />
                              {" "}
                              <label htmlFor="cat-whole-grains">حبوب كاملة</label>
                              {" "}
                              <span className="filter_count">1</span>
                            </div>
                          </div>
                        </div>
                        {" "}
                        <div className="filter_category">
                          <div className="filter_option">
                            <input type="checkbox" id="cat-seeds" name="category" defaultValue="seeds" />
                            {" "}
                            <label htmlFor="cat-seeds">البذور</label>
                            {" "}
                            <span className="filter_count">4</span>
                          </div>
                          {" "}
                          <div className="filter_subcategories">
                            <div className="filter_option">
                              <input type="checkbox" id="cat-plant-seeds" name="subcategory" defaultValue="plant-seeds" />
                              {" "}
                              <label htmlFor="cat-plant-seeds">بذور للزراعة</label>
                              {" "}
                              <span className="filter_count">3</span>
                            </div>
                            {" "}
                            <div className="filter_option">
                              <input type="checkbox" id="cat-food-seeds" name="subcategory" defaultValue="food-seeds" />
                              {" "}
                              <label htmlFor="cat-food-seeds">بذور غذائية</label>
                              {" "}
                              <span className="filter_count">1</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title mb-0">
                          <span>العبوة</span>
                          {" "}
                          <i className="fa-light fa-box-open"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content mb-4">
                        <div className="package_options">
                          <label className="package_option">
                            <input type="checkbox" name="size" defaultValue="50" />
                            {" "}
                            <span>50 جم</span>
                          </label>
                          {" "}
                          <label className="package_option">
                            <input type="checkbox" name="size" defaultValue="100" />
                            {" "}
                            <span>100 جم</span>
                          </label>
                          {" "}
                          <label className="package_option">
                            <input type="checkbox" name="size" defaultValue="250" />
                            {" "}
                            <span>250 جم</span>
                          </label>
                          {" "}
                          <label className="package_option">
                            <input type="checkbox" name="size" defaultValue="500" />
                            {" "}
                            <span>500 جم</span>
                          </label>
                          {" "}
                          <label className="package_option">
                            <input type="checkbox" name="size" defaultValue="1000" />
                            {" "}
                            <span>1 كجم</span>
                          </label>
                          {" "}
                          <label className="package_option">
                            <input type="checkbox" name="size" defaultValue="5000" />
                            {" "}
                            <span>5 كجم</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title mb-0">
                          <span>السعر (ر.س)</span>
                          {" "}
                          <i className="fa-light fa-coins"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content">
                        <div className="row g-2 price_inputs align-items-center">
                          <div className="col-5">
                            <input type="text" className="form-control" id="priceMin" placeholder="من" aria-label="أقل سعر" />
                          </div>
                          {" "}
                          <span className="col-lg-1 text-center fw-bold">-</span>
                          {" "}
                          <div className="col-5">
                            <input type="text" className="form-control" id="priceMax" placeholder="إلى" aria-label="أعلى سعر" />
                          </div>
                        </div>
                        {" "}
                        <p className="price_hint mb-0 fsz-12">حدد السعر الأدنى والأعلى للمنتجات</p>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title mb-0">
                          <span>التقييم</span>
                          {" "}
                          <i className="fa-light fa-users"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content">
                        <label className="rating_option" htmlFor="rating4">
                          <input type="radio" id="rating4" name="rating" defaultValue="4" />
                          {" "}
                          <span className="rating_text">4 فأكثر</span>
                          {" "}
                          <span className="rating_stars" aria-label="4 نجوم">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                          </span>
                        </label>
                        {" "}
                        <label className="rating_option" htmlFor="rating3">
                          <input type="radio" id="rating3" name="rating" defaultValue="3" />
                          {" "}
                          <span className="rating_text">3 فأكثر</span>
                          {" "}
                          <span className="rating_stars" aria-label="3 نجوم">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                          </span>
                        </label>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_discount pt-4 mt-0 border-top">
                      <input type="checkbox" id="discountOnly" name="discount" defaultValue="1" />
                      {" "}
                      <label htmlFor="discountOnly" className="fsz-15">عليه خصم</label>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_actions mt-4">
                      <button type="reset" className="butn primary_butn w-100">
                        <i className="fa-light fa-rotate-left me-1"></i>
                        {" "}مسح الفلاتر
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              {" "}
              <div className="col-lg-9 ps-lg-5">
                {" "}
                <div className="filter_row mb-4">
                  <div className="row align-items-center justify-content-between">
                    <div className="col-lg-4">
                      <h6 className="mb-0">
                        عرض{" "}
                        <b>9</b>
                        {" "}من 20 منتج
                      </h6>
                    </div>
                    {" "}
                    <div className="col-lg-3">
                      <form>
                        <div className="form-group">
                          <select className="form-control form-select radius-25 th-40 border-wh-2">
                            <option>الأحدث</option>
                            {" "}
                            <option>الاكثر مبيعا</option>
                            {" "}
                            <option>السعر من الاقل للاعلى</option>
                            {" "}
                            <option>السعر من الاعلى للاقل</option>
                            {" "}
                            <option>الاعلى تقييما</option>
                          </select>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                {" "}
                {" "}
                <div className="selected_filters d-flex flex-wrap align-items-center gap-2 mt-3" id="selectedFilters" aria-label="الفلاتر المختارة" aria-live="polite"></div>
                {" "}
                {" "}
                <div className="row">
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                  <div className="col-lg-4">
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
                </div>
                {" "}
                <nav className="products_pagination" aria-label="Pagination">
                  <ul className="pagination justify-content-center align-items-center mb-0">
                    <li className="page-item">
                      <a className="page-link" href="#" aria-label="Previous">
                        <i className="fa-light fa-chevron-right"></i>
                      </a>
                    </li>
                    {" "}
                    <li className="page-item active">
                      <a className="page-link" href="#">1</a>
                    </li>
                    {" "}
                    <li className="page-item" aria-current="page">
                      <a className="page-link" href="#">2</a>
                    </li>
                    {" "}
                    <li className="page-item">
                      <a className="page-link" href="#">3</a>
                    </li>
                    {" "}
                    <li className="page-item">
                      <span className="page-link pagination_dots">...</span>
                    </li>
                    {" "}
                    <li className="page-item">
                      <a className="page-link" href="#">10</a>
                    </li>
                    {" "}
                    <li className="page-item">
                      <a className="page-link" href="#" aria-label="Next">
                        <i className="fa-light fa-chevron-left"></i>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
