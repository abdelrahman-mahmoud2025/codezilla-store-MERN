// 🛒 Routes للطلبات - Order Routes
// استيراد express
import express from 'express';
// استيراد دوال الـ controller الخاصة بالطلبات
import { 
  createOrder, 
  getMyOrders, 
  getAllOrders, 
  getOrder, 
  updateOrderStatus,
  updatePaymentStatus
} from '../controllers/orderController.js';
// استيراد middlewares الحماية والتحقق من المدير
import { protect, admin } from '../middleware/auth.js';

// إنشاء راوتر جديد
const router = express.Router();

// إنشاء طلب جديد (محمي للمستخدمين المسجلين)
router.post('/', protect, createOrder);

// الحصول على طلبات المستخدم (محمي للمستخدمين المسجلين)
router.get('/my-orders', protect, getMyOrders);

// الحصول على جميع الطلبات (مدير فقط) (محمي للمدير فقط)
router.get('/', protect, admin, getAllOrders);

// الحصول على طلب واحد (محمي للمستخدمين المسجلين)
router.get('/:id', protect, getOrder);

// تحديث حالة الطلب (مدير فقط) (محمي للمدير فقط)
router.put('/:id/status', protect, admin, updateOrderStatus);

// تحديث حالة الدفع (محمي للمستخدمين المسجلين)
router.put('/:id/payment', protect, updatePaymentStatus);

// تصدير الراوتر
export default router;
