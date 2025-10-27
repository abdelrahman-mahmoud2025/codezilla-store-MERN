// 🏠 الصفحة الرئيسية - ألوان Code2Z + Dark Mode + مودرن + Enhanced UX
// استيراد الـ hooks اللازمة من React
import { useEffect, useState, useMemo } from 'react';
// استيراد مكون Link للتنقل
import { Link } from 'react-router-dom';
// استيراد أداة الاتصال بالـ API
import api from '../utils/api';
// استيراد مكون بطاقة المنتج
import ProductCard from '../components/ProductCard';
// استيراد أيقونات من مكتبة react-icons
import { FiArrowRight, FiShoppingBag, FiTrendingUp } from 'react-icons/fi';

// تعريف مكون الصفحة الرئيسية
const Home = () => {
  // حالة لتخزين المنتجات المميزة
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  // حالة لتتبع عملية التحميل
  const [loading, setLoading] = useState(true);
  // حالة لإظهار أو إخفاء زر "العودة للأعلى"
  const [showScrollTop, setShowScrollTop] = useState(false);

  // useEffect لجلب البيانات والتعامل مع الأحداث عند تحميل المكون
  useEffect(() => {
    // دالة غير متزامنة لجلب المنتجات المميزة
    const fetchFeaturedProducts = async () => {
      try {
        // إرسال طلب GET للـ API لجلب المنتجات اللي خاصية featured بتاعتها true
        const { data } = await api.get('/products?featured=true');
        // تحديث حالة المنتجات المميزة بالبيانات اللي رجعت
        setFeaturedProducts(data.data || []);
      } catch (error) {
        // في حالة حدوث خطأ، يتم طباعته في الكونسول
        console.error('Error fetching featured products:', error);
      } finally {
        // في كل الأحوال (نجاح أو فشل)، يتم إيقاف حالة التحميل
        setLoading(false);
      }
    };

    // استدعاء دالة جلب المنتجات
    fetchFeaturedProducts();

    // Scroll listener for floating button
    // دالة للتعامل مع حدث الـ scroll
    const handleScroll = () => {
      // تحديث حالة زر "العودة للأعلى" بناءً على موضع الـ scroll
      setShowScrollTop(window.scrollY > 400);
    };
    // إضافة event listener للـ scroll
    window.addEventListener('scroll', handleScroll);
    // دالة الـ cleanup اللي بتشتغل لما المكون يتشال من الشاشة
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // المصفوفة الفارغة بتضمن إن الكود ده يشتغل مرة واحدة بس

  // Memoize featured products to avoid unnecessary re-renders
  // استخدام useMemo لتجنب إعادة حساب (re-render) المنتجات المميزة إلا لو اتغيرت
  const memoizedProducts = useMemo(() => featuredProducts, [featuredProducts]);

  // دالة للعودة لأعلى الصفحة بسلاسة
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // إرجاع JSX الخاص بالصفحة الرئيسية
  return (
    <div className="transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      {/* Enhanced Hero Section */}
      {/* // قسم الـ Hero الرئيسي في الصفحة */}
      <section className="relative bg-linear-to-r from-emerald-600 via-green-600 to-emerald-700 text-white py-24 overflow-hidden">
        {/* Animated Background Elements */}
        {/* // عناصر خلفية متحركة للتصميم */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            {/* // محتوى النص في قسم الـ Hero */}
            <div className="text-center md:text-right space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                مرحباً بك في متجر <span className="text-yellow-300">CodeZilla</span>
              </h1>
              <p className="text-xl md:text-2xl font-medium opacity-95">
                أفضل المنتجات الرقمية بأسعار منافسة
              </p>
              <p className="text-base md:text-lg opacity-90 max-w-xl mx-auto md:mx-0">
                ✨ شحن سريع وآمن • 💳 دفع مضمون • 🎁 عروض حصرية يومياً
              </p>
              
              {/* CTA Buttons */}
              {/* // أزرار الحث على اتخاذ إجراء (Call to Action) */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <Link
                  to="/products"
                  className="group bg-white text-emerald-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-yellow-300 hover:text-emerald-700 transition-all duration-300 inline-flex items-center justify-center gap-2 shadow-2xl hover:shadow-yellow-300/50 hover:scale-105 transform"
                >
                  <FiShoppingBag className="text-2xl" />
                  تصفح المنتجات
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/products?featured=true"
                  className="bg-emerald-800/50 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-emerald-700 transition-all duration-300 inline-flex items-center justify-center gap-2 hover:scale-105 transform"
                >
                  <FiTrendingUp className="text-xl" />
                  العروض الحصرية
                </Link>
              </div>
            </div>

            {/* Illustration/Image */}
            {/* // جزء الصورة أو الرسم التوضيحي في قسم الـ Hero (مخفي على الموبايل) */}
            <div className="hidden md:block animate-float">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-yellow-300 to-emerald-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <div className="text-9xl text-center animate-bounce-slow">🛍️</div>
                  <div className="mt-4 flex justify-center gap-3">
                    <div className="w-16 h-16 bg-yellow-300 rounded-xl flex items-center justify-center text-3xl animate-pulse">📦</div>
                    <div className="w-16 h-16 bg-emerald-300 rounded-xl flex items-center justify-center text-3xl animate-pulse delay-200">💳</div>
                    <div className="w-16 h-16 bg-blue-300 rounded-xl flex items-center justify-center text-3xl animate-pulse delay-500">🚚</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products with Enhanced UI */}
      {/* // قسم المنتجات المميزة */}
      <section className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          {/* // عنوان القسم */}
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 inline-flex items-center justify-center gap-3">
              <span className="text-5xl">🔥</span>
              المنتجات المميزة
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">اكتشف أفضل المنتجات المختارة خصيصاً لك</p>
          </div>

          {/* // التحقق إذا كانت البيانات لسه بتحمل */}
          {loading ? (
            // Enhanced Loading Skeleton
            // عرض هيكل التحميل (skeleton) أثناء جلب البيانات
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-xl mb-4"></div>
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : memoizedProducts.length > 0 ? (
            // لو التحميل خلص وفيه منتجات مميزة
            <>
              {/* Products Grid with Badges */}
              {/* // شبكة عرض المنتجات */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {memoizedProducts.map((product, index) => (
                  <div key={product._id} className="relative group animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                    {/* Badges */}
                    {/* // شارات (badges) للمنتجات */}
                    {index === 0 && (
                      <div className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                        🔥 الأكثر مبيعاً
                      </div>
                    )}
                    {index === 1 && (
                      <div className="absolute top-3 right-3 z-10 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        🆕 جديد
                      </div>
                    )}
                    {product.salePrice && (
                      <div className="absolute top-3 left-3 z-10 bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        💰 خصم
                      </div>
                    )}
                    {/* // عرض مكون بطاقة المنتج */}
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* View All CTA */}
              {/* // زر لعرض كل المنتجات */}
              <div className="text-center mt-12">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-emerald-500/50 hover:scale-105 transform"
                >
                  <FiShoppingBag className="text-xl" />
                  عرض جميع المنتجات
                  <FiArrowRight />
                </Link>
              </div>
            </>
          ) : (
            // لو مفيش منتجات مميزة
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-gray-600 dark:text-gray-300 text-xl">لا توجد منتجات مميزة حالياً</p>
            </div>
          )}
        </div>
      </section>

      {/* Mid-Page CTA Banner */}
      {/* // بانر إعلاني في منتصف الصفحة */}
      <section className="py-16 bg-linear-to-r from-emerald-500 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">🔥 عروض حصرية لفترة محدودة!</h3>
          <p className="text-lg md:text-xl mb-6 opacity-95">احصل على خصومات تصل إلى 50% على منتجات مختارة</p>
          <Link
            to="/products?sale=true"
            className="inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-yellow-300 hover:text-emerald-700 transition-all duration-300 shadow-2xl hover:scale-105 transform"
          >
            شاهد كل العروض الآن
            <FiArrowRight className="text-xl" />
          </Link>
        </div>
      </section>

      {/* Enhanced Features Section with Animations */}
      {/* // قسم الميزات (لماذا تختارنا) */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-gray-100">
            لماذا تختار CodeZilla؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            {/* // الميزة الأولى */}
            <div className="group text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up border-t-4 border-emerald-500">
              <div className="text-6xl mb-4 inline-block transform group-hover:scale-110 transition-transform duration-300">
                🚚
              </div>
              <h3 className="text-2xl font-bold mb-3 text-emerald-600 dark:text-emerald-400">شحن سريع</h3>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                🚀 طلبك عندك في 24 ساعة!<br/>
                توصيل سريع وآمن لجميع المحافظات
              </p>
            </div>

            {/* Feature 2 */}
            {/* // الميزة الثانية */}
            <div className="group text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up delay-200 border-t-4 border-blue-500">
              <div className="text-6xl mb-4 inline-block transform group-hover:scale-110 transition-transform duration-300">
                💳
              </div>
              <h3 className="text-2xl font-bold mb-3 text-blue-600 dark:text-blue-400">دفع آمن</h3>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                🔒 كل معاملاتك محمية<br/>
                طرق دفع متعددة وآمنة 100%
              </p>
            </div>

            {/* Feature 3 */}
            {/* // الميزة الثالثة */}
            <div className="group text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up delay-500 border-t-4 border-yellow-500">
              <div className="text-6xl mb-4 inline-block transform group-hover:scale-110 transition-transform duration-300">
                🎁
              </div>
              <h3 className="text-2xl font-bold mb-3 text-yellow-600 dark:text-yellow-400">عروض خاصة</h3>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                ✨ خصومات حصرية لك<br/>
                عروض يومية وأسعار لا تقاوم
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Scroll to Top Button */}
      {/* // زر "العودة للأعلى" العائم */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 z-50 animate-bounce-slow"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Floating Quick Actions */}
      {/* // أزرار الإجراءات السريعة العائمة */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-3 z-50">
        <Link
          to="/products"
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 group"
          title="تصفح المنتجات"
        >
          <FiShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </Link>
        <Link
          to="/cart"
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 group"
          title="السلة"
        >
          <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

// تصدير المكون
export default Home;
