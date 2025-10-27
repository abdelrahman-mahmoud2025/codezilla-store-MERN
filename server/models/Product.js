// 🛍️ نموذج المنتج - Product Model
// استيراد مكتبة mongoose
import mongoose from 'mongoose';

// تعريف مخطط (Schema) للمنتج
const productSchema = new mongoose.Schema({
  // حقل اسم المنتج
  name: {
    type: String,
    required: [true, 'اسم المنتج مطلوب'],
    trim: true
  },
  // حقل الـ slug (جزء من الرابط فريد وسهل القراءة)
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  // حقل وصف المنتج
  description: {
    type: String,
    required: [true, 'وصف المنتج مطلوب'],
    trim: true
  },
  // حقل السعر الأساسي
  price: {
    type: Number,
    required: [true, 'سعر المنتج مطلوب'],
    min: [0, 'السعر يجب أن يكون أكبر من أو يساوي صفر']
  },
  // حقل سعر التخفيض (اختياري)
  salePrice: {
    type: Number,
    min: [0, 'سعر التخفيض يجب أن يكون أكبر من أو يساوي صفر']
  },
  // حقل الكمية المتاحة في المخزون
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'الكمية يجب أن تكون أكبر من أو تساوي صفر']
  },
  // حقل التصنيف اللي بينتمي له المنتج
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'التصنيف مطلوب']
  },
  // حقل صورة المنتج
  image: {
    type: String,
    default: ''
  },
  // حقل لتحديد إذا كان المنتج مميز (يظهر في الصفحة الرئيسية مثلاً)
  isFeatured: {
    type: Boolean,
    default: false
  },
  // حقل لتحديد إذا كان المنتج نشط (متاح للبيع)
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  // إضافة حقلين 'createdAt' و 'updatedAt' تلقائياً
  timestamps: true
});

// 🔄 إنشاء slug تلقائياً من الاسم
// middleware بيشتغل قبل عملية الحفظ ('save')
productSchema.pre('save', function(next) {
  // لو حقل الاسم اتغير، أو لو الـ slug مش موجود
  if (this.isModified('name') || !this.slug) {
    // إنشاء الـ slug من الاسم
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }
  // استدعاء الدالة التالية لإكمال عملية الحفظ
  next();
});

// إنشاء موديل 'Product' من المخطط
const Product = mongoose.model('Product', productSchema);

// تصدير الموديل
export default Product;
