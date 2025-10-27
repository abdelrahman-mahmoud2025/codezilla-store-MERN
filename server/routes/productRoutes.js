// 🛍️ Routes للمنتجات - Product Routes
// استيراد express
import express from 'express';
// استيراد دوال الـ controller الخاصة بالمنتجات
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
// استيراد middlewares الحماية والتحقق من المدير
import { protect, admin } from '../middleware/auth.js';

// إنشاء راوتر جديد
const router = express.Router();

// المسارات العامة
// تعريف مسار GET لجلب كل المنتجات (مع إمكانية الفلترة)
router.get('/', getProducts);
// تعريف مسار GET لجلب منتج واحد باستخدام الـ slug
router.get('/slug/:slug', getProduct);

// المسارات المحمية (مدير فقط)
// تعريف مسار POST لإنشاء منتج جديد (محمي للمدير فقط)
router.post('/', protect, admin, createProduct);
// تعريف مسار PUT لتحديث منتج باستخدام الـ id (محمي للمدير فقط)
router.put('/:id', protect, admin, updateProduct);
// تعريف مسار DELETE لحذف منتج باستخدام الـ id (محمي للمدير فقط)
router.delete('/:id', protect, admin, deleteProduct);

// تصدير الراوتر
export default router;
