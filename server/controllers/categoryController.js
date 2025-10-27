// 📂 Controller للتصنيفات - Category Controller
// استيراد موديل التصنيف للتعامل مع بيانات التصنيفات في قاعدة البيانات
import Category from '../models/Category.js';

// 📋 الحصول على جميع التصنيفات
// تصدير دالة غير متزامنة لجلب كل التصنيفات
export const getCategories = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن كل التصنيفات النشطة (isActive: true)
    const categories = await Category.find({ isActive: true })
      // ترتيب التصنيفات أبجدياً حسب الاسم
      .sort({ name: 1 });

    // إرجاع رد يحتوي على عدد التصنيفات وبياناتها
    res.json({
      success: true,
      count: categories.length,
      data: categories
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

// 🔍 الحصول على تصنيف واحد
// تصدير دالة غير متزامنة لجلب تصنيف واحد عن طريق الـ slug
export const getCategory = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن تصنيف واحد باستخدام الـ slug اللي جاي في الـ parameters
    const category = await Category.findOne({ slug: req.params.slug });

    // لو التصنيف مش موجود
    if (!category) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'التصنيف غير موجود'
      });
    }

    // إرجاع رد يحتوي على بيانات التصنيف
    res.json({
      success: true,
      data: category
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

// ➕ إضافة تصنيف جديد (مدير فقط)
// تصدير دالة غير متزامنة لإنشاء تصنيف جديد
export const createCategory = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // إنشاء تصنيف جديد باستخدام البيانات اللي جاية في جسم الطلب
    const category = await Category.create(req.body);

    // إرجاع رد بحالة 201 (Created) مع رسالة نجاح وبيانات التصنيف الجديد
    res.status(201).json({
      success: true,
      message: 'تم إضافة التصنيف بنجاح',
      data: category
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

// ✏️ تعديل تصنيف (مدير فقط)
// تصدير دالة غير متزامنة لتحديث بيانات تصنيف موجود
export const updateCategory = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن التصنيف عن طريق الـ id وتحديثه بالبيانات الجديدة
    const category = await Category.findByIdAndUpdate(
      // id التصنيف اللي جاي في الـ parameters
      req.params.id,
      // البيانات الجديدة اللي جاية في جسم الطلب
      req.body,
      // خيارات التحديث: new: true عشان يرجع التصنيف بعد التحديث, runValidators: true عشان يطبق قواعد التحقق
      { new: true, runValidators: true }
    );

    // لو التصنيف مش موجود
    if (!category) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'التصنيف غير موجود'
      });
    }

    // إرجاع رد برسالة نجاح وبيانات التصنيف المحدثة
    res.json({
      success: true,
      message: 'تم تحديث التصنيف بنجاح',
      data: category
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

// ❌ حذف تصنيف (مدير فقط)
// تصدير دالة غير متزامنة لحذف تصنيف
export const deleteCategory = async (req, res) => {
  // بداية بلوك try-catch
  try {
    // البحث عن التصنيف عن طريق الـ id وحذفه
    const category = await Category.findByIdAndDelete(req.params.id);

    // لو التصنيف مش موجود أصلاً
    if (!category) {
      // إرجاع رد بحالة 404 ورسالة خطأ
      return res.status(404).json({
        success: false,
        message: 'التصنيف غير موجود'
      });
    }

    // إرجاع رد برسالة نجاح
    res.json({
      success: true,
      message: 'تم حذف التصنيف بنجاح'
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
