# هوامش: مدونة سينما وكتب وأفكار

مدونة ثابتة مبنية بـ [Astro](https://astro.build). تكتب كل تدوينة في ملف Markdown، ويبني Astro الموقع كاملًا.

## التشغيل محليًا

```bash
cd blog
npm install
npm run dev      # http://localhost:4321
npm run build    # يبني الموقع في dist/
```

## كتابة تدوينة جديدة

أنشئ ملفًا في `src/content/posts/` باسم لاتيني قصير، مثل `tokyo-story.md`. هذا الاسم يصبح رابط التدوينة: `/posts/tokyo-story/`.

```markdown
---
title: قصة طوكيو
type: film                # film أو book أو idea أو cross
date: 2026-12-10
excerpt: سطر أو سطران يظهران في البطاقة وأعلى التدوينة.
tags: [سينما يابانية, العائلة]

# الحقول التالية اختيارية، وتناسب الأفلام والكتب
orig: Tokyo Story         # العنوان الأصلي
by: ياسوجيرو أوزو         # المخرج أو الكاتب
year: 1953
length: 136 دقيقة         # أو: نحو 300 صفحة
country: اليابان
stars: 5                  # من 1 إلى 5
verdict: يستحق إعادة المشاهدة
spoiler: نص حرق الأحداث، يظهر مخفيًا حتى ينقر القارئ.
featured: true            # يظهر في أعلى الرئيسية
draft: true               # لا يُنشر، ويظهر فقط في وضع التطوير
related: [paterson]       # أسماء ملفات تدوينات مرتبطة

# الغلاف: صورة حقيقية، أو غلاف مرسوم
cover: /covers/tokyo-story.jpg   # ضع الصورة في public/covers/
art: { bg: "#1f4fa3", fg: "#f6f1e6", motif: sun }
---

نص التدوينة بـ Markdown: فقرات، و`## عناوين`، و`> اقتباسات`، وجداول.
```

**الأغلفة المرسومة** (`motif`): `sun` (الافتراضي)، `zone`، `lines`، `nile`، `dogs`، `split`.
إن لم تضع `cover` ولا `art` تظهر التدوينة بطاقةً نصية، كما في قسم «أفكار».

## ملفات أخرى تعدّلها

| الملف | ماذا فيه |
|---|---|
| `src/data/now.json` | «على المكتب الآن»: ما تقرؤه وتشاهده، ونسبة التقدم |
| `src/data/shelf.json` | كعوب الكتب التي تظهر على الرف في الرئيسية |
| `src/data/quotes.json` | دفتر الاقتباسات في الرئيسية |
| `src/site.ts` | اسم المدونة وشعارها ووصف الأقسام، ورابط النشرة البريدية (`newsletterAction`) |
| `src/styles/global.css` | الألوان والخطوط |

## النشر على GitHub Pages

الملف `.github/workflows/deploy-blog.yml` يبني المدونة وينشرها عند كل دفع إلى `main` يغيّر شيئًا في `blog/`.
لتفعيله مرة واحدة: في إعدادات المستودع على GitHub، افتح **Settings ← Pages** واختر **GitHub Actions** مصدرًا للنشر.
ستكون المدونة على `https://<اسم-المستخدم>.github.io/<اسم-المستودع>/`.
