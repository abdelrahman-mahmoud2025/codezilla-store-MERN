// 🔑 صفحة تسجيل الدخول (محسنة بالألوان الرسمية)
// استيراد useState hook من React لإدارة حالة المكون
import { useState } from 'react';
// استيراد Link للتنقل بين الصفحات
import { Link } from 'react-router-dom';
// استيراد useAuth hook للوصول لدوال المصادقة
import { useAuth } from '../context/AuthContext';
// استيراد أيقونة من react-icons
import { FiLogIn } from 'react-icons/fi';

// تعريف مكون صفحة تسجيل الدخول
const Login = () => {
  // حالة لتخزين البريد الإلكتروني اللي بيدخله المستخدم
  const [email, setEmail] = useState('');
  // حالة لتخزين كلمة المرور
  const [password, setPassword] = useState('');
  // حالة لتخزين أي رسائل خطأ
  const [error, setError] = useState('');
  // حالة لتتبع عملية التحميل (عشان نعطل الزر مثلاً)
  const [loading, setLoading] = useState(false);

  // الحصول على دالة login من AuthContext
  const { login } = useAuth();

  // دالة يتم استدعاؤها عند إرسال الفورم
  const handleSubmit = async (e: React.FormEvent) => {
    // منع السلوك الافتراضي للفورم (اللي هو إعادة تحميل الصفحة)
    e.preventDefault();
    // تفريغ أي رسائل خطأ قديمة
    setError('');
    // بدء حالة التحميل
    setLoading(true);

    try {
      // استدعاء دالة login مع تمرير البريد الإلكتروني وكلمة المرور
      await login(email, password);
      // سيتم التوجيه تلقائياً من AuthContext بعد نجاح تسجيل الدخول
    } catch (err: any) {
      // في حالة حدوث خطأ
      // تحديث حالة الخطأ بالرسالة اللي جاية من السيرفر أو رسالة افتراضية
      setError(err.response?.data?.message || 'حدث خطأ في تسجيل الدخول');
      // إيقاف حالة التحميل
      setLoading(false);
    }
  };

  // إرجاع JSX الخاص بالصفحة
  return (
    // حاوية الصفحة الرئيسية مع تنسيقات لتوسيط المحتوى
    <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12 transition-colors duration-300">
      {/* // صندوق تسجيل الدخول */}
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        {/* // عنوان الصفحة */}
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white flex items-center justify-center gap-2">
          <FiLogIn className="text-emerald-500" /> تسجيل الدخول
        </h2>

        {/* // عرض رسالة الخطأ لو موجودة */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* // فورم تسجيل الدخول */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              كلمة المرور
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white transition"
              placeholder="••••••••"
            />
          </div>

          {/* // زر إرسال الفورم */}
          <button
            type="submit"
            disabled={loading} // تعطيل الزر أثناء التحميل
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition shadow-md disabled:bg-gray-400"
          >
            {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>

        {/* // رابط لصفحة إنشاء حساب جديد */}
        <p className="text-center mt-6 text-gray-600 dark:text-gray-300">
          ليس لديك حساب؟{' '}
          <Link to="/register" className="text-emerald-600 hover:underline">
            إنشاء حساب جديد
          </Link>
        </p>
      </div>
    </div>
  );
};

// تصدير المكون
export default Login;
