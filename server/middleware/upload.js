// 📤 Middleware لرفع الصور
// استيراد مكتبة multer لمعالجة رفع الملفات
import multer from 'multer';
// استيراد مكتبة path للتعامل مع مسارات الملفات
import path from 'path';
// استيراد دالة لتحويل file URL إلى path (مهم في ES Modules)
import { fileURLToPath } from 'url';

// الحصول على مسار الملف الحالي
const __filename = fileURLToPath(import.meta.url);
// الحصول على مسار المجلد الحالي
const __dirname = path.dirname(__filename);

// إعداد التخزين
// تحديد إعدادات تخزين الملفات المرفوعة
const storage = multer.diskStorage({
  // تحديد مجلد الحفظ
  destination: (req, file, cb) => {
    // cb هو callback function (البارامتر الأول للخطأ، والثاني للنتيجة)
    // هنا بنحدد ان الملفات تتحفظ في مجلد uploads
    cb(null, path.join(__dirname, '../uploads'));
  },
  // تحديد اسم الملف عند الحفظ
  filename: (req, file, cb) => {
    // إنشاء لاحقة فريدة للملف عشان نضمن عدم تكرار الأسماء
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // تكوين اسم الملف النهائي: اسم الحقل - اللاحقة الفريدة + امتداد الملف الأصلي
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// فلترة أنواع الملفات
// دالة لفلترة الملفات والسماح بأنواع معينة فقط
const fileFilter = (req, file, cb) => {
  // تحديد الأنواع المسموح بها باستخدام تعبير نمطي (regular expression)
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  // التحقق من امتداد الملف
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  // التحقق من نوع الـ MIME للملف
  const mimetype = allowedTypes.test(file.mimetype);

  // لو نوع الـ MIME والامتداد متوافقين
  if (mimetype && extname) {
    // السماح بالرفع (البارامتر الثاني true)
    return cb(null, true);
  // لو غير متوافقين
  } else {
    // رفض الرفع مع إرسال رسالة خطأ
    cb(new Error('الصور فقط! (jpeg, jpg, png, gif, webp)'));
  }
};

// إنشاء middleware
// إنشاء middleware الـ multer بالإعدادات اللي حددناها
const upload = multer({
  // تحديد إعدادات التخزين
  storage: storage,
  // تحديد أقصى حجم للملف (هنا 5 ميجابايت)
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  // تحديد دالة الفلترة
  fileFilter: fileFilter
});

// تصدير الـ middleware عشان نستخدمه في الـ routes
export default upload;
