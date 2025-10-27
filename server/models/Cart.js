// 🛒 نموذج السلة - Cart Model
// استيراد مكتبة mongoose
import mongoose from 'mongoose';

// تعريف مخطط (Schema) للمنتج الواحد داخل السلة
const cartItemSchema = new mongoose.Schema({
  // حقل للمنتج نفسه
  product: {
    // نوع البيانات هو ObjectId، وهو معرّف فريد لكائن في MongoDB
    type: mongoose.Schema.Types.ObjectId,
    // إشارة إلى موديل 'Product' عشان نعمل ربط بين السلة والمنتجات
    ref: 'Product',
    // الحقل ده مطلوب
    required: true
  },
  // حقل للكمية
  quantity: {
    // نوع البيانات رقم
    type: Number,
    // الحقل ده مطلوب
    required: true,
    // أقل قيمة مسموح بيها هي 1
    min: 1,
    // القيمة الافتراضية هي 1
    default: 1
  }
});

// تعريف مخطط (Schema) لسلة التسوق نفسها
const cartSchema = new mongoose.Schema({
  // حقل للمستخدم صاحب السلة
  user: {
    // نوع البيانات ObjectId
    type: mongoose.Schema.Types.ObjectId,
    // إشارة إلى موديل 'User'
    ref: 'User',
    // الحقل ده مطلوب
    required: true,
    // لازم يكون فريد، يعني كل مستخدم له سلة واحدة بس
    unique: true
  },
  // حقل للمنتجات اللي في السلة، وهو عبارة عن مصفوفة من مخطط 'cartItemSchema'
  items: [cartItemSchema]
}, {
  // إضافة حقلين 'createdAt' و 'updatedAt' تلقائياً
  timestamps: true
});

// إنشاء موديل 'Cart' من المخطط اللي عملناه
const Cart = mongoose.model('Cart', cartSchema);

// تصدير الموديل عشان نستخدمه في باقي أجزاء التطبيق
export default Cart;
