# لوحة تحكم Tariq

نفس نظام Sally: النصوص في Firebase، والصور/الفيديو الجديدة في Cloudflare R2، والموقع على Vercel. اللوحة على /admin.

## Cloudflare (نفس الأكونت ونفس الـ bucket sally-media)
مش محتاج bucket ولا token جديد. الموقعين بيتفصلوا بالـ prefix: Sally=`sally/` وTariq=`tariq/`، وكل واحد له حد 5GB في الكود.
1. R2 ← sally-media ← Settings ← CORS Policy: ضيف رابط موقع Tariq في AllowedOrigins:
```json
[{"AllowedOrigins":["https://sallyelmatboly.vercel.app","https://YOUR-TARIQ-SITE.vercel.app","http://localhost:3000"],"AllowedMethods":["PUT","GET","HEAD"],"AllowedHeaders":["*"],"MaxAgeSeconds":3600}]
```
2. استخدم نفس R2_ACCESS_KEY_ID وR2_SECRET_ACCESS_KEY بتوع Sally.

## Firebase
ممكن نفس مشروع Firebase بتاع Sally: المحتوى بيتخزن في مستند مختلف (CONTENT_DOC=tariq) فمفيش تداخل. نفس الإيميل في ADMIN_EMAILS، أو ضيف إيميل تاني. لو عملت مشروع جديد اتبع نفس خطوات Sally.

## Vercel (مشروع Tariq) ← Environment Variables
انسخ `.env.example`، والقيم المختلفة عن Sally:
- NEXT_PUBLIC_SITE_URL = رابط موقع Tariq
- CONTENT_DOC=tariq
- R2_PREFIX=tariq
- R2_QUOTA_GB=5 ، MAX_VIDEO_MB=100
الباقي (Firebase وR2) نفس قيم Sally. الـ Secret ما يتحطش غير في Vercel.

## ملاحظات
- فيديوهات الـ .mov الحالية في public/videos على Vercel (بتاكل Bandwidth). لو تقيلة جدًا ارفعها من اللوحة بدل ما تحطها في المشروع.
- الأغلفة الفاضية (من w7 لـ w24) هتتلقط تلقائيًا من الفيديو لما ترفعه من اللوحة، أو اعمل لها covers بنفس طريقة PowerShell.
