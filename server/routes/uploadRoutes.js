// 📤 Routes لرفع الصور
// استيراد express
import express from 'express';
// استيراد middleware الرفع اللي عملناه
import upload from '../middleware/upload.js';
// استيراد middlewares الحماية والتحقق من المدير
import { protect, admin } from '../middleware/auth.js';

// إنشاء راوتر جديد
const router = express.Router();

// رفع صورة واحدة (للمدير فقط)
// تعريف مسار POST لرفع صورة واحدة
// 1. 'protect': التأكد من أن المستخدم مسجل دخوله
// 2. 'admin': التأكد من أن المستخدم هو مدير
// 3. 'upload.single('image')': استخدام middleware الرفع لمعالجة حقل اسمه 'image'
router.post('/image', protect, admin, upload.single('image'), (req, res) => {
  // بداية بلوك try-catch
  try {
    // لو مفيش ملف اترفع (req.file بيكون فيه بيانات الملف)
    if (!req.file) {
      // إرجاع رد بحالة 400 ورسالة خطأ
      return res.status(400).json({
        success: false,
        message: 'لم يتم رفع أي صورة'
      });
    }

    // إرجاع مسار الصورة
    // تكوين رابط الصورة اللي اترفع
    const imageUrl = `/uploads/${req.file.filename}`;
    
    // إرجاع رد برسالة نجاح ورابط الصورة
    res.json({
      success: true,
      message: 'تم رفع الصورة بنجاح',
      imageUrl
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// رفع عدة صور (للمدير فقط)
// تعريف مسار POST لرفع عدة صور (بحد أقصى 5)
// 'upload.array('images', 5)': معالجة حقل اسمه 'images' ويقبل حتى 5 ملفات
router.post('/images', protect, admin, upload.array('images', 5), (req, res) => {
  // بداية بلوك try-catch
  try {
    // لو مفيش ملفات اترقعت (req.files بيكون فيه مصفوفة الملفات)
    if (!req.files || req.files.length === 0) {
      // إرجاع رد بحالة 400 ورسالة خطأ
      return res.status(400).json({
        success: false,
        message: 'لم يتم رفع أي صور'
      });
    }

    // إرجاع مسارات الصور
    // تحويل مصفوفة الملفات إلى مصفوفة روابط
    const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
    
    // إرجاع رد برسالة نجاح ومصفوفة روابط الصور
    res.json({
      success: true,
      message: 'تم رفع الصور بنجاح',
      imageUrls
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// تصدير الراوتر
export default router;
