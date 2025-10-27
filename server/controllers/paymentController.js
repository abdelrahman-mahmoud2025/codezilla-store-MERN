// 💳 Controller للدفع - Payment Controller
// استيراد مكتبة Stripe للتعامل مع عمليات الدفع
import Stripe from 'stripe';

// إنشاء جلسة دفع
// تصدير دالة غير متزامنة لإنشاء جلسة دفع جديدة في Stripe
export const createCheckoutSession = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // التحقق من تفعيل Stripe
    // لو مفتاح Stripe السري مش موجود في المتغيرات البيئية
    if (!process.env.STRIPE_SECRET_KEY) {
      // إرجاع رد بحالة 400 ورسالة خطأ
      return res.status(400).json({
        success: false,
        message: 'Stripe غير مفعّل. أضف STRIPE_SECRET_KEY في ملف .env'
      });
    }

    // تهيئة Stripe
    // إنشاء نسخة جديدة من Stripe باستخدام المفتاح السري
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    // استخراج المنتجات و id الطلب من جسم الطلب
    const { items, orderId } = req.body;

    // تحويل المنتجات لصيغة Stripe
    // تحويل مصفوفة المنتجات إلى الصيغة اللي بيفهمها Stripe (line_items)
    const lineItems = items.map(item => ({
      // بيانات السعر
      price_data: {
        // العملة (هنا دولار أمريكي)
        currency: 'usd',
        // بيانات المنتج
        product_data: {
          // اسم المنتج
          name: item.name,
          // وصف المنتج (أو وصف افتراضي)
          description: item.description || 'منتج من متجر CodeZilla',
        },
        // سعر الوحدة بالـ "سنت" (عشان كده بنضرب في 100)
        unit_amount: Math.round(item.price * 100), // تحويل لسنت
      },
      // كمية المنتج
      quantity: item.quantity,
    }));

    // إنشاء جلسة الدفع
    // استدعاء دالة إنشاء جلسة دفع من Stripe
    const session = await stripe.checkout.sessions.create({
      // أنواع طرق الدفع المسموح بها (هنا البطاقات)
      payment_method_types: ['card'],
      // المنتجات اللي هيتم شراؤها
      line_items: lineItems,
      // وضع الجلسة (هنا 'payment' يعني عملية دفع مرة واحدة)
      mode: 'payment',
      // رابط إعادة التوجيه في حالة نجاح الدفع
      success_url: `${process.env.CLIENT_URL}/payment-success?success=true&order_id=${orderId}`,
      // رابط إعادة التوجيه في حالة إلغاء الدفع
      cancel_url: `${process.env.CLIENT_URL}/cart?canceled=true`,
      // بيانات إضافية (metadata) لحفظها مع الجلسة (هنا بنحفظ id الطلب)
      metadata: {
        orderId: orderId,
      },
    });

    // إرجاع رد يحتوي على id ورابط جلسة الدفع
    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  // في حالة حدوث خطأ من Stripe
  } catch (error) {
    // طباعة الخطأ في الكونسول
    console.error('Stripe Error:', error);
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// التحقق من حالة الدفع
// تصدير دالة غير متزامنة للتحقق من حالة جلسة دفع معينة
export const verifyPayment = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // التحقق من تفعيل Stripe
    if (!process.env.STRIPE_SECRET_KEY) {
      // إرجاع رد بحالة 400 ورسالة خطأ
      return res.status(400).json({
        success: false,
        message: 'Stripe غير مفعّل'
      });
    }

    // تهيئة Stripe
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    // استخراج id الجلسة من الـ parameters
    const { sessionId } = req.params;
    // جلب بيانات الجلسة من Stripe باستخدام الـ id
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    // إرجاع رد يحتوي على حالة الدفع و id الطلب
    res.json({
      success: true,
      paymentStatus: session.payment_status,
      orderId: session.metadata.orderId,
    });
  // في حالة حدوث خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
