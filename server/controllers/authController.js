// 🔐 Controller للمصادقة - Auth Controller
// استيراد مكتبة jsonwebtoken لإنشاء والتحقق من التوكين
import jwt from 'jsonwebtoken';
// استيراد موديل المستخدم للتعامل مع بيانات المستخدمين في قاعدة البيانات
import User from '../models/User.js';

// دالة لإنشاء JWT Token
// تعريف دالة لإنشاء توكين جديد
const generateToken = (id) => {
  // استخدام دالة sign من مكتبة jwt لإنشاء التوكين
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    // تحديد مدة صلاحية التوكين (هنا 30 يوم)
    expiresIn: '30d' // صلاحية الـ Token لمدة 30 يوم
  });
};

// 📝 تسجيل مستخدم جديد
// تصدير دالة غير متزامنة لتسجيل مستخدم جديد
export const register = async (req, res) => {
  // بداية بلوك try-catch للتعامل مع الأخطاء
  try {
    // استخراج بيانات المستخدم الجديد من جسم الطلب (request body)
    const { username, email, password, fullName, phone, address } = req.body;

    // التحقق من وجود المستخدم
    // البحث في قاعدة البيانات عن مستخدم بنفس البريد الإلكتروني أو اسم المستخدم
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    // لو المستخدم موجود بالفعل
    if (userExists) {
      // إرجاع رد بحالة 400 (Bad Request) ورسالة خطأ
      return res.status(400).json({
        success: false,
        message: 'المستخدم موجود بالفعل'
      });
    }

    // إنشاء مستخدم جديد
    // إنشاء مستخدم جديد في قاعدة البيانات بالبيانات المستخرجة
    const user = await User.create({
      username,
      email,
      password,
      fullName,
      phone,
      address
    });

    // إرجاع البيانات مع الـ Token
    // إرجاع رد بحالة 201 (Created) مع رسالة نجاح وبيانات المستخدم والتوكين الجديد
    res.status(201).json({
      success: true,
      message: 'تم التسجيل بنجاح',
      data: {
        user,
        token: generateToken(user._id)
      }
    });
  // في حالة حدوث أي خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 (Internal Server Error) ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 🔑 تسجيل الدخول
// تصدير دالة غير متزامنة لتسجيل دخول المستخدم
export const login = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج البريد الإلكتروني وكلمة المرور من جسم الطلب
    const { email, password } = req.body;

    // التحقق من وجود البيانات
    // لو البريد الإلكتروني أو كلمة المرور مش موجودين
    if (!email || !password) {
      // إرجاع رد بحالة 400 ورسالة خطأ
      return res.status(400).json({
        success: false,
        message: 'يرجى إدخال البريد الإلكتروني وكلمة المرور'
      });
    }

    // البحث عن المستخدم
    // البحث عن المستخدم عن طريق البريد الإلكتروني مع طلب إرجاع كلمة المرور (اللي هي مخفية افتراضياً)
    const user = await User.findOne({ email }).select('+password');
    // لو المستخدم مش موجود
    if (!user) {
      // إرجاع رد بحالة 401 (Unauthorized) ورسالة خطأ
      return res.status(401).json({
        success: false,
        message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      });
    }

    // التحقق من كلمة المرور
    // مقارنة كلمة المرور اللي أدخلها المستخدم بكلمة المرور المشفرة في قاعدة البيانات
    const isPasswordMatch = await user.comparePassword(password);
    // لو كلمة المرور غير صحيحة
    if (!isPasswordMatch) {
      // إرجاع رد بحالة 401 ورسالة خطأ
      return res.status(401).json({
        success: false,
        message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      });
    }

    // إخفاء كلمة المرور من النتيجة
    // حذف كلمة المرور من بيانات المستخدم قبل إرجاعها في الرد
    user.password = undefined;

    // إرجاع رد بصيغة JSON مع رسالة نجاح وبيانات المستخدم والتوكين
    res.json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      data: {
        user,
        token: generateToken(user._id)
      }
    });
  // في حالة حدوث أي خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 👤 الحصول على بيانات المستخدم الحالي
// تصدير دالة غير متزامنة لجلب بيانات المستخدم اللي مسجل دخوله حالياً
export const getMe = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن المستخدم عن طريق الـ id بتاعه اللي تم إضافته للـ request في الـ middleware
    const user = await User.findById(req.user.id);
    
    // إرجاع رد بصيغة JSON يحتوي على بيانات المستخدم
    res.json({
      success: true,
      data: user
    });
  // في حالة حدوث أي خطأ
  } catch (error) {
    // إرجاع رد بحالة 500 ورسالة الخطأ
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
