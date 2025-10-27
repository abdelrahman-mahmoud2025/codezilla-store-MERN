// 🛍️ Controller للمنتجات - Product Controller
// استيراد موديل المنتج للتعامل مع بيانات المنتجات في قاعدة البيانات
import Product from '../models/Product.js';

// 📋 الحصول على جميع المنتجات
// تصدير دالة غير متزامنة لجلب كل المنتجات مع إمكانية الفلترة
export const getProducts = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // استخراج متغيرات الفلترة (category, featured, search) من الـ query string
    const { category, featured, search } = req.query;
    
    // بناء الفلتر
    // إنشاء كائن فلتر أساسي لجلب المنتجات النشطة فقط
    let filter = { isActive: true };
    
    // لو فيه فلتر بالتصنيف، يتم إضافته لكائن الفلتر
    if (category) filter.category = category;
    // لو فيه فلتر بالمنتجات المميزة، يتم إضافته
    if (featured) filter.isFeatured = featured === 'true';
    // لو فيه كلمة بحث
    if (search) {
      // إضافة شرط للبحث في الاسم والوصف باستخدام $regex للبحث المرن (case-insensitive)
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // البحث عن المنتجات باستخدام الفلتر اللي تم بناءه
    const products = await Product.find(filter)
      // جلب بيانات التصنيف (الاسم والـ slug) المرتبط بكل منتج
      .populate('category', 'name slug')
      // ترتيب المنتجات من الأحدث للأقدم
      .sort({ createdAt: -1 });

    // إرجاع رد يحتوي على عدد المنتجات وبياناتها
    res.json({
      success: true,
      count: products.length,
      data: products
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

// 🔍 الحصول على منتج واحد
// تصدير دالة غير متزامنة لجلب منتج واحد عن طريق الـ slug
export const getProduct = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن منتج واحد باستخدام الـ slug اللي جاي في الـ parameters
    const product = await Product.findOne({ slug: req.params.slug })
      // جلب بيانات التصنيف المرتبط بالمنتج
      .populate('category', 'name slug');

    // لو المنتج مش موجود
    if (!product) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'المنتج غير موجود'
      });
    }

    // إرجاع رد يحتوي على بيانات المنتج
    res.json({
      success: true,
      data: product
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

// ➕ إضافة منتج جديد (مدير فقط)
// تصدير دالة غير متزامنة لإنشاء منتج جديد
export const createProduct = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // إنشاء منتج جديد باستخدام البيانات اللي جاية في جسم الطلب
    const product = await Product.create(req.body);

    // إرجاع رد بحالة 201 (Created) مع رسالة نجاح وبيانات المنتج الجديد
    res.status(201).json({
      success: true,
      message: 'تم إضافة المنتج بنجاح',
      data: product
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

// ✏️ تعديل منتج (مدير فقط)
// تصدير دالة غير متزامنة لتحديث بيانات منتج موجود
export const updateProduct = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن المنتج عن طريق الـ id وتحديثه بالبيانات الجديدة
    const product = await Product.findByIdAndUpdate(
      // id المنتج اللي جاي في الـ parameters
      req.params.id,
      // البيانات الجديدة اللي جاية في جسم الطلب
      req.body,
      // خيارات التحديث: new: true عشان يرجع المنتج بعد التحديث, runValidators: true عشان يطبق قواعد التحقق
      { new: true, runValidators: true }
    );

    // لو المنتج مش موجود
    if (!product) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'المنتج غير موجود'
      });
    }

    // إرجاع رد برسالة نجاح وبيانات المنتج المحدث
    res.json({
      success: true,
      message: 'تم تحديث المنتج بنجاح',
      data: product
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

// ❌ حذف منتج (مدير فقط)
// تصدير دالة غير متزامنة لحذف منتج
export const deleteProduct = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن المنتج عن طريق الـ id وحذفه
    const product = await Product.findByIdAndDelete(req.params.id);

    // لو المنتج مش موجود أصلاً
    if (!product) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'المنتج غير موجود'
      });
    }

    // إرجاع رد برسالة نجاح
    res.json({
      success: true,
      message: 'تم حذف المنتج بنجاح'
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
