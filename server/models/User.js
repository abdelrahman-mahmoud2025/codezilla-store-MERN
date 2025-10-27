// 👤 نموذج المستخدم - User Model
// استيراد مكتبة mongoose
import mongoose from 'mongoose';
// استيراد مكتبة bcryptjs لتشفير كلمات المرور
import bcrypt from 'bcryptjs';

// تعريف مخطط (Schema) للمستخدم
const userSchema = new mongoose.Schema({
  // حقل اسم المستخدم
  username: {
    type: String,
    required: [true, 'اسم المستخدم مطلوب'],
    unique: true,
    trim: true,
    minlength: [3, 'اسم المستخدم يجب أن يكون 3 أحرف على الأقل']
  },
  // حقل البريد الإلكتروني
  email: {
    type: String,
    required: [true, 'البريد الإلكتروني مطلوب'],
    unique: true,
    lowercase: true,
    trim: true,
    // التحقق من صحة صيغة البريد الإلكتروني باستخدام تعبير نمطي
    match: [/^\S+@\S+\.\S+$/, 'البريد الإلكتروني غير صحيح']
  },
  // حقل كلمة المرور
  password: {
    type: String,
    required: [true, 'كلمة المرور مطلوبة'],
    minlength: [6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل']
  },
  // حقل الاسم الكامل
  fullName: {
    type: String,
    required: [true, 'الاسم الكامل مطلوب'],
    trim: true
  },
  // حقل رقم التليفون (اختياري)
  phone: {
    type: String,
    trim: true
  },
  // حقل العنوان (اختياري)
  address: {
    type: String,
    trim: true
  },
  // حقل دور المستخدم (صلاحياته)
  role: {
    type: String,
    // القيم المسموح بيها فقط
    enum: ['customer', 'admin'],
    // القيمة الافتراضية
    default: 'customer'
  },
  // حقل لتحديد إذا كان الحساب نشط
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  // إضافة حقلين 'createdAt' و 'updatedAt' تلقائياً
  timestamps: true // يضيف createdAt و updatedAt تلقائياً
});

// 🔒 تشفير كلمة المرور قبل الحفظ
// middleware بيشتغل قبل عملية الحفظ ('save')
userSchema.pre('save', async function(next) {
  // إذا لم تتغير كلمة المرور، لا نشفرها مرة أخرى
  // لو كلمة المرور ماتغيرتش، بنعدي الخطوة دي
  if (!this.isModified('password')) return next();
  
  // تشفير كلمة المرور
  // تشفير كلمة المرور باستخدام bcrypt مع salt factor بقوة 10
  this.password = await bcrypt.hash(this.password, 10);
  // استدعاء الدالة التالية لإكمال الحفظ
  next();
});

// 🔍 دالة للتحقق من كلمة المرور
// إضافة دالة لمخطط المستخدم لمقارنة كلمة المرور
userSchema.methods.comparePassword = async function(candidatePassword) {
  // مقارنة كلمة المرور المدخلة بكلمة المرور المشفرة في قاعدة البيانات
  return await bcrypt.compare(candidatePassword, this.password);
};

// 🚫 إخفاء كلمة المرور عند إرجاع البيانات
// تعديل دالة toJSON اللي بتشتغل لما يتم تحويل بيانات المستخدم لـ JSON
userSchema.methods.toJSON = function() {
  // تحويل كائن المستخدم إلى كائن JavaScript عادي
  const user = this.toObject();
  // حذف خاصية كلمة المرور من الكائن
  delete user.password;
  // إرجاع الكائن بعد حذف كلمة المرور
  return user;
};

// إنشاء موديل 'User' من المخطط
const User = mongoose.model('User', userSchema);

// تصدير الموديل
export default User;
