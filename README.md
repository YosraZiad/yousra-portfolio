# Portfolio - يسرا زياد

Landing Page احترافية تفاعلية باستخدام React.js مع تأثيرات حركية سلسة وتصميم حديث.

## المميزات

- 🎨 **Animations سلسة** - تأثيرات حركية باستخدام Framer Motion
- 📱 **Responsive Design** - تصميم متجاوب يعمل على جميع الأجهزة
- ⚡ **Performance Optimization** - تحسينات الأداء مع Lazy Loading
- 🤖 **AI Chatbot** - مساعد ذكي تفاعلي
- 🎯 **Modern UI** - واجهة عصرية ونظيفة
- 💼 **Professional Projects** - عرض المشاريع الاحترافية

## التقنيات المستخدمة

- **React 18** - مكتبة JavaScript لبناء واجهات المستخدم
- **Vite** - أداة بناء سريعة وحديثة
- **Framer Motion** - مكتبة Animations متقدمة
- **CSS3** - تصميم حديث مع CSS Variables

## التثبيت والتشغيل

### المتطلبات الأساسية

- Node.js (الإصدار 16 أو أحدث)
- npm أو yarn

### خطوات التشغيل

1. **تثبيت المكتبات:**
   ```bash
   npm install
   ```

2. **تشغيل المشروع في وضع التطوير:**
   ```bash
   npm run dev
   ```

3. **فتح المتصفح:**
   - افتح المتصفح على العنوان: `http://localhost:5173`

### بناء المشروع للإنتاج

```bash
npm run build
```

سيتم إنشاء مجلد `dist` يحتوي على الملفات المُحسّنة جاهزة للنشر.

### معاينة الإنتاج

```bash
npm run preview
```

## النشر

### Netlify

1. قم ببناء المشروع: `npm run build`
2. ارفع مجلد `dist` على Netlify
3. أو استخدم Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

### Vercel

1. قم بتثبيت Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. قم بالنشر:
   ```bash
   vercel
   ```

   أو اربط المستودع مباشرة من لوحة تحكم Vercel.

## هيكل المشروع

```
src/
├── components/
│   ├── Navbar.jsx          # شريط التنقل
│   ├── Hero.jsx            # القسم الرئيسي
│   ├── About.jsx           # قسم "من أنا"
│   ├── Skills.jsx          # قسم المهارات
│   ├── Projects.jsx        # قسم المشاريع
│   ├── Experience.jsx      # قسم الخبرات
│   ├── Contact.jsx         # قسم التواصل
│   └── AIChatbot.jsx       # المساعد الذكي
├── App.jsx                 # المكون الرئيسي
├── main.jsx               # نقطة الدخول
└── index.css              # الأنماط العامة
```

## المكونات الرئيسية

### Navbar Component
شريط تنقل ثابت في الأعلى مع قائمة متجاوبة للهواتف المحمولة.

### Hero Component
القسم الرئيسي الذي يعرض الاسم والمسمى الوظيفي مع وصف مختصر. يحتوي على تأثيرات حركية عند التحميل.

### About Component
قسم "من أنا" الذي يعرض معلومات شخصية، إحصائيات، والمميزات الرئيسية.

### Skills Component
يعرض المهارات التقنية مع أشرطة تقدم متحركة. كل مهارة تظهر بتأثير Animation عند دخولها الشاشة.

### Projects Component
يعرض المشاريع الاحترافية في شكل كروت تفاعلية مع تفاصيل كل مشروع والتقنيات المستخدمة.

### Experience Component
يعرض الخبرات المهنية في شكل Timeline تفاعلي مع تفاصيل كل خبرة.

### Contact Component
نموذج تواصل تفاعلي مع معلومات التواصل وروابط التواصل الاجتماعي.

### AIChatbot Component
مساعد ذكي صغير يظهر في الزاوية السفلية. يمكن فتحه وإغلاقه والتفاعل معه.

## الأداء والتحسينات

- **Code Splitting** تلقائي مع Vite
- **Bundle Optimization** مع تقسيم المكتبات الكبيرة
- **CSS Optimization** مع استخدام CSS Variables
- **Lazy Loading** للصور والموارد الثقيلة
- **Optimized Animations** مع Framer Motion

## المتصفحات المدعومة

- Chrome (آخر إصدارين)
- Firefox (آخر إصدارين)
- Safari (آخر إصدارين)
- Edge (آخر إصدارين)

## الترخيص

هذا المشروع مخصص للاستخدام الشخصي/المهني.

## التواصل

لأي استفسارات أو ملاحظات، يمكنك التواصل عبر:
- البريد الإلكتروني: [your-email@example.com]
- LinkedIn: [your-linkedin]

---

صُنع بـ ❤️ باستخدام React.js
