# ZIT DIESEL® — صفحة البطاقة الرقمية

صفحة بسيطة بالعربية فقط: غلاف، شعار، تعريف قصير، أرقام الهاتف، روابط التواصل، وفروع مع خرائط Google.

**النسخة المنشورة:** https://djabercoder-creator.github.io/zit-diesel/

## الملفات

```
index.html              بنية الصفحة
assets/css/styles.css   التصميم
assets/js/config.js     ← كل المحتوى القابل للتعديل
assets/js/app.js        التشغيل
assets/img/logo.png     الشعار (يُستعمل كما هو)
assets/img/cover.jpg    غلاف أعلى الصفحة
assets/img/og.jpg       صورة المشاركة على الشبكات
```

## التعديل

كل المحتوى في `assets/js/config.js`، دون الحاجة لمس HTML أو CSS.

- **رقم هاتف أو فرع:** عدّل `branches` (`phone` و`phoneDisplay`). أضف فرعًا بنسخ كتلة كاملة.
- **الخرائط:** `mapsQuery` هو نص البحث في Google Maps. عند معرفة العنوان الدقيق أو الإحداثيات، استبدله (مثال: `"36.7076,3.1725"`). يمكن أيضًا تعديل `mapsUrl` و`directionsUrl`.
- **الروابط:** عدّل `socials`. لإخفاء رابط اجعل `enabled: false` (لينكدإن مخفي حاليًا).
- **الشعار:** استبدل `assets/img/logo.png` بنفس الاسم.
- **غلاف الصفحة:** استبدل `assets/img/cover.jpg` (و`cover-900.jpg` للهواتف) أو عدّل `cover` في `config.js`.
- **النصوص:** `brand` (الاسم، الشعار النصي، الوصف) و`ui` (عناوين الأقسام والأزرار).
- **اللون الأصفر:** `theme.accent`.
- **رابط الموقع:** `siteUrl` (يُستعمل في SEO والروابط).

## النشر

الصفحة منشورة عبر **GitHub Pages** من المستودع:
https://github.com/djabercoder-creator/zit-diesel

كل `git push` إلى فرع `main` يعيد النشر تلقائيًا خلال دقيقة تقريبًا. الإعدادات: `Settings → Pages → Deploy from a branch → main / (root)`.

يمكن أيضًا رفع الملفات كما هي إلى أي استضافة ثابتة أخرى (Netlify، Cloudflare Pages…). لا يوجد خادم أو قاعدة بيانات. لتشغيل نسخة محلية:

```bash
npx serve .
```

ملاحظة: خرائط Google مدمجة مباشرة في الصفحة، ويمكن تكبيرها وتصغيرها وسحبها بالفأرة أو باللمس. تُحمَّل بعد بقية المحتوى بفضل `loading="lazy"`.

## تحديث الخريطة

إن ظهرت الخريطة على المكان الخطأ، عدّل `mapsQuery` في `config.js` (مثال: `"ZIT DIESEL Tamanrasset Tahaggart"` أو الإحداثيات `"22.7850,5.5228"`).
