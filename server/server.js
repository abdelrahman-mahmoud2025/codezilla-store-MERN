// 🚀 ملف السيرفر الرئيسي - CodeZilla Store Backend
// استيراد مكتبة express لإنشاء السيرفر
import express from 'express';
// استيراد مكتبة cors للتحكم في الوصول للسيرفر من مصادر مختلفة
import cors from 'cors';
// استيراد مكتبة dotenv لتحميل المتغيرات البيئية من ملف .env
import dotenv from 'dotenv';
// استيراد دالة الاتصال بقاعدة البيانات
import connectDB from './config/database.js';

// استيراد الـ Routes
// استيراد مسارات المصادقة
import authRoutes from './routes/authRoutes.js';
// استيراد مسارات المنتجات
import productRoutes from './routes/productRoutes.js';
// استيراد مسارات التصنيفات
import categoryRoutes from './routes/categoryRoutes.js';
// استيراد مسارات الطلبات
import orderRoutes from './routes/orderRoutes.js';
// استيراد مسارات الدفع
import paymentRoutes from './routes/paymentRoutes.js';
// استيراد مسارات سلة التسوق
import cartRoutes from './routes/cartRoutes.js';
// استيراد مسارات رفع الملفات
import uploadRoutes from './routes/uploadRoutes.js';

// تحميل متغيرات البيئة
// استدعاء دالة config من مكتبة dotenv لتحميل المتغيرات
dotenv.config();

// للتحقق من تحميل Stripe
// طباعة رسالة في الكونسول للتأكد من وجود مفتاح Stripe السري
console.log('🔑 Stripe Key:', process.env.STRIPE_SECRET_KEY ? 'موجود ✅' : 'غير موجود ❌');

// إنشاء تطبيق Express
// إنشاء نسخة من تطبيق express
const app = express();
// تحديد البورت اللي هيشتغل عليه السيرفر، إما من المتغيرات البيئية أو 5000 كقيمة افتراضية
const PORT = process.env.PORT || 5000;

// 🔌 الاتصال بقاعدة البيانات
// استدعاء دالة الاتصال بقاعدة البيانات
connectDB();

// ⚙️ Middleware
// استخدام middleware الـ cors للسماح للطلبات من الـ client
app.use(cors({
  // تحديد مصدر الطلبات المسموح به
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  // السماح بإرسال بيانات الاعتماد (credentials) زي الكوكيز
  credentials: true
}));
// استخدام middleware لتحليل الطلبات اللي جاية بصيغة JSON
app.use(express.json());
// استخدام middleware لتحليل الطلبات اللي جاية بصيغة urlencoded
app.use(express.urlencoded({ extended: true }));

// 📁 تقديم الملفات الثابتة (الصور)
// تحديد مسار للملفات الثابتة (الصور المرفوعة) عشان نقدر نوصلها من المتصفح
app.use('/uploads', express.static('uploads'));

// 🏠 الصفحة الرئيسية
// تعريف مسار رئيسي للسيرفر (Root Route)
app.get('/', (req, res) => {
  // إرجاع رد بصيغة JSON يحتوي على رسالة ترحيب ومعلومات عن الـ API
  res.json({
    message: '🛒 مرحباً بك في CodeZilla Store API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      categories: '/api/categories',
      orders: '/api/orders'
    }
  });
});

// 🛣️ Routes
// استخدام مسارات المصادقة وتحديد المسار الرئيسي لها
app.use('/api/auth', authRoutes);
// استخدام مسارات المنتجات وتحديد المسار الرئيسي لها
app.use('/api/products', productRoutes);
// استخدام مسارات التصنيفات وتحديد المسار الرئيسي لها
app.use('/api/categories', categoryRoutes);
// استخدام مسارات الطلبات وتحديد المسار الرئيسي لها
app.use('/api/orders', orderRoutes);
// استخدام مسارات الدفع وتحديد المسار الرئيسي لها
app.use('/api/payment', paymentRoutes);
// استخدام مسارات سلة التسوق وتحديد المسار الرئيسي لها
app.use('/api/cart', cartRoutes);
// استخدام مسارات رفع الملفات وتحديد المسار الرئيسي لها
app.use('/api/upload', uploadRoutes);

// ❌ معالجة الأخطاء 404
// middleware للتعامل مع أي مسار غير موجود (404 Not Found)
app.use((req, res) => {
  // إرجاع رد بصيغة JSON مع حالة 404 ورسالة خطأ
  res.status(404).json({ 
    success: false, 
    message: 'المسار غير موجود' 
  });
});

// ❌ معالجة الأخطاء العامة
// middleware للتعامل مع أي أخطاء تحدث في السيرفر
app.use((err, req, res, next) => {
  // طباعة رسالة الخطأ في الكونسول
  console.error('❌ خطأ:', err.message);
  // إرجاع رد بصيغة JSON مع حالة الخطأ (أو 500 كقيمة افتراضية) ورسالة الخطأ
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'حدث خطأ في السيرفر',
    // في وضع التطوير، يتم إرجاع تفاصيل الخطأ (stack trace)
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 🚀 تشغيل السيرفر
// تشغيل السيرفر على البورت المحدد
app.listen(PORT, () => {
  // طباعة رسالة في الكونسول عند بدء تشغيل السيرفر بنجاح
  console.log(`🚀 السيرفر يعمل على المنفذ ${PORT}`);
  // طباعة رابط السيرفر في الكونسول
  console.log(`🌐 الرابط: http://localhost:${PORT}`);
});
