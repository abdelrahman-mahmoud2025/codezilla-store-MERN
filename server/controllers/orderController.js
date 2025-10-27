// 🛒 Controller للطلبات - Order Controller
// استيراد موديل الطلب
import Order from '../models/Order.js';
// استيراد موديل المنتج
import Product from '../models/Product.js';

// 📋 الحصول على جميع الطلبات (للمدير)
// تصدير دالة غير متزامنة لجلب كل الطلبات (خاصة بالمدير)
export const getAllOrders = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن كل الطلبات في قاعدة البيانات
    const orders = await Order.find()
      // جلب بيانات المستخدم (اسم المستخدم والبريد الإلكتروني) المرتبط بكل طلب
      .populate('user', 'username email')
      // جلب بيانات المنتج (الاسم والصورة) لكل عنصر في الطلب
      .populate('items.product', 'name image')
      // ترتيب الطلبات من الأحدث للأقدم
      .sort({ createdAt: -1 });

    // إرجاع رد يحتوي على عدد الطلبات وبياناتها
    res.json({
      success: true,
      count: orders.length,
      data: orders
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

// 📋 الحصول على طلبات المستخدم
// تصدير دالة غير متزامنة لجلب طلبات المستخدم الحالي فقط
export const getMyOrders = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن الطلبات اللي الـ user بتاعها هو المستخدم الحالي
    const orders = await Order.find({ user: req.user.id })
      // جلب بيانات المنتج (الاسم والصورة)
      .populate('items.product', 'name image')
      // ترتيب الطلبات من الأحدث للأقدم
      .sort({ createdAt: -1 });

    // إرجاع رد يحتوي على عدد الطلبات وبياناتها
    res.json({
      success: true,
      count: orders.length,
      data: orders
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

// 🔍 الحصول على طلب واحد
// تصدير دالة غير متزامنة لجلب طلب واحد بالتفصيل
export const getOrder = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن الطلب عن طريق الـ id اللي جاي في الـ parameters
    const order = await Order.findById(req.params.id)
      // جلب بيانات المستخدم المرتبط بالطلب
      .populate('user', 'username email')
      // جلب بيانات المنتجات في الطلب
      .populate('items.product', 'name image');

    // لو الطلب مش موجود
    if (!order) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'الطلب غير موجود'
      });
    }

    // التحقق من أن المستخدم يملك الطلب أو أنه مدير
    // لو المستخدم اللي بيطلب مش هو صاحب الطلب ومش مدير
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      // إرجاع رد بحالة 403 (Forbidden) ورسالة خطأ
      return res.status(403).json({
        success: false,
        message: 'غير مصرح بالوصول لهذا الطلب'
      });
    }

    // إرجاع رد يحتوي على بيانات الطلب
    res.json({
      success: true,
      data: order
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

// ➕ إنشاء طلب جديد
// تصدير دالة غير متزامنة لإنشاء طلب جديد
export const createOrder = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج المنتجات ومعلومات الشحن والملاحظات من جسم الطلب
    const { items, shippingInfo, notes } = req.body;

    // التحقق من وجود المنتجات وحساب الإجمالي
    // متغير لتخزين السعر الإجمالي
    let totalAmount = 0;
    // مصفوفة لتخزين تفاصيل المنتجات في الطلب
    const orderItems = [];

    // حلقة تكرارية على كل منتج في الطلب
    for (const item of items) {
      // البحث عن المنتج في قاعدة البيانات
      const product = await Product.findById(item.product);
      
      // لو المنتج مش موجود
      if (!product) {
        // إرجاع رد بحالة 404 ورسالة خطأ
        return res.status(404).json({
          success: false,
          message: `المنتج ${item.product} غير موجود`
        });
      }

      // لو الكمية المطلوبة أكبر من المخزون المتاح
      if (product.stock < item.quantity) {
        // إرجاع رد بحالة 400 (Bad Request) ورسالة خطأ
        return res.status(400).json({
          success: false,
          message: `الكمية المتوفرة من ${product.name} غير كافية`
        });
      }

      // تحديد السعر (سعر التخفيض لو موجود، وإلا فالسعر العادي)
      const price = product.salePrice || product.price;
      // حساب السعر الفرعي للمنتج (السعر * الكمية)
      const subtotal = price * item.quantity;
      // إضافة السعر الفرعي للإجمالي
      totalAmount += subtotal;

      // إضافة تفاصيل المنتج لمصفوفة الطلب
      orderItems.push({
        product: product._id,
        productName: product.name,
        price,
        quantity: item.quantity,
        subtotal
      });

      // تقليل الكمية من المخزون
      // تحديث كمية المنتج في المخزون
      product.stock -= item.quantity;
      // حفظ التغييرات في المنتج
      await product.save();
    }

    // إنشاء الطلب
    // إنشاء طلب جديد في قاعدة البيانات بالبيانات المجمعة
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      shippingInfo,
      notes
    });

    // إرجاع رد بحالة 201 (Created) مع رسالة نجاح وبيانات الطلب الجديد
    res.status(201).json({
      success: true,
      message: 'تم إنشاء الطلب بنجاح',
      data: order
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

// ✏️ تحديث حالة الطلب (مدير فقط)
// تصدير دالة غير متزامنة لتحديث حالة الطلب (خاصة بالمدير)
export const updateOrderStatus = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج الحالة الجديدة وحالة الدفع من جسم الطلب
    const { status, paymentStatus } = req.body;

    // البحث عن الطلب عن طريق الـ id
    const order = await Order.findById(req.params.id);

    // لو الطلب مش موجود
    if (!order) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'الطلب غير موجود'
      });
    }

    // لو تم إرسال حالة جديدة، يتم تحديثها
    if (status) order.status = status;
    // لو تم إرسال حالة دفع جديدة، يتم تحديثها
    if (paymentStatus) order.paymentStatus = paymentStatus;

    // حفظ التغييرات في الطلب
    await order.save();

    // إرجاع رد برسالة نجاح وبيانات الطلب المحدث
    res.json({
      success: true,
      message: 'تم تحديث حالة الطلب بنجاح',
      data: order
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

// 💳 تحديث حالة الدفع
// تصدير دالة غير متزامنة لتحديث حالة الدفع (بعد نجاح عملية الدفع)
export const updatePaymentStatus = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن الطلب عن طريق الـ id
    const order = await Order.findById(req.params.id);
    
    // لو الطلب مش موجود
    if (!order) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'الطلب غير موجود'
      });
    }

    // تحديث حالة الدفع
    // تغيير حالة الدفع إلى 'paid' (مدفوع)
    order.paymentStatus = 'paid';
    // تغيير حالة الطلب إلى 'processing' (قيد التجهيز)
    order.status = 'processing';
    // حفظ التغييرات
    await order.save();

    // إرجاع رد يحتوي على بيانات الطلب المحدث
    res.json({
      success: true,
      data: order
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
