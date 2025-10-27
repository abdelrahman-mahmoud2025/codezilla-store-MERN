# 🔧 Backend - CodeZilla Store API

Backend API للمتجر الإلكتروني مبني بـ Node.js و Express و MongoDB

## 📦 التثبيت

```bash
npm install
```

## ⚙️ الإعداد

1. انسخ ملف `.env.example` إلى `.env`
2. عدّل المتغيرات في ملف `.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/codezilla_store
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173
```

## 🚀 التشغيل

### Development Mode:
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

## 📁 الهيكل

```
server/
├── config/
│   └── database.js       # إعدادات MongoDB
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── categoryController.js
│   └── orderController.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Category.js
│   └── Order.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   └── orderRoutes.js
├── middleware/
│   └── auth.js           # JWT Authentication
├── uploads/              # مجلد الصور
└── server.js             # نقطة الدخول
```

## 🔐 المصادقة

يستخدم API نظام JWT للمصادقة. أرسل الـ Token في الـ Header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📝 ملاحظات

- تأكد من تشغيل MongoDB قبل تشغيل السيرفر
- الـ Port الافتراضي هو 5000
- في Development Mode يتم عرض تفاصيل الأخطاء
