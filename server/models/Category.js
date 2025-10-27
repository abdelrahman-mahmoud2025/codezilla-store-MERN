// 📂 نموذج التصنيف - Category Model
// استيراد مكتبة mongoose
import mongoose from 'mongoose';

// تعريف مخطط (Schema) للتصنيف
const categorySchema = new mongoose.Schema({
  // حقل اسم التصنيف
  name: {
    // نوع البيانات نص
    type: String,
    // الحقل مطلوب، مع رسالة خطأ مخصصة
    required: [true, 'اسم التصنيف مطلوب'],
    // إزالة أي مسافات بيضاء من بداية ونهاية النص
    trim: true,
    // لازم يكون فريد (مفيش تصنيفين بنفس الاسم)
    unique: true
  },
  // حقل الـ slug (جزء من الرابط فريد وسهل القراءة)
  slug: {
    // نوع البيانات نص
    type: String,
    // لازم يكون فريد
    unique: true,
    // تحويل النص إلى حروف صغيرة
    lowercase: true,
    // إزالة المسافات البيضاء
    trim: true
  },
  // حقل الوصف
  description: {
    // نوع البيانات نص
    type: String,
    // إزالة المسافات البيضاء
    trim: true
  },
  // حقل الصورة
  image: {
    // نوع البيانات نص (هيحتوي على رابط الصورة)
    type: String,
    // قيمة افتراضية لو مش موجود
    default: ''
  },
  // حقل لتحديد إذا كان التصنيف نشط أو لا
  isActive: {
    // نوع البيانات بوليان (true/false)
    type: Boolean,
    // القيمة الافتراضية هي true (نشط)
    default: true
  }
}, {
  // إضافة حقلين 'createdAt' و 'updatedAt' تلقائياً
  timestamps: true
});

// 🔄 إنشاء slug تلقائياً من الاسم
// middleware بيشتغل قبل عملية الحفظ ('save')
categorySchema.pre('save', function(next) {
  // لو حقل الاسم اتغير، أو لو الـ slug مش موجود
  if (this.isModified('name') || !this.slug) {
    // إنشاء الـ slug من الاسم
    this.slug = this.name
      // تحويل الاسم لحروف صغيرة
      .toLowerCase()
      // إزالة أي حروف خاصة ماعدا الحروف والأرقام والمسافات والشرطة
      .replace(/[^a-z0-9\s-]/g, '')
      // استبدال أي مسافات بشرطة واحدة
      .replace(/\s+/g, '-')
      // استبدال أي شرطات متعددة بشرطة واحدة
      .replace(/-+/g, '-')
      // إزالة أي شرطات من البداية أو النهاية
      .trim();
  }
  // استدعاء الدالة التالية في السلسلة (عشان عملية الحفظ تكمل)
  next();
});

// إنشاء موديل 'Category' من المخطط
const Category = mongoose.model('Category', categorySchema);

// تصدير الموديل
export default Category;
