// 📝 صفحة التسجيل (محسنة بالألوان الرسمية)
// استيراد useState hook لإدارة حالة الفورم
import { useState } from 'react';
// استيراد Link للتنقل
import { Link } from 'react-router-dom';
// استيراد useAuth hook للوصول لدالة التسجيل
import { useAuth } from '../context/AuthContext';
// استيراد أيقونة من react-icons
import { FiUserPlus } from 'react-icons/fi';

// تعريف مكون صفحة التسجيل
const Register = () => {
  // حالة لتخزين بيانات الفورم كلها في كائن واحد
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    phone: '',
    address: '',
  });
  // حالة لتخزين رسائل الخطأ
  const [error, setError] = useState('');
  // حالة لتتبع عملية التحميل
  const [loading, setLoading] = useState(false);

  // الحصول على دالة register من AuthContext
  const { register } = useAuth();

  // دالة يتم استدعاؤها عند تغيير أي حقل في الفورم
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // تحديث حالة formData بناءً على اسم وقيمة الحقل اللي اتغير
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // دالة يتم استدعاؤها عند إرسال الفورم
  const handleSubmit = async (e: React.FormEvent) => {
    // منع إعادة تحميل الصفحة
    e.preventDefault();
    // تفريغ أي أخطاء قديمة
    setError('');
    // بدء حالة التحميل
    setLoading(true);

    try {
      // استدعاء دالة register مع تمرير بيانات الفورم
      await register(formData);
      // سيتم التوجيه تلقائياً من AuthContext بعد نجاح التسجيل
    } catch (err: any) {
      // في حالة حدوث خطأ
      // تحديث حالة الخطأ بالرسالة اللي جاية من السيرفر أو رسالة افتراضية
      setError(err.response?.data?.message || 'حدث خطأ في التسجيل');
      // إيقاف حالة التحميل
      setLoading(false);
    }
  };

  // إرجاع JSX الخاص بالصفحة
  return (
    // حاوية الصفحة الرئيسية
    <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12 transition-colors duration-300">
      {/* // صندوق التسجيل */}
      <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        {/* // عنوان الصفحة */}
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white flex items-center justify-center gap-2">
          <FiUserPlus className="text-emerald-500" /> إنشاء حساب جديد
        </h2>

        {/* // عرض رسالة الخطأ لو موجودة */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* // فورم التسجيل */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* // استخدام grid لترتيب الحقول في عمودين على الشاشات الكبيرة */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                اسم المستخدم *
              </label>
              <input
                type="text"
                name="username"
                required
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                الاسم الكامل *
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                البريد الإلكتروني *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                كلمة المرور *
              </label>
              <input
                type="password"
                name="password"
                required
                minLength={6}
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                رقم الهاتف
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              العنوان
            </label>
            <textarea
              name="address"
              rows={3}
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
            />
          </div>

          {/* // زر إرسال الفورم */}
          <button
            type="submit"
            disabled={loading} // تعطيل الزر أثناء التحميل
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition shadow-md disabled:bg-gray-400"
          >
            {loading ? 'جاري التسجيل...' : 'إنشاء حساب'}
          </button>
        </form>

        {/* // رابط لصفحة تسجيل الدخول */}
        <p className="text-center mt-6 text-gray-600 dark:text-gray-300">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="text-emerald-600 hover:underline">
            تسجيل الدخول
          </Link>
        </p>
      </div>
    </div>
  );
};

// تصدير المكون
export default Register;
