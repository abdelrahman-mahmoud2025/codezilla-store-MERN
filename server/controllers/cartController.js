// 🛒 Controller للسلة - Cart Controller
// استيراد موديل سلة التسوق
import Cart from '../models/Cart.js';
// استيراد موديل المنتج
import Product from '../models/Product.js';

// 📋 الحصول على سلة المستخدم
// تصدير دالة غير متزامنة لجلب سلة التسوق الخاصة بالمستخدم
export const getCart = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن سلة التسوق المرتبطة بالمستخدم الحالي مع جلب بيانات المنتجات كاملة
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    
    // لو المستخدم مالوش سلة تسوق
    if (!cart) {
      // إنشاء سلة تسوق جديدة وفاضية للمستخدم
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    // إرجاع رد يحتوي على بيانات سلة التسوق
    res.json({
      success: true,
      data: cart
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ➕ إضافة منتج للسلة
// تصدير دالة غير متزامنة لإضافة منتج إلى سلة التسوق
export const addToCart = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج id المنتج والكمية من جسم الطلب (الكمية الافتراضية 1)
    const { productId, quantity = 1 } = req.body;

    // التحقق من وجود المنتج
    // البحث عن المنتج في قاعدة البيانات
    const product = await Product.findById(productId);
    // لو المنتج مش موجود
    if (!product) {
      // إرجاع رد بحالة 404 (Not Found) ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'المنتج غير موجود'
      });
    }

    // البحث عن السلة أو إنشاؤها
    // البحث عن سلة التسوق الخاصة بالمستخدم
    let cart = await Cart.findOne({ user: req.user.id });
    // لو المستخدم مالوش سلة
    if (!cart) {
      // إنشاء سلة جديدة
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    // التحقق إذا كان المنتج موجود في السلة
    // البحث عن المنتج داخل مصفوفة المنتجات في السلة
    const existingItem = cart.items.find(
      item => item.product.toString() === productId
    );

    // لو المنتج موجود بالفعل في السلة
    if (existingItem) {
      // زيادة الكمية بتاعته
      existingItem.quantity += quantity;
    // لو المنتج مش موجود
    } else {
      // إضافة المنتج الجديد للسلة
      cart.items.push({ product: productId, quantity });
    }

    // حفظ التغييرات في سلة التسوق
    await cart.save();
    // جلب بيانات المنتجات كاملة مرة أخرى بعد التحديث
    await cart.populate('items.product');

    // إرجاع رد برسالة نجاح وبيانات السلة المحدثة
    res.json({
      success: true,
      message: 'تم إضافة المنتج للسلة',
      data: cart
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ✏️ تحديث كمية منتج في السلة
// تصدير دالة غير متزامنة لتحديث كمية منتج في السلة
export const updateCartItem = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج id المنتج والكمية الجديدة من جسم الطلب
    const { productId, quantity } = req.body;

    // البحث عن سلة التسوق الخاصة بالمستخدم
    const cart = await Cart.findOne({ user: req.user.id });
    // لو السلة مش موجودة
    if (!cart) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'السلة غير موجودة'
      });
    }

    // البحث عن المنتج داخل السلة
    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    // لو المنتج مش موجود في السلة
    if (!item) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'المنتج غير موجود في السلة'
      });
    }

    // لو الكمية الجديدة صفر أو أقل
    if (quantity <= 0) {
      // حذف المنتج من السلة عن طريق فلترة مصفوفة المنتجات
      cart.items = cart.items.filter(
        item => item.product.toString() !== productId
      );
    // لو الكمية أكبر من صفر
    } else {
      // تحديث كمية المنتج
      item.quantity = quantity;
    }

    // حفظ التغييرات في السلة
    await cart.save();
    // جلب بيانات المنتجات كاملة بعد التحديث
    await cart.populate('items.product');

    // إرجاع رد يحتوي على بيانات السلة المحدثة
    res.json({
      success: true,
      data: cart
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 🗑️ حذف منتج من السلة
// تصدير دالة غير متزامنة لحذف منتج من السلة
export const removeFromCart = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج id المنتج من الـ parameters بتاعة الطلب
    const { productId } = req.params;

    // البحث عن سلة التسوق الخاصة بالمستخدم
    const cart = await Cart.findOne({ user: req.user.id });
    // لو السلة مش موجودة
    if (!cart) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'السلة غير موجودة'
      });
    }

    // حذف المنتج من السلة عن طريق فلترة مصفوفة المنتجات
    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    // حفظ التغييرات في السلة
    await cart.save();
    // جلب بيانات المنتجات كاملة بعد الحذف
    await cart.populate('items.product');

    // إرجاع رد برسالة نجاح وبيانات السلة المحدثة
    res.json({
      success: true,
      message: 'تم حذف المنتج من السلة',
      data: cart
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 🗑️ مسح السلة
// تصدير دالة غير متزامنة لمسح كل المنتجات من السلة
export const clearCart = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن سلة التسوق الخاصة بالمستخدم
    const cart = await Cart.findOne({ user: req.user.id });
    // لو السلة مش موجودة
    if (!cart) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'السلة غير موجودة'
      });
    }

    // تفريغ مصفوفة المنتجات
    cart.items = [];
    // حفظ التغييرات
    await cart.save();

    // إرجاع رد برسالة نجاح وبيانات السلة الفارغة
    res.json({
      success: true,
      message: 'تم مسح السلة',
      data: cart
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
