// 🔐 Routes للمصادقة - Auth Routes
// استيراد express لإنشاء الراوتر
import express from 'express';
// استيراد دوال الـ controller الخاصة بالمصادقة
import { register, login, getMe } from '../controllers/authController.js';
// استيراد middleware الحماية
import { protect } from '../middleware/auth.js';

// إنشاء راوتر جديد من express
const router = express.Router();

// المسارات العامة
// تعريف مسار POST لإنشاء حساب جديد، ويستدعي دالة register
router.post('/register', register);
// تعريف مسار POST لتسجيل الدخول، ويستدعي دالة login
router.post('/login', login);

// المسارات المحمية
// تعريف مسار GET لجلب بيانات المستخدم الحالي
// يتم استخدام middleware 'protect' الأول للتأكد من أن المستخدم مسجل دخوله
// ثم يتم استدعاء دالة getMe
router.get('/me', protect, getMe);

// تصدير الراوتر عشان نستخدمه في ملف السيرفر الرئيسي
export default router;
