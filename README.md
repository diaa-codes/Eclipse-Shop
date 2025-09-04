# Eclipse Shop 🛍️

> **مشروع Front-end لمتجر إلكتروني (نسخة عرضية / Portfolio)**

**وصف مختصر:**
موقع عرضي (Front-end) لمتجر إلكتروني مبني بـ **HTML / CSS / Bootstrap / JavaScript** يقدّم تجربة مستخدم بسيطة تتضمّن: عرض منتجات، سلايدر، إضافة إلى سلة مشتريات (Cart)، قائمة مفضلات (Wishlist)، ونموذج تسجيل دخول (Modal).

---

## 📚 جدول المحتويات

* [الميزات]
* [المعايير-والتقنيات-المستخدمة]
* [طريقة-التشغيل-محليًا]
* [طريقة-الاستخدام]
* [هيكل-المشروع]
* [نشر-على-GitHub-Pages]
* [صور-توضيحية]
* [المساهمة]
* [الترخيص]
* [المشاكل-المعروفة-وخطة-التحسينات-المستقبلية]
* [معلومات-المؤلف-التواصل]

## الميزات

* تصميم متجاوب يناسب شاشات الموبايل والكمبيوتر.
* سلايدر (Carousel) للمنتجات.
* إضافة وإزالة منتجات من **Cart** و**Wishlist**.
* نافذة تسجيل دخول (Modal) للعرض (Front-end only).
* تخزين بيانات سلة المشتريات والمفضلات مؤقتًا على `localStorage` (لا يعتمد على باك‌اند).
* واجهة مستخدم نظيفة وسهلة التخصيص.
* البحث المباشر والتصفية

---

## المعايير والتقنيات المستخدمة

* HTML5
* CSS3 + Bootstrap (نسخة مُستخدمة داخل المشروع)
* JavaScript (Vanilla)
* أيقونات (Font Awesome)
* تخزين محلي: `localStorage`

> **ملاحظة:** إذا رغبت في ربط الدفع الإلكتروني أو حفظ بيانات المستخدمين بشكل دائم، فذلك يتطلّب إنشاء Back-end (API + Database).

---

## ⚙️ طريقة التشغيل محليًا

```bash
git clone https://github.com/username/repo-name.git
cd repo-name

```

## ▶️ طريقة الاستخدام (شرح عملي)

* **عرض المنتجات:** افتح الصفحة الرئيسية وستجد شبكة المنتجات وسلايدر.
* **إضافة إلى Cart:** اضغط "Add to Cart" بجانب المنتج → سيتحدّث عدد عناصر السلة (ويُخزن محليًا).
* **Wishlist (المفضلات):** اضغط أيقونة القلب لإضافة/إزالة المنتج من المفضلات.
* **فتح Login Modal:** زر الدخول يفتح نافذة منبثقة — المُنفّذ هنا هو Front-end فقط (لا يوجد تسجيل حقيقي).
* **مسح بيانات الاختبار:** لإعادة الحالة الافتراضية أثناء التطوير يمكن مسح الـ `localStorage` من Console أو بالنافذة:

```js
localStorage.clear();
```
## 📁 هيكل المشروع (نموذجي)

```
Eclipse-Shop/
├─ index.html
├─ register.html
├─ login.html
├─ cart.html
├─ payment.html
├─ css/
│  └─ style.css
│  └─ Bootstrap
├─ js/
│  └─ main.js
├─ assets/
│  ├─ images/
│  └─ icons/
├─ README.md
└─ LICENSE
```

## 🌐 نشر على GitHub Pages (موقع ثابت)

**للمشاريع Staic (HTML/CSS/JS) — أسهل طريقة لنشر صفحة عرض:**
---
## 🖼️ صور توضيحية (Screenshots)

```markdown
![Eclipse Shop Screenshot](assets/images/register-page)
![Eclipse Shop Screenshot](assets/images/login-page)
![Eclipse Shop Screenshot](assets/images/home-page)
![Eclipse Shop Screenshot](assets/images/cart-page)
![Eclipse Shop Screenshot](assets/images/payment-page)
```
---
## 👨‍💻 معلومات المؤلف / التواصل

* ** Diaa AL Din Samy Mohamed mohamed** 
* **GitHub:** [https://github.com/diaa-codes]
* **Email:** [diiaasamii@gmail.com]
