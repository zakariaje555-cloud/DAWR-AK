# دورك - نظام قوائم الانتظار الذكي

نظام قوائم انتظار رقمي للمحلات الخدمية في العالم العربي.

## المميزات

- صفحة ويب خفيفة للزبائن (بدون تحميل تطبيق)
- QR Code لكل محل
- لوحة تحكم لصاحب المحل
- إشعارات المتصفح
- تصميم عربي RTL احترافي
- متجاوب مع الجوال

## التقنيات

- Next.js 16 + TypeScript
- Tailwind CSS 4
- Supabase (قاعدة بيانات + Realtime)
- React QR Code
- Lucide Icons
- IBM Plex Arabic Font

## التشغيل

```bash
# 1. ثبت الحزم
npm install

# 2. أنشئ مشروع Supabase مجاني على supabase.com
# 3. نفذ supabase-schema.sql في SQL Editor
# 4. انسخ ملف البيئة وأضف مفاتيح Supabase
cp .env.local.example .env.local

# 5. شغل المشروع
npm run dev
```

افتح http://localhost:3000

## الهيكل

```
src/app/
  page.tsx              - الصفحة الرئيسية (Landing)
  register/page.tsx     - تسجيل محل جديد
  demo/page.tsx         - عرض توضيحي
  q/[shopId]/page.tsx   - صفحة الزبون
  dashboard/[shopId]/   - لوحة تحكم المحل
src/lib/
  supabase.ts           - Supabase client
  types.ts              - TypeScript types
  utils.ts              - Utilities
```

## النشر على Vercel

1. ارفع المشروع على GitHub
2. اربطه بـ Vercel
3. أضف متغيرات البيئة
4. Deploy!

## ملاحظة

النسخة الحالية تعمل بـ localStorage كعرض توضيحي. لتفعيل Supabase، استبدل localStorage بـ Supabase queries.
