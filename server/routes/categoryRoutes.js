// 📂 Routes للتصنيفات - Category Routes
// استيراد express
import express from 'express';
// استيراد دوال الـ controller الخاصة بالتصنيفات
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';
// استيراد middlewares الحماية والتحقق من المدير
import { protect, admin } from '../middleware/auth.js';

// إنشاء راوتر جديد
const router = express.Router();

// المسارات العامة
// تعريف مسار GET لجلب كل التصنيفات
router.get('/', getCategories);
// تعريف مسار GET لجلب تصنيف واحد باستخدام الـ slug
router.get('/:slug', getCategory);

// المسارات المحمية (مدير فقط)
// تعريف مسار POST لإنشاء تصنيف جديد (محمي للمدير فقط)
router.post('/', protect, admin, createCategory);
// تعريف مسار PUT لتحديث تصنيف باستخدام الـ id (محمي للمدير فقط)
router.put('/:id', protect, admin, updateCategory);
// تعريف مسار DELETE لحذف تصنيف باستخدام الـ id (محمي للمدير فقط)
router.delete('/:id', protect, admin, deleteCategory);

// تصدير الراوتر
export default router;
