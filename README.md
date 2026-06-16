# مقاولك - Production Ready Landing Page

صفحة هبوط عربية RTL لشركة مقاولات عامة في الرياض، مبنية بـ HTML5 وCSS3 وVanilla JavaScript فقط، ومجهزة للنشر على Netlify.

## التشغيل المحلي

```bash
python -m http.server 8000
```

ثم افتح:

```text
http://localhost:8000
```

## ما تم تنفيذه

- تصميم Corporate Minimal مناسب لشركة مقاولات.
- Scroll-driven slider لقسم نماذج التنفيذ بنفس فكرة السرد البصري.
- Loader هندسي خفيف لا ينتظر مدة وهمية طويلة.
- نموذج طلب معاينة يفتح واتساب برسالة تحتوي بيانات العميل مباشرة.
- حفظ UTM و gclid أثناء الجلسة وإضافتها لرسالة واتساب دون تخزين بيانات شخصية في Local Storage.
- صفحات: privacy.html، terms.html، thank-you.html، 404.html.
- ملفات SEO: robots.txt، sitemap.xml، site.webmanifest، SEO-SETUP.md.
- Security Headers و Cache Headers داخل netlify.toml.
- خريطة Google لا تُحمّل إلا بعد الضغط لتحسين الأداء.

## رابط الإعلان المقترح

استخدم رابط الصفحة الرئيسية مع UTM، مثال:

```text
https://mqawlak.sa/?utm_source=google&utm_medium=cpc&utm_campaign=riyadh_contracting_search
```

## قبل النشر

- استبدلي `https://mqawlak.sa` بالدومين الحقيقي داخل `index.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `netlify.toml`, و `data/site-config.json`.
- تأكدي أن العنوان فعلي ومسموح للعملاء بزيارته قبل إضافته كعنوان مقر في Schema.
- النصوص القانونية في privacy.html و terms.html تحتاج مراجعة صاحب النشاط أو مختص قانوني.
- أضيفي GTM/GA4 IDs الحقيقية داخل `assets/js/tracking.js` فقط عند توفرها.

## تقرير التسليم المختصر

### المشكلات السابقة
- الفورم كان يعتمد على إرسال تقليدي ولا يحول البيانات مباشرة إلى واتساب.
- الخريطة كانت تُحمّل iframe مبكرًا.
- لم تكن توجد صفحات قانونية وشكر و404.
- لم تكن توجد وثيقة SEO Setup كاملة.

### تحسينات السرعة
- تأخير تحميل Google Maps إلى حين طلب المستخدم.
- Loader بزمن قصير مرتبط بجاهزية الواجهة.
- صور WebP مستخدمة في أقسام الصفحة.
- JavaScript باستخدام defer.

### تحسينات SEO وLocal SEO
- Title وMeta Description مناسبين لنية بحث “شركة مقاولات عامة بالرياض”.
- Schema من نوع GeneralContractor ببيانات مؤكدة فقط.
- Sitemap وRobots وCanonical وSocial Preview.
- قسم مناطق خدمة وأسئلة شائعة دون حشو كلمات مفتاحية.

### تحسينات Conversion Rate
- CTA واضح لواتساب والاتصال.
- نموذج مختصر يجهز رسالة واتساب كاملة.
- أزرار تواصل ثابتة.
- خريطة واتجاهات.

### اختبارات تمت داخل البيئة
- فحص وجود الملفات الأساسية.
- فحص روابط الصور والفيديو والـ CSS والـ JS المحلية.
- فحص عدم وجود Duplicate IDs عبر سكريبت بسيط.
- فحص Syntax للـ JavaScript بواسطة Node.

### اختبارات تحتاج بعد النشر
- Lighthouse Mobile فعلي من Chrome.
- Rich Results / Schema Validator.
- Google Search Console Live URL.
- اختبار Netlify Headers بعد النشر.
- اختبار واتساب من جهاز حقيقي iPhone/Android.
