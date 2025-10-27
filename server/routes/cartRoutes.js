// 🛒 Routes للسلة - Cart Routes
// استيراد express
import express from 'express';
// استيراد دوال الـ controller الخاصة بسلة التسوق
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} from '../controllers/cartController.js';
// استيراد middleware الحماية
import { protect } from '../middleware/auth.js';

// إنشاء راوتر جديد
const router = express.Router();

// جميع المسارات تحتاج تسجيل دخول
// تطبيق middleware 'protect' على كل المسارات اللي جاية في هذا الراوتر
router.use(protect);

// الحصول على السلة
// تعريف مسار GET لجلب سلة التسوق، ويستدعي دالة getCart
router.get('/', getCart);

// إضافة منتج للسلة
// تعريف مسار POST لإضافة منتج للسلة، ويستدعي دالة addToCart
router.post('/add', addToCart);

// تحديث كمية منتج
// تعريف مسار PUT لتحديث كمية منتج، ويستدعي دالة updateCartItem
router.put('/update', updateCartItem);

// حذف منتج من السلة
// تعريف مسار DELETE لحذف منتج معين من السلة باستخدام الـ productId
router.delete('/:productId', removeFromCart);

// مسح السلة
// تعريف مسار DELETE لمسح كل محتويات السلة
router.delete('/', clearCart);

// تصدير الراوتر
export default router;
