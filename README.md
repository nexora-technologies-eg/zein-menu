# منيو ولوحة تحكم مطعم زين

- **رابط المنيو:** `/` (أو `index.html`)
- **رابط لوحة التحكم:** `/admin.html`

## خطوات الرفع على Cloudflare Pages (مرتبط بـ GitHub)

1. ارفع جميع الملفات الموجودة في هذا المجلد (بما فيها `admin.html` ومجلد `functions/`) إلى مستودع GitHub الخاص بمنيو مطعم زين.
2. ادخل على **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. اختر مستودع منيو مطعم زين على GitHub، واترك إعدادات البناء فارغة (Static site / لا يوجد Build command، و Output directory = `/` أو فارغ).
4. بعد إنشاء المشروع، اذهب إلى **Storage & Databases → KV → Create a namespace** وأنشئ مساحة باسم مثلاً `ZEIN_MENU_KV`.
5. ارجع لمشروع Cloudflare Pages → **Settings → Bindings → Add → KV namespace**:
   - **Variable name:** `MENU_KV` (بالحروف الكبيرة تماماً كما هو)
   - **KV namespace:** اختر `ZEIN_MENU_KV`
6. اذهب إلى **Settings → Variables and Secrets → Add**:
   - **Type:** `Secret`
   - **Variable name:** `ADMIN_PASSWORD`
   - **Value:** كلمة المرور المبدئية التي تريدها للدخول أول مرة
7. اعمل **Retry deployment** (أو ادفع تعديل جديد على GitHub) حتى تُطبَّق الـ Binding والـ Secret.

بعدها سيصبح لديك:
- رابط المنيو المباشر: `https://<project-name>.pages.dev/`
- رابط لوحة التحكم: `https://<project-name>.pages.dev/admin.html`

ويمكن للأدمن تغيير كلمة المرور في أي وقت من داخل لوحة التحكم عبر تبويب **الهوية والواتساب والأمان ← تغيير كلمة مرور لوحة التحكم**. تُحفظ كلمة المرور مشفرة بـ SHA-256 داخل `MENU_KV` ولا تظهر في الكود إطلاقاً.
