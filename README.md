# SkillPath — سوق الدورات التعليمية (083)

سوق دورات ثنائي اللغة (العربية RTL والإنجليزية LTR) مع مبدّل لغة محفوظ في localStorage.

## المزايا
- تصفح دورات مع بحث ومرشحات حسب الفئة والمستوى
- تفاصيل دورة كاملة مع الدروس، وملفات مدربين
- تسجيل بنقرة واحدة، ولوحة تعلم مع تقدم وتحديد الدروس كمكتملة، محفوظة في localStorage

## التشغيل
```bash
npm install
npm run dev
npm run build
```
x

## ملاحظة عن البناء في هذه البيئة
- في 2026-11-25 واجهت هذه البيئة خطأ EPERM متقطعا عند كتابة الملفات أثناء `npm install` و`npm run build` (أثّر على كل مشاريع مساحة العمل، وليس هذا المشروع فقط).
- تم التحقق من الكود: `tsc -p tsconfig.app.json --noEmit` و`tsc -p tsconfig.node.json --noEmit` ناجحان، وتحويل Vite ناجح (4561 وحدة).
- البناء النهائي تم عبر إعادة المحاولة مع إعداد Vite في ‎/tmp/vite.config.083.js‎ وVite مشترك في ‎/tmp/node_modules‎، ونجح في المحاولة الخامسة. على جهاز عادٍ يعمل `npm run build` مباشرة.
- `node_modules` هنا رابط رمزي إلى `../079-social-media-analytics-dashboard/node_modules` (نفس الاعتماديات) لأن `npm install` كان يفشل في هذه البيئة؛ `package-lock.json` موجود لمن يريد تثبيتا عاديا.
