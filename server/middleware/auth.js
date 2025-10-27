// 🔐 Middleware للمصادقة والتحقق من الصلاحيات
// استيراد مكتبة jsonwebtoken للتحقق من التوكين
import jwt from 'jsonwebtoken';
// استيراد موديل المستخدم لجلب بيانات المستخدم
import User from '../models/User.js';

// التحقق من تسجيل الدخول
// تصدير middleware غير متزامن لحماية المسارات (routes)
export const protect = async (req, res, next) => {
  // بداية بلوك try-catch
  try {
    // متغير لتخزين التوكين
    let token;

    // التحقق من وجود Token في الـ Headers
    // لو فيه authorization header وقيمته بتبدأ بـ 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      // استخراج التوكين من الـ header (الجزء الثاني بعد كلمة 'Bearer')
      token = req.headers.authorization.split(' ')[1];
    }

    // لو مفيش توكين
    if (!token) {
      // إرجاع رد بحالة 401 (Unauthorized) ورسالة خطأ
      return res.status(401).json({
        success: false,
        message: 'يجب تسجيل الدخول للوصول لهذا المسار'
      });
    }

    // التحقق من صحة الـ Token
    // فك تشفير التوكين والتحقق من صحته باستخدام المفتاح السري
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // جلب بيانات المستخدم
    // البحث عن المستخدم عن طريق الـ id اللي موجود في التوكين، مع عدم إرجاع كلمة المرور
    req.user = await User.findById(decoded.id).select('-password');

    // لو المستخدم المرتبط بالتوكين مش موجود (يمكن تم حذفه)
    if (!req.user) {
      // إرجاع رد بحالة 401 ورسالة خطأ
      return res.status(401).json({
        success: false,
        message: 'المستخدم غير موجود'
      });
    }

    // استدعاء الـ middleware التالي في السلسلة لإكمال الطلب
    next();
  // في حالة حدوث خطأ (زي توكين غير صالح أو منتهي الصلاحية)
  } catch (error) {
    // إرجاع رد بحالة 401 ورسالة خطأ
    return res.status(401).json({
      success: false,
      message: 'غير مصرح بالوصول'
    });
  }
};

// التحقق من صلاحيات المدير
// تصدير middleware للتحقق إذا كان المستخدم مدير (admin)
export const admin = (req, res, next) => {
  // لو المستخدم موجود (من الـ protect middleware) ودوره 'admin'
  if (req.user && req.user.role === 'admin') {
    // استدعاء الـ middleware التالي
    next();
  // لو مش مدير
  } else {
    // إرجاع رد بحالة 403 (Forbidden) ورسالة خطأ
    return res.status(403).json({
      success: false,
      message: 'هذا المسار مخصص للمدراء فقط'
    });
  }
};
