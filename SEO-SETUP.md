# SEO Setup - مقاولك

## 1. قبل النشر

1. استبدال الدومين الافتراضي `https://mqawlak.sa` بالدومين الحقيقي.
2. مراجعة العنوان والهاتف وساعات العمل.
3. عدم استخدام العنوان كمقر استقبال عملاء إلا إذا كان حقيقيًا ومسموحًا للعملاء بزيارته.
4. اختبار الصفحة على 320 و360 و390 و414 و768 و1024 و1280 و1440px.

## 2. اختبار Structured Data

1. افتحي أداة Schema Markup Validator.
2. اختبري الصفحة بعد النشر.
3. تأكدي أن النوع الرئيسي GeneralContractor.
4. لا تضيفي AggregateRating أو Reviews إلا إذا كانت تقييمات حقيقية ومسموح استخدامها.
5. تأكدي أن بيانات Schema مطابقة لما يظهر للمستخدم.

## 3. Google Search Console

1. إضافة Domain Property.
2. التحقق من الملكية بواسطة DNS TXT Record.
3. اختبار الصفحة بواسطة URL Inspection.
4. اختبار Live URL.
5. التأكد من Status Code 200.
6. إرسال sitemap.xml.
7. طلب الفهرسة مرة واحدة بعد الإطلاق أو تعديل مهم.
8. مراجعة Page Indexing وCore Web Vitals وHTTPS.
9. مراجعة Manual Actions وSecurity Issues.
10. التأكد أن Google اختار Canonical الصحيح.

## 4. Google Tag Manager وGA4 وGoogle Ads

1. إنشاء GTM Container.
2. وضع Container ID داخل `assets/js/tracking.js` عند توفره.
3. إنشاء GA4 Configuration Tag.
4. إنشاء Events: click_call, click_whatsapp, click_request_quote, form_start, form_submit_attempt, generate_lead, form_error, view_map, view_project, faq_open, video_play.
5. إنشاء Google Ads Conversion Tag لـ generate_lead.
6. اختبار الأحداث من Preview Mode.
7. التأكد من عدم إرسال الاسم أو الهاتف أو وصف المشروع إلى Analytics أو Ads.
8. ربط Google Ads بـ GA4.
9. اعتبار generate_lead تحويلًا أساسيًا، وليس Page View.

## 5. Google Business Profile

- توحيد اسم النشاط “مقاولك” دون إضافة كلمات مفتاحية غير رسمية للاسم.
- اختيار التصنيف الأساسي الصحيح للمقاولات.
- إضافة الخدمات الحقيقية فقط.
- إضافة مناطق الخدمة داخل الرياض.
- رفع صور حقيقية للفريق والمعدات والمشروعات.
- إضافة رابط الموقع مع UTM:

```text
https://mqawlak.sa/?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile
```

- طلب تقييمات من عملاء حقيقيين فقط والرد عليها.
- عدم استخدام عنوان افتراضي أو غير مؤهل كمقر.
- توحيد الاسم والعنوان والهاتف NAP في الموقع والخرائط والحسابات.

## 6. Bing Webmaster Tools

1. إضافة الموقع.
2. استيراد بيانات Google Search Console أو التحقق يدويًا.
3. إرسال sitemap.xml.
4. مراجعة Indexing وCrawl Issues.

## 7. Google Ads Landing Page Checklist

- الخدمة والمدينة ظاهرتان في أول Viewport.
- رقم الهاتف واضح.
- CTA واضح.
- سياسة الخصوصية متاحة.
- لا توجد Popups مزعجة أو أصوات تلقائية.
- UTM و gclid يتم حفظها خلال الجلسة وإرسالها في رسالة واتساب.
