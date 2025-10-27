// 💳 Routes للدفع - Payment Routes
// استيراد express
import express from 'express';
// استيراد دوال الـ controller الخاصة بالدفع
import { createCheckoutSession, verifyPayment } from '../controllers/paymentController.js';
// استيراد middleware الحماية
import { protect } from '../middleware/auth.js';

// إنشاء راوتر جديد
const router = express.Router();

// إنشاء جلسة دفع (محمي للمستخدمين المسجلين)
router.post('/create-checkout-session', protect, createCheckoutSession);

// التحقق من حالة الدفع (محمي للمستخدمين المسجلين)
router.get('/verify/:sessionId', protect, verifyPayment);

// تصدير الراوتر
export default router;
