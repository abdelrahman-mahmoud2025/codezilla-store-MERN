// 🧭 Navbar - CodeZilla Style with Glassmorphism
// استيراد مكون Link من react-router-dom لإنشاء روابط التنقل
import { Link } from "react-router-dom";
// استيراد hook useAuth للوصول لبيانات المستخدم ودوال المصادقة
import { useAuth } from "../context/AuthContext";
// استيراد hook useCart للوصول لبيانات سلة التسوق
import { useCart } from "../context/CartContext";
// استيراد أيقونة سلة التسوق من مكتبة react-icons
import { FiShoppingCart } from "react-icons/fi";

// تعريف مكون شريط التنقل
const Navbar = () => {
  // استخدام useAuth hook لجلب بيانات المستخدم ودالة تسجيل الخروج
  const { user, logout } = useAuth();
  // استخدام useCart hook لجلب عدد المنتجات في السلة
  const { cartCount } = useCart();

  // إرجاع JSX الخاص بشريط التنقل
  return (
    // عنصر nav الرئيسي مع تنسيقات Tailwind CSS لتأثير الـ glassmorphism واللصق في الأعلى
    <nav className="backdrop-blur-md bg-white/70 dark:bg-gray-800/70 border-b border-emerald-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm">
      {/* // حاوية لتوسيط المحتوى داخل شريط التنقل */}
      <div className="container mx-auto px-4">
        {/* // حاوية flex لتوزيع العناصر بشكل أفقي */}
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          {/* // رابط الشعار اللي بيوجه للصفحة الرئيسية */}
          <Link
            to="/"
            className="text-2xl font-bold tracking-wide text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors duration-200"
          >
            Code<span className="text-gray-800 dark:text-white">Zilla</span>
          </Link>

          {/* Navigation Links */}
          {/* // حاوية روابط التنقل اللي بتظهر على الشاشات الكبيرة */}
          <div className="hidden md:flex items-center gap-6 font-medium">
            {/* // رابط الصفحة الرئيسية */}
            <Link
              to="/"
              className="text-gray-800 dark:text-gray-200 hover:text-emerald-500 transition-colors duration-200"
            >
              الرئيسية
            </Link>
            {/* // رابط صفحة المنتجات */}
            <Link
              to="/products"
              className="text-gray-800 dark:text-gray-200 hover:text-emerald-500 transition-colors duration-200"
            >
              المنتجات
            </Link>

            {/* // التحقق إذا كان المستخدم مسجل دخوله */}
            {user ? (
              // لو المستخدم مسجل دخوله، يتم عرض هذه الروابط
              <>
                {/* // رابط صفحة طلباتي */}
                <Link
                  to="/orders"
                  className="text-gray-800 dark:text-gray-200 hover:text-emerald-500 transition-colors duration-200"
                >
                  طلباتي
                </Link>

                {/* // التحقق إذا كان المستخدم مدير (admin) */}
                {user.role === "admin" && (
                  // لو المستخدم مدير، يتم عرض رابط لوحة التحكم
                  <Link
                    to="/admin"
                    className="text-gray-800 dark:text-gray-200 hover:text-emerald-500 transition-colors duration-200"
                  >
                    لوحة التحكم
                  </Link>
                )}

                {/* // رابط سلة التسوق */}
                <Link
                  to="/cart"
                  className="relative flex items-center gap-1 text-gray-800 dark:text-gray-200 hover:text-emerald-500 transition-colors duration-200"
                >
                  {/* // أيقونة سلة التسوق */}
                  <FiShoppingCart size={20} />
                  <span>السلة</span>
                  {/* // التحقق إذا كان عدد المنتجات في السلة أكبر من صفر */}
                  {cartCount > 0 && (
                    // لو السلة مش فاضية، يتم عرض دائرة بعدد المنتجات
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* // زر تسجيل الخروج */}
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm transition-all duration-200"
                >
                  تسجيل الخروج
                </button>
              </>
            ) : (
              // لو المستخدم مش مسجل دخوله، يتم عرض هذه الروابط
              <>
                {/* // رابط صفحة تسجيل الدخول */}
                <Link
                  to="/login"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-sm transition-all duration-200"
                >
                  تسجيل الدخول
                </Link>
                {/* // رابط صفحة إنشاء حساب */}
                <Link
                  to="/register"
                  className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-semibold text-sm px-4 py-2 rounded-lg border border-emerald-300 transition-all duration-200"
                >
                  إنشاء حساب
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          {/* // زر قائمة التنقل اللي بيظهر على الشاشات الصغيرة (الموبايل) */}
          <div className="md:hidden">
            <button className="text-gray-800 dark:text-gray-200 hover:text-emerald-500 transition-colors duration-200 text-2xl">
              ☰
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// تصدير مكون شريط التنقل
export default Navbar;