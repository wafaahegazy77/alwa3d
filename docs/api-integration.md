# ربط واجهة المتجر

المراجعة مبنية على ملف OpenAPI المرسل وعلى استجابات القراءة العامة للخادم. كل المسارات أدناه نسبية إلى `/api/v1`. الربط يمر عبر خادم Next لحماية مفتاح `secret` وجلسة المستخدم.

## الحساب والجلسة

| المسار | الاستخدام |
| --- | --- |
| `POST auth/register/send-otp` | بدء التسجيل |
| `POST auth/otp/resend` | إعادة إرسال رمز التسجيل |
| `POST auth/register/verify-otp` | تأكيد الحساب وإنشاء الجلسة |
| `POST auth/login` و`POST auth/logout` | الدخول والخروج |
| `POST auth/password/send-otp` و`POST auth/password/verify-otp` و`POST auth/password/reset` | استعادة كلمة المرور |
| `GET/PATCH users/me` | بيانات الحساب وتعديلها |
| `POST users/me/password` | تغيير كلمة المرور |
| `POST users/me/email/send-otp` و`POST users/me/email/verify-otp` | تغيير البريد |

## الكتالوج والمحتوى

| المسار | الاستخدام |
| --- | --- |
| `GET settings` | اسم المتجر وبيانات التواصل وروابط الشبكات وبيانات SEO |
| `GET pages` و`GET pages/{key}` | الفوتر والهيرو والبانر ولماذا الوعد وصفحات من نحن والخصوصية والشروط والأرقام ومراحل التجهيز |
| `GET categories` | التصنيفات وروابطها |
| `GET products` و`GET products/{id}` | قائمة المنتجات وتفاصيلها |
| `GET products/filters` | خيارات التصنيفات والعبوات وحدود السعر |
| `GET products/offers` و`GET products/{id}/similar` | عروض الرئيسية والمنتجات المشابهة |
| `GET/POST products/{id}/reviews` | تقييمات المنتج وإرسال التقييم |
| `GET reviews` | آراء العملاء في الرئيسية |
| `GET faqs` | الأسئلة الشائعة في صفحة التواصل |
| `POST contact-us` و`POST newsletter/subscribe` | التواصل والاشتراك في النشرة |

## السلة والطلب

| المسار | الاستخدام |
| --- | --- |
| `GET cities` و`GET areas` | خيارات العناوين |
| `GET/POST addresses` و`GET addresses/labels` | عرض العناوين وإضافتها وتسمياتها |
| `PATCH/DELETE addresses/{addressId}` و`POST addresses/{addressId}/default` | تعديل العنوان وحذفه وتعيينه افتراضيًا |
| `POST cart/quote` | تسعير سلة الزائر والتحقق من الكوبون |
| `GET/DELETE cart` و`POST cart/items` و`PATCH/DELETE cart/items/{cartId}` | سلة الحساب وتعديلها |
| `POST cart/merge` | دمج سلة الزائر بعد الدخول |
| `GET payment-methods` و`GET checkout/summary` | طرق الدفع وملخص الطلب المتاح للحساب |
| `POST checkout` و`GET checkout/{token}/status` | إنشاء الطلب ومتابعة حالة الدفع |
| `GET orders` و`GET orders/{orderId}` و`POST orders/{orderId}/cancel` | الطلبات والتفاصيل والإلغاء |

## المفضلة والإشعارات

| المسار | الاستخدام |
| --- | --- |
| `GET wishlist` و`POST wishlist/{productId}` | عرض المفضلة وتبديلها |
| `GET notifications` و`GET notifications/unread-count` | القائمة وعدد غير المقروء |
| `POST notifications/{notificationId}/read` و`POST notifications/read-all` | تعليم إشعار أو الكل كمقروء |

## المطلوب من فريق الباك إند أو صاحب المحتوى

- محتوى `about` و`privacy` و`terms` الحالي يحتوي على ملاحظات لاستكمال النصوص. يلزم اعتماد النصوص النهائية وتحديث CMS.
- لا يظهر في عقد المنتج حقل رابط ملف GLB أو ربط نموذج ثلاثي الأبعاد بمعرّف المنتج. عند الرغبة في نماذج لكل منتج، يلزم تحديد الحقل أو المسار وطريقة ربطه.
- يلزم تعطيل `debug.otp` في الإنتاج من الخادم. الواجهة لا تمرر حقل debug في ردود إرسال الرموز.
- تأكيد إعدادات بوابة الدفع وعنوان العودة وسلوك الحالات المعلقة، وتوفير حساب وبيئة اختبار للدفع والـOTP والطلبات. اضبط `ALWAAD_SITE_URL` على عنوان النشر الفعلي.
- روابط الشبكات وبيانات التواصل تعتمد على `settings`. إن كانت فارغة يلزم تعبئتها هناك.

نجاح البناء وفحوص القراءة لا يثبت نجاح الدفع أو إرسال البريد والرسائل فعليًا. هذه تحتاج اختبارًا بحساب وبيئة اختبار معتمدين.
