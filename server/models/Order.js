// 🛒 نموذج الطلب - Order Model
// استيراد مكتبة mongoose
import mongoose from 'mongoose';

// تعريف مخطط (Schema) للمنتج الواحد داخل الطلب
const orderItemSchema = new mongoose.Schema({
  // حقل للمنتج نفسه (كـ reference)
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  // حقل لاسم المنتج (يتم تخزينه لتجنب مشاكل لو المنتج الأصلي اتحذف أو اتغير اسمه)
  productName: {
    type: String,
    required: true
  },
  // حقل للسعر وقت الشراء
  price: {
    type: Number,
    required: true
  },
  // حقل للكمية
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  // حقل للسعر الإجمالي للمنتج (السعر * الكمية)
  subtotal: {
    type: Number,
    required: true
  }
});

// تعريف مخطط (Schema) للطلب نفسه
const orderSchema = new mongoose.Schema({
  // حقل للمستخدم صاحب الطلب
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // حقل لرقم الطلب الفريد
  orderNumber: {
    type: String,
    unique: true
  },
  // حقل للمنتجات اللي في الطلب (مصفوفة من مخطط orderItemSchema)
  items: [orderItemSchema],
  // حقل للمبلغ الإجمالي للطلب
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  // حقل لحالة الطلب
  status: {
    type: String,
    // القيم المسموح بيها فقط
    enum: ['pending', 'processing', 'completed', 'cancelled'],
    // القيمة الافتراضية
    default: 'pending'
  },
  // حقل لطريقة الدفع
  paymentMethod: {
    type: String,
    default: 'stripe'
  },
  // حقل لحالة الدفع
  paymentStatus: {
    type: String,
    // القيم المسموح بيها فقط
    enum: ['pending', 'paid', 'failed', 'refunded'],
    // القيمة الافتراضية
    default: 'pending'
  },
  // حقل لمعلومات الشحن
  shippingInfo: {
    // اسم المستلم
    name: {
      type: String,
      required: true
    },
    // بريد المستلم
    email: {
      type: String,
      required: true
    },
    // تليفون المستلم
    phone: String,
    // عنوان المستلم
    address: {
      type: String,
      required: true
    }
  },
  // حقل للملاحظات الإضافية على الطلب
  notes: String
}, {
  // إضافة حقلين 'createdAt' و 'updatedAt' تلقائياً
  timestamps: true
});

// 🔢 إنشاء رقم طلب فريد
// middleware بيشتغل قبل عملية الحفظ ('save')
orderSchema.pre('save', async function(next) {
  // لو الطلب ده لسه مالوش رقم
  if (!this.orderNumber) {
    // إنشاء جزء من الرقم باستخدام الوقت الحالي
    const timestamp = Date.now().toString(36);
    // إنشاء جزء عشوائي من الرقم
    const random = Math.random().toString(36).substring(2, 7);
    // تجميع رقم الطلب النهائي وتحويله لحروف كبيرة
    this.orderNumber = `ORD-${timestamp}-${random}`.toUpperCase();
  }
  // استدعاء الدالة التالية لإكمال عملية الحفظ
  next();
});

// إنشاء موديل 'Order' من المخطط
const Order = mongoose.model('Order', orderSchema);

// تصدير الموديل
export default Order;
